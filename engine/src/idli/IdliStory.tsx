import React from "react";
import { CineVideo } from "../cine/CineVideo";
import * as C from "../characters/cast";
import { IDLI_SHOTS } from "./shots";
import subs from "./subs.json";
import mouth from "./mouth.json";
import visemes from "./visemes.json";

const cast = {
  selvi: C.SELVI, banu: C.BANU, raja: C.RAJA_AUTO, kannan: C.KANNAN, kavitha: C.KAVITHA, ponni: C.PONNI, kid: C.KID_BOY, priya: C.PRIYA,
  landlord: C.LANDLORD, meena: C.MEENA, c3: C.CUSTOMER3, nb: C.SELVAM_WIFE, c1: C.CUSTOMER1, clerk: C.CLERK, w1: C.WORKER1, w2: C.WORKER2,
};
export const IDLI_PARALLAX = 1.45;
export const IdliStory: React.FC = () => <CineVideo shots={IDLI_SHOTS} subs={subs} voice={{ mouth, visemes }} voiceFile="idli-voice.wav" bed="idli-bed.wav" cast={cast} parallax={IDLI_PARALLAX} ink />;
