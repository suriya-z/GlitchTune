const TARGET_SAMPLE_RATE = 44100;
// Must match BUFFER_SIZE in public/pcm-processor.js.
const BUFFER_SIZE = 4096;

export function createAudioPlayer(sampleRate = TARGET_SAMPLE_RATE) {
  const audioContext = new AudioContext({ sampleRate });
  let nextStartTime = 0;
  let isPlaying = false;

  function play(base64Payload: string) {
    const binaryString = atob(base64Payload);
    const bytes = new Uint8Array(binaryString.length);
    for (let i = 0; i < binaryString.length; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }

    const int16 = new Int16Array(bytes.buffer);
    const float32 = new Float32Array(int16.length);
    for (let i = 0; i < int16.length; i++) {
      float32[i] = int16[i] / 32768;
    }

    const buffer = audioContext.createBuffer(1, float32.length, sampleRate);
    buffer.getChannelData(0).set(float32);

    const source = audioContext.createBufferSource();
    source.buffer = buffer;
    source.connect(audioContext.destination);

    const now = audioContext.currentTime;
    if (nextStartTime < now) {
      nextStartTime = now;
    }

    source.start(nextStartTime);
    nextStartTime += buffer.duration;
    isPlaying = true;

    source.onended = () => {
      if (audioContext.currentTime >= nextStartTime - 0.01) {
        isPlaying = false;
      }
    };
  }

  function clear() {
    nextStartTime = 0;
    isPlaying = false;
  }

  function getIsPlaying() {
    return isPlaying;
  }

  async function resume() {
    if (audioContext.state === "suspended") {
      await audioContext.resume();
    }
  }

  function destroy() {
    audioContext.close();
  }

  return { play, clear, getIsPlaying, resume, destroy };
}

function resampleBuffer(
  input: Float32Array,
  inputRate: number,
  outputRate: number
): Float32Array {
  if (inputRate === outputRate) return input;

  const ratio = inputRate / outputRate;
  const outputLength = Math.round(input.length / ratio);
  const output = new Float32Array(outputLength);

  for (let i = 0; i < outputLength; i++) {
    const srcIndex = i * ratio;
    const index = Math.floor(srcIndex);
    const fraction = srcIndex - index;

    if (index + 1 < input.length) {
      output[i] = input[index] * (1 - fraction) + input[index + 1] * fraction;
    } else {
      output[i] = input[index] || 0;
    }
  }

  return output;
}

function float32ToInt16Base64(float32: Float32Array): string {
  const int16 = new Int16Array(float32.length);
  for (let i = 0; i < float32.length; i++) {
    const s = Math.max(-1, Math.min(1, float32[i]));
    int16[i] = s < 0 ? s * 0x8000 : s * 0x7fff;
  }

  const uint8 = new Uint8Array(int16.buffer);
  let binary = "";
  for (let i = 0; i < uint8.length; i++) {
    binary += String.fromCharCode(uint8[i]);
  }
  return btoa(binary);
}


export async function createMicCapture(
  onAudioData: (base64: string) => void
): Promise<{ stop: () => void; getStream: () => MediaStream | null }> {
  const stream = await navigator.mediaDevices.getUserMedia({
    audio: {
      channelCount: 1,
      echoCancellation: true,
      noiseSuppression: true,
      autoGainControl: true,
    },
  });

  const audioContext = new AudioContext();
  const actualSampleRate = audioContext.sampleRate;

  let workletNode: AudioWorkletNode | null = null;
  let sourceNode: MediaStreamAudioSourceNode | null = null;
  let useWorklet = true;

  try {
    // served as a file so the CSP's script-src 'self' covers it (blob: URLs would need their own allowance)
    await audioContext.audioWorklet.addModule('/pcm-processor.js');

    sourceNode = audioContext.createMediaStreamSource(stream);
    workletNode = new AudioWorkletNode(audioContext, "pcm-processor");

    workletNode.port.onmessage = (event) => {
      const audioData: Float32Array = event.data.audioData;
      const resampled = resampleBuffer(
        audioData,
        actualSampleRate,
        TARGET_SAMPLE_RATE
      );
      onAudioData(float32ToInt16Base64(resampled));
    };

    sourceNode.connect(workletNode);
    workletNode.connect(audioContext.destination);
  } catch {
    useWorklet = false;

    sourceNode = audioContext.createMediaStreamSource(stream);
    const processor = audioContext.createScriptProcessor(BUFFER_SIZE, 1, 1);

    processor.onaudioprocess = (e) => {
      const inputData = e.inputBuffer.getChannelData(0);
      const resampled = resampleBuffer(
        inputData,
        actualSampleRate,
        TARGET_SAMPLE_RATE
      );
      onAudioData(float32ToInt16Base64(resampled));
    };

    sourceNode.connect(processor);
    processor.connect(audioContext.destination);
  }

  return {
    stop: () => {
      if (workletNode && useWorklet) {
        workletNode.port.close();
        workletNode.disconnect();
      }
      if (sourceNode) sourceNode.disconnect();
      stream.getTracks().forEach((t) => t.stop());
      audioContext.close();
    },
    getStream: () => stream,
  };
}
