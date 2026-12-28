import { InstrumentOutput } from "./instrumentOutput";

let compiled: Promise<WebAssembly.Module> | undefined;

function loadVoice() {
  compiled ??= fetch("/audio/instrument-voices.wasm")
    .then(async (response) => {
      if (!response.ok) throw new Error("Instrument voice unavailable");
      return WebAssembly.compile(await response.arrayBuffer());
    })
    .catch((error) => {
      compiled = undefined;
      throw error;
    });
  return compiled;
}

export type VoiceControls = [number, number, number, number];

export class InstrumentVoice {
  private output: InstrumentOutput;
  private node?: AudioWorkletNode;
  private meter: AnalyserNode;
  private samples: Float32Array<ArrayBuffer>;
  private closed = false;

  constructor(
    private instrument: "chladni" | "lissa",
    private controls: VoiceControls,
  ) {
    this.output = new InstrumentOutput(instrument);
    this.output.gain.value = 0;
    this.meter = this.output.context.createAnalyser();
    this.samples = new Float32Array(this.meter.fftSize);
  }

  async start() {
    const ctx = this.output.context;
    const [module] = await Promise.all([
      loadVoice(),
      ctx.resume(),
      ctx.audioWorklet.addModule("/audio/instrument-voice.js"),
    ]);
    if (this.closed) return;
    this.node = new AudioWorkletNode(ctx, "instrument-voice", {
      numberOfInputs: 0,
      outputChannelCount: [2],
      processorOptions: {
        module,
        instrument: this.instrument,
        controls: this.controls,
      },
    });
    this.node.connect(this.output.input);
    this.node.connect(this.meter);
    this.output.gain.setTargetAtTime(1, ctx.currentTime, 0.06);
  }

  tune(controls: VoiceControls) {
    this.controls = controls;
    this.node?.port.postMessage(controls);
  }

  /** Loudness of the last 40 or so milliseconds, as a root mean square. */
  level() {
    this.meter.getFloatTimeDomainData(this.samples);
    const power = this.samples.reduce((sum, sample) => sum + sample ** 2, 0);
    return Math.sqrt(power / this.samples.length);
  }

  close() {
    this.closed = true;
    this.output.close();
  }
}
