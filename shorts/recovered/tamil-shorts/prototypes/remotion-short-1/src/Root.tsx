// @ts-nocheck
import React from "react";
import { Composition } from "remotion";
import { Short } from "./Short";
export const RemotionRoot = () => (
  <>
    <Composition id="Short1" component={Short} durationInFrames={1231} fps={30} width={1080} height={1920} />
    <Composition id="Bench10" component={Short} durationInFrames={300} fps={30} width={1080} height={1920} />
  </>
);
