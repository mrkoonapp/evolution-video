// Reusable film components (Arabic edition, right-to-left). Positions are given from the RIGHT
// edge so the whole composition mirrors the original left-to-right layout.
import React from "react";
import { AbsoluteFill, Img, Sequence, Solid, interpolate, staticFile } from "remotion";
import { Video } from "@remotion/media";
import { lightLeak } from "@remotion/effects/light-leak";
import { loadFont as loadTajawal } from "@remotion/google-fonts/Tajawal";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { clamp, dB, easeIn, easeInOut, easeOut, easeOutExpo, f, fmtN, lerp, palette as P, useT, win, W, H } from "./lib";

const tajawal = loadTajawal("normal", { weights: ["400", "500", "700", "800", "900"], subsets: ["arabic", "latin"] });
const inter = loadInter("normal", { weights: ["700", "800", "900"], subsets: ["latin"] });
export const FONT = tajawal.fontFamily;
export const FONT_NUM = `${inter.fontFamily}, ${tajawal.fontFamily}`;

export const img = (n: string) => staticFile(n.startsWith("web-scroll/") ? n : `img/${n}`);

// ---------- positioning ----------
export type At = { x?: number; y?: number; w?: number; h?: number };
export const at = (a: At): React.CSSProperties => ({
  position: "absolute",
  right: a.x ?? 0,
  top: a.y ?? 0,
  width: a.w,
  height: a.h,
});

// ---------- Item: visible from s to e with enter/exit motion (port of sc.item) ----------
export type ItemOpts = {
  s: number;
  e: number;
  dy?: number;
  dx?: number;
  dyo?: number;
  dxo?: number;
  din?: number;
  dout?: number;
  sc0?: number;
  ease?: (p: number) => number;
  origin?: string;
  extra?: string; // extra transform appended (rotate etc.)
  style?: React.CSSProperties;
  children?: React.ReactNode;
  name?: string;
};
export const Item: React.FC<ItemOpts & At> = (o) => {
  const t = useT();
  if (t < o.s || t >= o.e) return null;
  const din = o.din ?? 600,
    dout = o.dout ?? 400,
    ease = o.ease ?? easeOut;
  const pi = din <= 1 ? 1 : ease(clamp((t - o.s) / din));
  const po = dout <= 1 ? 1 : easeIn(clamp((o.e - t) / dout));
  const dy = o.dy ?? 24,
    dx = o.dx ?? 0,
    dyo = o.dyo ?? -dy * 0.5,
    dxo = o.dxo ?? 0;
  const ty = (1 - pi) * dy + (1 - po) * dyo;
  const tx = (1 - pi) * dx + (1 - po) * dxo;
  const sc = lerp(o.sc0 ?? 1, 1, pi);
  return (
    <div
      style={{
        ...at(o),
        opacity: pi * po,
        transformOrigin: o.origin ?? "50% 50%",
        transform: `translate(${tx.toFixed(1)}px,${ty.toFixed(1)}px) scale(${sc.toFixed(4)}) ${o.extra ?? ""}`,
        willChange: "transform,opacity",
        ...o.style,
      }}
    >
      {o.children}
    </div>
  );
};

