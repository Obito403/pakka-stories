import React from "react";
import { CineVideo } from "../cine/CineVideo";
import { registerTextW } from "../cine/gfx3";
import * as C from "../characters/cast";
import { UPI_SHOTS } from "./shots";
import subs from "./subs.json";
import mouth from "./mouth.json";
import visemes from "./visemes.json";
import textw from "./textw.json";

registerTextW(textw as Record<string, number>); // real text widths: text fits its boxes, subtitles break into exact single lines

// One look per person for the whole video; nobody shares a design.
const cast = {
  vijay: C.VIJAY, owner: C.TEA_OWNER, nb: C.WORKER1, pb1: C.NEIGHBOUR_F, pb2: C.AUTO_DRIVER, att: C.HELPER2,
  keeper: C.SHOPKEEPER, cust: C.MEENA, q1: C.CUSTOMER1, q2: C.CUSTOMER2, q3: C.CUSTOMER3, q4: C.KAVITHA,
};
export const UpiStory: React.FC = () => <CineVideo shots={UPI_SHOTS} subs={subs} voice={{ mouth, visemes }} voiceFile="upi-voice.wav" bed="upi-bed.wav" cast={cast} parallax={1.45} ink subtitles subStyle="line" />;
