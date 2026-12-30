import { useState } from "react";
import { Play } from "lucide-react";
import {
  playDescendingBugSketch,
  playFoley,
  prefetchFoley,
  useQuestSoundToggle,
  type FoleyLayer,
} from "@/lib/questAudio";
import { useActiveQuestPalette } from "@/lib/questTheme";
import ThemeAndSoundButtons from "./ThemeAndSoundButtons";
import "./quest-devlog.css";

interface ChestSpec {
  tier: 1 | 2 | 3 | 4;
  name: string;
  pts: string;
  xp: string;
  layers: readonly FoleyLayer[];
}

const CHESTS: readonly ChestSpec[] = [
  {
    tier: 1,
    name: "Camp Supply",
    pts: "25%",
    xp: "+15 XP",
    layers: [
      { key: "metal-latch", volume: 0.38, rate: 1.04 },
      { key: "handle-coins-2", volume: 0.36, delay: 0.12, rate: 1.02 },
    ],
  },
  {
    tier: 2,
    name: "Field Cache",
    pts: "50%",
    xp: "+25 XP",
    layers: [
      { key: "metal-latch", volume: 0.38, rate: 0.98 },
      { key: "creak-1", volume: 0.24, delay: 0.08, rate: 1.02, lowpassHz: 3000 },
      { key: "jingles-pizzi-04", volume: 0.38, delay: 0.24, rate: 1.0 },
    ],
  },
  {
    tier: 3,
    name: "Warden Crate",
    pts: "75%",
    xp: "+40 XP",
    layers: [
      { key: "metal-latch", volume: 0.4, rate: 0.94 },
      { key: "creak-2", volume: 0.24, delay: 0.08, rate: 0.96, lowpassHz: 2800 },
      { key: "jingles-pizzi-10", volume: 0.4, delay: 0.26, rate: 1.0 },
    ],
  },
  {
    tier: 4,
    name: "Daily Chest",
    pts: "100%",
    xp: "+60 XP",
    layers: [
      { key: "metal-latch", volume: 0.42, rate: 0.9 },
      { key: "creak-2", volume: 0.24, delay: 0.08, rate: 0.92, lowpassHz: 2800 },
      { key: "jingles-steel-10", volume: 0.42, delay: 0.28, rate: 1.0 },
    ],
  },
];

const SOUNDLAB_KEYS = [
  "metal-latch",
  "handle-coins-2",
  "creak-1",
  "creak-2",
  "jingles-pizzi-04",
  "jingles-pizzi-10",
  "jingles-steel-10",
] as const;

