// Must match BUFFER_SIZE in src/lib/audioUtils.ts.
const BUFFER_SIZE = 4096;

class PCMProcessor extends AudioWorkletProcessor {
  constructor() {
    super();
    this._buffer = new Float32Array(0);
  }

  process(inputs) {
    const input = inputs[0];
    if (!input || !input[0] || input[0].length === 0) return true;

    const channelData = input[0];
    const newBuffer = new Float32Array(this._buffer.length + channelData.length);
    newBuffer.set(this._buffer);
    newBuffer.set(channelData, this._buffer.length);
    this._buffer = newBuffer;

    while (this._buffer.length >= BUFFER_SIZE) {
      const chunk = this._buffer.slice(0, BUFFER_SIZE);
      this._buffer = this._buffer.slice(BUFFER_SIZE);
      this.port.postMessage({ audioData: chunk });
    }

    return true;
  }
}

registerProcessor('pcm-processor', PCMProcessor);
