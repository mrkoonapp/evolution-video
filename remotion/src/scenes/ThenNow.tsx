// Then / Now (10 s): the 2024 definition against the 2027 one.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Cap, DefCard, Divider, Flash, Leak, Letterbox, Photo } from "../ui";
import { clamp, easeInOut, useT, H } from "../lib";

export const ThenNow: React.FC = () => {
  const t = useT();
  const dvx = 960 - 40 * easeInOut(clamp((t - 5000) / 1500)) - 1.5;
  return (
    <AbsoluteFill>
      <Flash t0={0} d={90} />
      {/* 2024 on the right (reading side), 2027 on the left */}
      <Photo src="sharktank-02.jpg" w={960} h={H} x={0} y={0} filter="grayscale(1) contrast(1.1) brightness(.55)" kb={{ s: 0, e: 10000, from: { s: 1.05 }, to: { s: 1.2 }, origin: "50% 40%" }} />
      <Photo src="web-scroll/f0040.jpg" w={960} h={H} x={960} y={0} pos="50% 0" style={{ opacity: 0.3 }} kb={{ s: 0, e: 10000, from: { s: 1 }, to: { s: 1.08 } }} />
      <Divider left={dvx} opacity={clamp(t / 400)} />
      <Letterbox s={0} e={10000} h={70} />
      <DefCard x={100} y={300} s={400} e={10400} />
      <Cap text="2024 · زمان" s={700} e={10000} x={144} y={340} cls="ey" per={30} />
      <Cap text={"وسيط مزادات أونلاين\nللخردة والمواد الفائضة."} s={1300} e={10000} x={144} y={390} w={700} per={30} />
      <DefCard x={1060} y={300} s={4800} e={10400} />
      <Cap text="2027 · دلوقتي" s={5000} e={10000} x={1104} y={340} cls="ey" per={30} />
      <Cap text={"نظام ERP متكامل لإدارة الخردة\nلكل بايع وكل مشتري."} s={5600} e={10000} x={1104} y={390} w={700} per={30} />
      <Cap text="دي حكاية إزاي الأولى بقت التانية." s={8000} e={10000} x={260} y={880} w={1400} align="center" cls="sm" per={22} />
      <Leak t0={9100} d={1600} seed={4} />
    </AbsoluteFill>
  );
};
