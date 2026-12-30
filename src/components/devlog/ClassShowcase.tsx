import { useState } from "react";
import { playFoley, prefetchFoley, useQuestSoundToggle } from "@/lib/questAudio";
import { HERO_CLASSES, useActiveQuestPalette, type HeroClassSpec } from "@/lib/questTheme";
import ClassSealSvg from "./ClassSealSvg";
import ThemeAndSoundButtons from "./ThemeAndSoundButtons";
import "./quest-devlog.css";

const CLASS_AUDIO_KEYS = Array.from(
  new Set(HERO_CLASSES.flatMap((c) => c.layers.map((l) => l.key))),
);

export default function ClassShowcase() {
  const { mode, toggleTheme, classId, setClassId, spec: current, tokens, stageStyle } =
    useActiveQuestPalette();
  const [soundOn, toggleSound] = useQuestSoundToggle();
  const [drawKey, setDrawKey] = useState(0);
  const [wave, setWave] = useState<{ id: number; color: string } | null>(null);

  const selectClass = (spec: HeroClassSpec) => {
    prefetchFoley(CLASS_AUDIO_KEYS);
    setClassId(spec.id);
    setDrawKey((k) => k + 1);
    const nextTokens = mode === "dark" ? spec.dark : spec.light;
    setWave({ id: Date.now(), color: nextTokens.primary });
    void playFoley(spec.layers, { trim: spec.soundTrim });
  };

  return (
    <div
      className="qd-stage relative my-7 p-4 sm:p-5"
      style={stageStyle}
      onPointerEnter={() => prefetchFoley(CLASS_AUDIO_KEYS)}
    >
      {/* Snapshot-free GPU radial ink wave (transform + opacity only) */}
      {wave && (
        <span
          key={wave.id}
          aria-hidden="true"
          className="qd-ink-wave left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{
            background: `radial-gradient(circle, ${wave.color}55 0%, ${wave.color}16 52%, transparent 72%)`,
          }}
        />
      )}

      {/* Top row */}
      <div className="relative z-10 mb-3 flex items-center justify-between gap-2">
        <span className="text-xs font-semibold leading-snug" style={{ color: "var(--qd-muted)" }}>
          Pick a class (syncs across all widgets)
        </span>
        <ThemeAndSoundButtons
          mode={mode}
          onToggleTheme={toggleTheme}
          soundOn={soundOn}
          onToggleSound={toggleSound}
        />
      </div>

      {/* Focal class stage */}
      <div
        className="relative z-10 flex flex-col items-start gap-4 rounded-xl border p-4 transition-colors duration-300 sm:flex-row sm:items-center sm:p-5"
        style={{
          background: "var(--qd-card)",
          borderColor: `${tokens.primary}66`,
          boxShadow: `inset 0 1px 0 ${tokens.primary}26`,
        }}
      >
        <div
          className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border transition-colors duration-300"
          style={{
            borderColor: `${tokens.primary}66`,
            background: `radial-gradient(circle, ${tokens.primary}22 0%, transparent 70%)`,
            color: tokens.primary,
          }}
        >
          <ClassSealSvg id={current.id} className="h-14 w-14" animateDraw drawKey={drawKey} />
        </div>

        <div className="min-w-0 flex-1">
          <div className="text-lg font-bold tracking-tight sm:text-xl" style={{ color: "var(--qd-fg)" }}>
            Morning, {current.name}.
          </div>
          <p className="mt-0.5 text-sm italic" style={{ color: "var(--qd-primary)" }}>
            &ldquo;{current.motto}&rdquo;
          </p>
          <div className="mt-2.5 flex flex-wrap items-center gap-2 text-xs" style={{ color: "var(--qd-muted)" }}>
            <span
              className="rounded-md border px-2 py-0.5 font-medium"
              style={{ borderColor: "var(--qd-border)", color: "var(--qd-fg)" }}
            >
              {current.palette}
            </span>
            <span>{current.rankRange}</span>
            <span className="hidden sm:inline" aria-hidden="true">·</span>
            <span style={{ color: "var(--qd-success)" }}>{current.streakPhrase}</span>
          </div>
        </div>

        {/* Mini palette swatch strip */}
        <div className="flex shrink-0 items-center gap-1.5 sm:flex-col sm:items-end">
          <div className="flex items-center gap-1">
            {[tokens.bg, tokens.card, tokens.primary, tokens.success].map((hex) => (
              <span
                key={hex}
                className="h-4 w-4 rounded-full border"
                style={{
                  background: hex,
                  borderColor: mode === "dark" ? "rgba(255,255,255,0.18)" : "rgba(0,0,0,0.16)",
                }}
                title={hex}
              />
            ))}
          </div>
          <span className="text-[11px]" style={{ color: "var(--qd-muted)" }}>
            {current.foleyNote}
          </span>
        </div>
      </div>

      {/* 6-class selector grid with real geometric ClassSeal SVGs */}
      <div
        className="relative z-10 mt-3 grid grid-cols-3 gap-2 sm:grid-cols-6"
        role="radiogroup"
        aria-label="Quest App classes"
      >
        {HERO_CLASSES.map((spec) => {
          const active = spec.id === classId;
          const swatch = mode === "dark" ? spec.dark : spec.light;
          return (
            <button
              key={spec.id}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => selectClass(spec)}
              className="group flex flex-col items-center gap-1.5 rounded-xl border px-2 py-2.5 text-xs font-semibold transition-all active:scale-95"
              style={{
                background: active ? swatch.primarySoft : "var(--qd-card)",
                borderColor: active ? swatch.primary : "var(--qd-border)",
                color: active ? swatch.primary : "var(--qd-muted)",
              }}
            >
              <span
                className="flex h-9 w-9 items-center justify-center rounded-full border transition-colors"
                style={{
                  borderColor: active ? `${swatch.primary}77` : "var(--qd-border)",
                  background: active ? `${swatch.primary}18` : "var(--qd-raised)",
                  color: swatch.primary,
                }}
              >
                <ClassSealSvg id={spec.id} className="h-5 w-5" />
              </span>
              <span style={{ color: active ? swatch.primary : "var(--qd-fg)" }}>{spec.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
