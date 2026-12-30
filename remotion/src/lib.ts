// Shared timing + math helpers. The film is authored in milliseconds (same constants as the
// original HTML edition), converted to frames with the composition fps.
import { useCurrentFrame, useVideoConfig } from "remotion";

export const FPS = 30;
export const W = 1920;
export const H = 1080;
export const f = (ms: number) => Math.round((ms / 1000) * FPS); // ms -> frames

export const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
export const easeOut = (p: number) => 1 - Math.pow(1 - clamp(p), 3);
export const easeIn = (p: number) => Math.pow(clamp(p), 3);
export const easeInOut = (p: number) => {
  p = clamp(p);
  return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
};
export const easeOutExpo = (p: number) => (p >= 1 ? 1 : 1 - Math.pow(2, -10 * clamp(p)));
// 0→1 over [s, s+ri], 1→0 over [e-ro, e]
export const win = (t: number, s: number, e: number, ri: number, ro: number) =>
  clamp((t - s) / Math.max(1, ri)) * clamp((e - t) / Math.max(1, ro));
export const prog = (t: number, s: number, d: number) => easeOut(clamp((t - s) / d));
// smooth deterministic noise
export const sn = (t: number, freq: number, seed = 0) =>
  Math.sin(t * 0.001 * freq * 6.283 + seed * 1.7) * 0.6 + Math.sin(t * 0.001 * freq * 2.7 + seed * 3.1 + 1) * 0.4;
export const nz = (i: number) => {
  const x = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
};
export const dB = (v: number) => Math.pow(10, v / 20);
export const fmtN = (v: number) => Math.round(v).toLocaleString("en-US");

/** local time in ms inside the current Sequence */
export const useT = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (frame / fps) * 1000;
};

export const palette = {
  bg0: "#121917",
  bg1: "#0b0f0e",
  bg2: "#060908",
  green: "#4ab969",
  greenDeep: "#2f7d4a",
  mint: "#9ad3b7",
  lime: "#bff0c9",
  ink: "#ffffff",
  ink2: "rgba(255,255,255,.80)",
  ink3: "rgba(255,255,255,.55)",
  line: "rgba(255,255,255,.12)",
};
