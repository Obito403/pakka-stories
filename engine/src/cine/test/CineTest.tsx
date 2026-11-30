import React from "react";
import { CineVideo } from "../CineVideo";
import { MURUGESAN, HELPER, CUSTOMER1, CUSTOMER2, CUSTOMER3 } from "../../characters/cast";
import { CINE_TEST } from "./shots";
import mouth from "../../tea2/mouth.json"; // read-only: borrows existing voice data purely to test lip-sync
import visemes from "./visemes.json";

export const CineTest: React.FC = () => (
  <CineVideo shots={CINE_TEST} voice={{ mouth, visemes }} voiceFile="tea2-voice.wav"
    cast={{ murugesan: MURUGESAN, helper: HELPER, cust1: CUSTOMER1, cust2: CUSTOMER2, cust3: CUSTOMER3 }} />
);
