import React from "react";
import { CineVideo } from "../cine/CineVideo";
import { registerTextW } from "../cine/gfx3";
import * as C from "../characters/cast";
import { HEALTH_SHOTS } from "./shots";
import subs from "./subs.json";
import mouth from "./mouth.json";
import visemes from "./visemes.json";
import textw from "./textw.json";

registerTextW(textw as Record<string, number>); // real text widths: text fits its boxes, subtitles break into exact single lines

const cast = {
  sundaram: C.SUNDARAM, kamala: C.KAMALA, karthik: C.KARTHIK, divya: C.DIVYA, tanaka: C.TANAKA, jp2: C.JP_ELDER, doctor: C.DOCTOR,
  trainer: C.TRAINER, nm: C.NEIGHBOUR_M, nf: C.NEIGHBOUR_F, surveyor: C.CLERK,
};
export const HealthStory: React.FC = () => <CineVideo shots={HEALTH_SHOTS} subs={subs} voice={{ mouth, visemes }} voiceFile="health-voice.wav" bed="health-bed.wav" cast={cast} parallax={1.45} ink subtitles subStyle="line" />;