// ---------- text ----------
export type CapCls = "" | "sm" | "xs" | "ey" | "big" | "q";
const capStyle = (cls: CapCls): React.CSSProperties => {
  const base: React.CSSProperties = {
    fontFamily: FONT,
    fontSize: 46,
    lineHeight: 1.4,
    fontWeight: 700,
    color: "#fff",
    whiteSpace: "pre-wrap",
    textShadow: "0 2px 18px rgba(0,0,0,.75),0 0 2px rgba(0,0,0,.9)",
  };
  if (cls === "sm") return { ...base, fontSize: 32, fontWeight: 600, color: P.ink2 };
  if (cls === "xs") return { ...base, fontSize: 24, fontWeight: 600, color: P.ink3 };
  if (cls === "ey") return { ...base, fontSize: 26, fontWeight: 800, color: P.green };
  if (cls === "big") return { ...base, fontSize: 66, fontWeight: 800, lineHeight: 1.3 };
  if (cls === "q") return { ...base, fontWeight: 600, color: P.lime };
  return base;
};
/** Word-by-word reveal caption (Arabic letters stay joined: we animate words, never letters). */
export const Cap: React.FC<{
  text: string;
  s: number;
  e: number;
  x?: number;
  y?: number;
  w?: number;
  cls?: CapCls;
  align?: "right" | "center" | "left";
  color?: string;
  per?: number; // ms per character (reveal speed)
  size?: number;
}> = ({ text, s, e, x = 96, y = 860, w, cls = "", align, color, per = 26, size }) => {
  const t = useT();
  if (t < s || t >= e) return null;
  const out = clamp((e - t) / 350);
  const lines = text.split("\n");
  let acc = 0;
  return (
    <div
      dir="rtl"
      lang="ar"
      style={{
        ...at({ x, y, w: w ?? (align === "center" ? 1400 : 1500) }),
        ...capStyle(cls),
        ...(size ? { fontSize: size } : {}),
        ...(color ? { color } : {}),
        textAlign: align ?? "right",
        opacity: out,
        transform: `translateY(${((1 - out) * 8).toFixed(1)}px)`,
      }}
    >
      {lines.map((ln, li) => (
        <div key={li}>
          {ln.split(" ").map((wd, wi) => {
            const start = s + acc * per;
            acc += wd.length + 1;
            const p = easeOut(clamp((t - start) / 220));
            return (
              <span
                key={wi}
                style={{
                  display: "inline-block",
                  opacity: p,
                  transform: `translateY(${((1 - p) * 10).toFixed(1)}px)`,
                  marginInlineEnd: "0.28em",
                }}
                dangerouslySetInnerHTML={{ __html: wd }}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
};

/** bottom-centred subtitle for people speaking on camera */
export const Sub: React.FC<{ ar: string; s: number; e: number }> = ({ ar, s, e }) => (
  <Item s={s} e={e} x={260} y={H - 132 - 90} w={1400} dy={10} din={220} dout={220}>
    <div
      dir="rtl"
      lang="ar"
      style={{
        fontFamily: FONT,
        fontSize: 54,
        fontWeight: 700,
        lineHeight: 1.3,
        color: "#fff",
        textAlign: "center",
        textShadow: "0 2px 16px rgba(0,0,0,.85),0 0 3px rgba(0,0,0,.9)",
      }}
    >
      {ar}
    </div>
  </Item>
);

export const Credit: React.FC<{ text: string; s: number; e: number; x: number; y: number; w?: number; center?: boolean }> = ({ text, s, e, x, y, w, center }) => (
  <Item s={s} e={e} x={x} y={y} w={w} dy={6} din={400} dout={300}>
    <div style={{ fontFamily: FONT, fontSize: 18, color: P.ink3, fontWeight: 500, textAlign: center ? "center" : "right" }}>{text}</div>
  </Item>
);

export const Sentence: React.FC<{ html: string; x: number; y: number; w: number; s: number; e: number }> = ({ html, x, y, w, s, e }) => (
  <Item s={s} e={e} x={x} y={y} w={w} dy={18} din={700} dout={400}>
    <div
      dir="rtl"
      style={{ fontFamily: FONT, fontSize: 42, lineHeight: 1.5, fontWeight: 600, color: "#fff", textShadow: "0 2px 16px rgba(0,0,0,.6)", textAlign: "right" }}
      className="sent"
      dangerouslySetInnerHTML={{ __html: html.replace(/<b>/g, `<b style="color:${P.green}">`) }}
    />
  </Item>
);

// ---------- year stamp ----------
export const Stamp: React.FC<{ year: string; s: number; e: number; line?: string; biz?: string; green?: boolean; x?: number; y?: number; w?: number }> = ({ year, s, e, line, biz, green, x = 96, y = 120, w = 1500 }) => {
  const t = useT();
  const vis = t >= s && t < e;
  const p = easeOutExpo(clamp((t - s) / 700)),
    out = clamp((e - t) / 500);
  return (
    <>
      {vis && (
        <div
          style={{
            ...at({ x, y }),
            fontFamily: FONT_NUM,
            fontSize: 380,
            lineHeight: 0.9,
            fontWeight: 900,
            letterSpacing: "-.04em",
            background: green ? `linear-gradient(180deg,${P.lime} 10%,rgba(74,185,105,.25) 100%)` : "linear-gradient(180deg,#fff 10%,rgba(255,255,255,.3) 100%)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
            opacity: p * out,
            transform: `translate(${((1 - out) * 80).toFixed(1)}px,0) scale(${lerp(1.7, 1, p).toFixed(4)})`,
            transformOrigin: "100% 50%",
            direction: "ltr",
          }}
        >
          {year}
        </div>
      )}
      {line && (
        <Item s={s + 350} e={e} x={x + 4} y={y + 380} w={1700} dy={18} din={500} dout={300}>
          <div dir="rtl" style={{ fontFamily: FONT, fontSize: 32, fontWeight: 600, color: P.ink2, lineHeight: 1.45, textAlign: "right" }} dangerouslySetInnerHTML={{ __html: line.replace(/<b>/g, '<b style="color:#fff;font-weight:800">') }} />
        </Item>
      )}
      {biz && (
        <Item s={s + 700} e={e} x={x + 4} y={y + 470} w={w} dy={18} din={500} dout={300}>
          <div dir="rtl" style={{ fontFamily: FONT, fontSize: 36, fontWeight: 700, lineHeight: 1.45, color: "#fff", textAlign: "right" }}>
            {biz}
          </div>
        </Item>
      )}
    </>
  );
};

/** big centred stamp: eyebrow / title / line */
export const Pop: React.FC<{ eyebrow: string; title: string; line: string; s: number; e: number; y?: number; hold?: boolean }> = ({ eyebrow, title, line, s, e, y = 320, hold }) => {
  const t = useT();
  if (t < s || t >= e) return null;
  const a = easeOut(clamp((t - s) / 320));
  const fo = hold ? 1 : 1 - easeIn(clamp((t - e + 320) / 320));
  return (
    <div dir="rtl" style={{ position: "absolute", left: 0, top: y, width: W, textAlign: "center", opacity: a * fo, transform: `scale(${lerp(1.18, 1, a).toFixed(4)})`, filter: `blur(${((1 - a) * 6).toFixed(1)}px)` }}>
      <div style={{ fontFamily: FONT, fontSize: 28, fontWeight: 800, color: P.green, marginBottom: 22 }}>{eyebrow}</div>
      <div style={{ fontFamily: FONT, fontSize: 150, lineHeight: 1.1, fontWeight: 900, color: "#fff", textShadow: "0 10px 60px rgba(0,0,0,.7)" }}>{title}</div>
      <div style={{ fontFamily: FONT, fontSize: 42, fontWeight: 600, color: P.lime, marginTop: 24, lineHeight: 1.5 }}>{line}</div>
    </div>
  );
};

// ---------- chips / board ----------
const chipStyle: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: 12,
  padding: "14px 24px",
  borderRadius: 999,
  border: `1px solid ${P.line}`,
  background: "rgba(255,255,255,.06)",
  fontFamily: FONT,
  fontSize: 26,
  fontWeight: 600,
  whiteSpace: "nowrap",
  color: "#fff",
};
const Dot = () => <i style={{ width: 9, height: 9, borderRadius: "50%", background: P.green, boxShadow: `0 0 12px ${P.green}`, display: "inline-block" }} />;
export const Chip: React.FC<{ html: string; isNew?: boolean; s: number; e: number; dyo?: number }> = ({ html, isNew, s, e, dyo }) => {
  const t = useT();
  if (t < s || t >= e) return null;
  const pi = easeOut(clamp((t - s) / 600)),
    po = easeIn(clamp((e - t) / 400));
  return (
    <div
      dir="rtl"
      style={{
        ...chipStyle,
        ...(isNew ? { borderColor: P.green, background: "rgba(74,185,105,.16)", boxShadow: "0 0 30px rgba(74,185,105,.25)" } : {}),
        opacity: pi * po,
        transform: `translateY(${((1 - pi) * 24 + (1 - po) * (dyo ?? -12)).toFixed(1)}px)`,
      }}
    >
      <Dot />
      <span dangerouslySetInnerHTML={{ __html: html.replace(/<b>/g, `<b style="color:${P.lime};font-weight:700;margin-inline-start:4px">`) }} />
      {isNew && <em style={{ fontStyle: "normal", fontSize: 15, color: "#06130a", background: P.green, borderRadius: 999, padding: "3px 10px", marginInlineStart: 8, fontWeight: 800 }}>جديد</em>}
    </div>
  );
};
export const Chips: React.FC<{ list: string[]; x: number; y: number; w: number; s: number; e: number; step?: number; dyo?: number }> = ({ list, x, y, w, s, e, step = 180, dyo }) => (
  <div dir="rtl" style={{ ...at({ x, y, w }), display: "flex", flexWrap: "wrap", gap: 16 }}>
    {list.map((c, i) => (
      <Chip key={i} html={c} s={s + i * step} e={e} dyo={dyo} />
    ))}
  </div>
);
/** cumulative scoreboard: the same metrics every year, new ones tagged */
export const Board: React.FC<{ title: string; rows: (string | [string, boolean])[]; x: number; y: number; s: number; e: number; w?: number; step?: number; dyo?: number }> = ({ title, rows, x, y, s, e, w = 1740, step = 140, dyo }) => (
  <div dir="rtl" style={at({ x, y, w })}>
    <Item s={s} e={e} x={0} y={-34} w={w} dy={14} din={500} dout={300}>
      <div style={{ fontFamily: FONT, fontSize: 20, color: P.green, fontWeight: 800, textAlign: "right" }}>{title}</div>
    </Item>
    <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
      {rows.map((r, i) => {
        const [txt, isNew] = Array.isArray(r) ? r : [r, false];
        return <Chip key={i} html={txt} isNew={isNew} s={s + 250 + i * step} e={e} dyo={dyo} />;
      })}
    </div>
  </div>
);

// ---------- hero number ----------
export const Hero: React.FC<{ n: number; pre?: string; unit?: string; raw?: boolean; x: number; y: number; s: number; e: number }> = ({ n, pre = "", unit, raw, x, y, s, e }) => {
  const t = useT();
  if (t < s || t >= e) return null;
  const pi = easeOut(clamp((t - s) / 800)),
    po = easeIn(clamp((e - t) / 500));
  const p = easeOutExpo(clamp((t - s - 150) / 1700));
  const v = n * p;
  let txt: string;
  if (raw) txt = fmtN(v);
  else if (n >= 1000) {
    const k = v / 1000;
    txt = (n < 10000 ? k.toFixed(1) : String(Math.round(k))) + "K";
  } else txt = fmtN(v);
  const k = t > s + 1100 ? 1 - clamp((t - s - 1100) / 500) : 0;
  return (
    <div dir="rtl" style={{ ...at({ x, y }), display: "flex", flexDirection: "column", gap: 12, opacity: pi * po, transform: `translateY(${((1 - pi) * 40).toFixed(1)}px)` }}>
      <div style={{ height: 4, width: 72, borderRadius: 2, background: P.green, marginBottom: 6 }} />
      <div
        style={{
          fontFamily: FONT_NUM,
          fontSize: 250,
          lineHeight: 1,
          fontWeight: 800,
          letterSpacing: "-.055em",
          whiteSpace: "nowrap",
          direction: "ltr",
          textAlign: "right",
          transform: `scale(${(1 + 0.04 * k).toFixed(4)})`,
          transformOrigin: "100% 100%",
          textShadow: k > 0.01 ? `0 0 ${Math.round(50 * k)}px rgba(74,185,105,${(0.6 * k).toFixed(2)})` : "none",
        }}
      >
        {pre}
        {txt}
        {unit && <small style={{ fontSize: ".3em", opacity: 0.55, marginInlineStart: ".12em", fontFamily: FONT, fontWeight: 700 }}>{unit}</small>}
      </div>
    </div>
  );
};

// ---------- media ----------
/** photo with cover fit and Ken Burns */
export const Photo: React.FC<{
  src: string;
  w: number;
  h: number;
  x?: number;
  y?: number;
  pos?: string;
  radius?: number;
  filter?: string;
  kb?: { s: number; e: number; from: { s: number; x?: number; y?: number }; to: { s: number; x?: number; y?: number }; origin?: string };
  style?: React.CSSProperties;
}> = ({ src, w, h, x, y, pos = "50% 50%", radius, filter, kb, style }) => {
  const t = useT();
  let tr = "none";
  if (kb) {
    const p = easeInOut(clamp((t - kb.s) / (kb.e - kb.s)));
    tr = `translate(${lerp(kb.from.x ?? 0, kb.to.x ?? 0, p).toFixed(1)}px,${lerp(kb.from.y ?? 0, kb.to.y ?? 0, p).toFixed(1)}px) scale(${lerp(kb.from.s, kb.to.s, p).toFixed(4)})`;
  }
  return (
    <div style={{ ...(x != null || y != null ? at({ x, y }) : { position: "relative" }), width: w, height: h, overflow: "hidden", background: "#000", borderRadius: radius, ...style }}>
      <Img src={img(src)} style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, transform: tr, transformOrigin: kb?.origin ?? "50% 50%", filter }} />
    </div>
  );
};

/** footage clip. Plays from its own start at scene time s; cover fit by default */
export const Clip: React.FC<{
  slug: string;
  s: number;
  e: number;
  gain?: number; // dB
  muted?: boolean;
  push?: number;
  rate?: number;
  fit?: "cover" | "contain";
  fh?: number;
  radius?: number;
  filter?: string;
  style?: React.CSSProperties;
  x?: number;
  y?: number;
  w?: number;
  h?: number;
  origin?: string;
}> = ({ slug, s, e, gain = 0, muted, push, rate, fit = "cover", fh, radius, filter, style, x = 0, y = 0, w = W, h = H, origin }) => {
  const t = useT();
  if (t < s || t >= e) return null;
  const p = push ? easeInOut(clamp((t - s) / (e - s))) : 0;
  const sc = push ? lerp(1, push, p) : 1;
  const boxH = fh ?? h;
  return (
    <div style={{ ...at({ x, y, w, h }), overflow: "hidden", background: "#000", borderRadius: radius, ...style }}>
      <Sequence from={f(s)} durationInFrames={Math.max(1, f(e - s))} layout="none">
        <Video
          src={staticFile(`clips/${slug}.mp4`)}
          muted={muted}
          volume={muted ? 0 : dB(gain)}
          playbackRate={rate ?? 1}
          style={{
            position: "absolute",
            left: 0,
            top: (h - boxH) / 2,
            width: "100%",
            height: boxH,
            objectFit: fit,
            transform: `scale(${sc.toFixed(4)})`,
            transformOrigin: origin ?? "50% 50%",
            filter,
          }}
        />
      </Sequence>
    </div>
  );
};

/** portrait clip beat: blurred full-frame backdrop + the clip contained in the middle, letterboxed */
export const PortraitBeat: React.FC<{ slug: string; s: number; e: number; gain?: number; muted?: boolean; push?: number; fh?: number; din?: number; dout?: number; dx?: number; dxo?: number; filter?: string; fg?: (t: number) => React.CSSProperties; opacity?: number }> = ({ slug, s, e, gain, muted, push = 1.05, fh = 1000, din = 1, dout = 1, dx, dxo, filter, fg, opacity = 1 }) => {
  const t = useT();
  if (t < s || t >= e) return null;
  const pi = din <= 1 ? 1 : easeOut(clamp((t - s) / din));
  const po = dout <= 1 ? 1 : easeIn(clamp((e - t) / dout));
  const tx = (1 - pi) * (dx ?? 0) + (1 - po) * (dxo ?? 0);
  const p = easeInOut(clamp((t - s) / (e - s)));
  const sc = lerp(1, push, p);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: pi * po * opacity, transform: `translateX(${tx.toFixed(1)}px)`, filter }}>
      <Sequence from={f(s)} durationInFrames={Math.max(1, f(e - s))} layout="none">
        <Video src={staticFile(`clips/${slug}.mp4`)} muted style={{ position: "absolute", left: "-6%", top: "-6%", width: "112%", height: "112%", objectFit: "cover", filter: "blur(36px) brightness(.55) saturate(1.1)" }} />
        <Video
          src={staticFile(`clips/${slug}.mp4`)}
          muted={muted}
          volume={muted ? 0 : dB(gain ?? 0)}
          style={{ position: "absolute", left: 0, top: (H - fh) / 2, width: "100%", height: fh, objectFit: "contain", transform: `scale(${sc.toFixed(4)})`, filter: "drop-shadow(0 40px 120px rgba(0,0,0,.7))", ...(fg ? fg(t) : {}) }}
        />
      </Sequence>
    </div>
  );
};

/** browser frame around a screenshot; the screenshot pans with time */
export const Browser: React.FC<{ src: string; url: string; w: number; h: number; x: number; y: number; pan?: { s: number; e: number; from: { s: number; y: number }; to: { s: number; y: number } }; imgStyle?: React.CSSProperties; children?: React.ReactNode }> = ({ src, url, w, h, x, y, pan, imgStyle, children }) => {
  const t = useT();
  let tr = "none";
  if (pan) {
    const p = easeInOut(clamp((t - pan.s) / (pan.e - pan.s)));
    tr = `translateY(${lerp(pan.from.y, pan.to.y, p).toFixed(1)}px) scale(${lerp(pan.from.s, pan.to.s, p).toFixed(4)})`;
  }
  return (
    <div style={{ ...at({ x, y, w, h }), overflow: "hidden", borderRadius: 22, background: "#0f1513", boxShadow: "0 50px 120px rgba(0,0,0,.6),0 0 0 1px rgba(255,255,255,.08)", direction: "ltr" }}>
      <div style={{ height: 48, display: "flex", alignItems: "center", gap: 8, padding: "0 20px", background: "#161e1b", borderBottom: "1px solid rgba(255,255,255,.06)" }}>
        {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
          <i key={c} style={{ width: 12, height: 12, borderRadius: "50%", background: c, display: "inline-block" }} />
        ))}
        <span style={{ marginLeft: 16, flex: 1, height: 28, borderRadius: 8, background: "rgba(255,255,255,.06)", fontSize: 15, color: P.ink3, display: "flex", alignItems: "center", padding: "0 14px", fontWeight: 500, fontFamily: FONT }}>{url}</span>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 48, bottom: 0, overflow: "hidden", background: "#0b1419" }}>
        {children ?? <Img src={img(src)} style={{ position: "absolute", left: 0, top: 0, width: "100%", transformOrigin: "50% 0", transform: tr, ...imgStyle }} />}
      </div>
    </div>
  );
};

