// 2025 (74.6 s): A Ventures again, the co-founder, the engine room, the new website, the first inspection, THE APP, the numbers.
import React from "react";
import { AbsoluteFill } from "remotion";
import { BgBlur, Board, Browser, Cap, Chips, Clip, Flash, Hero, Item, Letterbox, Phone, Photo, Pop, Scrim, Sentence, Stamp, Sub } from "../ui";
import { clamp, easeIn, easeInOut, easeOut, lerp, useT, W, H } from "../lib";

export const Y2025: React.FC = () => {
  const t = useT();
  const A0 = 2000, A1 = 7000;
  const CF0 = 7000, CF1 = 15200, CF2 = 24100;
  const B0 = 24100, B1 = 30100;
  const L0 = 30100, L1 = 33100, L2 = 39600;
  const C0 = 39600, C1 = 47600;
  const D0 = 47600, D1 = 67600;
  const PH_END = D0 + 12600, HS = D0 + 4800, HD = 1950, ST0 = D0 + 12600;
  const E0 = 67600, E1 = 74600;
  // highlights: each one spotlights one phone (index into [centre, left, right]), the others dim
  const HL: [string, string, number][] = [
    ["تجربة سلسة.", "اتفرّج. زايد. ادفع. في ثواني.", 0],
    ["وصول سهل، من أي مكان.", "السوق كله، من أي موقع وأي مخزن.", 2],
    ["مزايدة لايف.", "كل مزايدة، كل ثانية، في إيدك.", 0],
    ["إشعارات فورية.", "حد زايد عليك؟ هتعرف الأول.", 1],
  ];
  const spot = (i: number) => {
    if (t < HS || t >= PH_END) return 1;
    const k = Math.min(HL.length - 1, Math.floor((t - HS) / HD));
    const who = HL[k][2];
    const q = easeInOut(clamp((t - HS - k * HD) / 350));
    const on = i === who ? 1 : 0, prev = k > 0 && i === HL[k - 1][2] ? 1 : 0;
    return lerp(prev, on, q);
  };
  const phoneStyle = (i: number): React.CSSProperties => {
    const fv = spot(i);
    return { opacity: lerp(0.38, 1, fv), filter: `brightness(${lerp(0.6, 1, fv).toFixed(2)})` };
  };
  const insP = easeInOut(clamp((t - (C1 - 900)) / 900)); // the inspection screen shrinks into a phone
  return (
    <AbsoluteFill>
      <Stamp year="2025" s={0} e={2000} line="2025 · <b>مزادات ومشترين</b>" biz="أطلقنا التطبيق — تجربة سلسة ووصول سهل من أي مكان. المزاد في جيب كل واحد." />
      {/* 3a the investor */}
      <Item s={A0} e={A1} x={0} y={0} w={W} h={H} dy={0} din={1} dout={1}>
        <Photo src="aventures-signing-02.jpg" w={W} h={H} kb={{ s: A0, e: A1, from: { s: 1 }, to: { s: 1.12 }, origin: "55% 45%" }} />
      </Item>
      <Item s={A0 + 2500} e={A1} x={0} y={0} w={W} h={H} dy={0} din={900} dout={1}>
        <Photo src="aventures-signing-01.jpg" w={W} h={H} kb={{ s: A0 + 2500, e: A1, from: { s: 1.05 }, to: { s: 1.22 } }} />
      </Item>
      <Letterbox s={A0} e={A1} h={90} />
      <Scrim s={A0} e={A1} dout={1} />
      <Cap text="مارس 2025. A Ventures بتزوّد حصتها." s={A0 + 300} e={A1} y={780} />
      <Cap text="«نمو 20 ضعف من أول استثمار لينا.»" s={A0 + 2200} e={A1} y={850} cls="q" />
      <Cap text="— شريف رمضان، A Ventures" s={A0 + 3600} e={A1} y={915} cls="xs" per={18} />
      <Item s={A0 + 2600} e={A1} x={1420} y={120} w={390} h={650} dy={0} dx={-160} sc0={1.05} din={600} dout={300} extra={`rotate(${lerp(-6, -2, clamp((t - A0 - 2600) / 600)).toFixed(1)}deg)`}>
        <Photo src="gal-sherif-ramadan.jpg" w={390} h={650} radius={24} pos="50% 40%" />
      </Item>
      {/* 3a2 the co-founder, 18 months after launch (sound) */}
      <Item s={CF0} e={CF1} x={0} y={0} w={W} h={H} dy={0} din={300} dout={1}>
        <Clip slug="cofounder-turning" s={CF0} e={CF1} gain={0} push={1.06} />
      </Item>
      <Item s={CF1} e={CF2} x={0} y={0} w={W} h={H} dy={0} din={1} dout={300}>
        <Clip slug="cofounder-6000" s={CF1} e={CF2} gain={0} push={1.06} />
      </Item>
      <Letterbox s={CF0} e={CF2} h={100} />
      <Cap text="أحمد، الشريك المؤسس · بعد 18 شهر من الإطلاق" s={CF0 + 400} e={CF2} y={130} cls="ey" per={20} />
      <Sub ar="نص ساعة كانت نقطة فاصلة في بيزنس كامل قام من الصفر في تمنتاشر شهر" s={CF0 + 300} e={CF1 - 200} />
      <Sub ar="إحنا النهاردة بعد التمنتاشر شهر عندنا أكتر من ست آلاف تاجر خردة" s={CF1 + 200} e={CF1 + 5200} />
      <Sub ar="مش تاجر بس — تاجر ومصانع بتشتري ومصانع بتبيع" s={CF1 + 5200} e={CF2 - 200} />
      {/* 3b the engine room */}
      <Item s={B0} e={B1} x={260} y={120} w={1400} h={760} dy={0} sc0={1.05} din={300} dout={300}>
        <Browser src="2025-admin-auctions.jpg" url="admin — auctions · 2025" w={1400} h={760} x={0} y={0} pan={{ s: B0, e: B1, from: { s: 1, y: 0 }, to: { s: 1.06, y: -120 } }} />
      </Item>
      <Item s={B0 + 3000} e={B1} x={960} y={420} w={900} h={500} dy={60} dx={-40} din={700} dout={300}>
        <Browser src="2025-admin-pay-requests.jpg" url="لوحة الإدارة — طلبات الصرف" w={900} h={500} x={0} y={0} pan={{ s: B0 + 3000, e: B1, from: { s: 1, y: -230 }, to: { s: 1.04, y: -300 } }} />
      </Item>
      <Scrim s={B0} e={B1} />
      <Cap text="كل مزايدة وكل دفعة — متتبعة في مكان واحد." s={B0 + 500} e={B1} y={860} />
      <Cap text="~2.4K دفعة اتصرفت السنة دي." s={B0 + 2800} e={B1} y={920} cls="sm" />
      {/* 3b2 the new website goes live (sound: countdown + cheers) */}
      <Item s={L0} e={L1} x={0} y={0} w={W} h={H} dy={0} din={200} dout={1}>
        <Clip slug="launch-countdown" s={L0} e={L1} gain={-3} push={1.1} />
      </Item>
      <Item s={L1} e={L2} x={0} y={0} w={W} h={H} dy={0} din={1} dout={300}>
        <Clip slug="launch-cheer" s={L1} e={L2} gain={-7} push={1.05} />
      </Item>
      <Flash t0={L1} d={140} />
      <Letterbox s={L0} e={L2} h={100} />
      <Sub ar="تلاتة… اتنين… واحد!" s={L0 + 100} e={L1} />
      <Cap text="الموقع الجديد اشتغل." s={L1 + 2400} e={L2} y={840} />
      <Cap text="المكتب، 2025. الكل في أوضة واحدة." s={L1 + 3600} e={L2} y={905} cls="sm" />
      {/* 3c the first inspection (sound) */}
      {t >= C0 && t < C1 && (
        <div style={{ position: "absolute", inset: 0, opacity: 1 - easeIn(insP), transform: insP > 0 ? `translateY(${(insP * 500).toFixed(1)}px) scale(${lerp(1, 0.25, insP).toFixed(4)})` : undefined }}>
          <Clip slug="first-inspection" s={C0} e={C1} gain={-4} push={1.08} fh={1087} />
        </div>
      )}
      <Letterbox s={C0} e={C1} h={110} />
      <Cap text="أول معاينة." s={C0 + 600} e={C1} y={150} cls="big" />
      <Cap text="مشتري بيعاين اللوط قبل ما المزاد يفتح." s={C0 + 2000} e={C1} y={230} cls="sm" />
      <Sub ar="أول طلب معاينة" s={C0 + 4000} e={C0 + 7600} />
      {/* 3d THE APP */}
      <Scrim s={D0} e={D0 + 3600} dark din={300} dout={400} />
      <Flash t0={D0 + 200} d={160} />
      <Pop eyebrow="سبتمبر 2025 · التطبيق" title="مركون، في جيبك." line="نزل على App Store و Google Play." s={D0 + 200} e={D0 + 3600} />
      <Item s={D0 + 3000} e={PH_END} x={880} y={110} w={400} dy={500} din={1100} dout={500} ease={easeInOut} style={phoneStyle(0)}>
        <Phone src="app-2025-bidding.jpg" w={400} glow={spot(0)} />
      </Item>
      <Item s={D0 + 3500} e={PH_END} x={560} y={330} w={300} dy={400} din={900} dout={500} ease={easeInOut} style={phoneStyle(1)}>
        <Phone src="app-2025-product.jpg" w={300} glow={spot(1)} />
      </Item>
      <Item s={D0 + 3900} e={PH_END} x={1300} y={330} w={300} dy={400} din={900} dout={500} ease={easeInOut} style={phoneStyle(2)}>
        <Phone src="app-2025-home.jpg" w={300} glow={spot(2)} />
      </Item>
      {HL.map(([t1, t2], i) => {
        const s0 = HS + i * HD, s1 = i < HL.length - 1 ? s0 + HD : PH_END;
        return (
          <React.Fragment key={i}>
            <Cap text={t1} s={s0} e={s1} y={130} cls="big" />
            <Cap text={t2} s={s0 + 500} e={s1} y={215} cls="sm" />
          </React.Fragment>
        );
      })}
      {/* both stores */}
      <Flash t0={ST0} d={200} />
      <Item s={ST0} e={D1} x={130} y={180} w={330} h={717} dy={80} din={700} dout={400} ease={easeOut}>
        <Photo src="app-2025-ios-store-1.jpg" w={330} h={717} radius={28} />
      </Item>
      <Item s={ST0 + 250} e={D1} x={500} y={180} w={403} h={717} dy={80} din={700} dout={400} ease={easeOut}>
        <Photo src="app-2025-android-store-5.jpg" w={403} h={717} radius={28} />
      </Item>
      <Cap text="حمّله" s={ST0 + 300} e={D1} x={1010} y={300} cls="ey" />
      <Cap text="على المتجرين." s={ST0 + 500} e={D1} x={1010} y={350} w={860} cls="big" />
      <Chips list={["App Store · آيفون وآيباد", "Google Play · <b>+5K تحميل</b>"]} x={1010} y={470} w={860} s={ST0 + 1400} e={D1} step={260} />
      <Cap text="سوق واحد. كل مشتري. كل جيب." s={ST0 + 2400} e={D1} x={1010} y={640} w={860} cls="sm" />
      {/* 3e the tons */}
      <BgBlur src="cat-copper-blur.jpg" s={E0 - 200} e={E1 + 1200} op={0.2} />
      {t >= E0 + 300 && <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 60, opacity: 0.5, background: "repeating-linear-gradient(90deg,rgba(74,185,105,.35) 0 2px,transparent 2px 38px)", backgroundPosition: `${((t - E0) / 40).toFixed(1)}px 0` }} />}
      <Hero n={14000} pre="~" unit="طن" x={96} y={250} s={E0 + 200} e={E1 + 1200} />
      <Sentence html="حوالي 14,000 طن لقت مشتري في 2025." x={96} y={600} w={1300} s={E0 + 1700} e={E1 + 1200} />
      <Board title="منذ الإطلاق · نهاية 2025" rows={["~5.5K مشتري", "~1.2K بايع", "~800 منتج", "~600 مزاد اتعمل", "~5.0K دفعة اتصرفت", "~21K طن", "15 شركة بتبيع", ["~160 مزاد اتباع", true], ["≈ 3,100 عربية اتشالت من الشارع", true]]} x={96} y={700} s={E0 + 2400} e={E1 + 1200} />
    </AbsoluteFill>
  );
};
