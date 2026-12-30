import { Composition } from "remotion";
import { Film, TOTAL_FRAMES } from "./Film";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition id="MrkoonEvolution" component={Film} durationInFrames={TOTAL_FRAMES} fps={30} width={1920} height={1080} />
    </>
  );
};