/** phone frame around a screenshot */
export const Phone: React.FC<{ src: string; w?: number; h?: number; sm?: boolean; x?: number; y?: number; style?: React.CSSProperties; screenStyle?: React.CSSProperties; glow?: number }> = ({ src, w = 340, h, sm, x, y, style, screenStyle, glow = 0 }) => {
  const hh = h ?? Math.round((w - 20) / 0.46 + 20);
  return (
    <div
      style={{
        ...(x != null || y != null ? at({ x, y }) : { position: "relative" }),
        width: w,
        height: hh,
        borderRadius: sm ? 34 : 56,
        background: "#05090b",
        padding: sm ? 6 : 10,
        boxShadow: `0 50px 120px rgba(0,0,0,.65),0 0 0 2px #1d2a31,0 0 0 4px #0a1115${glow > 0 ? `,0 0 ${Math.round(glow * 110)}px rgba(74,185,105,${(glow * 0.5).toFixed(2)})` : ""}`,
        ...style,
      }}
    >
      <div style={{ position: "absolute", left: "50%", top: sm ? 8 : 14, transform: "translateX(-50%)", width: sm ? 60 : 110, height: sm ? 16 : 30, borderRadius: 999, background: "#05090b", zIndex: 2 }} />
      <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: sm ? 28 : 46, overflow: "hidden", background: "#0b1419", ...screenStyle }}>
        <Img src={img(src)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 0", display: "block" }} />
      </div>
    </div>
  );
};

