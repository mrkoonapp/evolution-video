// 2027 → (54.1 s): from an auction to a scrap-management ERP — the definition on stage, one button, the modules,
// new year new shape, the mirror returns.
import React from "react";
import { AbsoluteFill, Img } from "remotion";
import { Browser, Cap, Divider, Flash, Item, Leak, Logo, Phone, Photo, PortraitBeat, Scrim, Stamp, Sub, Tint, img, FONT, FONT_NUM } from "../ui";
import { clamp, easeIn, easeInOut, easeOut, lerp, palette as P, prog, sn, useT, win, W, H } from "../lib";

const MODS = ["عرض المنتج", "تعرّف بالذكاء الاصطناعي", "محرك التسعير", "معاينات لايف", "مكالمات داخل التطبيق", "مزايدة لايف", "إشعارات أوتوماتيك", "تحكم من الداشبورد", "تتبع ذكي", "شاحنات وأوزان", "دفعات آمنة", "شهادات CO₂", "تقارير مفيدة", "الفريق والأدوار"];

export const Y2027: React.FC = () => {
  const t = useT();
  const A0 = 3600, A1 = 8000;
  const SH4 = 8100, W0 = 8000, W1 = 16100;
  const B0 = 8000 + SH4, B1 = 16000 + SH4;
  const C0 = 16000 + SH4, C1 = 30000 + SH4;
  const D0 = 30000 + SH4, D1 = 38000 + SH4;
  const E0 = 38000 + SH4, E1 = 46000 + SH4;
  // 6a phone float
  const phP = clamp((t - A0 + 400) / 1000);
  // 6b admin + button
  const adP = easeInOut(clamp((t - B0) / (B1 - B0)));
  const btt = t - B0 - 900, beat = btt < 0 ? 0 : (btt % 1400) / 1400, rvis = btt >= 0 && t < B1;
  const burst = easeIn(clamp((t - B1 + 500) / 500));
  // 6c ring of modules
  const cx = 960, cy = 505, rx = 720, ry = 400;
  const rot = ((t - C0) / 1000) * 0.05, flat = easeInOut(clamp((t - C1 + 900) / 900));
  // 6d website pane
  const wi = clamp(150 + Math.floor(((t - D0 - 2200) * 15) / 1000), 150, 260);
  const wp = easeOut(clamp((t - D0 - 2200) / 700)), wout = easeIn(clamp((t - D1 + 400) / 400));
  // 6e mirror
  const mp = easeInOut(clamp((t - E0 - 3500) / 2500)), dvx = lerp(960, 1821, mp);
  return (
    <AbsoluteFill>
      <Tint />
      <Stamp year="2027+" s={0} e={3600} green line="2027 وبعدها · <b>من مزاد لنظام ERP لإدارة الخردة</b>" biz="مش بس المكان اللي الخردة بتتباع فيه — ده المكان اللي كل بايع بيدير فيه دورة الخردة كلها، والذكاء الاصطناعي في كل خطوة." />
      {/* 6a what everyone knows */}
      <Item s={A0 - 400} e={A1 + 300} x={810} y={230} w={300} dy={40} din={900} dout={300} extra={`perspective(1400px) rotateY(${(sn(t, 0.12) * 22).toFixed(1)}deg) scale(${lerp(0.8, 1, phP).toFixed(3)})`}>
        <Phone src="app-2026-live-final30.jpg" w={300} />
      </Item>
      <Cap text="الكل يعرف مركون كمزاد." s={A0 + 300} e={A1} x={260} y={900} w={1400} align="center" />
      <Cap text="دي كانت أول خطوة بس." s={A0 + 2500} e={A1} x={260} y={965} w={1400} align="center" cls="sm" color={P.lime} />
      <Leak t0={A1 - 300} d={1400} green seed={7} />
      <Flash t0={A1} d={60} />
      {/* 6a2 the definition, spoken on stage (sound) */}
      <PortraitBeat slug="what-is-mrkoon" s={W0} e={W1} gain={-1} push={1.06} din={200} dout={300} />
      <Cap text="غرفة الشرقية، السعودية · 2026" s={W0 + 400} e={W1} y={130} cls="ey" per={20} />
      <Sub ar="ومن هنا عملنا مركون — end-to-end سكراب مانجمنت بلاتفورم" s={W0 + 100} e={W0 + 5100} />
      <Sub ar="عندنا فول داشبورد للسيلر، اللي هو صاحب المصنع" s={W0 + 5100} e={W1 - 200} />
      <Flash t0={W1} d={60} />
      {/* 6b one button */}
      <Item s={B0} e={B1} x={160} y={90} w={1600} h={900} dy={0} din={300} dout={400} extra={`perspective(2000px) rotateX(${lerp(14, 6, adP).toFixed(1)}deg) scale(${lerp(0.82, 0.98, adP).toFixed(3)})`}>
        <Browser src="2026-admin-home-new.jpg" url="admin.mrkoonapp.com — home" w={1600} h={900} x={0} y={0} imgStyle={{ filter: "blur(3px) brightness(.7)", transform: `translateY(${(-adP * 100).toFixed(1)}px)` }} />
      </Item>
      {rvis && <div style={{ position: "absolute", right: 850, top: 430, width: 220, height: 220, borderRadius: "50%", border: "3px solid rgba(74,185,105,.8)", opacity: 1 - beat, transform: `scale(${(1 + beat * 1.4).toFixed(3)})` }} />}
      <Item s={B0 + 900} e={B1} x={850} y={430} w={220} h={220} dy={0} sc0={0.5} din={700} dout={300} extra={`scale(${(1 + 0.05 * Math.pow(1 - beat, 3) + burst * 9).toFixed(2)})`} style={{ opacity: 1 - burst, borderRadius: "50%", background: "radial-gradient(circle at 40% 35%,#7fe29a,#4ab969 55%,#2f7d4a)", boxShadow: "0 0 80px rgba(74,185,105,.6),0 20px 60px rgba(0,0,0,.6)", display: "grid", placeItems: "center", fontFamily: FONT, fontSize: 30, fontWeight: 800, color: "#06110a" }}>
        ابدأ
      </Item>
      <Cap text="زرار واحد بيبدأها." s={B0 + 1600} e={B1} x={260} y={900} w={1400} align="center" />
      <Cap text="والسيستم بيكمّل كل خطوة." s={B0 + 4200} e={B1} x={260} y={965} w={1400} align="center" cls="sm" />
      {/* 6c the modules: words only, the full cycle */}
      <Item s={C0 + 200} e={C1} x={960 - 70} y={520 - 45} w={140} h={90} dy={0} sc0={0.6} din={800} dout={1}>
        <Logo kind="mark" x={0} y={0} w={140} h={90} />
      </Item>
      {t >= C0 &&
        t < C1 &&
        MODS.map((lab, i) => {
          const a = -Math.PI / 2 + i * ((Math.PI * 2) / MODS.length) + rot, rr = i % 2 ? 0.64 : 1;
          const x = cx + Math.cos(a) * rx * rr * (1 - flat * 0.6), y = cy + Math.sin(a) * ry * rr * (1 - flat);
          const len = Math.hypot(x - cx, y - cy) - 40, p = prog(t, C0 + 500 + i * 850, 600);
          const cs = C0 + 600 + i * 850;
          const ci = easeOut(clamp((t - cs) / 600)), co = easeIn(clamp((C1 - t) / 400));
          return (
            <React.Fragment key={i}>
              <div style={{ position: "absolute", left: cx, top: cy, height: 2, width: Math.max(0, len * p), background: "linear-gradient(90deg,rgba(74,185,105,.7),rgba(74,185,105,.05))", transformOrigin: "0 50%", transform: `rotate(${Math.atan2(y - cy, x - cx)}rad)`, opacity: p * clamp((C1 - 400 - t) / 400) * (1 - flat) }} />
              {t >= cs && (
                <div dir="rtl" style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${lerp(0.5, 1, ci).toFixed(3)})`, opacity: ci * co, whiteSpace: "nowrap", padding: "14px 28px", borderRadius: 999, border: "1px solid rgba(74,185,105,.55)", background: "rgba(10,18,14,.92)", boxShadow: "0 16px 50px rgba(0,0,0,.55),0 0 0 1px rgba(74,185,105,.15) inset", fontFamily: FONT, fontSize: 33, fontWeight: 800, color: "#fff" }}>
                  <span style={{ color: P.green, fontSize: 20, fontWeight: 700, marginInlineEnd: 16, verticalAlign: "middle", fontFamily: FONT_NUM }}>{String(i + 1).padStart(2, "0")}</span>
                  {lab}
                </div>
              )}
            </React.Fragment>
          );
        })}
      {["من أول صورة لآخر دفعة.", "اعرض. سعّر. عاين. اتصل. زايد.", "بلّغ الكل. تابع. وزن. ادفع. طلّع تقرير.", "الدورة كاملة. منصة واحدة."].map((s, i) => (
        <Cap key={i} text={s} s={C0 + 1200 + i * 3000} e={i === 3 ? C1 : C0 + 1200 + (i + 1) * 3000} x={260} y={960} w={1400} align="center" cls={i === 3 ? "" : "sm"} per={30} />
      ))}
      {/* 6d new year, new shape: it starts with our own website */}
      <Cap text="سنة جديدة. شكل جديد." s={D0 + 200} e={D0 + 2200} x={260} y={430} w={1400} align="center" cls="big" per={40} />
      <Cap text="بيزنس متكامل." s={D0 + 1300} e={D0 + 2200} x={260} y={520} w={1400} align="center" cls="big" color={P.lime} per={40} />
      {t >= D0 + 2200 && t < D1 && (
        <div style={{ position: "absolute", right: 210, top: 60, width: 1500, height: 1008, opacity: wp * (1 - wout), transformOrigin: "50% 50%", transform: `perspective(2000px) translateY(${((1 - wp) * 140).toFixed(1)}px) rotateX(${((1 - wp) * 18).toFixed(1)}deg) scale(${lerp(1.35, 1, wp).toFixed(3)})`, borderRadius: 22, boxShadow: `0 0 ${Math.round(120 * wp)}px rgba(74,185,105,${(0.45 * wp).toFixed(2)})` }}>
          <Browser src="" url="mrkoonapp.com — تابع رحلة كل طن" w={1500} h={1008} x={0} y={0}>
            <Img src={img(`web-scroll/f${String(wi).padStart(4, "0")}.jpg`)} style={{ position: "absolute", left: 0, top: 0, width: "100%" }} />
          </Browser>
        </div>
      )}
      {t >= D0 + 2200 && t < D0 + 2600 && <AbsoluteFill style={{ background: "#fff", opacity: 1 - (t - D0 - 2200) / 400, zIndex: 60 }} />}
      <Scrim s={D0 + 3200} e={D1} din={600} dout={300} h={300} />
      <Cap text="بيبدأ من موقعنا." s={D0 + 3400} e={D1} y={880} cls="big" />
      <Cap text="من باب المخزن لميزان المدوّر. كل طن، ديجيتال." s={D0 + 5200} e={D1} y={965} cls="sm" color={P.lime} />
      {/* 6e the mirror returns */}
      {t >= E0 && t < E1 && (
        <>
          <div style={{ position: "absolute", right: 0, top: 0, width: W - dvx, height: H, overflow: "hidden", opacity: easeOut(clamp((t - E0) / 500)) }}>
            <Photo src="sharktank-02.jpg" w={960} h={H} filter="grayscale(1) contrast(1.1) brightness(.5)" kb={{ s: E0, e: E1, from: { s: 1.1 }, to: { s: 1.2 }, origin: "50% 40%" }} style={{ position: "absolute", right: 0, top: 0 }} />
          </div>
          <div style={{ position: "absolute", left: 0, top: 0, width: dvx, height: H, background: "linear-gradient(180deg,#0e2418,#0b0f0e)", opacity: easeOut(clamp((t - E0) / 500)) }} />
          <Divider left={dvx} opacity={win(t, E0, E1, 400, 1)} />
        </>
      )}
      <Cap text="2024 · وسيط مزادات أونلاين للخردة والفائض." s={E0 + 600} e={E0 + 3800} y={140} w={800} cls="sm" />
      <Cap text="2027 وبعدها · نظام ERP متكامل لإدارة الخردة لكل بايع وكل مشتري." s={E0 + 3800} e={E1} x={200} y={400} w={1500} cls="big" per={30} />
      <Cap text="طموح. لسه عمداً مش محدد بالتفصيل. وبيتبني فعلاً." s={E0 + 6000} e={E1} x={200} y={560} w={1500} cls="sm" color={P.lime} />
      {t >= E1 - 500 && <AbsoluteFill style={{ background: "#fff", opacity: easeIn(clamp((t - E1 + 500) / 500)), zIndex: 60 }} />}
    </AbsoluteFill>
  );
};
