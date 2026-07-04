import { Sequence } from 'remotion';
import { Scene1Title } from './Scene1Title';
import { Scene2Naive } from './Scene2Naive';
import { Scene3Resilient } from './Scene3Resilient';
import { Scene4Metrics } from './Scene4Metrics';

export const FullVideo: React.FC = () => {
  return (
    <>
      <Sequence from={0} durationInFrames={150} name="Scene1-Title">
        <Scene1Title />
      </Sequence>
      <Sequence from={150} durationInFrames={240} name="Scene2-Naive">
        <Scene2Naive />
      </Sequence>
      <Sequence from={390} durationInFrames={280} name="Scene3-Resilient">
        <Scene3Resilient />
      </Sequence>
      <Sequence from={670} durationInFrames={180} name="Scene4-Metrics">
        <Scene4Metrics />
      </Sequence>
    </>
  );
};
