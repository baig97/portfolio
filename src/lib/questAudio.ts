import { useEffect, useState } from "react";

export type SoundKey =
  | "door-open-000"
  | "metal-latch"
  | "draw-knife-1"
  | "cloth-1"
  | "impact-metal-heavy-000"
  | "impact-wood-medium-001"
  | "footstep-grass-001"
  | "book-open"
  | "book-flip-1"
  | "impact-bell-heavy-000"
  | "pluck-001"
  | "drop-002"
  | "drop-003"
  | "glass-002"
  | "confirmation-001"
  | "confirmation-002"
  | "confirmation-003"
  | "confirmation-004"
  | "impact-wood-light-004"
  | "belt-handle-2"
  | "click-soft"
  | "handle-coins-2"
  | "creak-1"
  | "creak-2"
  | "jingles-pizzi-04"
  | "jingles-pizzi-10"
  | "jingles-steel-10";

export interface FoleyLayer {
  readonly key: SoundKey;
  readonly volume: number;
  readonly delay?: number;
  readonly rate?: number;
  readonly lowpassHz?: number;
}

const BASE_VOLUME = 0.62;
const AUDIO_BASE = "/audio/quest-app";

let sharedCtx: AudioContext | null = null;
const bufferCache = new Map<SoundKey, Promise<AudioBuffer | null>>();

// Shared mute state across all devlog islands on the page
let soundEnabled = true;
const listeners = new Set<(enabled: boolean) => void>();

export function useQuestSoundToggle(): [boolean, () => void] {
  const [enabled, setEnabled] = useState(soundEnabled);

  useEffect(() => {
    const sync = (next: boolean) => setEnabled(next);
    listeners.add(sync);
    return () => {
      listeners.delete(sync);
    };
  }, []);

  const toggle = () => {
    soundEnabled = !soundEnabled;
    listeners.forEach((fn) => fn(soundEnabled));
    if (soundEnabled) {
      void playFoley([{ key: "click-soft", volume: 0.34, rate: 1.04 }], { force: true });
    }
  };

  return [enabled, toggle];
}

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!sharedCtx) {
    const Ctor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null;
    sharedCtx = new Ctor();
  }
  if (sharedCtx.state === "suspended") {
    void sharedCtx.resume().catch(() => {});
  }
  return sharedCtx;
}

function loadBuffer(key: SoundKey, ctx: AudioContext): Promise<AudioBuffer | null> {
  const cached = bufferCache.get(key);
  if (cached) return cached;

  const promise = fetch(`${AUDIO_BASE}/${key}.mp3`)
    .then((res) => (res.ok ? res.arrayBuffer() : Promise.reject(new Error("missing"))))
    .then((arr) => ctx.decodeAudioData(arr))
    .catch(() => {
      bufferCache.delete(key);
      return null;
    });

  bufferCache.set(key, promise);
  return promise;
}

export function prefetchFoley(keys: readonly SoundKey[]): void {
  if (typeof window === "undefined") return;
  // Warm browser HTTP cache without requiring an AudioContext gesture
  keys.forEach((key) => {
    const url = `${AUDIO_BASE}/${key}.mp3`;
    if (sharedCtx && !bufferCache.has(key)) {
      void loadBuffer(key, sharedCtx);
    } else {
      void fetch(url, { cache: "force-cache" }).catch(() => {});
    }
  });
}

export async function playFoley(
  layers: readonly FoleyLayer[],
  options: { trim?: number; force?: boolean } = {},
): Promise<void> {
  if (!options.force && !soundEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const trim = options.trim ?? 1.0;
  const startBase = ctx.currentTime + 0.01;

  await Promise.all(
    layers.map(async (layer) => {
      const buffer = await loadBuffer(layer.key, ctx);
      if (!buffer) return;
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.playbackRate.value = layer.rate ?? 1.0;

      const gain = ctx.createGain();
      gain.gain.value = Math.min(1, layer.volume * BASE_VOLUME * trim);

      if (layer.lowpassHz) {
        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.value = layer.lowpassHz;
        source.connect(filter);
        filter.connect(gain);
      } else {
        source.connect(gain);
      }
      gain.connect(ctx.destination);
      source.start(startBase + (layer.delay ?? 0));
    }),
  );
}

/** Exact quantity pitch ramp from Quest App (0.92x -> 1.18x) */
export function getQuantityStepRate(ratio: number): number {
  const clamped = Math.max(0, Math.min(1, ratio));
  return Number((0.92 + clamped * 0.26).toFixed(3));
}

/** Exact pentatonic pitch lift across named checklist items */
export function getChecklistItemRate(itemIndex: number, totalItems: number): number {
  const scale = [0.94, 1.0, 1.06, 1.12, 1.19, 1.25];
  if (totalItems <= 1) return 1.0;
  const scaledIdx = Math.round((Math.max(0, itemIndex) / Math.max(1, totalItems - 1)) * 4);
  return scale[Math.min(scale.length - 1, scaledIdx)];
}

/**
 * Clean 3-note synthesized pitch-contour sketch of the deleted descending
 * `jingles-steel-07` Rank-Up bug (F5 -> E4 -> D4) so readers can hear why
 * it felt like a game-over jingle instead of a promotion.
 */
export function playDescendingBugSketch(): void {
  if (!soundEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const notes = [698.46, 329.63, 293.66]; // F5 -> E4 -> D4
  const now = ctx.currentTime + 0.01;
  notes.forEach((freq, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, now + i * 0.16);
    gain.gain.setValueAtTime(0.001, now + i * 0.16);
    gain.gain.exponentialRampToValueAtTime(0.16, now + i * 0.16 + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + i * 0.16 + (i === 2 ? 0.42 : 0.18));
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + i * 0.16);
    osc.stop(now + i * 0.16 + (i === 2 ? 0.44 : 0.2));
  });
}
