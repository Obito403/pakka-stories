import React, { useState } from "react";
import { continueRender, delayRender, staticFile } from "remotion";
import { CineVideo } from "../cine/CineVideo";
import { registerTextW } from "../cine/gfx3";
import * as C from "../characters/cast";
import { SAM2_SHOTS } from "./shots";
import subs from "./subs.json";
import mouth from "./mouth.json";
import visemes from "./visemes.json";
import textw from "./textw.json";

registerTextW(textw as Record<string, number>);
const cast = {
  sam: C.SAM, host: C.CUSTOMER2, ankita: C.ANKITA, harshita: C.HARSHITA, prav: C.PRAVISHTA, inv: C.INVESTOR, inv2: C.LANDLORD, agent: C.KARTHIK,
  tw: C.TEA_WORKER, towner: C.TEA_OWNER, helper: C.HELPER2, shop: C.SHOPKEEPER, tailor: C.TAILOR, doc: C.DOCTOR, you: C.RAVI,
  c1: C.MEENA, c2: C.CUSTOMER1, c3: C.PRIYA, crew: C.WORKER1, crew2: C.WORKER2, fan1: C.FRIEND1, fan2: C.FRIEND2, fan3: C.KID_BOY,
  office: C.KAVITHA, packer: C.HELPER, worker: C.WORKER1, worker2: C.WORKER2,
};
// Photo shots use SVG <image>, which Remotion does not wait for: hold the first frame until every photo has loaded
const PHOTOS = [...new Set(SAM2_SHOTS.map((s) => (s.set as { src?: string }).src).filter(Boolean) as string[])];
export const Sam2Story: React.FC = () => {
  const [handle] = useState(() => (PHOTOS.length ? delayRender("loading photos") : null));
  useState(() => {
    if (handle === null) return;
    Promise.all(PHOTOS.map((p) => new Promise<void>((ok) => { const im = new Image(); im.onload = () => ok(); im.onerror = () => ok(); im.src = staticFile(p); }))).then(() => continueRender(handle));
  });
  return <CineVideo shots={SAM2_SHOTS} subs={subs} voice={{ mouth, visemes }} voiceFile="sam2-voice.wav" bed="sam2-bed.wav" cast={cast} parallax={1.45} ink subtitles subStyle="line" />;
};
