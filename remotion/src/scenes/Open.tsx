// Cold open (27.5 s): the problem in fragments → black → the mark → Shark Tank (Feb 2024).
import React from "react";
import { AbsoluteFill, Img } from "remotion";
import { Cap, Clip, Credit, Flash, Item, Leak, Letterbox, Logo, Photo, Scrim, img, noiseSvg, FONT } from "../ui";
import { clamp, easeIn, easeOut, lerp, nz, sn, useT, win, W, H } from "../lib";

// [appears at ms, text, x %, y %]
const PH: [number, string, number, number][] = [
  [600, "الخردة بتتكوّم شهور", 18, 30],
  [1600, "10 مليون طن واقفة مكانها", 62, 62],
  [2600, "محدش عارف السعر الحقيقي", 40, 48],
  [3500, "نفس اللوط… بـ 6 أضعاف السعر", 70, 22],
  [4400, "«ده مش شغلي الأساسي.»", 25, 70],
  [5200, "«وصداع كبير.»", 58, 38],
  [6000, "تأمن مين على الفلوس؟", 45, 80],
  [6800, "الصفقات بتتم عن طريق وسطاء", 15, 50],
  [7600, "كل حاجة بقت ديجيتال… إلا الخردة.", 32, 18],
  [8300, "البند المستخبّي في الميزانية", 72, 76],
  [9000, "الموافقة لازم تيجي من برّه", 22, 62],
  [9600, "ورق… بالإيد", 78, 40],
  [10200, "لا داتا. لا سعر. لا مشتري.", 50, 88],
  [11000, "180 مصنع. نفس الحكاية.", 50, 50],
];

