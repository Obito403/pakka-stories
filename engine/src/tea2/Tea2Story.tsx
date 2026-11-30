import React from "react";
import { StoryVideo } from "../story/StoryVideo";
import { MURUGESAN, HELPER, CUSTOMER1, CUSTOMER2, CUSTOMER3 } from "../characters/cast";
import { TEA2_SHOTS } from "./shots";
import subs from "./subs.json";
import mouth from "./mouth.json";

// Video 2 (take 2): ₹15 tea math, visual-first
export const Tea2Story: React.FC = () => (
  <StoryVideo shots={TEA2_SHOTS} subs={subs} mouth={mouth} voice="tea2-voice.wav" bed="tea2-bed.wav"
    cast={{ murugesan: MURUGESAN, helper: HELPER, cust1: CUSTOMER1, cust2: CUSTOMER2, cust3: CUSTOMER3 }} />
);
