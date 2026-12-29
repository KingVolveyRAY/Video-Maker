import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { IntroAndMemoryRoom } from "./components/IntroAndMemoryRoom";
import { BeatMontage } from "./components/BeatMontage";
import { IntroTitleOverlay, ThankYouOverlay } from "./components/TitleOverlays";

export const Recap2026Composition: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#000000" }}>
      <Audio src={staticFile("recap-audio.mp3")} volume={1} />
      <IntroAndMemoryRoom />
      <BeatMontage />
      <IntroTitleOverlay />
      <ThankYouOverlay />
    </AbsoluteFill>
  );
};
