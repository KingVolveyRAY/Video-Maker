import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { FONTS } from "../fonts";
import {
  AudioSample60,
  cardReveal,
  EASE,
  progressSec,
  retroSway,
  SCHOOL,
} from "../utils/motion";
import {
  BudiCharacter,
  RedAntSprite,
  SintaCharacter,
} from "./SchoolCharacters";

export interface SchoolSceneProps {
  globalSec: number;
  audio: AudioSample60;
}

/** Shared vintage school corridor backdrop with sunlit window & wainscot */
const CorridorBackdrop: React.FC<{ idPrefix: string; globalSec: number; warmShift?: number }> = ({
  idPrefix,
  globalSec,
  warmShift = 0,
}) => {
  const beamDrift = Math.sin(globalSec * 0.45) * 14;
  return (
    <g>
      <defs>
        <linearGradient id={`${idPrefix}-wall`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={warmShift > 0 ? "#F8E3B9" : "#F5E9CE"} />
          <stop offset="68%" stopColor={warmShift > 0 ? "#EFC88C" : "#EAD7B2"} />
          <stop offset="100%" stopColor="#DFC69B" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-beam`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF7DA" stopOpacity="0.52" />
          <stop offset="100%" stopColor="#F6C453" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Cream plaster wall */}
      <rect x={0} y={0} width={1080} height={1920} fill={`url(#${idPrefix}-wall)`} />

      {/* Sunlit wooden louvered classroom window on left (clear of top cards) */}
      <g transform="translate(86, 592)">
        <rect x={0} y={0} width={250} height={290} rx={8} fill="#8C5A34" stroke={SCHOOL.ink} strokeWidth={4.5} />
        <rect x={16} y={16} width={218} height={258} rx={4} fill="#D5ECF7" stroke={SCHOOL.ink} strokeWidth={3} />
        {/* Window wooden muntins */}
        <line x1={125} y1={16} x2={125} y2={274} stroke="#8C5A34" strokeWidth={10} />
        <line x1={16} y1={102} x2={234} y2={102} stroke="#8C5A34" strokeWidth={10} />
        <line x1={16} y1={188} x2={234} y2={188} stroke="#8C5A34" strokeWidth={10} />
      </g>

      {/* Diagonal warm sunlight shafts */}
      <polygon
        points={`${100 + beamDrift},550 ${340 + beamDrift},550 ${860 + beamDrift},1480 ${480 + beamDrift},1480`}
        fill={`url(#${idPrefix}-beam)`}
      />

      {/* Classic Indonesian school green painted lower wall dado */}
      <rect x={0} y={1190} width={1080} height={730} fill="#3E6B5C" />
      <rect x={0} y={1182} width={1080} height={18} fill={SCHOOL.boardFrame} stroke={SCHOOL.ink} strokeWidth={3.5} />

      {/* Subtle cream corridor floor strip at bottom */}
      <rect x={0} y={1450} width={1080} height={470} fill="#2A4A40" opacity={0.35} />
    </g>
  );
};

/** Shared lined school notebook paper backdrop with blue ruled lines & red margin */
export const NotebookPaperBackdrop: React.FC<{ idPrefix: string }> = ({ idPrefix }) => {
  const lines = Array.from({ length: 34 }, (_, i) => 160 + i * 52);
  const holes = Array.from({ length: 14 }, (_, i) => 220 + i * 116);
  return (
    <g>
      <defs>
        <linearGradient id={`${idPrefix}-paper`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FDF8EA" />
          <stop offset="100%" stopColor="#F2E4C4" />
        </linearGradient>
      </defs>
      <rect x={0} y={0} width={1080} height={1920} fill={`url(#${idPrefix}-paper)`} />
      {/* Ruled sky-blue horizontal notebook lines */}
      {lines.map((y, idx) => (
        <line
          key={idx}
          x1={0}
          y1={y}
          x2={1080}
          y2={y}
          stroke={SCHOOL.paperLineBlue}
          strokeWidth={2.2}
          opacity={0.78}
        />
      ))}
      {/* Classic double vertical red margin line */}
      <line x1={124} y1={0} x2={124} y2={1920} stroke={SCHOOL.paperMarginRed} strokeWidth={3} opacity={0.75} />
      <line x1={134} y1={0} x2={134} y2={1920} stroke={SCHOOL.paperMarginRed} strokeWidth={1.6} opacity={0.48} />
      {/* Spiral notebook punch holes along far left */}
      {holes.map((y, idx) => (
        <g key={idx}>
          <circle cx={48} cy={y} r={14} fill="#D9CCB0" stroke="#B7A78A" strokeWidth={2.5} />
          <path d={`M 0 ${y - 5} C 20 ${y - 12} 34 ${y - 8} 44 ${y - 3}`} fill="none" stroke="#5A534D" strokeWidth={6} strokeLinecap="round" />
        </g>
      ))}
    </g>
  );
};

/**
 * SCENE 01 (0.0s - 6.6s): "Malu aku malu"
 * 0-second IG Viewer Request Sticky Note + Budi waiting shyly in school corridor
 */
export const Scene01CorridorHook: React.FC<SchoolSceneProps> = ({ globalSec, audio }) => {
  const camScale = interpolate(globalSec, [-0.8, 7.4], [1.0, 1.055], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.gentle,
  });
  const sway = retroSway(globalSec, 0.5);
  const noteRev = cardReveal(globalSec, 0.08, 0.55);
  const budiSlide = interpolate(globalSec, [0, 0.9], [-24, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.smooth,
  });
  const minuteDeg = 90 + globalSec * 12;

  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <g transform={`translate(540, 960) scale(${camScale}) translate(-540, -960)`}>
          <CorridorBackdrop idPrefix="kk01" globalSec={globalSec} />

          {/* School Corridor Pillar on Right (starts cleanly below top note card) */}
          <rect x={858} y={548} width={114} height={912} fill="#E4D1AA" stroke={SCHOOL.ink} strokeWidth={4.5} />
          <rect x={844} y={534} width={142} height={28} rx={6} fill="#D6BE8E" stroke={SCHOOL.ink} strokeWidth={4} />

          {/* Vintage Round School Wall Clock (10:15 Jam Istirahat) */}
          <g transform="translate(765, 650)">
            <circle cx={0} cy={0} r={62} fill={SCHOOL.boardFrame} stroke={SCHOOL.ink} strokeWidth={4.5} />
            <circle cx={0} cy={0} r={49} fill={SCHOOL.paperCream} stroke={SCHOOL.ink} strokeWidth={2.5} />
            {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
              <line
                key={deg}
                x1={0}
                y1={-41}
                x2={0}
                y2={-34}
                stroke={SCHOOL.ink}
                strokeWidth={deg % 90 === 0 ? 4 : 2}
                transform={`rotate(${deg})`}
              />
            ))}
            <line x1={0} y1={0} x2={-18} y2={-14} stroke={SCHOOL.ink} strokeWidth={5} strokeLinecap="round" />
            <line
              x1={0}
              y1={0}
              x2={0}
              y2={-33}
              stroke={SCHOOL.antCrimson}
              strokeWidth={3.5}
              strokeLinecap="round"
              transform={`rotate(${minuteDeg})`}
            />
            <circle cx={0} cy={0} r={5} fill={SCHOOL.ink} />
            {/* Small clock plate */}
            <rect x={-72} y={72} width={144} height={30} rx={8} fill={SCHOOL.boardDeep} stroke={SCHOOL.ink} strokeWidth={2.5} />
            <text
              x={0}
              y={92}
              textAnchor="middle"
              fill={SCHOOL.chalkYellow}
              fontFamily={FONTS.mono}
              fontSize={15}
              fontWeight={700}
            >
              10:15 ISTIRAHAT
            </text>
          </g>

          {/* Budi waiting shyly in Putih Abu-Abu */}
          <BudiCharacter
            x={500 + budiSlide}
            y={1095}
            scale={1.48 + audio.bass * 0.018}
            mood="shy"
            prop="watch"
            sway={sway}
          />

          {/* Tiny single scout red ant entering near wall ledge */}
          <RedAntSprite
            x={140 + globalSec * 36}
            y={1172}
            scale={0.78}
            phase={globalSec * 11}
            lookMode="forward"
          />
        </g>
      </svg>

      {/* 0-Second IG Viewer Request Pinned Paper Card (Safe Zone: top 358px) */}
      <div
        style={{
          position: "absolute",
          top: 358,
          left: 90,
          right: 90,
          opacity: noteRev.opacity,
          transform: `translateY(${noteRev.y}px) scale(${noteRev.scale}) rotate(-1.1deg)`,
        }}
      >
        <div
          style={{
            backgroundColor: SCHOOL.paperCream,
            borderRadius: 18,
            border: `3px solid ${SCHOOL.ink}`,
            boxShadow: "0 8px 0 rgba(24, 51, 44, 0.28)",
            padding: "18px 26px 20px 26px",
            position: "relative",
          }}
        >
          {/* Red Pushpin at top center */}
          <div
            style={{
              position: "absolute",
              top: -12,
              left: "50%",
              transform: "translateX(-50%)",
              width: 22,
              height: 22,
              borderRadius: 99,
              backgroundColor: SCHOOL.antCrimson,
              border: `3px solid ${SCHOOL.ink}`,
            }}
          />
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
            <span
              style={{
                backgroundColor: SCHOOL.chalkYellow,
                color: SCHOOL.ink,
                border: `2px solid ${SCHOOL.ink}`,
                borderRadius: 8,
                padding: "3px 10px",
                fontFamily: FONTS.sans,
                fontSize: 15,
                fontWeight: 800,
                letterSpacing: "0.04em",
              }}
            >
              ★ REQUEST PENONTON
            </span>
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 15,
                fontWeight: 700,
                color: SCHOOL.boardMid,
              }}
            >
              Obbie Messakh • 1987
            </span>
          </div>
          <div
            style={{
              fontFamily: FONTS.sans,
              fontSize: 23,
              fontWeight: 700,
              lineHeight: 1.38,
              color: SCHOOL.ink,
            }}
          >
            &ldquo;Kak request Kisah Kasih Di Sekolah dong, bagian sungguh aneh tapi nyata takkan terlupa!&rdquo;
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * SCENE 02 (6.6s - 13.8s): "Pada semut merah"
 * Animated parade of Red Ants marches along the corridor dado rail as Budi notices them!
 */
