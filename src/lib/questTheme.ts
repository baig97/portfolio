import { useEffect, useState } from "react";
import type { FoleyLayer } from "./questAudio";

export type HeroClassId =
  | "steward"
  | "samurai"
  | "warrior"
  | "ranger"
  | "scholar"
  | "mystic";

export type QuestThemeMode = "dark" | "light";

export interface ClassPaletteTokens {
  bg: string;
  card: string;
  raised: string;
  border: string;
  fg: string;
  muted: string;
  primary: string;
  primaryFg: string;
  success: string;
  destructive: string;
  primarySoft: string;
}

export interface HeroClassSpec {
  id: HeroClassId;
  name: string;
  palette: string;
  motto: string;
  rankRange: string;
  streakPhrase: string;
  foleyNote: string;
  soundTrim: number;
  layers: readonly FoleyLayer[];
  dark: ClassPaletteTokens;
  light: ClassPaletteTokens;
}

export const HERO_CLASSES: readonly HeroClassSpec[] = [
  {
    id: "steward",
    name: "Steward",
    palette: "Hearth & Stone",
    motto: "Tend the hearth. Keep the house.",
    rankRange: "Keeper -> Sovereign",
    streakPhrase: "Hearth lit",
    foleyNote: "Door & brass latch",
    soundTrim: 1.0,
    layers: [
      { key: "door-open-000", volume: 0.45, rate: 0.96, lowpassHz: 3200 },
      { key: "metal-latch", volume: 0.28, delay: 0.08, rate: 0.92, lowpassHz: 3600 },
    ],
    dark: {
      bg: "#141312",
      card: "#1b1a18",
      raised: "#24221f",
      border: "#2e2b27",
      fg: "#ece7df",
      muted: "#a49c91",
      primary: "#d0a65e",
      primaryFg: "#17140f",
      success: "#7ea88e",
      destructive: "#c46c5e",
      primarySoft: "rgba(208, 166, 94, 0.16)",
    },
    light: {
      bg: "#f6f3ed",
      card: "#fcfbf8",
      raised: "#efeae1",
      border: "#dfd9ce",
      fg: "#23201b",
      muted: "#655e53",
      primary: "#8a5f1d",
      primaryFg: "#fcfbf8",
      success: "#48765b",
      destructive: "#a4473a",
      primarySoft: "rgba(138, 95, 29, 0.12)",
    },
  },
  {
    id: "samurai",
    name: "Samurai",
    palette: "Ink & Lacquer",
    motto: "Still blade. Quiet repetition.",
    rankRange: "Ronin -> Shogun",
    streakPhrase: "Discipline kept",
    foleyNote: "Blade draw & cloth",
    soundTrim: 0.95,
    layers: [
      { key: "draw-knife-1", volume: 0.42, rate: 0.94, lowpassHz: 4200 },
      { key: "cloth-1", volume: 0.24, delay: 0.06, rate: 0.9 },
    ],
    dark: {
      bg: "#111113",
      card: "#18181b",
      raised: "#212126",
      border: "#2c2c33",
      fg: "#eceae6",
      muted: "#a19fa3",
      primary: "#d9786a",
      primaryFg: "#1a0f0d",
      success: "#82a690",
      destructive: "#d17e64",
      primarySoft: "rgba(217, 120, 106, 0.16)",
    },
    light: {
      bg: "#f6f3f0",
      card: "#fcfbfa",
      raised: "#efebe6",
      border: "#dfd8d0",
      fg: "#211e1c",
      muted: "#635b55",
      primary: "#9e3f34",
      primaryFg: "#fcfbfa",
      success: "#457058",
      destructive: "#a34338",
      primarySoft: "rgba(158, 63, 52, 0.11)",
    },
  },
  {
    id: "warrior",
    name: "Warrior",
    palette: "Iron & Ember",
    motto: "Forged one set at a time.",
    rankRange: "Initiate -> Warlord",
    streakPhrase: "Forge hot",
    foleyNote: "Heavy iron & latch",
    soundTrim: 0.92,
    layers: [
      { key: "impact-metal-heavy-000", volume: 0.46, rate: 0.9, lowpassHz: 2800 },
      { key: "metal-latch", volume: 0.22, delay: 0.04, rate: 0.8 },
    ],
    dark: {
      bg: "#121212",
      card: "#1a1918",
      raised: "#232120",
      border: "#2e2b29",
      fg: "#ede8e2",
      muted: "#a69e95",
      primary: "#dc8a50",
      primaryFg: "#1a1109",
      success: "#7fa38b",
      destructive: "#c8655b",
      primarySoft: "rgba(220, 138, 80, 0.16)",
    },
    light: {
      bg: "#f7f4f0",
      card: "#fdfaf7",
      raised: "#efeae4",
      border: "#e0d8ce",
      fg: "#26211c",
      muted: "#665b50",
      primary: "#9c4f1a",
      primaryFg: "#fdfaf7",
      success: "#457056",
      destructive: "#ad4940",
      primarySoft: "rgba(156, 79, 26, 0.11)",
    },
  },
  {
    id: "ranger",
    name: "Ranger",
    palette: "Kodama & Pine",
    motto: "Walk the trail daily.",
    rankRange: "Tracker -> Sovereign",
    streakPhrase: "Trail marked",
    foleyNote: "Wood & grass step",
    soundTrim: 1.02,
    layers: [
      { key: "impact-wood-medium-001", volume: 0.44, rate: 0.95 },
      { key: "footstep-grass-001", volume: 0.34, delay: 0.07, rate: 0.96 },
    ],
    dark: {
      bg: "#111412",
      card: "#171c19",
      raised: "#202723",
      border: "#2a332e",
      fg: "#e6ece6",
      muted: "#98a69c",
      primary: "#8db596",
      primaryFg: "#0f1611",
      success: "#d2aa65",
      destructive: "#c87266",
      primarySoft: "rgba(141, 181, 150, 0.16)",
    },
    light: {
      bg: "#f2f4ee",
      card: "#fafbf8",
      raised: "#e7ece2",
      border: "#d5ddd0",
      fg: "#1e251f",
      muted: "#546157",
      primary: "#3c6b4c",
      primaryFg: "#fafbf8",
      success: "#875f1b",
      destructive: "#ab5247",
      primarySoft: "rgba(60, 107, 76, 0.12)",
    },
  },
  {
    id: "scholar",
    name: "Scholar",
    palette: "Starry Archive",
    motto: "Small pages compound.",
    rankRange: "Novice -> Grandmaster",
    streakPhrase: "Entry logged",
    foleyNote: "Book open & page flip",
    soundTrim: 0.96,
    layers: [
      { key: "book-open", volume: 0.5, rate: 0.98 },
      { key: "book-flip-1", volume: 0.34, delay: 0.1, rate: 1.02 },
    ],
    dark: {
      bg: "#111319",
      card: "#181b24",
      raised: "#212531",
      border: "#2b303f",
      fg: "#e6e9f2",
      muted: "#99a1b5",
      primary: "#8ca9dc",
      primaryFg: "#0f141f",
      success: "#82ab96",
      destructive: "#c97378",
      primarySoft: "rgba(140, 169, 220, 0.16)",
    },
    light: {
      bg: "#f3f5f8",
      card: "#fbfcfe",
      raised: "#e7ecf3",
      border: "#d5dce7",
      fg: "#1d2230",
      muted: "#555e73",
      primary: "#34568b",
      primaryFg: "#fbfcfe",
      success: "#43725c",
      destructive: "#a64d56",
      primarySoft: "rgba(52, 86, 139, 0.11)",
    },
  },
  {
    id: "mystic",
    name: "Mystic",
    palette: "Amethyst Dusk",
    motto: "Keep the dusk light.",
    rankRange: "Acolyte -> Astral",
    streakPhrase: "Lantern lit",
    foleyNote: "Temple bell & pluck",
    soundTrim: 0.95,
    layers: [
      { key: "impact-bell-heavy-000", volume: 0.34, rate: 0.88, lowpassHz: 2600 },
      { key: "pluck-001", volume: 0.3, delay: 0.09, rate: 0.94, lowpassHz: 3400 },
    ],
    dark: {
      bg: "#141219",
      card: "#1c1923",
      raised: "#25212e",
      border: "#312c3c",
      fg: "#eeeaf4",
      muted: "#a49cb3",
      primary: "#b49fd4",
      primaryFg: "#15101d",
      success: "#83a997",
      destructive: "#c87584",
      primarySoft: "rgba(180, 159, 212, 0.16)",
    },
    light: {
      bg: "#f6f4f9",
      card: "#fcfbfe",
      raised: "#ece7f3",
      border: "#dcd5e6",
      fg: "#231e2c",
      muted: "#5f566e",
      primary: "#624c8b",
      primaryFg: "#fcfbfe",
      success: "#44715c",
      destructive: "#a24d5e",
      primarySoft: "rgba(98, 76, 139, 0.11)",
    },
  },
];