export const Logo: React.FC<{ kind: "mark" | "word"; color?: "green" | "white"; x: number; y: number; w: number; h: number }> = ({ kind, color = "green", x, y, w, h }) => (
  <Img src={img(`logo-${kind === "mark" ? "icon" : "wordmark"}-${color}.png`)} style={{ ...at({ x, y, w, h }), objectFit: "contain" }} />
);

// ---------- overlays ----------
export const Scrim: React.FC<{ s: number; e: number; dark?: boolean; din?: number; dout?: number; h?: number }> = ({ s, e, dark, din = 1, dout = 300, h = 420 }) => (
  <Item s={s} e={e} x={0} y={dark ? 0 : H - h} w={W} h={dark ? H : h} dy={0} din={din} dout={dout} style={{ background: dark ? "rgba(6,9,8,.62)" : "linear-gradient(180deg,rgba(6,9,8,0),rgba(6,9,8,.85) 60%,rgba(6,9,8,.95))", pointerEvents: "none" }} />
);
export const Letterbox: React.FC<{ s: number; e: number; h?: number }> = ({ s, e, h = 96 }) => {
  const t = useT();
  const v = h * win(t, s, e, 400, 400);
  if (v <= 0) return null;
  return (
    <>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: v, background: "#000", zIndex: 50 }} />
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: v, background: "#000", zIndex: 50 }} />
    </>
  );
};
export const Flash: React.FC<{ t0: number; d?: number }> = ({ t0, d = 120 }) => {
  const t = useT();
  const v = t >= t0 - 40 && t < t0 + d ? clamp((t0 + d - t) / d) : 0;
  if (v <= 0) return null;
  return <AbsoluteFill style={{ background: "#fff", opacity: v, zIndex: 60, pointerEvents: "none" }} />;
};
export const Black: React.FC<{ s: number; e: number; din?: number; dout?: number }> = ({ s, e, din = 1, dout = 1 }) => {
  const t = useT();
  const v = win(t, s, e, din, dout);
  if (v <= 0) return null;
  return <AbsoluteFill style={{ background: "#000", opacity: v, zIndex: 55 }} />;
};
/** light leak (WebGL effect from @remotion/effects) playing over [t0, t0+d] */
export const Leak: React.FC<{ t0: number; d?: number; green?: boolean; seed?: number }> = ({ t0, d = 1500, green, seed = 0 }) => {
  const t = useT();
  if (t < t0 || t >= t0 + d) return null;
  const p = clamp((t - t0) / d);
  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 58, pointerEvents: "none", mixBlendMode: "screen", opacity: 0.85 }}>
      <Solid width={W} height={H} color="#000" effects={[lightLeak({ progress: p, seed, hueShift: green ? 120 : 0 })]} />
    </div>
  );
};
/** glowing divider line */
export const Divider: React.FC<{ left: number; opacity?: number }> = ({ left, opacity = 1 }) => (
  <div style={{ position: "absolute", top: 0, bottom: 0, left, width: 3, background: P.green, boxShadow: `0 0 30px ${P.green},0 0 80px rgba(74,185,105,.5)`, opacity }} />
);
/** translucent definition card */
export const DefCard: React.FC<{ x: number; y: number; s: number; e: number }> = ({ x, y, s, e }) => (
  <Item s={s} e={e} x={x} y={y} w={760} h={330} dy={30} din={600} dout={1} style={{ borderRadius: 28, border: `1px solid ${P.line}`, background: "linear-gradient(180deg,rgba(255,255,255,.07),rgba(255,255,255,.02))", boxShadow: "0 30px 80px rgba(0,0,0,.5)" }} />
);
export const Background: React.FC = () => {
  const t = useT();
  const ga = t / 1000;
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 30%,${P.bg0} 0%,${P.bg1} 55%,${P.bg2} 100%)` }}>
      <div style={{ position: "absolute", width: 1400, height: 1400, borderRadius: "50%", background: "radial-gradient(circle,rgba(74,185,105,.16) 0%,rgba(74,185,105,.04) 35%,rgba(74,185,105,0) 70%)", transform: `translate(${(300 + Math.sin(ga * 0.11) * 260).toFixed(1)}px,${(-500 + Math.cos(ga * 0.09) * 180).toFixed(1)}px)` }} />
      <div style={{ position: "absolute", width: 1400, height: 1400, borderRadius: "50%", background: "radial-gradient(circle,rgba(20,70,50,.45) 0%,rgba(20,70,50,.1) 40%,rgba(20,70,50,0) 70%)", transform: `translate(${(900 + Math.cos(ga * 0.07) * 300).toFixed(1)}px,${(200 + Math.sin(ga * 0.08) * 160).toFixed(1)}px)` }} />
    </AbsoluteFill>
  );
};
/** blurred category photo behind a number wall */
export const BgBlur: React.FC<{ src: string; s: number; e: number; op?: number }> = ({ src, s, e, op = 0.2 }) => {
  const t = useT();
  const a = clamp((t - s) / 900) * clamp((e - t) / 600);
  if (a <= 0) return null;
  return (
    <div style={{ position: "absolute", inset: -80, backgroundImage: `url(${img(src)})`, backgroundSize: "cover", backgroundPosition: "center", opacity: op * a, transform: `scale(${(1.02 + 0.06 * clamp((t - s) / (e - s))).toFixed(4)})` }}>
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg,rgba(11,15,14,.25),rgba(11,15,14,.95))" }} />
    </div>
  );
};
export const Tint: React.FC = () => <AbsoluteFill style={{ background: "#0a1d13", mixBlendMode: "multiply", pointerEvents: "none" }} />;

export const noiseSvg = (freq: number, size: number) =>
  `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='${size}' height='${size}'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='${freq}' numOctaves='${freq > 1 ? 1 : 2}' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 ${freq > 1 ? 1 : 0.95} 0'/></filter><rect width='${size}' height='${size}' filter='url(%23n)'/></svg>")`;

// interpolate re-export for inline use in scenes
export { interpolate };
