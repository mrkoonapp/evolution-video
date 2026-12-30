// The whole film: eight chapters on a TransitionSeries, global overlays (grain, vignette, year rail, fades),
// the narrator track (src/vo.json, built by scripts/vo-sync.mjs) and the synthesised sounds.
import React from "react";
import { AbsoluteFill, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { clockWipe } from "@remotion/transitions/clock-wipe";
import { Open } from "./scenes/Open";
import { ThenNow } from "./scenes/ThenNow";
import { Y2024 } from "./scenes/Y2024";
import { Y2025 } from "./scenes/Y2025";
import { Y2026 } from "./scenes/Y2026";
import { Totals } from "./scenes/Totals";
import { Y2027 } from "./scenes/Y2027";
import { Today } from "./scenes/Today";
import { Background, noiseSvg, FONT, FONT_NUM } from "./ui";
import { clamp, f, nz, palette as P, W, H } from "./lib";
import vo from "./vo.json";

// chapter durations (ms) and the overlap of the transition INTO each chapter
export const CHAPTERS = [
  { id: "open", dur: 27500, xin: 0 },
  { id: "thennow", dur: 10000, xin: 0 },
  { id: "y2024", dur: 48500, xin: 0 },
  { id: "y2025", dur: 74600, xin: 900 },
  { id: "y2026", dur: 100000, xin: 1200 },
  { id: "totals", dur: 18000, xin: 800 },
  { id: "y2027", dur: 54100, xin: 600 },
  { id: "today", dur: 26000, xin: 0 },
] as const;
export const START: Record<string, number> = {};
{
  let acc = 0;
  for (const c of CHAPTERS) {
    START[c.id] = acc - c.xin;
    acc = START[c.id] + c.dur;
  }
}
export const TOTAL_MS = START.today + 26000; // 355 200 ms
export const TOTAL_FRAMES = f(TOTAL_MS);

const YEARS = ["2024", "2025", "2026", "2027"];
const Rail: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = (frame / fps) * 1000;
  let year: string | "all" | null = null, p = 0;
  const pick = (id: string, y: string | "all") => {
    const s = START[id], e = s + CHAPTERS.find((c) => c.id === id)!.dur;
    if (t >= s && t < e) {
      year = y;
      p = clamp((t - s) / (e - s));
    }
  };
  pick("y2024", "2024");
  pick("y2025", "2025");
  pick("y2026", "2026");
  pick("totals", "all");
  pick("y2027", "2027");
  if (!year) return null;
  const idx = year === "all" ? 2 : YEARS.indexOf(year);
  const edge = clamp(Math.min(t - START[year === "all" ? "totals" : `y${year}`], START.today - t) / 600);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 22, height: 30, display: "flex", justifyContent: "center", alignItems: "center", direction: "ltr", opacity: 0.9 * edge, zIndex: 910, fontFamily: FONT_NUM }}>
      {YEARS.map((y, i) => {
        const done = year === "all" ? i <= 2 : i < idx, on = year !== "all" && i === idx;
        const c = on ? "#fff" : done ? "rgba(74,185,105,.55)" : "rgba(255,255,255,.22)";
        return (
          <React.Fragment key={y}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 16, fontWeight: 700, letterSpacing: ".14em", color: c }}>
              <i style={{ width: 8, height: 8, borderRadius: "50%", border: `2px solid ${on ? P.green : c}`, background: on ? P.green : done ? c : "transparent", boxShadow: on ? `0 0 14px ${P.green}` : "none", display: "inline-block" }} />
              {y}
            </div>
            {i < 3 && (
              <div style={{ width: 120, height: 2, margin: "0 16px", background: "rgba(255,255,255,.12)", position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: "100%", background: P.green, transformOrigin: "0 50%", transform: `scaleX(${(i < idx ? 1 : i === idx ? (year === "all" ? 1 : p) : 0).toFixed(3)})` }} />
              </div>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};

const Overlays: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const t = (frame / fps) * 1000;
  const black = Math.max(1 - clamp(t / 600), clamp((frame - (durationInFrames - 45)) / 45));
  return (
    <>
      <AbsoluteFill style={{ pointerEvents: "none", zIndex: 900, background: "radial-gradient(ellipse at center,rgba(0,0,0,0) 40%,rgba(0,0,0,.62) 100%)" }} />
      <div style={{ position: "absolute", inset: -300, pointerEvents: "none", zIndex: 902, opacity: 0.13, mixBlendMode: "overlay", backgroundImage: noiseSvg(0.85, 360), transform: `translate(${(nz(Math.floor(t / 33) + 1) * 240 - 120).toFixed(0)}px,${(nz(Math.floor(t / 33) + 2) * 240 - 120).toFixed(0)}px)` }} />
      <Rail />
      {black > 0 && <AbsoluteFill style={{ background: "#000", opacity: black, zIndex: 950 }} />}
    </>
  );
};

export const Film: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill dir="rtl" lang="ar" style={{ background: "#000", fontFamily: FONT, color: "#fff", width: W, height: H, overflow: "hidden" }}>
      <Background />
      <TransitionSeries>
        <TransitionSeries.Sequence name="Open" durationInFrames={f(27500)}>
          <Open />
        </TransitionSeries.Sequence>
        <TransitionSeries.Sequence name="Then / Now" durationInFrames={f(10000)}>
          <ThenNow />
        </TransitionSeries.Sequence>
        <TransitionSeries.Sequence name="2024" durationInFrames={f(48500)}>
          <Y2024 />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={clockWipe({ width: W, height: H })} timing={linearTiming({ durationInFrames: f(900) })} />
        <TransitionSeries.Sequence name="2025" durationInFrames={f(74600)}>
          <Y2025 />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: f(1200) })} />
        <TransitionSeries.Sequence name="2026" durationInFrames={f(100000)}>
          <Y2026 />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: f(800) })} />
        <TransitionSeries.Sequence name="Three years in" durationInFrames={f(18000)}>
          <Totals />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: f(600) })} />
        <TransitionSeries.Sequence name="2027" durationInFrames={f(54100)}>
          <Y2027 />
        </TransitionSeries.Sequence>
        <TransitionSeries.Sequence name="Today" durationInFrames={f(26000)}>
          <Today />
        </TransitionSeries.Sequence>
      </TransitionSeries>
      <Overlays />
      {/* narrator */}
      {(vo as { id: string; t: number; src: string }[]).map((l) => (
        <Sequence key={l.id} name={`VO ${l.id}`} from={Math.round(l.t * fps)} layout="none">
          <Audio src={staticFile(l.src)} volume={0.7} />
        </Sequence>
      ))}
      {/* synthesised sounds: noise bed under the cold open, a ping on the big move, the 30-second tick */}
      <Audio name="noise bed" src={staticFile("sfx/noise.wav")} volume={0.9} />
      <Sequence name="ping" from={f(START.y2026 + 26000)} layout="none">
        <Audio src={staticFile("sfx/ping.wav")} volume={0.5} />
      </Sequence>
      <Sequence name="tick" from={f(START.y2026 + 58300)} layout="none">
        <Audio src={staticFile("sfx/tick.wav")} volume={0.35} />
      </Sequence>
    </AbsoluteFill>
  );
};
