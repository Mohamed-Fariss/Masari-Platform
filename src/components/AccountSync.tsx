"use client";

// Keeps the device in step with the Google account:
// 1. on load, copies the account's profile and results into localStorage (the rest of the app reads from there);
// 2. results the user already had on this device but not in the account are uploaded once;
// 3. afterwards every change to a synced result is saved to the account.

import { useEffect } from "react";
import { KEYS, SYNCED_KEYS, subscribe, removeKeys, writeString } from "@/lib/storage";

type SyncedKey = keyof typeof SYNCED_KEYS;

type AccountResponse =
  | { enabled: false }
  | {
      enabled: true;
      user: null | { email: string; name: string | null; image: string | null };
      profile?: { name: string | null; role: string | null; level: string | null; track: string | null; mentorExp: string | null };
      data?: Partial<Record<SyncedKey, unknown>>;
    };

function push(key: SyncedKey, raw: string | null) {
  let value: unknown = null;
  try {
    value = raw === null ? null : JSON.parse(raw);
  } catch {
    return;
  }
  fetch("/api/account/data", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ key, value }),
    keepalive: true,
  }).catch(() => {});
}

export default function AccountSync() {
  useEffect(() => {
    let cancelled = false;
    let unsubscribe = () => {};
    const timers = new Map<SyncedKey, number>();
    const lastSent = new Map<SyncedKey, string | null>();
    const keys = Object.keys(SYNCED_KEYS) as SyncedKey[];

    (async () => {
      let acc: AccountResponse;
      try {
        const res = await fetch("/api/account", { cache: "no-store" });
        if (!res.ok) return;
        acc = await res.json();
      } catch {
        return;
      }
      if (cancelled || !acc.enabled) return;

      const ls = window.localStorage;
      if (!acc.user) {
        // Signed out elsewhere (or session expired): forget the account link on this device.
        if (ls.getItem(KEYS.account)) removeKeys([KEYS.account]);
        return;
      }

      const p = acc.profile;
      const hasServerProfile = Boolean(p?.level || p?.role === "mentor");
      const localRole = ls.getItem(KEYS.role);
      const localLevel = ls.getItem(KEYS.level);
      let displayName = (hasServerProfile && p?.name) || ls.getItem(KEYS.name) || p?.name || acc.user.name || acc.user.email;

      // A profile filled on this device before linking Google: save it in the account once.
      if (!hasServerProfile && (localLevel || localRole === "mentor")) {
        fetch("/api/account", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: displayName,
            role: localRole ?? "student",
            level: localLevel,
            track: ls.getItem(KEYS.track),
            mentorExp: ls.getItem(KEYS.mentorExp),
          }),
        }).catch(() => {});
      } else if (hasServerProfile && p?.name) {
        displayName = p.name;
      }

      ls.setItem(KEYS.account, acc.user.email);
      if (acc.user.image && !ls.getItem(KEYS.avatar)) ls.setItem(KEYS.avatar, acc.user.image);
      if (p?.role) ls.setItem(KEYS.role, p.role);
      if (p?.level) ls.setItem(KEYS.level, p.level);
      if (p?.track) ls.setItem(KEYS.track, p.track);
      if (p?.mentorExp) ls.setItem(KEYS.mentorExp, p.mentorExp);

      for (const k of keys) {
        const server = acc.data?.[k];
        if (server !== undefined && server !== null) {
          ls.setItem(SYNCED_KEYS[k], JSON.stringify(server));
        } else if (ls.getItem(SYNCED_KEYS[k]) !== null) {
          push(k, ls.getItem(SYNCED_KEYS[k]));
        }
        lastSent.set(k, ls.getItem(SYNCED_KEYS[k]));
      }

      // Written last, with a notification, so every component re-reads the profile at once.
      writeString(KEYS.name, displayName);

      unsubscribe = subscribe(() => {
        if (!ls.getItem(KEYS.account)) return; // signed out on this device
        for (const k of keys) {
          const current = ls.getItem(SYNCED_KEYS[k]);
          if (current === lastSent.get(k)) continue;
          lastSent.set(k, current);
          window.clearTimeout(timers.get(k));
          timers.set(k, window.setTimeout(() => push(k, current), 800));
        }
      });
    })();

    return () => {
      cancelled = true;
      unsubscribe();
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  return null;
}
