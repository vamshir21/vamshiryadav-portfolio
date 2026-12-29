export const defaults = {
  volume: 45,
  rain: 50,
  ui: 60,
  muted: false,
  ambient: true,
  scan: true,
  curve: true,
  camera: true,
  motion: !matchMedia("(prefers-reduced-motion: reduce)").matches,
  quality: "Auto",
  focus: innerWidth <= 900 || innerHeight < 550,
};
export type Settings = typeof defaults;
export function read<T>(key: string, fallback: T): T {
  try {
    return JSON.parse(localStorage[key]) ?? fallback;
  } catch {
    return fallback;
  }
}
export function save(key: string, value: unknown) {
  try {
    localStorage[key] = JSON.stringify(value);
  } catch {}
}
let ctx: AudioContext,
  master: GainNode,
  weather: GainNode,
  effects: GainNode,
  noise: AudioBuffer;
function voice(
  hz: number,
  level: number,
  duration: number,
  pan: number,
  bus: GainNode,
  filter = 1800,
) {
  const t = ctx.currentTime,
    g = ctx.createGain(),
    p = ctx.createStereoPanner(),
    f = ctx.createBiquadFilter();
  f.frequency.value = filter;
  p.pan.value = pan;
  const src = hz ? ctx.createOscillator() : ctx.createBufferSource();
  if ("frequency" in src) src.frequency.value = hz;
  else {
    src.buffer = noise;
    src.loop = true;
  }
  src.connect(f).connect(g).connect(p).connect(bus);
  g.gain.value = 0;
  g.gain.linearRampToValueAtTime(level, t + Math.min(0.025, duration / 4));
  src.start();
  if (duration) {
    g.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    src.stop(t + duration);
  }
}
export function mix(s: Settings, activate = false) {
  if ((!ctx || ctx.state === "closed") && activate && window.AudioContext) {
    ctx = new AudioContext();
    master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);
    weather = ctx.createGain();
    effects = ctx.createGain();
    weather.connect(master);
    effects.connect(master);
    noise = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate);
    const a = noise.getChannelData(0);
    for (let i = 0; i < a.length; i++) a[i] = Math.random() * 2 - 1;
    voice(0, 0.22, 0, -0.45, weather, 4000);
    voice(0, 0.4, 0, 0.5, weather, 380);
    voice(56, 0.04, 0, 0.2, weather);
  }
  if (!ctx) return;
  if (activate && ctx.state !== "running") void ctx.resume().catch(() => {});
  for (const [node, v] of [
    [master, s.muted ? 0 : s.volume],
    [effects, s.ui],
    [weather, s.ambient ? s.rain : 0],
  ] as const)
    node.gain.setTargetAtTime(v / 100, ctx.currentTime, 0.05);
  return ctx;
}
// Use the master volume for speech, independent of the rain slider.
export function startDispatch() {
  if (!ctx) return;
  const controller = new AbortController();
  const calls: AudioBufferSourceNode[] = [];
  const radio = ctx.createGain();
  radio.gain.value = 1.2;
  radio.connect(master);
  fetch("/dispatch.mp3", { signal: controller.signal })
    .then((response) => response.arrayBuffer())
    .then((bytes) => ctx.decodeAudioData(bytes))
    .then((buffer) => {
      if (controller.signal.aborted) return;
      // [delay, offset in recording, length] in seconds
      for (const [delay, offset, length] of [
        [0.25, 0.2, 5],
        [14, 6.2, 5],
        [33, 14, 3.6],
      ]) {
        const call = ctx.createBufferSource();
        call.buffer = buffer;
        call.connect(radio);
        call.start(ctx.currentTime + delay, offset, length);
        calls.push(call);
      }
    })
    .catch(() => radio.disconnect()); // Rain can still play offline.
  return () => {
    controller.abort();
    for (const call of calls) call.stop();
    radio.disconnect();
  };
}

// Short, irregular impacts on glass above the continuous rain bed.
export function rainTap() {
  if (!ctx || ctx.state !== "running") return;
  const pan = Math.random() * 1.6 - 0.8;
  voice(0, 0.045 + Math.random() * 0.08, 0.11, pan, weather, 2900);
  voice(650 + Math.random() * 750, 0.011, 0.085, pan, weather);
}
export function sound(kind = "click") {
  if (!ctx) return;
  if (kind === "thunder") return voice(0, 0.85, 4, 0.6, weather, 100);
  if (kind === "pencil")
    return voice(0, 0.064, 0.115, -0.3, effects, 1400 + Math.random() * 2300);
  if (kind === "tear") {
    for (let i = 0; i < 12; i++)
      setTimeout(
        () => voice(0, 0.22, 0.09, -0.3, effects, 900 + Math.random() * 3000),
        i * 14,
      );
    return;
  }
  voice(0, 0.21, 0.075, 0, effects);
  voice(
    (
      {
        open: 680,
        close: 320,
        boot: 95,
        off: 64,
        radio0: 220,
        radio1: 440,
        radio2: 880,
      } as Record<string, number>
    )[kind] || 180 + Math.random() * 100,
    0.07,
    kind === "click" ? 0.065 : 0.35,
    0.15,
    effects,
  );
}
export function pauseAudio(paused: boolean) {
  if (!ctx) return;
  if (paused) void ctx.suspend();
  else void ctx.resume().catch(() => {});
}