export function getClassSpec(id: HeroClassId): HeroClassSpec {
  return HERO_CLASSES.find((c) => c.id === id) ?? HERO_CLASSES[0];
}

// Shared reactive store across all 4 devlog React islands
let sharedTheme: QuestThemeMode = "dark";
let sharedClassId: HeroClassId = "steward";

const themeListeners = new Set<(m: QuestThemeMode) => void>();
const classListeners = new Set<(id: HeroClassId) => void>();

export function useQuestTheme(): [QuestThemeMode, () => void] {
  const [mode, setMode] = useState<QuestThemeMode>(sharedTheme);
  useEffect(() => {
    const sync = (next: QuestThemeMode) => setMode(next);
    themeListeners.add(sync);
    return () => {
      themeListeners.delete(sync);
    };
  }, []);

  const toggle = () => {
    sharedTheme = sharedTheme === "dark" ? "light" : "dark";
    themeListeners.forEach((fn) => fn(sharedTheme));
  };
  return [mode, toggle];
}

export function useQuestClass(): [HeroClassId, (id: HeroClassId) => void] {
  const [classId, setClassId] = useState<HeroClassId>(sharedClassId);
  useEffect(() => {
    const sync = (next: HeroClassId) => setClassId(next);
    classListeners.add(sync);
    return () => {
      classListeners.delete(sync);
    };
  }, []);

  const select = (next: HeroClassId) => {
    sharedClassId = next;
    classListeners.forEach((fn) => fn(sharedClassId));
  };
  return [classId, select];
}

export function useActiveQuestPalette() {
  const [mode, toggleTheme] = useQuestTheme();
  const [classId, setClassId] = useQuestClass();
  const spec = getClassSpec(classId);
  const tokens = mode === "dark" ? spec.dark : spec.light;
  const stageStyle = {
    "--qd-bg": tokens.bg,
    "--qd-card": tokens.card,
    "--qd-raised": tokens.raised,
    "--qd-border": tokens.border,
    "--qd-fg": tokens.fg,
    "--qd-muted": tokens.muted,
    "--qd-primary": tokens.primary,
    "--qd-primary-fg": tokens.primaryFg,
    "--qd-success": tokens.success,
    "--qd-destructive": tokens.destructive,
    "--qd-primary-soft": tokens.primarySoft,
  } as React.CSSProperties;

  return { mode, toggleTheme, classId, setClassId, spec, tokens, stageStyle };
}
