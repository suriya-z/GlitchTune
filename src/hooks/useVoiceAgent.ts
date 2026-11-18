import { useState, useRef, useCallback, useEffect } from "react";
import { createAudioPlayer, createMicCapture } from "../lib/audioUtils";

const AGENT_ID = "agent_rznKC4hs4TkWANYbr4YEpp";
const CARTESIA_WS_URL = `wss://api.cartesia.ai/agents/stream/${AGENT_ID}`;
const CARTESIA_VERSION = "2025-04-16";

type ConnectionState = "idle" | "connecting" | "active" | "ended" | "error" | "mic-denied";

interface UseVoiceAgentReturn {
  state: ConnectionState;
  isMuted: boolean;
  isAgentSpeaking: boolean;
  duration: number;
  transcript: string;
  micLevel: number;
  connect: () => Promise<void>;
  disconnect: () => void;
  toggleMute: () => void;
}

export function useVoiceAgent(): UseVoiceAgentReturn {
  const [state, setState] = useState<ConnectionState>("idle");
  const [isMuted, setIsMuted] = useState(false);
  const [isAgentSpeaking, setIsAgentSpeaking] = useState(false);
  const [duration, setDuration] = useState(0);
  const [transcript, setTranscript] = useState("");
  const [micLevel, setMicLevel] = useState(0);

  const wsRef = useRef<WebSocket | null>(null);
  const playerRef = useRef<ReturnType<typeof createAudioPlayer> | null>(null);
  const micRef = useRef<Awaited<ReturnType<typeof createMicCapture>> | null>(
    null
  );
  const streamIdRef = useRef<string>("");
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const keepaliveRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const speakingTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const mutedRef = useRef(false);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const micLevelRafRef = useRef<number | null>(null);

  useEffect(() => {
    mutedRef.current = isMuted;
    if (micRef.current) {
      const stream = micRef.current.getStream();
      if (stream) {
        stream.getAudioTracks().forEach((t) => {
          t.enabled = !isMuted;
        });
      }
    }
  }, [isMuted]);

  const cleanup = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (keepaliveRef.current) {
      clearInterval(keepaliveRef.current);
      keepaliveRef.current = null;
    }
    if (speakingTimeoutRef.current) {
      clearTimeout(speakingTimeoutRef.current);
      speakingTimeoutRef.current = null;
    }
    if (micLevelRafRef.current) {
      cancelAnimationFrame(micLevelRafRef.current);
      micLevelRafRef.current = null;
    }
    analyserRef.current = null;
    setMicLevel(0);
    if (micRef.current) {
      micRef.current.stop();
      micRef.current = null;
    }
    if (playerRef.current) {
      playerRef.current.destroy();
      playerRef.current = null;
    }
    if (wsRef.current) {
      if (
        wsRef.current.readyState === WebSocket.OPEN ||
        wsRef.current.readyState === WebSocket.CONNECTING
      ) {
        wsRef.current.close(1000, "session completed");
      }
      wsRef.current = null;
    }
  }, []);

  const disconnect = useCallback(() => {
    cleanup();
    setState("ended");
    setIsAgentSpeaking(false);
  }, [cleanup]);

  const connect = useCallback(async () => {
    setState("connecting");
    setDuration(0);
    setTranscript("");
    setIsMuted(false);
    mutedRef.current = false;

    try {
      const tokenUrl = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/cartesia-token`;
      const tokenRes = await fetch(tokenUrl, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
          "Content-Type": "application/json",
        },
      });

      if (!tokenRes.ok) {
        throw new Error("Failed to get access token");
      }

      const tokenData = await tokenRes.json();
      const accessToken = tokenData.token || tokenData.access_token;

      if (!accessToken) {
        throw new Error("No token in response");
      }

      const player = createAudioPlayer();
      await player.resume();
      playerRef.current = player;

      const wsUrl = `${CARTESIA_WS_URL}?access_token=${encodeURIComponent(accessToken)}&cartesia_version=${CARTESIA_VERSION}`;
      const ws = new WebSocket(wsUrl);

      wsRef.current = ws;

      ws.onopen = () => {
        const startEvent = {
          event: "start",
          config: {
            input_format: "pcm_44100",
          },
        };
        ws.send(JSON.stringify(startEvent));
      };

      ws.onmessage = async (msg) => {
        try {
          const data = JSON.parse(msg.data);

          if (data.event === "ack") {
            streamIdRef.current = data.stream_id;
            setState("active");

            timerRef.current = setInterval(() => {
              setDuration((d) => d + 1);
            }, 1000);

            keepaliveRef.current = setInterval(() => {
              if (ws.readyState === WebSocket.OPEN) {
                ws.send(
                  JSON.stringify({
                    event: "custom",
                    stream_id: streamIdRef.current,
                    metadata: { type: "keepalive" },
                  })
                );
              }
            }, 60000);

            try {
              const mic = await createMicCapture((base64Audio) => {
                if (
                  ws.readyState === WebSocket.OPEN &&
                  !mutedRef.current
                ) {
                  ws.send(
                    JSON.stringify({
                      event: "media_input",
                      stream_id: streamIdRef.current,
                      media: { payload: base64Audio },
                    })
                  );
                }
              });
              micRef.current = mic;

              const stream = mic.getStream();
              if (stream) {
                const audioCtx = new AudioContext();
                const source = audioCtx.createMediaStreamSource(stream);
                const analyser = audioCtx.createAnalyser();
                analyser.fftSize = 256;
                analyser.smoothingTimeConstant = 0.8;
                source.connect(analyser);
                analyserRef.current = analyser;

                const dataArray = new Uint8Array(analyser.frequencyBinCount);
                const updateLevel = () => {
                  if (!analyserRef.current) return;
                  analyserRef.current.getByteFrequencyData(dataArray);
                  let sum = 0;
                  for (let i = 0; i < dataArray.length; i++) {
                    sum += dataArray[i];
                  }
                  const avg = sum / dataArray.length;
                  setMicLevel(Math.min(avg / 128, 1));
                  micLevelRafRef.current = requestAnimationFrame(updateLevel);
                };
                micLevelRafRef.current = requestAnimationFrame(updateLevel);
              }
            } catch (micErr) {
              if (micErr instanceof DOMException && micErr.name === 'NotAllowedError') {
                cleanup();
                setState("mic-denied");
                return;
              }
              throw micErr;
            }
          }

          if (data.event === "media_output") {
            setIsAgentSpeaking(true);
            if (speakingTimeoutRef.current) {
              clearTimeout(speakingTimeoutRef.current);
            }
            speakingTimeoutRef.current = setTimeout(() => {
              setIsAgentSpeaking(false);
            }, 500);

            if (playerRef.current) {
              playerRef.current.play(data.media.payload);
            }
          }

          if (data.event === "clear") {
            if (playerRef.current) {
              playerRef.current.clear();
            }
            setIsAgentSpeaking(false);
          }

          if (data.event === "transcript") {
            if (data.role === "assistant") {
              setTranscript(data.text || "");
            }
          }
        } catch {
          // ignore parse errors
        }
      };

      ws.onerror = () => {
        cleanup();
        setState((prev) => (prev === "active" ? "ended" : "error"));
      };

      ws.onclose = () => {
        cleanup();
        setState((prev) => {
          if (prev === "ended") return "ended";
          if (prev === "active") return "ended";
          return "error";
        });
      };
    } catch {
      cleanup();
      setState("error");
    }
  }, [cleanup]);

  const toggleMute = useCallback(() => {
    setIsMuted((m) => !m);
  }, []);

  useEffect(() => {
    return () => {
      cleanup();
    };
  }, [cleanup]);

  return {
    state,
    isMuted,
    isAgentSpeaking,
    duration,
    transcript,
    micLevel,
    connect,
    disconnect,
    toggleMute,
  };
}