function ChestSvg({
  tier,
  opening,
}: {
  tier: 1 | 2 | 3 | 4;
  opening: boolean;
}) {
  // Exact 1:1 geometry from quest-app/src/components/daily/RewardChest.tsx
  const lidY = tier === 1 ? 16 : tier === 2 ? 15 : tier === 3 ? 13.5 : 12;
  const bodyTop = 18;
  const bodyH = 14;
  const chestLeft = tier === 1 ? 7 : tier === 2 ? 6 : 5;
  const chestW = tier === 1 ? 22 : tier === 2 ? 24 : 26;

  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.65}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`h-10 w-10 shrink-0 overflow-visible ${opening ? "qd-chest-open" : ""}`}
    >
      {/* Warm inner glow visible only when the chest opens */}
      {opening && (
        <ellipse
          cx="18"
          cy={bodyTop + 1}
          rx={chestW / 2 - 2}
          ry={5.5}
          fill="var(--qd-primary)"
          fillOpacity={0.52}
          stroke="none"
          className="qd-glow-bloom"
        />
      )}

      {/* Spark lines popping out during opening */}
      {opening && (
        <g stroke="var(--qd-primary)" strokeWidth={1.5} className="qd-sparks-pop">
          <path d="M18 9 L18 3.5" />
          <path d="M11 11 L7.5 6.5" />
          <path d="M25 11 L28.5 6.5" />
        </g>
      )}

      {/* Chest base body */}
      <rect
        x={chestLeft}
        y={bodyTop}
        width={chestW}
        height={bodyH}
        rx={2.5}
        fill={opening ? "var(--qd-primary)" : "currentColor"}
        fillOpacity={opening ? 0.16 : 0.06}
      />

      {/* Progressive vertical strapping for tiers 2, 3, 4 */}
      {tier >= 2 && (
        <>
          <line x1={chestLeft + 5} y1={bodyTop} x2={chestLeft + 5} y2={bodyTop + bodyH} opacity={0.55} />
          <line
            x1={chestLeft + chestW - 5}
            y1={bodyTop}
            x2={chestLeft + chestW - 5}
            y2={bodyTop + bodyH}
            opacity={0.55}
          />
        </>
      )}

      {/* Corner studs for Warden Crate (tier 3) and Daily Chest (tier 4) */}
      {tier >= 3 && (
        <g fill="currentColor" stroke="none" opacity={0.65}>
          <circle cx={chestLeft + 2.5} cy={bodyTop + bodyH - 2.5} r={0.9} />
          <circle cx={chestLeft + chestW - 2.5} cy={bodyTop + bodyH - 2.5} r={0.9} />
        </g>
      )}

      {/* Center clasp / keyhole medallion */}
      {tier === 4 ? (
        <g>
          <polygon
            points="18,17 21.5,21 18,25 14.5,21"
            fill={opening ? "var(--qd-primary)" : "var(--qd-card)"}
            fillOpacity={opening ? 0.38 : 0.9}
          />
          <circle cx="18" cy="21" r="1.15" fill="currentColor" stroke="none" />
        </g>
      ) : tier === 3 ? (
        <rect
          x="15.75"
          y="16.75"
          width="4.5"
          height="5.5"
          rx="1.2"
          fill={opening ? "var(--qd-primary)" : "var(--qd-card)"}
          fillOpacity={opening ? 0.35 : 0.85}
        />
      ) : (
        <rect
          x="16.2"
          y="17"
          width="3.6"
          height="4.4"
          rx="1"
          fill={opening ? "var(--qd-primary)" : "var(--qd-card)"}
          fillOpacity={opening ? 0.35 : 0.85}
        />
      )}

      {/* Hinged lid (pivots along top edge of body) */}
      <g
        style={{ transformOrigin: `18px ${bodyTop}px` }}
        className={`transition-transform duration-300 ${opening ? "qd-lid-open" : ""}`}
      >
        {tier === 1 && (
          <path
            d={`M${chestLeft} ${bodyTop} L${chestLeft + 1.5} ${lidY - 3} Q18 ${lidY - 5.5} ${chestLeft + chestW - 1.5} ${lidY - 3} L${chestLeft + chestW} ${bodyTop} Z`}
            fill={opening ? "var(--qd-primary)" : "currentColor"}
            fillOpacity={opening ? 0.24 : 0.09}
          />
        )}
        {tier === 2 && (
          <>
            <path
              d={`M${chestLeft} ${bodyTop} L${chestLeft} ${lidY - 2} Q18 ${lidY - 6} ${chestLeft + chestW} ${lidY - 2} L${chestLeft + chestW} ${bodyTop} Z`}
              fill={opening ? "var(--qd-primary)" : "currentColor"}
              fillOpacity={opening ? 0.24 : 0.09}
            />
            <line x1={chestLeft + 5} y1={lidY - 2.8} x2={chestLeft + 5} y2={bodyTop} opacity={0.55} />
            <line x1={chestLeft + chestW - 5} y1={lidY - 2.8} x2={chestLeft + chestW - 5} y2={bodyTop} opacity={0.55} />
          </>
        )}
        {tier === 3 && (
          <>
            <path
              d={`M${chestLeft} ${bodyTop} V${lidY - 1} C${chestLeft} ${lidY - 7}, ${chestLeft + chestW} ${lidY - 7}, ${chestLeft + chestW} ${lidY - 1} V${bodyTop} Z`}
              fill={opening ? "var(--qd-primary)" : "currentColor"}
              fillOpacity={opening ? 0.26 : 0.1}
            />
            <line x1={chestLeft + 5} y1={lidY - 3.6} x2={chestLeft + 5} y2={bodyTop} opacity={0.6} />
            <line x1={chestLeft + chestW - 5} y1={lidY - 3.6} x2={chestLeft + chestW - 5} y2={bodyTop} opacity={0.6} />
          </>
        )}
        {tier === 4 && (
          <>
            <path
              d={`M${chestLeft} ${bodyTop} V${lidY - 1} C${chestLeft} ${lidY - 8}, ${chestLeft + chestW} ${lidY - 8}, ${chestLeft + chestW} ${lidY - 1} V${bodyTop} Z`}
              fill={opening ? "var(--qd-primary)" : "currentColor"}
              fillOpacity={opening ? 0.3 : 0.12}
            />
            {/* Royal center arch band & brass ridge */}
            <path d={`M18 ${lidY - 6.2} V${bodyTop}`} opacity={0.7} />
            <line x1={chestLeft + 5} y1={lidY - 4} x2={chestLeft + 5} y2={bodyTop} opacity={0.6} />
            <line x1={chestLeft + chestW - 5} y1={lidY - 4} x2={chestLeft + chestW - 5} y2={bodyTop} opacity={0.6} />
            {/* Crest diamond at peak */}
            <polygon
              points={`18,${lidY - 8.6} 20.2,${lidY - 6.2} 18,${lidY - 3.8} 15.8,${lidY - 6.2}`}
              fill={opening ? "var(--qd-primary)" : "var(--qd-card)"}
              fillOpacity={opening ? 0.75 : 0.85}
            />
          </>
        )}
      </g>
    </svg>
  );
}

