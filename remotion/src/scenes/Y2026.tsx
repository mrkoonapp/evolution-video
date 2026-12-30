// 2026 (100 s): the year first, the highlights, the new app, the new website, the big move, Egypt, the people,
// Saudi Arabia, the mega project, the final 30 seconds, the Seller Portal, GreenShift, home, the numbers.
import React from "react";
import { AbsoluteFill, Img } from "remotion";
import { BgBlur, Black, Board, Browser, Cap, Flash, Hero, Item, Leak, Letterbox, Phone, Photo, Pop, PortraitBeat, Clip, Scrim, Sentence, Stamp, Sub, img, FONT, FONT_NUM } from "../ui";
import { clamp, easeIn, easeInOut, easeOut, lerp, palette as P, sn, useT, win, W, H } from "../lib";

const GRID = ["app-2026-home-live.jpg", "app-2026-listing.jpg", "app-2026-product.jpg", "app-2026-live-12h.jpg", "app-2026-journey-1-soon.jpg", "app-2026-journey-2-live.jpg", "app-2026-journey-3-outbid.jpg", "app-2026-journey-4-bid.jpg", "app-2026-home.jpg", "app-2026-listing.jpg", "app-2026-live-12h.jpg", "app-2026-home-live.jpg"];
const GAL = ["gal-ayman-abbas.jpg", "gal-hany-aman.jpg", "gal-sherif-ramadan.jpg", "gal-scatec.jpg", "gal-greenshift.jpg", "gal-ksa.jpg", "gal-forbes-2024.jpg"];
const HL26 = ["كل المشترين اتنقلوا للتطبيق", "كل خطوة، من التطبيق", "تصميم جديد للتطبيق", "ولادة بوابة البايع", "واتساب وOCR وتاجات AI في كل صفقة", "السعودية اشتغلت", "موقع جديد"];
const FEATS: [string, string, string][] = [
  ["01", "المنتجات", "اعرض لوط في دقيقة."],
  ["02", "المخازن", "كل موقع، كل لوط، على خريطة واحدة."],
  ["03", "الفريق والصلاحيات", "مديرين، معاينين، ماليّة — كل واحد بدوره."],
  ["04", "المعاينات", "اتراجع قبل ما المزاد يفتح."],
  ["05", "تاجات AI لكل صورة", "والذكاء الاصطناعي بيكتب الوصف."],
];

