import React from "react";
import { StoryVideo } from "./StoryVideo";
import { MUTHU, SELVAM, SELVAM_WIFE, FRIEND1, FRIEND2 } from "../characters/cast";
import { SHOTS } from "./shots";
import subs from "./subs.json";
import mouth from "./mouth.json";

// Video 1: "5 Saving Habits" money story
export const MoneyStory: React.FC = () => (
  <StoryVideo shots={SHOTS} subs={subs} mouth={mouth} voice="voice.wav" bed="bed.wav"
    cast={{ muthu: MUTHU, selvam: SELVAM, wife: SELVAM_WIFE, friend1: FRIEND1, friend2: FRIEND2 }} />
);
