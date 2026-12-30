// Today (26 s): the new website, then the outro.
import React from "react";
import { AbsoluteFill, Img } from "remotion";
import { Browser, Cap, Credit, Item, Leak, Logo, Phone, Scrim, img } from "../ui";
import { clamp, easeIn, easeInOut, lerp, useT } from "../lib";

export const Today: React.FC = () => {
  const t = useT();
  const A0 = 0, A1 = 16000, B0 = 16000, B1 = 26000;
  const wi = clamp(30 + Math.floor(((t - A0) * 37.5) / 1000), 30, 455);
  const tilt = easeInOut(clamp((t - 11500) / 1200)), out = easeIn(clamp((t - A1 + 900) / 900));
  return (
    <AbsoluteFill>
      {t < 500 && <AbsoluteFill style={{ background: "#fff", opacity: 1 - clamp(t / 500), zIndex: 60 }} />}
      {t < A1 && (
        <div style={{ position: "absolute", right: 260, top: 50, width: 1400, height: 944, opacity: 1 - out, transformOrigin: "50% 50%", transform: `perspective(2200px) translate(${(tilt * 330).toFixed(1)}px,${(tilt * 20).toFixed(1)}px) rotateY(${(-tilt * 16).toFixed(1)}deg) scale(${(lerp(1, 0.78, tilt) * lerp(1, 0.6, out)).toFixed(3)})` }}>
          <Browser src="" url="mrkoonapp.com" w={1400} h={944} x={0} y={0}>
            <Img src={img(`web-scroll/f${String(wi).padStart(4, "0")}.jpg`)} style={{ position: "absolute", left: 0, top: 0, width: "100%" }} />
          </Browser>
        </div>
      )}
      {([["app-2026-live-final30.jpg", 1290, 150, 300], ["app-2026-home.jpg", 1560, 110, 320], ["app-2026-product.jpg", 1430, 420, 280]] as [string, number, number, number][]).map(([n, x, y, w], i) => (
        <Item key={n} s={12000 + i * 350} e={A1} x={x} y={y} w={w} dy={500} din={900} dout={800} ease={easeInOut} dyo={-200}>
          <Phone src={n} w={w} />
        </Item>
      ))}
      <Scrim s={A0} e={A1} din={600} dout={500} />
      <Cap text="النهارده. موقع جديد للشركات والتجار." s={A0 + 1500} e={A1} y={850} />
      <Cap text="مصر · السعودية · عربي وإنجليزي." s={A0 + 5000} e={A1} y={915} cls="sm" />
      <Cap text="mrkoonapp.com" s={A0 + 9000} e={A1} y={975} cls="ey" per={40} />
      {/* outro */}
      <Item s={B0} e={B1} x={560} y={60} w={800} h={800} dy={0} sc0={0.7} din={1800} dout={900} style={{ borderRadius: "50%", background: "radial-gradient(circle,rgba(74,185,105,.28),rgba(74,185,105,0) 65%)" }} />
      <Item s={B0 + 500} e={B1} x={560} y={300} w={800} h={200} dy={0} sc0={0.94} din={1200} dout={900}>
        <Logo kind="word" x={0} y={0} w={800} h={200} />
      </Item>
      <Cap text="بنحوّل الخردة ديجيتال، من الأول للآخر." s={B0 + 1800} e={B1} x={260} y={560} w={1400} align="center" cls="big" per={34} />
      <Cap text="mrkoonapp.com · مصر · السعودية" s={B0 + 3600} e={B1} x={260} y={680} w={1400} align="center" cls="ey" per={24} />
      <Credit text="صور: شارك تانك مصر / CBC · فوربس الشرق الأوسط · A Ventures" s={B0 + 5000} e={B0 + 9000} x={260} y={980} w={1400} center />
      <Leak t0={B0 + 900} d={2600} green seed={8} />
    </AbsoluteFill>
  );
};