export const Scene02RedAntsIntro: React.FC<SchoolSceneProps> = ({ globalSec, audio }) => {
  const camX = interpolate(globalSec, [5.8, 14.6], [-12, 16], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.gentle,
  });
  const sway = retroSway(globalSec, 0.55);
  const localT = Math.max(0, globalSec - 6.6);
  const antLabelRev = cardReveal(globalSec, 7.6, 0.5);

  const ants = [0, 1, 2, 3, 4];

  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <g transform={`translate(${camX}, 0)`}>
          <CorridorBackdrop idPrefix="kk02" globalSec={globalSec} />

          {/* Budi looking down surprised at the wall rail */}
          <BudiCharacter
            x={768}
            y={1045}
            scale={1.45 + audio.bass * 0.015}
            mood="nervous"
            prop="none"
            sway={sway}
            facing={-1}
          />

          {/* Highlighted Wooden Wall Ledge with Parade of 5 Marching Red Ants cleanly to Budi's left */}
          <rect x={0} y={1178} width={1080} height={24} fill={SCHOOL.boardFrame} stroke={SCHOOL.ink} strokeWidth={4} />
          {ants.map((i) => {
            const ax = 85 + i * 96 + localT * 32;
            const wrappedX = ((ax - 60) % 520) + 60;
            return (
              <RedAntSprite
                key={i}
                x={wrappedX}
                y={1162}
                scale={1.04 + audio.bands[i + 1] * 0.08}
                phase={globalSec * 12 + i * 1.4}
                lookMode={i >= 3 ? "suspicious" : "forward"}
              />
            );
          })}

          {/* Hand-drawn doodle arrow pointing down at the marching red ants */}
          <g opacity={antLabelRev.opacity} transform={`translate(245, ${890 + antLabelRev.y})`}>
            <rect
              x={-150}
              y={-42}
              width={300}
              height={74}
              rx={16}
              fill={SCHOOL.paperCream}
              stroke={SCHOOL.ink}
              strokeWidth={3.8}
            />
            <text
              x={0}
              y={6}
              textAnchor="middle"
              fill={SCHOOL.antCrimson}
              fontFamily={FONTS.serifItalic}
              fontSize={32}
              fontWeight={700}
            >
              Semut Merah!
            </text>
            <path
              d="M 10 42 Q 30 120 12 205"
              fill="none"
              stroke={SCHOOL.ink}
              strokeWidth={4.5}
              strokeDasharray="10 8"
              strokeLinecap="round"
            />
            <polyline
              points="-4,186 12,210 30,188"
              fill="none"
              stroke={SCHOOL.ink}
              strokeWidth={4.5}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/**
 * SCENE 03 (13.8s - 20.6s): "Yang berbaris di dinding / Menatapku curiga"
 * Playful Lined Notebook storyboard beat: zoomed-in suspicious Red Ants + Budi hiding behind notebook!
 */
