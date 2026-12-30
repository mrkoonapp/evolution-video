// Three years in (18 s): the tons, the cars off the road.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Cap, Chips, Clip, Hero, Item, Leak, Photo, Sentence, FONT } from "../ui";
import { clamp, easeIn, easeOut, nz, palette as P, useT, win, W, H } from "../lib";

const CAR = (
  <svg viewBox="0 0 48 24" style={{ width: 40, height: 40, fill: "currentColor" }}>
    <path d="M6 17l2-7c.4-1.3 1.5-2 2.8-2h20.4c1.3 0 2.4.7 2.8 2l2 7h4v3h-3a3 3 0 1 1-6 0H17a3 3 0 1 1-6 0H6z" />
    <path d="M11 10l1.4-3h9.4V10zM24 7h7.6l2 3H24z" fill="rgba(0,0,0,.45)" />
  </svg>
);

export const Totals: React.FC = () => {
  const t = useT();
  const A0 = 0, A1 = 9000, B0 = 9000, B1 = 18000;
  const vestA = 0.25 * win(t, 10000, 18000, 1200, 1000);
  const carsP = clamp((t - B0 - 500) / 2600), riseP = clamp((t - 16000) / 2000);
  return (
    <AbsoluteFill>
      <Item s={0} e={4000} x={0} y={0} w={W} h={H} dy={0} din={600} dout={400} style={{ opacity: 0.35 }}>
        <Clip slug="ops-walk" s={0} e={4000} muted filter="grayscale(1) brightness(.5)" />
      </Item>
      <Item s={4000} e={10000} x={0} y={0} w={W} h={H} dy={0} din={400} dout={600} style={{ opacity: 0.35 }}>
        <Clip slug="ops-load" s={4000} e={10000} muted filter="grayscale(1) brightness(.5)" />
      </Item>
      {vestA > 0 && (
        <div style={{ position: "absolute", inset: 0, opacity: vestA }}>
          <Photo src="saudi-vest.jpg" w={W} h={H} pos="50% 30%" filter="grayscale(1) brightness(.5)" kb={{ s: 10000, e: 17000, from: { s: 1.05 }, to: { s: 1.15 } }} />
        </div>
      )}
      <Cap text="بعد 3 سنين" s={A0 + 200} e={A1} y={150} cls="ey" per={40} />
      <Hero n={43000} pre="+" unit="طن" x={96} y={220} s={A0 + 300} e={A1} />
      <Sentence html="+43,000 طن خردة لقت حياة جديدة." x={96} y={570} w={1400} s={A0 + 1700} e={A1} />
      <Chips list={["+9.3K مشتري", "+2.1K بايع", "+1.5K منتج اتعرض", "+8.7K دفعة اتصرفت"]} x={96} y={700} w={1700} s={A0 + 2500} e={A1} />
      <Hero n={5500} pre="≈ " unit="عربية" raw x={96} y={160} s={B0 + 100} e={B1} />
      <Sentence html="≈ 5,500 عربية اتشالت من الشارع لمدة سنة." x={96} y={500} w={1000} s={B0 + 1500} e={B1} />
      <Item s={B0 + 2600} e={B1} x={96} y={580} w={1000} dy={10}>
        <div dir="rtl" style={{ fontFamily: FONT, fontSize: 20, color: P.ink3, fontWeight: 500, textAlign: "right" }}>+25K طن CO₂ · 4.6 طن CO₂ لكل عربية في السنة (US EPA)</div>
      </Item>
      <Chips list={["موقع ← تطبيق ← بوابة البايع", "مصر ← السعودية", "35 شركة بتبيع"]} x={96} y={660} w={1000} s={B0 + 3200} e={B1} />
      {t >= B0 + 200 && (
        <div style={{ position: "absolute", right: 1000, top: 180, width: 820, display: "flex", flexWrap: "wrap", gap: 10, color: P.green, opacity: clamp((t - B0 - 200) / 300), direction: "ltr" }}>
          {Array.from({ length: 100 }).map((_, i) => {
            const q = clamp((carsP * 112 - i) / 12);
            const up = easeIn(clamp(riseP * 1.6 - nz(i) * 0.6));
            return (
              <div key={i} style={{ opacity: (0.12 + 0.88 * q) * (1 - up), transform: `translateY(${(-up * (200 + nz(i + 9) * 300)).toFixed(1)}px) scale(${(0.6 + 0.4 * easeOut(q)).toFixed(3)})`, transformOrigin: "50% 100%" }}>
                {CAR}
              </div>
            );
          })}
        </div>
      )}
      <Leak t0={16300} d={2600} green seed={6} />
    </AbsoluteFill>
  );
};
