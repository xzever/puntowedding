"use client";

import * as React from "react";

export interface SavedItem {
  id: string;          // reel id veya model id
  type: "reel" | "model";
  title: string;
  img: string;         // seed
  url: string;         // /hikayeler#reel-1 vb
  date: string;        // ISO
}

const KEY = "punto.saved";

function read(): SavedItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as SavedItem[]) : [];
  } catch { return []; }
}
function write(items: SavedItem[]) {
  try { localStorage.setItem(KEY, JSON.stringify(items)); } catch {}
}

const EVENT = "punto-saved-change";

function emit() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(EVENT));
  }
}

export function isSaved(id: string): boolean {
  return read().some((s) => s.id === id);
}

export function toggleSaved(item: Omit<SavedItem, "date">): boolean {
  const all = read();
  const i = all.findIndex((s) => s.id === item.id);
  if (i >= 0) {
    all.splice(i, 1);
    write(all);
    emit();
    return false;
  }
  all.unshift({ ...item, date: new Date().toISOString() });
  write(all);
  emit();
  return true;
}

export function listSaved(): SavedItem[] { return read(); }

/** Reactive hook — bir öğenin kayıtlı olup olmadığını izler */
export function useIsSaved(id: string): [boolean, () => boolean] {
  const [saved, setSaved] = React.useState(false);
  React.useEffect(() => {
    setSaved(isSaved(id));
    const sync = () => setSaved(isSaved(id));
    window.addEventListener(EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, [id]);
  return [saved, () => isSaved(id)];
}

/** Kayıtlıların reactive listesi */
export function useSavedList(): SavedItem[] {
  const [items, setItems] = React.useState<SavedItem[]>([]);
  React.useEffect(() => {
    setItems(read());
    const sync = () => setItems(read());
    window.addEventListener(EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);
  return items;
}
