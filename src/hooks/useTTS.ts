import { useState, useRef, useCallback } from "react";

type TTSState = "idle" | "loading" | "playing" | "error";

interface GenerationConfig {
  emotion?: string;
  speed?: number;
  volume?: number;
}

interface TTSOptions {
  voice_id?: string;
  generation_config?: GenerationConfig;
  /** playback level, 0 to 1: evens out voices that come back louder than others */
  volume?: number;
}

interface UseTTSReturn {
  state: TTSState;
  progress: number;
  play: (text: string, options?: TTSOptions) => Promise<void>;
  stop: () => void;
  /** the element playing now, if any: lets a caller listen to the audio as it plays */
  getAudio: () => HTMLAudioElement | null;
}

export function useTTS(): UseTTSReturn {
  const [state, setState] = useState<TTSState>("idle");
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const urlRef = useRef<string | null>(null);
  const rafRef = useRef<number | null>(null);

  const stopProgressTracking = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    setProgress(0);
  }, []);

  const trackProgress = useCallback(() => {
    const update = () => {
      const audio = audioRef.current;
      if (audio && audio.duration && isFinite(audio.duration)) {
        setProgress((audio.currentTime / audio.duration) * 100);
      }
      rafRef.current = requestAnimationFrame(update);
    };
    rafRef.current = requestAnimationFrame(update);
  }, []);

  const cleanup = useCallback(() => {
    stopProgressTracking();
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.removeAttribute("src");
      audioRef.current = null;
    }
    if (urlRef.current) {
      URL.revokeObjectURL(urlRef.current);
      urlRef.current = null;
    }
  }, [stopProgressTracking]);

  const stop = useCallback(() => {
    cleanup();
    setState("idle");
  }, [cleanup]);

  const play = useCallback(
    async (text: string, options?: TTSOptions) => {
      cleanup();
      setState("loading");

      try {
        const apiUrl = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/cartesia-tts`;
        const response = await fetch(apiUrl, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            text,
            voice_id: options?.voice_id,
            generation_config: options?.generation_config,
          }),
        });

        if (!response.ok) {
          throw new Error("TTS request failed");
        }

        const blob = await response.blob();
        const url = URL.createObjectURL(blob);
        urlRef.current = url;

        const audio = new Audio(url);
        audio.volume = Math.min(1, Math.max(0, options?.volume ?? 1));
        audioRef.current = audio;

        audio.onended = () => {
          setState("idle");
          cleanup();
        };

        audio.onerror = () => {
          setState("error");
          cleanup();
        };

        setState("playing");
        trackProgress();
        await audio.play();
      } catch {
        setState("error");
        setTimeout(() => setState("idle"), 2000);
      }
    },
    [cleanup, trackProgress]
  );

  const getAudio = useCallback(() => audioRef.current, []);

  return { state, progress, play, stop, getAudio };
}