export const Y2026: React.FC = () => {
  const t = useT();
  const SH = 16000;
  const B0 = 10000 + SH, B1 = 17000 + SH;
  const SH2 = SH + 9000, P0 = 17000 + SH, P1 = 23000 + SH, P2 = 26000 + SH;
  const C0 = 17000 + SH2, C1 = 24000 + SH2, SH3 = SH2 + 8900, CM0 = C1, CM1 = C1 + 8900;
  const D0 = 24000 + SH3, D1 = 32000 + SH3;
  const E0 = 32000 + SH3, E1 = 42000 + SH3;
  const F0 = 42000 + SH3, F1 = 54000 + SH3, FS = 7450;
  const G0 = 54000 + SH3, G1 = 57320 + SH3;
  const H0 = 57320 + SH3, H1 = 66000 + SH3;

  // 4a-3 new app phone, 4a-4 website
  const npP = easeOut(clamp((t - 8800) / 900)), npO = 1 - easeIn(clamp((t - 12000) / 400));
  const nwP = easeOut(clamp((t - 12400) / 1000)), nwO = 1 - easeIn(clamp((t - SH + 350) / 350));
  // 4a-5 big move
  const rise = easeOut(clamp((t - SH) / 1200)), to = easeInOut(clamp((t - SH - 4000) / 700));
  const bigVis = t >= SH && t < SH + 4600;
  const gridVis = t >= SH + 4000 && t < SH + 10000;
  const push = easeInOut(clamp((t - SH - 6500) / 1800));
  const OUT = 6, oxR = 262 + (OUT % 6) * 240 + 100, oy = 80 + Math.floor(OUT / 6) * 470 + 215, oxL = W - oxR;
  const wx = (sn(t, 1.7) * 6 + sn(t, 3.1, 1) * 3) * push, wy = (sn(t, 1.3, 2) * 5 + sn(t, 2.9) * 2) * push;
  // 4d countdown
  const tt = t - (D0 + 300), cnt = tt < 0 ? 30 : Math.max(27, 30 - Math.floor(tt / 1000));
  const ph = (((tt % 1000) + 1000) % 1000) / 1000, beat = Math.pow(1 - ph, 2), cvis = t >= D0 + 300 && t < D1 - 300;
  const finP = easeInOut(clamp((t - D1 + 600) / 900));
  // 4b polaroid
  const polP = clamp((t - B0 - 4000) / 600), polF = easeIn(clamp((t - B1 + 500) / 500));
  return (
    <AbsoluteFill>
      {/* 4a-1 the year, on black */}
      <Item s={0} e={SH} x={0} y={0} w={W} h={H} dy={0} din={1} dout={300} style={{ background: "#050807" }} />
      <Stamp year="2026" s={200} e={3800} w={1500} line="2026 · <b>التطبيق والبايعين</b>" biz="كل حاجة اتنقلت للتطبيق. البايعين بقى ليهم بيت خاص بيهم. واتساب وOCR وتاجات الذكاء الاصطناعي سرّعوا كل صفقة. والسعودية اشتغلت." />
      {/* 4a-2 the highlights */}
      <Cap text="2026 · أهم المحطات" s={3800} e={8800} y={90} cls="ey" />
      {HL26.map((txt, i) => (
        <Item key={i} s={3800 + i * 520} e={8800} x={96} y={150 + i * 104} w={1750} dx={40} dy={0} din={450} dout={300}>
          <div dir="rtl" style={{ fontFamily: FONT, fontSize: 60, fontWeight: 800, color: "#fff", lineHeight: 1.35, whiteSpace: "nowrap", textAlign: "right" }}>
            <span style={{ color: P.green, fontSize: 24, marginInlineEnd: 26, verticalAlign: "middle", fontWeight: 700, fontFamily: FONT_NUM }}>{String(i + 1).padStart(2, "0")}</span>
            {txt}
          </div>
        </Item>
      ))}
      {/* 4a-3 the new app design */}
      <Flash t0={8800} d={300} />
      {t >= 8800 && t < 12400 && (
        <div style={{ position: "absolute", right: 1230, top: 90, opacity: npP * npO, transformOrigin: "50% 50%", transform: `perspective(2000px) translateY(${((1 - npP) * 320).toFixed(1)}px) rotateY(${((1 - npP) * 38).toFixed(1)}deg) scale(${lerp(1.3, 1, npP).toFixed(4)})` }}>
          <Phone src="app-2026-home.jpg" w={440} glow={npP} />
        </div>
      )}
      <Cap text="التطبيق" s={9000} e={12400} y={330} cls="ey" />
      <Cap text="تصميم جديد." s={9200} e={12400} y={380} w={1000} cls="big" />
      <Cap text="أسرع. أنضف. متبني حوالين المشتري." s={10000} e={12400} y={470} w={1000} cls="sm" />
      {/* 4a-4 the website */}
      <Flash t0={12400} d={300} />
      {t >= 12400 && t < SH && (
        <div style={{ position: "absolute", right: 310, top: 70, width: 1300, height: 720, opacity: nwP * nwO, transformOrigin: "50% 50%", transform: `perspective(2000px) translateY(${((1 - nwP) * 140).toFixed(1)}px) rotateX(${((1 - nwP) * 18).toFixed(1)}deg) scale(${lerp(1.35, 1, nwP).toFixed(4)})`, boxShadow: `0 50px 120px rgba(0,0,0,.65), 0 0 ${(nwP * 120).toFixed(0)}px rgba(74,185,105,${(nwP * 0.45).toFixed(2)})`, borderRadius: 22 }}>
          <Browser src="2026-website-products.jpg" url="mrkoonapp.com — 2026" w={1300} h={720} x={0} y={0} />
        </div>
      )}
      <Scrim s={13000} e={SH} din={400} dout={300} />
      <Cap text="والموقع، اتبنى من جديد معاه." s={13200} e={SH} y={870} cls="big" />
      <Cap text="شكل جديد. نفس السوق — مفتوح للكل." s={14200} e={SH} y={955} cls="sm" />
      {/* 4a-5 the big move: the phone rises, becomes a grid of buyers */}
      {bigVis && (
        <div style={{ position: "absolute", right: 1180, top: 120, transformOrigin: "100% 0", transform: `translate(${lerp(0, 1180 - 742, to).toFixed(1)}px,${lerp((1 - rise) * 1100, 550 - 120, to).toFixed(1)}px) scale(${lerp(1, 200 / 480, to).toFixed(4)})` }}>
          <Phone src="app-2026-home.jpg" w={480} />
        </div>
      )}
      {gridVis && (
        <div style={{ position: "absolute", inset: 0, opacity: clamp((SH + 10000 - t) / 300), transformOrigin: `${oxL}px ${oy}px`, transform: `translate(${(wx + push * (960 - oxL)).toFixed(1)}px,${(wy + push * (540 - oy)).toFixed(1)}px) scale(${lerp(1, 2.45, push).toFixed(4)})` }}>
          {GRID.map((n, i) => {
            const c = i % 6, r = Math.floor(i / 6);
            const on = i === 8 ? clamp((t - SH - 4600) / 200) : clamp((t - SH - 4600 - (((i * 5) % 12) + 1) * 150) / 220);
            return <Phone key={i} src={n} w={200} h={430} sm x={262 + c * 240} y={80 + r * 470} style={{ opacity: 0.08 + 0.92 * on }} screenStyle={{ filter: `brightness(${(0.3 + 0.7 * on).toFixed(2)})` }} />;
          })}
        </div>
      )}
      <Cap text="سبتمبر 2026." s={SH + 300} e={SH + 4000} y={150} cls="big" />
      <Cap text="التطبيق بقى هو السوق." s={SH + 1200} e={SH + 4000} y={235} cls="sm" />
      <Scrim s={SH + 4300} e={SH + 10000} dark din={400} dout={200} />
      <Pop eyebrow="2026 · التطبيق" title="النقلة الكبيرة" line="كل المشترين. تطبيق واحد." s={SH + 4300} e={SH + 6900} hold />
      <Pop eyebrow="2026 · التطبيق" title="وصول من أي مكان." line="بسهولة — من موبايلك." s={SH + 6900} e={SH + 10000} />
      <Cap text="كل مزايدة. كل إشعار. كل دفعة. في التطبيق." s={SH + 8200} e={SH + 10000} x={260} y={975} w={1400} align="center" cls="sm" />
      <Flash t0={SH + 10000} d={80} />
      {/* 4b Egypt */}
      <Item s={B0} e={B1} x={0} y={0} w={W} h={H} dy={0} din={1} dout={400}>
        <Photo src="expo-booth.jpg" w={W} h={H} pos="50% 20%" kb={{ s: B0, e: B1, from: { s: 1.08, y: 60 }, to: { s: 1.28, y: -40 }, origin: "50% 60%" }} />
      </Item>
      <Letterbox s={B0} e={B1 + 7000} h={90} />
      <Scrim s={B0} e={B1} dout={400} />
      <Cap text="مصر. +6,500 شركة في الشبكة." s={B0 + 500} e={B1} y={840} />
      <Cap text="معرض مصر للبنية التحتية، 2026." s={B0 + 2600} e={B1} y={905} cls="sm" />
      <Item s={B0 + 4000} e={B1} x={1230} y={120} w={560} h={475} dy={60} sc0={0.8} din={600} dout={500} extra={`rotate(${lerp(14, 6, easeOut(polP)).toFixed(1)}deg) rotateY(${(polF * 90).toFixed(1)}deg)`} style={{ background: "#f4f1ea", padding: "16px 16px 54px", boxShadow: "0 30px 80px rgba(0,0,0,.6)", borderRadius: 4 }}>
        <Img src={img("office-selfie.jpg")} style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }} />
      </Item>
      <Leak t0={B1 - 600} d={1800} seed={3} />
      {/* 4b2 the people */}
      <Item s={P0} e={P2} x={0} y={0} w={W} h={H} dy={0} din={1} dout={1} style={{ background: "#060a08" }} />
      {GAL.map((n, i) => (
        <Item key={n} s={P0 + 250 + i * 330} e={P1 + 400} x={31 + i * 268} y={170 + (i % 2 ? 40 : 0)} w={250} h={417} dy={90} sc0={0.9} din={550} dout={350} ease={easeOut} extra={`rotate(${(i % 2 ? 1 : -1) * 2.5}deg)`}>
          <Photo src={n} w={250} h={417} radius={18} pos="50% 35%" />
        </Item>
      ))}
      <Cap text="الناس اللي وراه" s={P0 + 200} e={P1 + 400} y={90} cls="ey" />
      <Cap text="شركاء، ومرشدين، ومستثمرين — وفريق من 35 واحد." s={P0 + 2800} e={P1 + 400} x={260} y={720} w={1400} align="center" cls="sm" />
      <Item s={P1 + 400} e={P2} x={0} y={0} w={W} h={H} dy={0} din={500} dout={1}>
        <Photo src="team-faces-2.jpg" w={W} h={H} pos="50% 40%" kb={{ s: P1 + 400, e: P2, from: { s: 1 }, to: { s: 1.12 }, origin: "50% 40%" }} />
      </Item>
      <Scrim s={P1 + 400} e={P2} din={400} dout={1} />
      <Cap text="الفريق." s={P1 + 800} e={P2} y={860} cls="big" />
      <Flash t0={P1 + 400} d={100} />
      {/* 4c Saudi Arabia, then the mega project (sound) */}
      <Item s={C0} e={C1} x={0} y={0} w={W} h={H} dy={0} din={1} dout={1}>
        <Photo src="saudi-vest.jpg" w={W} h={H} pos="50% 35%" kb={{ s: C0, e: C1, from: { s: 1 }, to: { s: 1.3, y: 20 }, origin: "55% 45%" }} />
      </Item>
      <Scrim s={C0} e={C1} dout={1} />
      <Item s={C0 + 4000} e={C1} x={1420} y={120} w={340} dy={0} dx={-500} din={800} dout={1} ease={easeOut}>
        <Phone src="app-2026-home-live.jpg" w={340} />
      </Item>
      <Cap text="السعودية. شغالة من أول 2026." s={C0 + 400} e={C1} y={790} />
      <Cap text="+1,500 مشتري في سنة واحدة." s={C0 + 2300} e={C1} y={855} cls="sm" />
      <Cap text="«أربع أضعاف حجم السوق المصري.»" s={C0 + 4200} e={C1} y={915} cls="q" per={20} />
      <PortraitBeat slug="mega-capacity" s={CM0} e={CM1} gain={-1} push={1.06} din={300} dout={300} />
      <Item s={CM0 + 2500} e={CM1} x={1500} y={120} w={330} h={550} dy={0} dx={-140} din={600} dout={300} ease={easeOut}>
        <Photo src="gal-ksa.jpg" w={330} h={550} radius={20} pos="50% 40%" />
      </Item>
      <Cap text="ينبع، السعودية · 2026" s={CM0 + 400} e={CM1} y={130} cls="ey" per={20} />
      <Cap text="مشروع ضخم على المنصة." s={CM0 + 900} e={CM1} y={180} w={700} cls="sm" />
      <Sub ar="لازم تكون عندك القدرة الفنية والقدرة المادية علشان تقدر تشارك في المزاد ده" s={CM0 + 3300} e={CM1 - 300} />
      <Black s={CM1 - 200} e={CM1 + 150} din={120} dout={1} />
      {/* 4d the final thirty seconds */}
      <Item s={D0 - 100} e={D1} x={0} y={0} w={W} h={H} dy={0} din={1} dout={400} style={{ background: "#050807" }} />
      <Item s={D0} e={D1 + 600} x={1180} y={40} w={470} dy={40} din={500} dout={1} origin="50% 100%" extra={finP > 0 ? `perspective(1600px) translate(${(finP * 400).toFixed(1)}px,${(finP * 200).toFixed(1)}px) rotateX(${(finP * 75).toFixed(1)}deg) scale(${lerp(1, 1.6, finP).toFixed(3)})` : ""} style={finP > 0 ? { opacity: 1 - easeIn(finP) } : undefined}>
        <Phone src="app-2026-live-final30.jpg" w={470} />
      </Item>
      {cvis && (
        <div style={{ position: "absolute", right: 1180 - 16, top: 40 - 16, width: 470 + 32, height: Math.round((470 - 20) / 0.46 + 20) + 32, borderRadius: 70, border: "3px solid rgba(255,107,94,.8)", opacity: 0.2 + 0.8 * beat, transform: `scale(${(1 + 0.02 * (1 - beat)).toFixed(4)})` }} />
      )}
      <Item s={D0 + 300} e={D1} x={96} y={300} dy={20} din={400} dout={300} extra={`scale(${(1 + 0.08 * beat * (cvis ? 1 : 0)).toFixed(3)})`}>
        <div style={{ fontFamily: FONT_NUM, fontSize: 260, lineHeight: 1, fontWeight: 900, letterSpacing: "-.06em", color: "#ff6b5e", textShadow: "0 0 60px rgba(255,107,94,.45)", direction: "ltr" }}>{String(cnt).padStart(2, "0")}</div>
      </Item>
      <Item s={D0 + 500} e={D1} x={104} y={580} dy={10}>
        <div style={{ fontFamily: FONT, fontSize: 24, color: P.ink3, fontWeight: 700 }}>ثانية متبقية</div>
      </Item>
      {cvis && <div style={{ position: "absolute", inset: 0, opacity: clamp(tt / 3500) * 0.9, background: "radial-gradient(ellipse at center,rgba(0,0,0,0) 25%,rgba(0,0,0,.9) 95%)", pointerEvents: "none" }} />}
      <Cap text="مزاد لايف. آخر 30 ثانية." s={D0 + 800} e={D1} y={700} w={1000} />
      <Cap text="كل مزايدة في آخر دقيقة بتزوّد وقت." s={D0 + 2800} e={D1} y={770} w={1000} cls="sm" />
      <Cap text="محدش يقدر يخطفه في آخر لحظة." s={D0 + 4800} e={D1} y={830} w={1000} cls="big" color={P.lime} />
      {/* 4e the sellers get a home */}
      <Item s={E0 - 300} e={E1} x={210} y={100} w={1500} h={820} dy={120} sc0={0.9} din={900} dout={400} ease={easeOut}>
        <Browser src="2026-portal-dashboard.jpg" url="portal.mrkoonapp.com — بوابة البايع" w={1500} h={820} x={0} y={0} pan={{ s: E0, e: E1, from: { s: 1, y: 0 }, to: { s: 1.05, y: -90 } }} />
      </Item>
      {([["2026-portal-add-product.jpg", "البوابة — إضافة منتج"], ["2026-portal-warehouses.jpg", "البوابة — المخازن"], ["2026-portal-users-permissions.jpg", "البوابة — المستخدمين والصلاحيات"], ["2026-portal-products.jpg", "البوابة — المنتجات والمعاينات"]] as [string, string][]).map(([n, u], i) => (
        <Item key={n} s={E0 + 3600 + i * 1100} e={E1} x={420 + i * 60} y={220 + i * 50} w={1240} h={680} dy={90} dx={-60} din={600} dout={400}>
          <Browser src={n} url={u} w={1240} h={680} x={0} y={0} pan={{ s: E0 + 3600 + i * 1100, e: E1, from: { s: 1, y: 0 }, to: { s: 1.03, y: -50 } }} />
        </Item>
      ))}
      <Scrim s={E0} e={E1} din={600} dout={300} />
      <Cap text="فبراير 2026. بوابة البايع." s={E0 + 700} e={E0 + 3600} y={800} />
      <Cap text="مكتب البايع الخاص بيه." s={E0 + 1900} e={E0 + 3600} y={865} cls="sm" />
      <Scrim s={E0 + 3600} e={E1} dark din={400} dout={300} />
      {FEATS.map(([n, title, line], i) => {
        const s0 = E0 + 3600 + i * 1100, s1 = i < FEATS.length - 1 ? E0 + 3600 + (i + 1) * 1100 : E1;
        return <Pop key={n} eyebrow={`${n} من 05`} title={title} line={line} s={s0} e={s1} y={300} hold={i < FEATS.length - 1} />;
      })}
      {/* 4f the summit (sound) */}
      <Clip slug="summit-panel-b" s={F0} e={F0 + FS} gain={0} push={1.1} fh={1070} />
      <Letterbox s={F0} e={F1} h={110} />
      <Sub ar="النهارده… أكتر من ستة آلاف وخمسمية شركة" s={F0 + 600} e={F0 + 7300} />
      <Item s={F0 + FS} e={F1} x={0} y={0} w={W} h={H} dy={0} din={1} dout={1}>
        <Photo src="greenshift-signing.jpg" w={W} h={H} pos="50% 45%" kb={{ s: F0 + FS, e: F1, from: { s: 1 }, to: { s: 1.14 } }} />
      </Item>
      <Scrim s={F0 + 7000} e={F1} din={600} dout={1} />
      <Cap text="قمة GreenShift، القاهرة · أكتوبر 2026." s={F0 + 7500} e={F1} y={840} />
      <Cap text="12 شركة خضراء اتخرجت. ومركون واحدة منهم." s={F0 + 9200} e={F1} y={905} cls="sm" />
      {/* 4g home */}
      <PortraitBeat slug="office-sign" s={G0} e={G1} gain={-14} push={1} />
      <Cap text="البيت." s={G0 + 900} e={G1} x={260} y={900} w={1400} align="center" cls="big" per={80} />
      <Leak t0={G1 - 500} d={1600} green seed={5} />
      {/* 4h the numbers */}
      <BgBlur src="cat-stainless-blur.jpg" s={H0 - 200} e={H1 + 800} op={0.2} />
      {t >= H0 && (
        <div style={{ position: "absolute", inset: 0, opacity: 0.08 * win(t, H0, H1 + 800, 900, 500) }}>
          {GRID.map((n, i) => (
            <Phone key={i} src={n} w={200} h={430} sm x={262 + (i % 6) * 240} y={80 + Math.floor(i / 6) * 470} />
          ))}
        </div>
      )}
      <Hero n={20000} pre="~" unit="طن" x={96} y={200} s={H0 + 200} e={H1 + 800} />
      <Sentence html="حوالي 20,000 طن في 2026 — <b>35 شركة بتبيع، بدل 15</b>." x={96} y={540} w={1700} s={H0 + 1700} e={H1 + 800} />
      <Board title="منذ الإطلاق · نهاية 2026" rows={["~9.3K مشتري", "~2.1K بايع", "~1.5K منتج", "~820 مزاد اتعمل", "~8.7K دفعة اتصرفت", "~43K طن", "35 شركة بتبيع", "~290 مزاد اتباع", "≈ 5,500 عربية اتشالت من الشارع", ["دولتين · مصر والسعودية", true]]} x={96} y={680} s={H0 + 2400} e={H1 + 800} step={120} />
    </AbsoluteFill>
  );
};
