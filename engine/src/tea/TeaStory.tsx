import React from "react";
import { StoryVideo } from "../story/StoryVideo";
import { MURUGESAN, HELPER, CUSTOMER1, CUSTOMER2, CUSTOMER3 } from "../characters/cast";
import { TEA_SHOTS } from "./shots";
import subs from "./subs.json";
import mouth from "./mouth.json";

// Video 2: ₹10 tea math
export const TeaStory: React.FC = () => (
  <StoryVideo shots={TEA_SHOTS} subs={subs} mouth={mouth} voice="tea-voice.wav" bed="tea-bed.wav"
    cast={{ murugesan: MURUGESAN, helper: HELPER, cust1: CUSTOMER1, cust2: CUSTOMER2, cust3: CUSTOMER3 }} />
);