export const Scene03SuspiciousAnts: React.FC<SchoolSceneProps> = ({ globalSec, audio }) => {
  const camScale = interpolate(globalSec, [13.0, 21.4], [1.0, 1.045], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.gentle,
  });
  const sway = retroSway(globalSec, 0.5);
  const bubblePop = cardReveal(globalSec, 15.6, 0.48);

  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <g transform={`translate(540, 960) scale(${camScale}) translate(-540, -960)`}>
          <NotebookPaperBackdrop idPrefix="kk03" />

          {/* Notebook page header date stamp */}
          <g transform="translate(175, 405)">
            <rect x={0} y={0} width={330} height={46} rx={10} fill={SCHOOL.boardDeep} />
            <text
              x={165}
              y={30}
              textAnchor="middle"
              fill={SCHOOL.chalkYellow}
              fontFamily={FONTS.mono}
              fontSize={20}
              fontWeight={700}
            >
              DIARI SEKOLAH • HAL. 14
            </text>
          </g>

          {/* Drawn Brick Wall Ledge across middle of notebook page */}
          <g transform="translate(150, 560)">
            <rect x={0} y={0} width={840} height={180} rx={18} fill="#F4E3C2" stroke={SCHOOL.ink} strokeWidth={4.5} />
            {/* Subtle brick lines */}
            <line x1={0} y1={60} x2={840} y2={60} stroke="#D5BC91" strokeWidth={2.5} />
            <line x1={0} y1={120} x2={840} y2={120} stroke="#D5BC91" strokeWidth={2.5} />
            <line x1={210} y1={0} x2={210} y2={60} stroke="#D5BC91" strokeWidth={2.5} />
            <line x1={520} y1={0} x2={520} y2={60} stroke="#D5BC91" strokeWidth={2.5} />
            <line x1={350} y1={60} x2={350} y2={120} stroke="#D5BC91" strokeWidth={2.5} />
            <line x1={670} y1={60} x2={670} y2={120} stroke="#D5BC91" strokeWidth={2.5} />

            {/* 4 Large Magnified Suspicious Red Ants staring sideways at Budi */}
            {[0, 1, 2, 3].map((idx) => (
              <RedAntSprite
                key={idx}
                x={140 + idx * 185}
                y={128}
                scale={1.55 + audio.bands[idx + 2] * 0.08}
                phase={globalSec * 7 + idx * 1.1}
                lookMode="suspicious"
              />
            ))}

            {/* Floating "? !" suspicious comic bubbles */}
            <g opacity={bubblePop.opacity} transform={`translate(0, ${bubblePop.y})`}>
              {[180, 420, 680].map((bx, k) => (
                <g key={k} transform={`translate(${bx}, ${34 + Math.sin(globalSec * 4 + k) * 6})`}>
                  <circle cx={0} cy={0} r={24} fill={SCHOOL.chalkYellow} stroke={SCHOOL.ink} strokeWidth={3.2} />
                  <text
                    x={0}
                    y={10}
                    textAnchor="middle"
                    fill={SCHOOL.antCrimsonDeep}
                    fontFamily={FONTS.sans}
                    fontSize={28}
                    fontWeight={800}
                  >
                    {k === 1 ? "?!" : "?"}
                  </text>
                </g>
              ))}
            </g>
          </g>

          {/* Budi blushing and hiding half his face behind his blue notebook! */}
          <BudiCharacter
            x={555}
            y={1145}
            scale={1.58}
            mood="blushHide"
            prop="notebook"
            sway={sway}
          />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/**
 * SCENE 04 (20.6s - 28.8s): "Seakan penuh tanya / Sedang apa di sini"
 * Interactive Notebook Pop-up Question Card from the Red Ants + Budi nervously checking watch
 */
