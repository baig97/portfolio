import { useState } from "react";
import { Check, GripVertical } from "lucide-react";
import { playFoley, useQuestSoundToggle } from "@/lib/questAudio";
import { useActiveQuestPalette } from "@/lib/questTheme";
import ThemeAndSoundButtons from "./ThemeAndSoundButtons";
import "./quest-devlog.css";

interface SafePassBeforeAfterProps {
  beforeSrc: string;
  afterSrc: string;
}

export default function SafePassBeforeAfter({
  beforeSrc,
  afterSrc,
}: SafePassBeforeAfterProps) {
  const { mode, toggleTheme, stageStyle } = useActiveQuestPalette();
  const [soundOn, toggleSound] = useQuestSoundToggle();
  const [split, setSplit] = useState(50);
  const [quarantined, setQuarantined] = useState(true);

  const toggleQuarantine = (next: boolean) => {
    setQuarantined(next);
    void playFoley([{ key: "click-soft", volume: 0.25, rate: next ? 1.06 : 0.9 }]);
  };

  return (
    <div className="qd-stage my-7 p-4 sm:p-5" style={stageStyle}>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="text-xs font-semibold" style={{ color: "var(--qd-muted)" }}>
          Drag to compare Dec 28 vs Cartographer&apos;s Desk
        </div>
        <ThemeAndSoundButtons
          mode={mode}
          onToggleTheme={toggleTheme}
          soundOn={soundOn}
          onToggleSound={toggleSound}
          extra={
            <div
              className="inline-flex rounded-lg border p-0.5"
              style={{ borderColor: "var(--qd-border)", background: "var(--qd-card)" }}
            >
              <button
                type="button"
                onClick={() => setSplit(100)}
                className="whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-medium transition-colors"
                style={{
                  background: split >= 90 ? "var(--qd-raised)" : "transparent",
                  color: split >= 90 ? "var(--qd-fg)" : "var(--qd-muted)",
                }}
              >
                Before
              </button>
              <button
                type="button"
                onClick={() => setSplit(0)}
                className="whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-medium transition-colors"
                style={{
                  background: split <= 10 ? "var(--qd-raised)" : "transparent",
                  color: split <= 10 ? "var(--qd-fg)" : "var(--qd-muted)",
                }}
              >
                After
              </button>
            </div>
          }
        />
      </div>

      {/* Real draggable Before / After viewport */}
      <div
        className="relative select-none overflow-hidden rounded-xl border"
        style={{
          borderColor: "var(--qd-border)",
          aspectRatio: "16 / 10",
          background: "#121110",
        }}
      >
        <img
          src={afterSrc}
          alt="Final Cartographer's Desk Today view with Rituals, chests, and brass Active Work plaques"
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover object-left-top"
          style={{ borderRadius: 0, background: "transparent" }}
        />

        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
        >
          <img
            src={beforeSrc}
            alt="Early Dec 28 safe-polish Today view with flat gift icons and plain circular checkboxes"
            draggable={false}
            className="h-full w-full object-cover object-left-top"
            style={{ borderRadius: 0, background: "transparent" }}
          />
        </div>

        <span
          className="pointer-events-none absolute left-2.5 top-2.5 rounded-md border px-2 py-0.5 text-[11px] font-semibold"
          style={{
            background: "rgba(18, 17, 15, 0.84)",
            borderColor: "rgba(255,255,255,0.16)",
            color: "#ece7df",
            opacity: split > 14 ? 1 : 0,
            transition: "opacity 160ms",
          }}
        >
          Before
        </span>
        <span
          className="pointer-events-none absolute right-2.5 top-2.5 rounded-md border px-2 py-0.5 text-[11px] font-semibold"
          style={{
            background: "rgba(18, 17, 15, 0.84)",
            borderColor: "var(--qd-primary)",
            color: "var(--qd-primary)",
            opacity: split < 86 ? 1 : 0,
            transition: "opacity 160ms",
          }}
        >
          After
        </span>

        <div
          className="pointer-events-none absolute inset-y-0 w-px"
          style={{ left: `${split}%`, background: "var(--qd-primary)" }}
        >
          <div
            className="absolute left-1/2 top-1/2 flex h-9 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-lg border shadow-lg"
            style={{
              background: "var(--qd-card)",
              borderColor: "var(--qd-primary)",
              color: "var(--qd-primary)",
            }}
          >
            <GripVertical size={14} aria-hidden="true" />
          </div>
        </div>

        <input
          type="range"
          min={0}
          max={100}
          value={split}
          onChange={(e) => setSplit(Number(e.target.value))}
          aria-label="Compare before and after screenshots"
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>

      {/* Live Color Quarantine micro-demo */}
      <div
        className="mt-4 rounded-xl border p-3.5"
        style={{ background: "var(--qd-card)", borderColor: "var(--qd-border)" }}
      >
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="text-xs font-semibold" style={{ color: "var(--qd-fg)" }}>
            The color fix: quarantine custom quest hues
          </div>
          <div
            className="inline-flex rounded-lg border p-0.5"
            style={{ borderColor: "var(--qd-border)", background: "var(--qd-bg)" }}
          >
            <button
              type="button"
              onClick={() => toggleQuarantine(false)}
              className="whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-medium transition-colors"
              style={{
                background: !quarantined ? "var(--qd-raised)" : "transparent",
                color: !quarantined ? "var(--qd-fg)" : "var(--qd-muted)",
              }}
            >
              Loud pills
            </button>
            <button
              type="button"
              onClick={() => toggleQuarantine(true)}
              className="whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-medium transition-colors"
              style={{
                background: quarantined ? "var(--qd-primary-soft)" : "transparent",
                color: quarantined ? "var(--qd-primary)" : "var(--qd-muted)",
              }}
            >
              Quarantined
            </button>
          </div>
        </div>

        <div className="grid gap-2 sm:grid-cols-2">
          {[
            { name: "Morning walk", realm: "Vitality", hex: "#52a878", lightHex: "#2d754f", xp: "+15 XP" },
            { name: "Bicep curls", realm: "Strength", hex: "#4c88c4", lightHex: "#2c5f94", xp: "+30 XP" },
          ].map((item) => {
            const hue = mode === "dark" ? item.hex : item.lightHex;
            return (
              <div
                key={item.name}
                className="flex items-center justify-between rounded-lg border px-3 py-2.5 transition-all duration-300"
                style={{
                  background: quarantined ? "var(--qd-raised)" : `${hue}26`,
                  borderColor: quarantined ? "var(--qd-border)" : `${hue}88`,
                  borderLeftWidth: "3px",
                  borderLeftColor: quarantined ? hue : `${hue}bb`,
                }}
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className="flex h-6 w-6 items-center justify-center rounded-md border transition-colors"
                    style={{
                      background: quarantined ? "var(--qd-card)" : hue,
                      borderColor: quarantined ? "var(--qd-border)" : hue,
                      color: quarantined ? hue : "#ffffff",
                    }}
                  >
                    <Check size={13} strokeWidth={2.5} />
                  </span>
                  <div>
                    <div className="text-xs font-semibold" style={{ color: "var(--qd-fg)" }}>{item.name}</div>
                    <div
                      className="mt-0.5 text-[11px]"
                      style={{ color: quarantined ? "var(--qd-muted)" : hue }}
                    >
                      {item.realm}
                    </div>
                  </div>
                </div>
                <span
                  className="rounded-md px-1.5 py-0.5 text-[11px] font-semibold"
                  style={{
                    background: quarantined ? "transparent" : `${hue}cc`,
                    color: quarantined ? "var(--qd-primary)" : "#ffffff",
                  }}
                >
                  {item.xp}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
