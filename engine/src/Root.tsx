import { Composition } from "remotion";
import { Scene } from "./Scene";
import { Style1Test } from "./Style1Test";
import { MoneyStory } from "./story/MoneyStory";
import { TeaStory } from "./tea/TeaStory";
import { Tea2Story } from "./tea2/Tea2Story";
import { CineTest } from "./cine/test/CineTest";
import { Bake3D } from "./cine/Bake3D";
import { Tea3Story } from "./tea3/Tea3Story";
import { IdliStory } from "./idli/IdliStory";
import { PipeTest } from "./pipetest/PipeTest";
import { HealthStory } from "./health/HealthStory";
import { Sam2Story } from "./sam2/Sam2Story";
import { ShellStory } from "./shell/ShellStory";
import { UpiStory } from "./upi/UpiStory";

export const RemotionRoot: React.FC = () => (
  <>
  <Composition
    id="Scene"
    component={Scene}
    durationInFrames={150}
    fps={30}
    width={1920}
    height={1080}
  />
  <Composition id="UpiStory" component={UpiStory} durationInFrames={2976} fps={30} width={1920} height={1080} />
  <Composition id="ShellStory" component={ShellStory} durationInFrames={17400} fps={30} width={1920} height={1080} />
  <Composition id="Sam2Story" component={Sam2Story} durationInFrames={37598} fps={30} width={1920} height={1080} />
  <Composition id="HealthStory" component={HealthStory} durationInFrames={19301} fps={30} width={1920} height={1080} />
  <Composition id="PipeTest" component={PipeTest} durationInFrames={1232} fps={30} width={1920} height={1080} />
  <Composition id="Style1Test" component={Style1Test} durationInFrames={240} fps={30} width={1920} height={1080} />
  <Composition id="MoneyStory" component={MoneyStory} durationInFrames={16488} fps={30} width={1920} height={1080} />
  <Composition id="TeaStory" component={TeaStory} durationInFrames={17606} fps={30} width={1920} height={1080} />
  <Composition id="Tea2Story" component={Tea2Story} durationInFrames={18004} fps={30} width={1920} height={1080} />
  <Composition id="CineTest" component={CineTest} durationInFrames={1140} fps={30} width={1920} height={1080} />
  <Composition id="Tea3Story" component={Tea3Story} durationInFrames={16620} fps={30} width={1920} height={1080} />
  <Composition id="IdliStory" component={IdliStory} durationInFrames={14424} fps={30} width={1920} height={1080} />
  <Composition id="Bake3DHi" component={Bake3D} durationInFrames={48} fps={30} width={840} height={840} defaultProps={{ model: "coin" }} />
  <Composition id="Bake3D" component={Bake3D} durationInFrames={48} fps={30} width={420} height={420} defaultProps={{ model: "coin" }} />
  </>
);