export const Scene04AntInterrogation: React.FC<SchoolSceneProps> = ({ globalSec, audio }) => {
  const camScale = interpolate(globalSec, [19.8, 29.6], [1.02, 1.07], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.gentle,
  });
  const sway = retroSway(globalSec, 0.6);
  const qCard = cardReveal(globalSec, 21.0, 0.55);

  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <g transform={`translate(540, 960) scale(${camScale}) translate(-540, -960)`}>
          <CorridorBackdrop idPrefix="kk04" globalSec={globalSec} warmShift={1} />

          {/* Budi checking wristwatch nervously */}
          <BudiCharacter
            x={530}
            y={1095}
            scale={1.52 + audio.bass * 0.015}
            mood="nervous"
            prop="watch"
            sway={sway}
          />

          {/* Three ants perched along ledge looking up curiously */}
          {[220, 340, 820].map((ax, i) => (
            <RedAntSprite
              key={i}
              x={ax}
              y={1166}
              scale={1.0}
              phase={globalSec * 8 + i * 2}
              lookMode="suspicious"
              facing={ax > 540 ? -1 : 1}
            />
          ))}
        </g>
      </svg>

      {/* Interactive Ant Question Note (Safe zone top: 372px) */}
      <div
        style={{
          position: "absolute",
          top: 372,
          left: 110,
          right: 110,
          opacity: qCard.opacity,
          transform: `translateY(${qCard.y}px) scale(${qCard.scale}) rotate(1deg)`,
        }}
      >
        <div
          style={{
            backgroundColor: SCHOOL.paperCream,
            borderRadius: 18,
            border: `3px solid ${SCHOOL.ink}`,
            boxShadow: "0 8px 0 rgba(24, 51, 44, 0.25)",
            padding: "20px 28px",
          }}
        >
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 16,
              fontWeight: 700,
              color: SCHOOL.antCrimson,
              letterSpacing: "0.06em",
              marginBottom: 8,
            }}
          >
            INTEROGASI SEMUT MERAH • ? ? ?
          </div>
          <div
            style={{
              fontFamily: FONTS.serifItalic,
              fontSize: 30,
              fontWeight: 700,
              color: SCHOOL.ink,
              lineHeight: 1.32,
            }}
          >
            &ldquo;Eh, lagi ngapain sih berdiri sendirian di sudut sekolah?&rdquo;
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * SCENE 05 (28.8s - 34.6s): "Menanti pacar jawabku"
 * Sweet reveal! Sinta peeks warmly from around the school pillar while Budi lights up!
 */
