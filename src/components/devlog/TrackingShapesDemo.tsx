import { useState } from "react";
import {
  Check,
  Droplets,
  Dumbbell,
  Footprints,
  MoonStar,
  RotateCcw,
} from "lucide-react";
import {
  getChecklistItemRate,
  getQuantityStepRate,
  playFoley,
  prefetchFoley,
  useQuestSoundToggle,
} from "@/lib/questAudio";
import { useActiveQuestPalette } from "@/lib/questTheme";
import ThemeAndSoundButtons from "./ThemeAndSoundButtons";
import "./quest-devlog.css";

type ShapeTab = "simple" | "counted" | "checklist";
type CountedMode = "water" | "curls";

const PRAYERS = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"] as const;

const TRACKING_AUDIO = [
  "drop-002",
  "drop-003",
  "glass-002",
  "footstep-grass-001",
  "confirmation-001",
  "confirmation-003",
  "confirmation-004",
  "impact-bell-heavy-000",
  "impact-wood-light-004",
  "impact-wood-medium-001",
  "belt-handle-2",
  "click-soft",
] as const;

export default function TrackingShapesDemo() {
  const { mode, toggleTheme, tokens, stageStyle } = useActiveQuestPalette();
  const [soundOn, toggleSound] = useQuestSoundToggle();
  const [tab, setTab] = useState<ShapeTab>("counted");
  const [countedMode, setCountedMode] = useState<CountedMode>("water");

  const [walkDone, setWalkDone] = useState(false);
  const [glasses, setGlasses] = useState(1);
  const [sets, setSets] = useState<number[]>([12]);
  const [prayers, setPrayers] = useState<boolean[]>([true, false, false, false, false]);
  const [xpPop, setXpPop] = useState<{ id: number; text: string } | null>(null);

  const flashXp = (text: string) => setXpPop({ id: Date.now(), text });
  const warmAudio = () => prefetchFoley(TRACKING_AUDIO);

  const switchTab = (next: ShapeTab) => {
    warmAudio();
    setTab(next);
    void playFoley([{ key: "click-soft", volume: 0.28, rate: 1.0 }]);
  };

  const toggleWalk = () => {
    warmAudio();
    const next = !walkDone;
    setWalkDone(next);
    if (next) {
      flashXp("+15 XP");
      void playFoley([
        { key: "footstep-grass-001", volume: 0.38, rate: 0.94 },
        { key: "confirmation-001", volume: 0.34, delay: 0.09, rate: 1.02 },
      ]);
    } else {
      void playFoley([{ key: "click-soft", volume: 0.24, rate: 0.85 }]);
    }
  };

  const tapGlass = (index: number) => {
    warmAudio();
    const target = index + 1;
    const next = glasses === target ? index : target;
    setGlasses(next);
    if (next === 0) {
      void playFoley([{ key: "click-soft", volume: 0.22, rate: 0.84 }]);
      return;
    }
    const ratio = next / 4;
    if (next === 4) {
      flashXp("+20 XP · Full!");
      void playFoley([
        { key: "glass-002", volume: 0.38, rate: 1.0, lowpassHz: 4600 },
        { key: "drop-003", volume: 0.42, delay: 0.06, rate: 1.06 },
        { key: "confirmation-003", volume: 0.28, delay: 0.12, rate: 1.08 },
      ]);
    } else {
      flashXp(`+5 XP (${next}/4)`);
      void playFoley([{ key: "drop-002", volume: 0.46, rate: getQuantityStepRate(ratio) }]);
    }
  };

  const logSet = (reps: number) => {
    warmAudio();
    if (sets.length >= 6) return;
    const prevReps = sets.reduce((sum, n) => sum + n, 0);
    const nextSets = [...sets, reps];
    const nextReps = prevReps + reps;
    setSets(nextSets);
    if (prevReps < 30 && nextReps >= 30) {
      flashXp("+30 XP · Goal hit");
      void playFoley([
        { key: "impact-wood-medium-001", volume: 0.38, rate: 0.92 },
        { key: "belt-handle-2", volume: 0.36, delay: 0.07, rate: 0.98 },
      ]);
    } else {
      flashXp(`+${reps} reps`);
      void playFoley([
        { key: "impact-wood-light-004", volume: 0.42, rate: getQuantityStepRate(nextReps / 30) },
      ]);
    }
  };

  const togglePrayer = (idx: number) => {
    warmAudio();
    const next = prayers.map((val, i) => (i === idx ? !val : val));
    setPrayers(next);
    const doneCount = next.filter(Boolean).length;
    if (next[idx]) {
      if (doneCount === 5) {
        flashXp("+50 XP · All 5");
        void playFoley([
          { key: "impact-bell-heavy-000", volume: 0.32, rate: 0.88, lowpassHz: 2100 },
          { key: "confirmation-004", volume: 0.36, delay: 0.09, rate: 1.18, lowpassHz: 3600 },
        ]);
      } else {
        flashXp("+10 XP");
        void playFoley([
          {
            key: "confirmation-004",
            volume: 0.38,
            rate: getChecklistItemRate(doneCount - 1, 5),
            lowpassHz: 3400,
          },
        ]);
      }
    } else {
      void playFoley([{ key: "click-soft", volume: 0.22, rate: 0.85 }]);
    }
  };

  const resetActive = () => {
    if (tab === "simple") setWalkDone(false);
    if (tab === "counted") {
      if (countedMode === "water") setGlasses(0);
      else setSets([]);
    }
    if (tab === "checklist") setPrayers([false, false, false, false, false]);
    void playFoley([{ key: "click-soft", volume: 0.22, rate: 0.9 }]);
  };

  const totalReps = sets.reduce((sum, n) => sum + n, 0);
  const curlsPct = Math.min(100, Math.round((totalReps / 30) * 100));
  const prayersDone = prayers.filter(Boolean).length;

  const leftBarColor =
    tab === "checklist"
      ? mode === "dark" ? "#9a8bb0" : "#6a5a85"
      : tab === "counted" && countedMode === "curls"
        ? mode === "dark" ? "#7294b2" : "#446888"
        : tokens.success;

  const successSoft =
    mode === "dark" ? "rgba(126, 168, 142, 0.18)" : "rgba(72, 118, 91, 0.14)";
  const trackBg =
    mode === "dark" ? "rgba(255, 255, 255, 0.08)" : "rgba(35, 32, 27, 0.1)";

  return (
    <div className="qd-stage my-7 p-4 sm:p-5" style={stageStyle} onPointerEnter={warmAudio}>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Quest tracking shapes">
          {([
            ["simple", "Simple"],
            ["counted", "Counted"],
            ["checklist", "Checklist"],
          ] as const).map(([id, label]) => {
            const active = tab === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => switchTab(id)}
                className="whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors"
                style={{
                  background: active ? "var(--qd-primary-soft)" : "var(--qd-card)",
                  borderColor: active ? "var(--qd-primary)" : "var(--qd-border)",
                  color: active ? "var(--qd-primary)" : "var(--qd-muted)",
                }}
              >
                {label}
              </button>
            );
          })}
        </div>

        <ThemeAndSoundButtons
          mode={mode}
          onToggleTheme={toggleTheme}
          soundOn={soundOn}
          onToggleSound={toggleSound}
          extra={
            <button
              type="button"
              onClick={resetActive}
              aria-label="Reset quest progress"
              className="inline-flex h-8 shrink-0 items-center gap-1 whitespace-nowrap rounded-lg border px-2.5 text-xs font-medium transition-colors"
              style={{
                background: "var(--qd-card)",
                borderColor: "var(--qd-border)",
                color: "var(--qd-muted)",
              }}
            >
              <RotateCcw size={13} aria-hidden="true" />
              Reset
            </button>
          }
        />
      </div>

      <div
        className="relative rounded-xl border p-4 transition-colors"
        style={{
          background: "var(--qd-card)",
          borderColor: "var(--qd-border)",
          borderLeftWidth: "3px",
          borderLeftColor: leftBarColor,
        }}
      >
        {xpPop && (
          <span
            key={xpPop.id}
            className="qd-xp-pop absolute right-4 top-2.5 text-xs font-bold tracking-tight"
            style={{ color: "var(--qd-primary)" }}
          >
            {xpPop.text}
          </span>
        )}

        {tab === "simple" && (
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={toggleWalk}
                aria-pressed={walkDone}
                aria-label="Toggle 20-minute walk outside"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-all"
                style={{
                  background: walkDone ? "var(--qd-success)" : "var(--qd-raised)",
                  borderColor: walkDone ? "var(--qd-success)" : "var(--qd-border)",
                  color: walkDone ? (mode === "dark" ? "#111713" : "#fcfbf8") : "var(--qd-muted)",
                }}
              >
                {walkDone ? <Check size={18} strokeWidth={2.5} /> : <Footprints size={17} />}
              </button>
              <div>
                <div
                  className="text-sm font-semibold sm:text-base"
                  style={{
                    color: walkDone ? "var(--qd-muted)" : "var(--qd-fg)",
                    textDecoration: walkDone ? "line-through" : "none",
                  }}
                >
                  20-minute walk outside
                </div>
                <div className="mt-0.5 text-xs" style={{ color: "var(--qd-muted)" }}>
                  Vitality · <span style={{ color: "var(--qd-primary)" }}>+15 XP</span> · One tap, grass step Foley
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === "counted" && (
          <div>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span
                  className="flex h-8 w-8 items-center justify-center rounded-lg"
                  style={{
                    background: countedMode === "water" ? successSoft : "var(--qd-primary-soft)",
                    color: countedMode === "water" ? "var(--qd-success)" : "var(--qd-primary)",
                  }}
                >
                  {countedMode === "water" ? <Droplets size={16} /> : <Dumbbell size={16} />}
                </span>
                <div>
                  <div className="text-sm font-semibold sm:text-base">
                    {countedMode === "water" ? "Drink 4 glasses of water" : "Bicep curls"}
                  </div>
                  <div className="text-xs" style={{ color: "var(--qd-muted)" }}>
                    {countedMode === "water"
                      ? `${glasses}/4 glasses · Tap to hear pitch climb`
                      : `${totalReps}/30 reps (${curlsPct}%) · Logged by sets`}
                  </div>
                </div>
              </div>

              <div
                className="inline-flex rounded-lg border p-0.5"
                style={{ borderColor: "var(--qd-border)", background: "var(--qd-bg)" }}
              >
                {(["water", "curls"] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => {
                      warmAudio();
                      setCountedMode(m);
                      void playFoley([{ key: "click-soft", volume: 0.24, rate: 1.0 }]);
                    }}
                    className="whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-medium transition-colors"
                    style={{
                      background: countedMode === m ? "var(--qd-raised)" : "transparent",
                      color: countedMode === m ? "var(--qd-fg)" : "var(--qd-muted)",
                    }}
                  >
                    {m === "water" ? "Water" : "Sets"}
                  </button>
                ))}
              </div>
            </div>

            {countedMode === "water" ? (
              <div className="grid grid-cols-4 gap-2">
                {[0, 1, 2, 3].map((idx) => {
                  const filled = idx < glasses;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => tapGlass(idx)}
                      aria-pressed={filled}
                      aria-label={`Glass ${idx + 1} of 4`}
                      className="flex h-12 flex-col items-center justify-center rounded-lg border text-xs font-semibold transition-all"
                      style={{
                        background: filled ? successSoft : "var(--qd-raised)",
                        borderColor: filled ? "var(--qd-success)" : "var(--qd-border)",
                        color: filled ? "var(--qd-success)" : "var(--qd-muted)",
                      }}
                    >
                      <span>{idx + 1}</span>
                      <span
                        className="mt-0.5 h-1 w-6 rounded-full"
                        style={{ background: filled ? "var(--qd-success)" : trackBg }}
                      />
                    </button>
                  );
                })}
              </div>
            ) : (
              <div>
                <div className="mb-3 h-1.5 w-full overflow-hidden rounded-full" style={{ background: trackBg }}>
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${curlsPct}%`,
                      background: curlsPct >= 100 ? "var(--qd-success)" : "var(--qd-primary)",
                    }}
                  />
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {sets.map((reps, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center rounded-lg border px-2.5 py-1.5 text-xs font-semibold tabular-nums"
                      style={{
                        background: "var(--qd-raised)",
                        borderColor: "var(--qd-border)",
                        color: "var(--qd-fg)",
                      }}
                    >
                      <span style={{ color: "var(--qd-muted)" }} className="mr-1.5">S{i + 1}</span>
                      {reps}
                    </span>
                  ))}
                  <button
                    type="button"
                    onClick={() => logSet(10)}
                    disabled={sets.length >= 6}
                    className="inline-flex items-center rounded-lg px-3 py-1.5 text-xs font-semibold transition-transform active:scale-95 disabled:opacity-40"
                    style={{
                      background: "var(--qd-primary)",
                      color: "var(--qd-primary-fg)",
                    }}
                  >
                    + 10 reps
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {tab === "checklist" && (
          <div>
            <div className="mb-3 flex items-center gap-2.5">
              <span
                className="flex h-8 w-8 items-center justify-center rounded-lg"
                style={{ background: "var(--qd-primary-soft)", color: "var(--qd-primary)" }}
              >
                <MoonStar size={16} />
              </span>
              <div>
                <div className="text-sm font-semibold sm:text-base">5 Daily Prayers</div>
                <div className="text-xs" style={{ color: "var(--qd-muted)" }}>
                  {prayersDone}/5 logged · Pentatonic chime lift, bell on the fifth
                </div>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {PRAYERS.map((name, idx) => {
                const done = prayers[idx];
                return (
                  <button
                    key={name}
                    type="button"
                    onClick={() => togglePrayer(idx)}
                    aria-pressed={done}
                    className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all"
                    style={{
                      background: done ? "var(--qd-primary-soft)" : "var(--qd-raised)",
                      borderColor: done ? "var(--qd-primary)" : "var(--qd-border)",
                      color: done ? "var(--qd-primary)" : "var(--qd-fg)",
                    }}
                  >
                    {done && <Check size={12} strokeWidth={2.6} aria-hidden="true" />}
                    {name}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <p className="mt-3 text-xs leading-relaxed" style={{ color: "var(--qd-muted)" }}>
        Tap around: each shape tracks progress differently, plays Quest App&apos;s real CC0 Foley, and caps daily XP at 100% while extra units still count toward weekly reviews.
      </p>
    </div>
  );
}
