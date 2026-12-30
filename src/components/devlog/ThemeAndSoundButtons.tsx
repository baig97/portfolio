import { Moon, Sun, Volume2, VolumeX } from "lucide-react";
import { playFoley } from "@/lib/questAudio";
import type { QuestThemeMode } from "@/lib/questTheme";

interface ThemeAndSoundButtonsProps {
  mode: QuestThemeMode;
  onToggleTheme: () => void;
  soundOn?: boolean;
  onToggleSound?: () => void;
  extra?: React.ReactNode;
}

export default function ThemeAndSoundButtons({
  mode,
  onToggleTheme,
  soundOn,
  onToggleSound,
  extra,
}: ThemeAndSoundButtonsProps) {
  const handleTheme = () => {
    onToggleTheme();
    void playFoley([{ key: "click-soft", volume: 0.24, rate: mode === "dark" ? 1.08 : 0.92 }]);
  };

  return (
    <div className="flex shrink-0 items-center gap-1.5">
      {extra}
      <button
        type="button"
        onClick={handleTheme}
        aria-pressed={mode === "light"}
        aria-label={mode === "dark" ? "Switch to light mode" : "Switch to dark mode"}
        title={mode === "dark" ? "Switch to light mode" : "Switch to dark mode"}
        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors"
        style={{
          background: "var(--qd-card)",
          borderColor: "var(--qd-border)",
          color: "var(--qd-fg)",
        }}
      >
        {mode === "dark" ? <Sun size={14} aria-hidden="true" /> : <Moon size={14} aria-hidden="true" />}
      </button>

      {onToggleSound && soundOn !== undefined && (
        <button
          type="button"
          onClick={onToggleSound}
          aria-pressed={soundOn}
          aria-label={soundOn ? "Mute Foley sound" : "Enable Foley sound"}
          className="inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border px-2.5 text-xs font-medium transition-colors"
          style={{
            background: soundOn ? "var(--qd-primary-soft)" : "var(--qd-card)",
            borderColor: soundOn ? "var(--qd-primary)" : "var(--qd-border)",
            color: soundOn ? "var(--qd-primary)" : "var(--qd-muted)",
          }}
        >
          {soundOn ? <Volume2 size={13} aria-hidden="true" /> : <VolumeX size={13} aria-hidden="true" />}
          {soundOn ? "Sound" : "Muted"}
        </button>
      )}
    </div>
  );
}
