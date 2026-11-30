import React from "react";
import { CineVideo } from "../cine/CineVideo";
import * as C from "../characters/cast";
import { PIPE_SHOTS } from "./shots";
import subs from "./subs.json";
import mouth from "./mouth.json";
import visemes from "./visemes.json";

// Pipeline test composition: the standard settings for every new video (ink, parallax 1.45, brand subtitles).
const cast = { kannan: C.KANNAN, meena: C.MEENA };
export const PipeTest: React.FC = () => <CineVideo shots={PIPE_SHOTS} subs={subs} voice={{ mouth, visemes }} voiceFile="pipetest-voice.wav" bed="pipetest-bed.wav" cast={cast} parallax={1.45} ink subtitles subStyle="brand" />;