export default function SoundLabMini() {
  const { mode, toggleTheme, tokens, stageStyle } = useActiveQuestPalette();
  const [soundOn, toggleSound] = useQuestSoundToggle();
  const [modeTab, setModeTab] = useState<"old" | "fixed">("fixed");
  const [openedChest, setOpenedChest] = useState<{ tier: number; id: number } | null>(null);

  const playOldBug = () => {
    setModeTab("old");
    playDescendingBugSketch();
  };

  const playFixed = () => {
    prefetchFoley(SOUNDLAB_KEYS);
    setModeTab("fixed");
    void playFoley([{ key: "jingles-steel-10", volume: 0.44, rate: 1.0 }]);
  };

  const openChest = (chest: ChestSpec) => {
    prefetchFoley(SOUNDLAB_KEYS);
    const id = Date.now();
    setOpenedChest({ tier: chest.tier, id });
    void playFoley(chest.layers);
    window.setTimeout(() => {
      setOpenedChest((prev) => (prev?.id === id ? null : prev));
    }, 950);
  };

  return (
    <div
      className="qd-stage my-7 p-4 sm:p-5"
      style={stageStyle}
      onPointerEnter={() => prefetchFoley(SOUNDLAB_KEYS)}
    >
      <div className="mb-3 flex items-center justify-between gap-2">
        <span className="text-xs font-semibold leading-snug" style={{ color: "var(--qd-muted)" }}>
          Mini sound lab: Rank-Up fix &amp; 4 chest tiers
        </span>
        <ThemeAndSoundButtons
          mode={mode}
          onToggleTheme={toggleTheme}
          soundOn={soundOn}
          onToggleSound={toggleSound}
        />
      </div>

      {/* Row A: Pitch contour comparison */}
      <div
        className="rounded-xl border p-3.5"
        style={{ background: "var(--qd-card)", borderColor: "var(--qd-border)" }}
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={playOldBug}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border px-3 py-2 text-xs font-semibold transition-all active:scale-95"
              style={{
                background: modeTab === "old" ? `${tokens.destructive}22` : "var(--qd-raised)",
                borderColor: modeTab === "old" ? tokens.destructive : "var(--qd-border)",
                color: modeTab === "old" ? tokens.destructive : "var(--qd-fg)",
              }}
            >
              <Play size={12} fill="currentColor" aria-hidden="true" />
              Old drop (sketch)
            </button>
            <button
              type="button"
              onClick={playFixed}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border px-3 py-2 text-xs font-semibold transition-all active:scale-95"
              style={{
                background: modeTab === "fixed" ? "var(--qd-primary-soft)" : "var(--qd-raised)",
                borderColor: modeTab === "fixed" ? "var(--qd-primary)" : "var(--qd-border)",
                color: modeTab === "fixed" ? "var(--qd-primary)" : "var(--qd-fg)",
              }}
            >
              <Play size={12} fill="currentColor" aria-hidden="true" />
              Fixed Rank-Up
            </button>
          </div>

          {/* Crisp SVG pitch contour */}
          <svg
            viewBox="0 0 180 44"
            className="h-11 w-full max-w-[190px] shrink-0"
            role="img"
            aria-label={
              modeTab === "old"
                ? "Descending pitch contour from F5 to E4 to D4"
                : "Ascending pure G major pitch contour"
            }
          >
            <line x1="8" y1="36" x2="172" y2="36" stroke={tokens.border} strokeWidth="1" />
            {modeTab === "old" ? (
              <g>
                <polyline points="20,10 90,26 160,34" fill="none" stroke={tokens.destructive} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="20" cy="10" r="4" fill={tokens.destructive} />
                <circle cx="90" cy="26" r="4" fill={tokens.destructive} />
                <circle cx="160" cy="34" r="4" fill={tokens.destructive} />
                <text x="14" y="24" fill={tokens.muted} fontSize="9">F5</text>
                <text x="83" y="19" fill={tokens.muted} fontSize="9">E4</text>
                <text x="150" y="26" fill={tokens.muted} fontSize="9">D4</text>
              </g>
            ) : (
              <g>
                <polyline points="20,31 66,24 114,17 160,9" fill="none" stroke={tokens.primary} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="20" cy="31" r="3.8" fill={tokens.primary} />
                <circle cx="66" cy="24" r="3.8" fill={tokens.primary} />
                <circle cx="114" cy="17" r="3.8" fill={tokens.primary} />
                <circle cx="160" cy="9" r="4.5" fill={tokens.success} />
                <text x="14" y="23" fill={tokens.muted} fontSize="9">G</text>
                <text x="142" y="24" fill={tokens.success} fontSize="9">Up!</text>
              </g>
            )}
          </svg>
        </div>
        <p className="mt-2 text-[11px] leading-relaxed" style={{ color: "var(--qd-muted)" }}>
          {modeTab === "old"
            ? "Synthesized sketch of the deleted jingles-steel-07 clip: three falling notes that felt like losing a match."
            : "Real CC0 jingles-steel-10 clip from Quest App: one clean ascending major voice, zero clashing layers."}
        </p>
      </div>

      {/* Row B: 4 clickable evolving chests */}
      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {CHESTS.map((chest) => {
          const isOpen = openedChest?.tier === chest.tier;
          return (
            <button
              key={chest.tier}
              type="button"
              onClick={() => openChest(chest)}
              className="flex flex-col items-center gap-1.5 rounded-xl border px-2.5 py-3 text-center transition-all active:scale-95"
              style={{
                background: isOpen ? "var(--qd-primary-soft)" : "var(--qd-card)",
                borderColor: isOpen ? "var(--qd-primary)" : "var(--qd-border)",
                color: isOpen ? "var(--qd-primary)" : "var(--qd-fg)",
              }}
            >
              <ChestSvg tier={chest.tier} opening={isOpen} />
              <div className="text-xs font-semibold leading-tight">{chest.name}</div>
              <div className="text-[11px]" style={{ color: isOpen ? "var(--qd-primary)" : "var(--qd-muted)" }}>
                {chest.pts} · {chest.xp}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