export const Open: React.FC = () => {
  const t = useT();
  const stat = t < 14000 ? lerp(0.06, 0.42, easeIn(clamp(t / 14000))) : 0;
  const scan = t < 14000 ? lerp(0.1, 0.32, clamp(t / 14000)) : 0;
  const endP = clamp((t - 11600) / 2400);
  const lotA = 0.1 * win(t, 9000, 14000, 2500, 1);
  return (
    <AbsoluteFill style={{ background: "#070a09" }}>
      {lotA > 0 && (
        <Img
          src={img("cat-lot-scrap-blur.jpg")}
          style={{ position: "absolute", inset: 0, width: W, height: H, objectFit: "cover", opacity: lotA, transform: `translate(${(sn(t, 0.05) * 40).toFixed(1)}px,${(sn(t, 0.04, 1) * 30).toFixed(1)}px) scale(1.15)` }}
        />
      )}
      {t < 14000 &&
        PH.map(([tin, txt, x, y], i) => {
          const age = t - tin;
          if (age < 0) return null;
          const hero = i === 13;
          const grow = easeOut(clamp(age / 1800));
          let sc = lerp(0.6, 1.15, grow),
            a = clamp(age / 140),
            bl = 0;
          if (hero) {
            sc = lerp(0.6, 1.1, grow) + easeIn(endP) * 2.6;
            a = 1;
          } else {
            const dieS = Math.max(tin + 1700, 11600),
              die = clamp((t - dieS) / 1200);
            a *= 1 - die * (i === 12 ? 0.9 : 0.85);
            bl = die * 14 + endP * 10;
            if (endP > 0) a *= 1 - endP * 0.7;
          }
          const jit = (hero ? 0.6 : 1) * (3 + 30 * endP + 8 * stat);
          const jx = (nz(Math.floor(t / 50) + i) - 0.5) * jit,
            jy = (nz(Math.floor(t / 50) + i * 7 + 3) - 0.5) * jit;
          const rgb = (3 + 10 * stat + 14 * endP) * (hero ? 1 : 0.6);
          return (
            <div
              key={i}
              dir="rtl"
              style={{
                position: "absolute",
                left: (x / 100) * W,
                top: (y / 100) * H,
                fontFamily: FONT,
                fontSize: hero ? 84 : 52 + (i % 3) * 8,
                fontWeight: 800,
                whiteSpace: "nowrap",
                color: hero ? "#fff" : "#e8ece9",
                opacity: a,
                filter: bl > 0.3 ? `blur(${bl.toFixed(1)}px)` : "none",
                textShadow: `${(-rgb).toFixed(1)}px 0 rgba(255,40,80,.55), ${rgb.toFixed(1)}px 0 rgba(40,255,200,.55)`,
                transform: `translate(-50%,-50%) translate(${jx.toFixed(1)}px,${jy.toFixed(1)}px) scale(${sc.toFixed(4)})`,
              }}
            >
              {txt}
            </div>
          );
        })}
      {/* analogue static + scanlines + heavy vignette while the fragments play */}
      {t < 14000 && (
        <>
          <div style={{ position: "absolute", inset: -300, opacity: stat, mixBlendMode: "screen", backgroundImage: noiseSvg(1.4, 240), transform: `translate(${(nz(Math.floor(t / 33)) * 280 - 140).toFixed(0)}px,${(nz(Math.floor(t / 33) + 7) * 280 - 140).toFixed(0)}px)` }} />
          <div style={{ position: "absolute", inset: 0, opacity: scan, background: "repeating-linear-gradient(0deg,rgba(0,0,0,.35) 0px,rgba(0,0,0,.35) 2px,transparent 2px,transparent 5px)", transform: `translateY(${Math.floor(t / 33) % 5}px)` }} />
          <div style={{ position: "absolute", inset: 0, opacity: 0.5, background: "radial-gradient(ellipse at center,rgba(0,0,0,0) 25%,rgba(0,0,0,.9) 95%)" }} />
          {[0, 1, 2].map((i) => {
            const tear = 0.5 * clamp((t - 9000) / 5000);
            const on = tear > 0 && nz(Math.floor(t / 66) + i * 13) < tear * 0.5;
            if (!on) return null;
            return <div key={i} style={{ position: "absolute", left: 0, right: 0, top: Math.round(nz(Math.floor(t / 66) + i * 31) * H), height: Math.round(2 + nz(i + Math.floor(t / 66)) * 10), background: "rgba(190,255,210,.55)", mixBlendMode: "screen", opacity: 0.4 + 0.5 * nz(t + i), transform: `translateX(${((nz(Math.floor(t / 33) + i) - 0.5) * 60).toFixed(0)}px)` }} />;
          })}
        </>
      )}
      {/* black → the mark */}
      {t >= 14000 && t < 17000 && <AbsoluteFill style={{ background: "#000" }} />}
      <Item s={15000} e={17000} x={830} y={330} w={260} h={170} dy={0} sc0={0.9} din={900} dout={1}>
        <Logo kind="mark" x={0} y={0} w={260} h={170} />
      </Item>
      <Item s={16200} e={17000} x={680} y={540} w={560} h={140} dy={12} din={600} dout={1}>
        <Logo kind="word" x={0} y={0} w={560} h={140} />
      </Item>
      <Leak t0={15000} d={1800} seed={2} />
      {/* Shark Tank beat */}
      <Item s={17000} e={20500} x={0} y={0} w={W} h={H} dy={0} din={1} dout={1}>
        <Photo src="start-aventures.jpg" w={W} h={H} pos="50% 18%" kb={{ s: 17000, e: 20500, from: { s: 1 }, to: { s: 1.18, y: 30 }, origin: "50% 20%" }} />
      </Item>
      <Clip slug="shark-handshake" s={20500} e={27500} gain={-7} push={1.08} />
      <Letterbox s={17000} e={27500} h={90} />
      <Scrim s={17000} e={27700} dout={1} />
      <Flash t0={20500} d={120} />
      <Cap text="بدأنا من شارك تانك" s={17600} e={27500} y={820} cls="big" />
      <Cap text="فبراير 2024 · شارك تانك مصر على CBC" s={19600} e={22500} y={910} cls="ey" per={20} />
      <Cap text="خمسة شاركس. سلامة إيد واحدة. وصفقة." s={22500} e={27500} y={910} cls="sm" />
      <Credit text="فيديو: شارك تانك مصر / CBC" s={21300} e={27500} x={1400} y={1000} w={420} />
    </AbsoluteFill>
  );
};
