import React from "react";
import { CineVideo } from "../cine/CineVideo";
import * as C from "../characters/cast";
import { TEA3_SHOTS } from "./shots";
import subs from "./subs.json";
import mouth from "./mouth.json";
import visemes from "./visemes.json";

const cast = {
  m: C.MURUGESAN, m2: C.MURUGESAN, m3: C.MURUGESAN, selvam: C.SELVAM, owner: C.RAJA_OWNER, helper: C.HELPER, helper2: C.HELPER2, landlord: C.LANDLORD,
  c1: C.CUSTOMER1, c2: C.CUSTOMER2, c3: C.CUSTOMER3, viewer: C.RAVI, karthik: C.KARTHIK, priya: C.PRIYA, auto1: C.AUTO_DRIVER, auto2: C.AUTO_FRIEND1, auto3: C.AUTO_FRIEND2, clerk: C.CLERK,
};
export const TEA3_PARALLAX = 1.45;
export const Tea3Story: React.FC = () => <CineVideo shots={TEA3_SHOTS} subs={subs} voice={{ mouth, visemes }} voiceFile="tea3-voice.wav" bed="tea3-bed.wav" cast={cast} parallax={TEA3_PARALLAX} />;
