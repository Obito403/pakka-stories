import React from "react";
import { CineVideo } from "../cine/CineVideo";
import { registerTextW } from "../cine/gfx3";
import * as C from "../characters/cast";
import { SHELL_SHOTS } from "./shots";
import subs from "./subs.json";
import mouth from "./mouth.json";
import visemes from "./visemes.json";
import textw from "./textw.json";

registerTextW(textw as Record<string, number>);
const cast = {
  you: C.RAVI, col: C.COLLECTOR, maker: C.CRAFT_MAKER, miller: C.MILLER, kman: C.KILN_MAN, mgr: C.CARBON_MGR, kshop: C.SHOPKEEPER,
  towner: C.TEA_OWNER, tw: C.TEA_WORKER, cust: C.MEENA, p1: C.INVESTOR, p2: C.AUTO_FRIEND2, p3: C.KAVITHA,
};
export const ShellStory: React.FC = () => <CineVideo shots={SHELL_SHOTS} subs={subs} voice={{ mouth, visemes }} voiceFile="shell-voice.wav" bed="shell-bed.wav" cast={cast} parallax={1.45} ink subtitles subStyle="line" />;
