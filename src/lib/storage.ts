"use client";

// Small localStorage layer. All Masari data stays on the user's device.
// useSyncExternalStore keeps every component in sync and avoids hydration mismatches
// (the server snapshot is `undefined`, meaning "not loaded yet").

import { useCallback, useSyncExternalStore } from "react";
import type { BacInput } from "./bac";
import type { StreamCode } from "@/data/streams";
import type { RiasecLetter } from "@/data/schools";

export const KEYS = {
  name: "masari_user_name",
  role: "masari_user_role",
  avatar: "masari_user_avatar",
  level: "masari_user_level",
  track: "masari_user_track",
  mentorExp: "masari_mentor_exp",
  mentorCert: "masari_mentor_cert",
  riasec: "masari_riasec",
  bac: "masari_bac",
  favorites: "masari_favorites",
  checklist: "masari_checklist",
  account: "masari_account", // email of the signed-in Google account, when there is one
  compare: "masari_compare", // school ids picked for the comparison page (this device only)
  riasecProgress: "masari_riasec_progress", // answers of an unfinished RIASEC test
} as const;

export const MAX_COMPARE = 3;

// Results that are copied to the user's account when signed in with Google.
export const SYNCED_KEYS = {
  riasec: KEYS.riasec,
  bac: KEYS.bac,
  favorites: KEYS.favorites,
  checklist: KEYS.checklist,
} as const;

export type SavedRiasec = { code: string; top: RiasecLetter[]; percents: Record<RiasecLetter, number>; savedAt: string };
export type SavedBac = BacInput & { stream: StreamCode; savedAt: string };

const EVENT = "masari-storage";

export function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(EVENT, callback);
  };
}

function notify() {
  window.dispatchEvent(new Event(EVENT));
}

/** Raw string value. `undefined` until the client has loaded, `null` when absent. */
export function useStoredString(key: string): string | null | undefined {
  return useSyncExternalStore(
    subscribe,
    () => window.localStorage.getItem(key),
    () => undefined,
  );
}

const parseCache = new Map<string, unknown>();
function parse<T>(raw: string): T | null {
  if (!parseCache.has(raw)) {
    try {
      parseCache.set(raw, JSON.parse(raw));
    } catch {
      parseCache.set(raw, null);
    }
  }
  return parseCache.get(raw) as T | null;
}

export function writeJSON(key: string, value: unknown) {
  window.localStorage.setItem(key, JSON.stringify(value));
  notify();
}

export function writeString(key: string, value: string) {
  window.localStorage.setItem(key, value);
  notify();
}

export function removeKeys(keys: string[]) {
  keys.forEach((k) => window.localStorage.removeItem(k));
  notify();
}

/** Parsed JSON value: `undefined` while loading, `null` when absent. */
export function useStoredJSON<T>(key: string): T | null | undefined {
  const raw = useStoredString(key);
  if (raw === undefined) return undefined;
  if (raw === null) return null;
  return parse<T>(raw);
}

export function useFavorites() {
  const stored = useStoredJSON<string[]>(KEYS.favorites);
  const favorites = stored ?? [];
  const toggle = useCallback((id: string) => {
    const current = parse<string[]>(window.localStorage.getItem(KEYS.favorites) ?? "[]") ?? [];
    writeJSON(KEYS.favorites, current.includes(id) ? current.filter((x) => x !== id) : [...current, id]);
  }, []);
  return { favorites, toggle, loaded: stored !== undefined };
}

export function useCompare() {
  const stored = useStoredJSON<string[]>(KEYS.compare);
  const ids = stored ?? [];
  const toggle = useCallback((id: string) => {
    const current = parse<string[]>(window.localStorage.getItem(KEYS.compare) ?? "[]") ?? [];
    if (current.includes(id)) writeJSON(KEYS.compare, current.filter((x) => x !== id));
    else if (current.length < MAX_COMPARE) writeJSON(KEYS.compare, [...current, id]);
  }, []);
  const clear = useCallback(() => writeJSON(KEYS.compare, []), []);
  return { ids, toggle, clear, full: ids.length >= MAX_COMPARE };
}

// The profile window (LoginGate, mounted once in the layout) opens on this event.
export const OPEN_PROFILE_EVENT = "masari-open-profile";
export type ProfileRole = "student" | "mentor";

export function openProfile(role: ProfileRole = "student") {
  window.dispatchEvent(new CustomEvent<ProfileRole>(OPEN_PROFILE_EVENT, { detail: role }));
}

export function useProfile() {
  return {
    account: useStoredString(KEYS.account),
    name: useStoredString(KEYS.name),
    role: useStoredString(KEYS.role),
    avatar: useStoredString(KEYS.avatar),
    level: useStoredString(KEYS.level),
    track: useStoredString(KEYS.track),
  };
}
