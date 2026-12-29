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
  if (!ctx && activate && window.AudioContext) {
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
  if (activate && ctx.state === "suspended") void ctx.resume();
  for (const [node, v] of [
    [master, s.muted ? 0 : s.volume],
    [effects, s.ui],
    [weather, s.ambient ? s.rain : 0],
  ] as const)
    node.gain.setTargetAtTime(v / 100, ctx.currentTime, 0.05);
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