export const Scene05WaitingAnswer: React.FC<SchoolSceneProps> = ({ globalSec, audio }) => {
  const sintaPeek = progressSec(globalSec, 29.4, 30.8, EASE.smooth);
  const sintaX = interpolate(sintaPeek, [0, 1], [940, 742], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const sway = retroSway(globalSec, 0.5);
  const stampRev = cardReveal(globalSec, 30.2, 0.45);
  const heartFloat = Math.sin(globalSec * 3.5) * 8;

  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <CorridorBackdrop idPrefix="kk05" globalSec={globalSec} warmShift={1} />

        {/* Budi grinning brightly holding a folded note */}
        <BudiCharacter
          x={345}
          y={1105}
          scale={1.48 + audio.bass * 0.016}
          mood="happy"
          prop="foldedNote"
          sway={sway}
        />

        {/* Sinta peeking out cheerfully from behind the corridor pillar */}
        <SintaCharacter
          x={sintaX}
          y={1112}
          scale={1.46 + audio.bass * 0.016}
          mood="peeking"
          prop="books"
          sway={sway}
          facing={-1}
        />

        {/* Corridor Pillar framing right edge */}
        <rect x={875} y={480} width={205} height={990} fill="#E4D1AA" stroke={SCHOOL.ink} strokeWidth={4.5} />

        {/* Crisp Vector Floating Hearts between Budi & Sinta */}
        <g opacity={sintaPeek} transform={`translate(548, ${830 + heartFloat})`}>
          <path
            d="M 0 28 C 0 28 -26 11 -26 -4 C -26 -14 -17 -20 -9 -20 C -4 -20 -1 -16 0 -12 C 1 -16 4 -20 9 -20 C 17 -20 26 -14 26 -4 C 26 11 0 28 0 28 Z"
            fill={SCHOOL.antCrimson}
            stroke={SCHOOL.ink}
            strokeWidth={3.5}
          />
        </g>
        <g opacity={sintaPeek * 0.85} transform={`translate(612, ${770 - heartFloat * 0.8}) scale(0.65)`}>
          <path
            d="M 0 28 C 0 28 -26 11 -26 -4 C -26 -14 -17 -20 -9 -20 C -4 -20 -1 -16 0 -12 C 1 -16 4 -20 9 -20 C 17 -20 26 -14 26 -4 C 26 11 0 28 0 28 Z"
            fill={SCHOOL.chalkYellow}
            stroke={SCHOOL.ink}
            strokeWidth={3.5}
          />
        </g>
      </svg>

      {/* Answer Stamp Badge at Top (Safe Zone: top 376px) */}
      <div
        style={{
          position: "absolute",
          top: 376,
          left: 140,
          right: 140,
          display: "flex",
          justifyContent: "center",
          opacity: stampRev.opacity,
          transform: `translateY(${stampRev.y}px) scale(${stampRev.scale}) rotate(-1.5deg)`,
        }}
      >
        <div
          style={{
            backgroundColor: SCHOOL.boardDeep,
            borderRadius: 16,
            border: `3px solid ${SCHOOL.chalkYellow}`,
            boxShadow: "0 7px 0 rgba(24, 51, 44, 0.25)",
            padding: "16px 32px",
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 15,
              fontWeight: 700,
              color: SCHOOL.chalkYellow,
              letterSpacing: "0.08em",
              marginBottom: 4,
            }}
          >
            JAWABAN BUDI ✓
          </div>
          <div
            style={{
              fontFamily: FONTS.serifItalic,
              fontSize: 32,
              fontWeight: 700,
              color: SCHOOL.chalkSoft,
            }}
          >
            &ldquo;Menanti pacar!&rdquo;
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * SCENE 06 (34.6s - 39.2s): Iconic 80s synth-brass & drum crescendo!
 * Folded Secret School Note opens on lined notebook paper as Budi & Sinta smile together!
 */
export const Scene06SecretNote: React.FC<SchoolSceneProps> = ({ globalSec, audio }) => {
  const openP = progressSec(globalSec, 34.9, 36.4, EASE.smooth);
  const noteScale = interpolate(openP, [0, 1], [0.84, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const sway = retroSway(globalSec, 0.7);

  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <NotebookPaperBackdrop idPrefix="kk06" />

        {/* Budi & Sinta happily reading together in lower-mid frame */}
        <BudiCharacter
          x={370}
          y={1210}
          scale={1.38 + audio.bass * 0.02}
          mood="giggle"
          sway={sway}
        />
        <SintaCharacter
          x={710}
          y={1216}
          scale={1.38 + audio.bass * 0.02}
          mood="reading"
          prop="foldedNote"
          sway={sway}
        />

        {/* Mini 12-band retro soundwave bars pulsing to the synth crescendo */}
        <g transform="translate(340, 1465)">
          {audio.bands.map((val, idx) => {
            const h = 10 + val * 44;
            return (
              <rect
                key={idx}
                x={idx * 34}
                y={28 - h / 2}
                width={18}
                height={h}
                rx={9}
                fill={idx % 2 === 0 ? SCHOOL.antCrimson : SCHOOL.boardMid}
              />
            );
          })}
        </g>
      </svg>

      {/* Unfolding Handwritten Secret School Note Card (Safe Zone: top 382px) */}
      <div
        style={{
          position: "absolute",
          top: 382,
          left: 120,
          right: 120,
          opacity: openP,
          transform: `scale(${noteScale}) rotate(-1.2deg)`,
        }}
      >
        <div
          style={{
            backgroundColor: "#FFFDF6",
            borderRadius: 20,
            border: `3.5px solid ${SCHOOL.ink}`,
            boxShadow: "0 10px 0 rgba(35, 29, 26, 0.2)",
            padding: "26px 34px",
            position: "relative",
          }}
        >
          {/* Decorative masking tape corners */}
          <div
            style={{
              position: "absolute",
              top: -14,
              left: 36,
              width: 90,
              height: 24,
              backgroundColor: "rgba(247, 208, 96, 0.85)",
              border: `2px solid ${SCHOOL.ink}`,
              transform: "rotate(-6deg)",
            }}
          />
          <div
            style={{
              position: "absolute",
              top: -14,
              right: 36,
              width: 90,
              height: 24,
              backgroundColor: "rgba(247, 208, 96, 0.85)",
              border: `2px solid ${SCHOOL.ink}`,
              transform: "rotate(5deg)",
            }}
          />

          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 16,
              fontWeight: 700,
              color: SCHOOL.antCrimson,
              letterSpacing: "0.08em",
              marginBottom: 10,
              textAlign: "center",
            }}
          >
            SURAT LIPAT • DARI SINTA
          </div>
          <div
            style={{
              fontFamily: FONTS.serifItalic,
              fontSize: 34,
              fontWeight: 700,
              color: SCHOOL.boardDeep,
              lineHeight: 1.35,
              textAlign: "center",
            }}
          >
            &ldquo;Pulang sekolah tunggu di bawah pohon beringin ya!&rdquo;
          </div>
          <div
            style={{
              marginTop: 14,
              textAlign: "center",
              fontFamily: FONTS.sans,
              fontSize: 18,
              fontWeight: 700,
              color: SCHOOL.inkSoft,
            }}
          >
            Siap masuk bagian reff request penonton... ★
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
