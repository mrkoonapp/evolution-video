// 2024 (48.5 s): launch & validate — the office, the stage, the first auction, the first website, the numbers, Forbes.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Board, Browser, Cap, Clip, Credit, Flash, Hero, Item, Leak, Letterbox, Photo, PortraitBeat, Scrim, Sentence, Stamp, Sub } from "../ui";
import { clamp, easeIn, lerp, useT, W, H } from "../lib";

export const Y2024: React.FC = () => {
  const t = useT();
  const A0 = 2000, A1 = 14500;
  const B0 = 14500, B1 = 20500;
  const C0 = 20500, Cm = 26500, C1 = 32500;
  const D0 = 32500, D1 = 37500;
  const E0 = 37500, E1 = 44500;
  const F0 = 44500, F1 = 48500;
  const whipA = clamp((t - (A1 - 320)) / 320), whipB = clamp((t - B0) / 320);
  const blurA = whipA > 0 && whipA < 1 ? `blur(${(24 * Math.sin(whipA * Math.PI)).toFixed(1)}px)` : undefined;
  const blurB = whipB > 0 && whipB < 1 ? `blur(${(24 * Math.sin(whipB * Math.PI)).toFixed(1)}px)` : undefined;
  const fz = clamp((t - (C1 - 1100)) / 1100); // freeze + desaturate + push into the laptop
  return (
    <AbsoluteFill>
      <Stamp year="2024" s={0} e={2000} line="2024 · <b>الإطلاق والتأكيد</b>" biz="موقع، وأول مزاد، والسوق قال نعم." />
      {/* 2a the office (sound) */}
      <PortraitBeat slug="office-talk-b" s={A0} e={A1} gain={0} push={1.06} dxo={1900} dout={320} filter={blurA} />
      <Letterbox s={A0} e={A1 + 18000} h={80} />
      <Sub ar="ده عامل مهم جداً بيأكد على نجاح الشركة…" s={A0 + 400} e={A0 + 3600} />
      <Sub ar="كل حاجة ماشية، وإن شاء الله تبقى أحسن كمان" s={A0 + 3600} e={A0 + 8000} />
      <Cap text="المكتب، 2024." s={A0 + 8300} e={A1} y={840} />
      <Cap text="فريق اتختار، مش اتوظّف." s={A0 + 9800} e={A1} y={900} cls="sm" />
      {/* 2b chosen, not just hired (sound) */}
      <PortraitBeat slug="stage-chosen-b" s={B0} e={B1} gain={-2} push={1.04} dx={-1900} din={320} filter={blurB} />
      <Cap text="A Ventures بتطلّع الفريق على المسرح." s={B0 + 300} e={B1} y={120} cls="sm" />
      <Sub ar="إن انت كل يوم بتصحى علشان انت بتحب تشتغل في مركون" s={B0 + 500} e={B0 + 4300} />
      <Cap text="«اتختاروا، مش مجرد اتوظّفوا.»" s={B0 + 4300} e={B1} y={860} cls="q" />
      {/* 2c the first auction (sound) */}
      <PortraitBeat slug="first-auction-a" s={C0} e={Cm} gain={-1} push={1.05} />
      <PortraitBeat
        slug="first-auction-b"
        s={Cm}
        e={C1}
        gain={-6}
        push={1}
        fg={() => (fz <= 0 ? {} : { filter: `grayscale(${fz.toFixed(2)}) contrast(1.1)`, transformOrigin: "50% 62%", transform: `scale(${lerp(1, 1.9, easeIn(fz)).toFixed(4)})` })}
      />
      <Cap text="أول مزاد." s={C0 + 500} e={Cm} y={120} cls="big" />
      <Sub ar="خلاص بقى… خلاص… ثواني!" s={C0 + 2900} e={C0 + 5900} />
      <Cap text="لابتوبات، موبايل واحد، والكل حوالين ترابيزة." s={Cm + 900} e={C1 - 1000} y={860} cls="sm" />
      <Flash t0={C1} d={100} />
      {/* 2d what was built */}
      <Item s={D0} e={D1} x={260} y={120} w={1400} h={760} dy={0} sc0={1.06} din={500} dout={450}>
        <Browser src="2024-website-home.jpg" url="mrkoonapp.com — 2024" w={1400} h={760} x={0} y={0} pan={{ s: D0, e: D1, from: { s: 1, y: 0 }, to: { s: 1.06, y: -160 } }} />
      </Item>
      <Item s={D0 + 3000} e={D1} x={960} y={420} w={900} h={500} dy={60} dx={-40} din={700} dout={450}>
        <Browser src="2024-admin-products.jpg" url="admin — products · 2024" w={900} h={500} x={0} y={0} pan={{ s: D0 + 3000, e: D1, from: { s: 1, y: 0 }, to: { s: 1.04, y: -60 } }} />
      </Item>
      <Scrim s={D0} e={D1} />
      <Cap text="أول موقع لينا. أول مزادات." s={D0 + 600} e={D1} y={860} />
      <Cap text="اتبنى من الصفر. واشتغل في شهور." s={D0 + 2600} e={D1} y={920} cls="sm" />
      {/* 2e the market said yes */}
      <Item s={E0} e={E1} x={0} y={0} w={W} h={H} dy={0} din={400} dout={500}>
        <Clip slug="office-cheer" s={E0} e={E1} muted rate={0.7} fh={3400} filter="blur(10px) brightness(.45) saturate(.8)" />
      </Item>
      <Hero n={3400} pre="~" unit="مشتري" x={96} y={250} s={E0 + 200} e={E1} />
      <Sentence html="حوالي 3,400 مشتري سجّلوا قبل ما يتباع لوط واحد." x={96} y={600} w={1300} s={E0 + 1700} e={E1} />
      <Board title="منذ الإطلاق · نهاية 2024" rows={["~3.4K مشتري", "~850 بايع", "~450 منتج", "~240 مزاد اتعمل", "~2.6K دفعة اتصرفت", "~7.1K طن", "~8 شركات بتبيع"]} x={96} y={700} s={E0 + 2400} e={E1 - 200} dyo={120} />
      <Leak t0={E1 - 400} d={1400} seed={1} />
      {/* 2f Forbes */}
      <Item s={F0} e={F1 + 400} x={0} y={0} w={W} h={H} dy={0} din={300} dout={1}>
        <Photo src="forbes-30u30.jpg" w={W} h={H} pos="50% 30%" kb={{ s: F0, e: F1, from: { s: 1 }, to: { s: 1.14, y: -30 }, origin: "50% 35%" }} />
      </Item>
      <Scrim s={F0} e={F1 + 400} din={300} dout={1} />
      <Cap text="فوربس الشرق الأوسط · قائمة 30 تحت 30، 2024" s={F0 + 500} e={F1} y={860} />
      <Item s={F0 + 700} e={F1 + 400} x={1380} y={110} w={420} h={700} dy={0} dx={-160} sc0={1.05} din={600} dout={1} extra={`rotate(${lerp(-6, -3, clamp((t - F0 - 700) / 600)).toFixed(1)}deg)`}>
        <Photo src="gal-forbes-2024.jpg" w={420} h={700} radius={24} />
      </Item>
      <Credit text="صورة: فوربس الشرق الأوسط" s={F0 + 900} e={F1} x={96} y={930} w={600} />
    </AbsoluteFill>
  );
};
