import React from "react";
import {
  type TransitionPresentation,
  type TransitionPresentationComponentProps,
} from "@remotion/transitions";
import { AbsoluteFill, Easing, interpolate } from "remotion";

type WhipProps = {
  readonly direction: "up" | "down" | "left";
  readonly flashColor?: string;
};

const WhipTransitionComponent: React.FC<
  TransitionPresentationComponentProps<WhipProps>
> = ({ children, presentationDirection, presentationProgress, passedProps }) => {
  const { direction, flashColor } = passedProps;
  const eased = Easing.bezier(0.76, 0, 0.24, 1)(presentationProgress);

  // Peak motion blur right at midpoint of the 60fps whip
  const blurPeak = Math.sin(presentationProgress * Math.PI);
  const blurPx = blurPeak * 18;

  const isEntering = presentationDirection === "entering";
  let tx = 0;
  let ty = 0;
  if (direction === "up") {
    ty = isEntering ? (1 - eased) * 100 : -eased * 100;
  } else if (direction === "down") {
    ty = isEntering ? -(1 - eased) * 100 : eased * 100;
  } else {
    tx = isEntering ? (1 - eased) * 100 : -eased * 100;
  }

  const scale = isEntering
    ? interpolate(eased, [0, 1], [1.08, 1])
    : interpolate(eased, [0, 1], [1, 0.94]);

  return (
    <AbsoluteFill
      style={{
        overflow: "hidden",
        transform: `translate3d(${tx.toFixed(2)}%, ${ty.toFixed(2)}%, 0) scale(${scale.toFixed(4)})`,
        filter: blurPx > 0.4 ? `blur(${blurPx.toFixed(1)}px)` : "none",
      }}
    >
      {children}
      {flashColor && isEntering && blurPeak > 0.05 ? (
        <AbsoluteFill
          style={{
            backgroundColor: flashColor,
            opacity: blurPeak * 0.55,
            pointerEvents: "none",
          }}
        />
      ) : null}
    </AbsoluteFill>
  );
};

export function aeWhip(props: WhipProps): TransitionPresentation<WhipProps> {
  return {
    component: WhipTransitionComponent,
    props,
  };
}

type ZoomBlurProps = {
  readonly mode: "punch-in" | "pull-out" | "dissolve";
  readonly flashColor?: string;
};

const ZoomBlurComponent: React.FC<
  TransitionPresentationComponentProps<ZoomBlurProps>
> = ({ children, presentationDirection, presentationProgress, passedProps }) => {
  const { mode, flashColor } = passedProps;
  const eased = Easing.bezier(0.65, 0, 0.35, 1)(presentationProgress);
  const isEntering = presentationDirection === "entering";
  const midPeak = Math.sin(presentationProgress * Math.PI);

  if (mode === "dissolve") {
    const opacity = isEntering ? eased : 1 - eased;
    const scale = isEntering
      ? interpolate(eased, [0, 1], [1.06, 1])
      : interpolate(eased, [0, 1], [1, 0.96]);
    const blurPx = isEntering ? (1 - eased) * 12 : eased * 12;

    return (
      <AbsoluteFill
        style={{
          opacity,
          transform: `scale(${scale.toFixed(4)})`,
          filter: blurPx > 0.3 ? `blur(${blurPx.toFixed(1)}px)` : "none",
        }}
      >
        {children}
      </AbsoluteFill>
    );
  }

  const scale =
    mode === "punch-in"
      ? isEntering
        ? interpolate(eased, [0, 1], [0.84, 1])
        : interpolate(eased, [0, 1], [1, 1.24])
      : isEntering
        ? interpolate(eased, [0, 1], [1.22, 1])
        : interpolate(eased, [0, 1], [1, 0.86]);

  const opacity = isEntering
    ? interpolate(eased, [0.15, 0.85], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : interpolate(eased, [0.15, 0.85], [1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });

  const blurPx = midPeak * 16;

  return (
    <AbsoluteFill
      style={{
        opacity,
        transform: `scale(${scale.toFixed(4)})`,
        filter: blurPx > 0.3 ? `blur(${blurPx.toFixed(1)}px)` : "none",
      }}
    >
      {children}
      {flashColor && isEntering && midPeak > 0.05 ? (
        <AbsoluteFill
          style={{
            backgroundColor: flashColor,
            opacity: midPeak * 0.45,
            pointerEvents: "none",
          }}
        />
      ) : null}
    </AbsoluteFill>
  );
};

export function aeZoomBlur(
  props: ZoomBlurProps,
): TransitionPresentation<ZoomBlurProps> {
  return {
    component: ZoomBlurComponent,
    props,
  };
}
