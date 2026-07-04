import { Composition } from 'remotion';
import { Scene1Title } from './Scene1Title';
import { Scene2Naive } from './Scene2Naive';
import { Scene3Resilient } from './Scene3Resilient';
import { Scene4Metrics } from './Scene4Metrics';
import { FullVideo } from './FullVideo';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Scene1Title"
        component={Scene1Title}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Scene2Naive"
        component={Scene2Naive}
        durationInFrames={240}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Scene3Resilient"
        component={Scene3Resilient}
        durationInFrames={280}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Scene4Metrics"
        component={Scene4Metrics}
        durationInFrames={180}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="FullVideo"
        component={FullVideo}
        durationInFrames={850}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
