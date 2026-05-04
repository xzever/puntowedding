"use client";

import * as React from "react";

export type OrderStage =
  | "TALEP_ALINDI"
  | "TASARIM_ONAYI"
  | "OLCU_KESINLESTI"
  | "KUMAS_SIPARISI"
  | "KUMAS_GELDI"
  | "PROVA_1"
  | "PROVA_2"
  | "SON_DUZELTME"
  | "TESLIM";

export const STAGES: { key: OrderStage; label: string; desc: string }[] = [
  { key: "TALEP_ALINDI",     label: "TALEP ALINDI",     desc: "Form geldi, inceleniyor" },
  { key: "TASARIM_ONAYI",    label: "TASARIM ONAYI",    desc: "Eskiz hazır, onayını bekliyoruz" },
  { key: "OLCU_KESINLESTI",  label: "ÖLÇÜ KESİNLEŞTİ",  desc: "Kalıp çizildi, dikim ekibinde" },
  { key: "KUMAS_SIPARISI",   label: "KUMAŞ SİPARİŞİ",   desc: "Calais ve Como'ya sipariş verildi" },
  { key: "KUMAS_GELDI",      label: "KUMAŞ GELDİ",      desc: "Kumaş atölyede" },
  { key: "PROVA_1",          label: "1. PROVA",         desc: "Müslin prova hazır" },
  { key: "PROVA_2",          label: "2. PROVA",         desc: "Asıl kumaşta dikim" },
  { key: "SON_DUZELTME",     label: "SON DÜZELTME",     desc: "Düğüne 2 hafta — son rötuşlar" },
  { key: "TESLIM",           label: "TESLİM",           desc: "Sandığında, hazır" },
];

export interface OrderTimelineEntry {
  stage: OrderStage;
  date: string;       // ISO
  note?: string;      // atölyenin notu
}

export interface OrderMessage {
  id: string;
  from: "customer" | "atelier";
  authorName: string;
  text: string;
  date: string;       // ISO
}

export interface Order {
  id: string;             // ORD-2026-0247
  modelId: string;        // CELESTE
  modelName: string;
  modelImg: string;       // seed
  status: OrderStage;     // current stage
  createdAt: string;      // ISO

  // Form bilgileri
  weddingDate?: string;
  weddingPlace?: string;
  styleNote?: string;
  storyNote?: string;

  measurements?: {
    boy?: string;
    gogus?: string;
    bel?: string;
    kalca?: string;
    kol?: string;
    omuz?: string;
    topuk?: string;
  };

  selfieDataUrl?: string;   // base64 — demo için

  color?: string;
  lace?: string;
  train?: string;
  acc?: string;
  budget?: string;

  timeline: OrderTimelineEntry[];
  messages: OrderMessage[];
  customerName?: string;
  customerEmail?: string;
}

const KEY = "punto.orders";

function read(): Order[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Order[]) : [];
  } catch {
    return [];
  }
}

function write(orders: Order[]) {
  try { localStorage.setItem(KEY, JSON.stringify(orders)); } catch {}
}

function genId() {
  const n = String(Math.floor(Math.random() * 9000) + 1000);
  const yr = new Date().getFullYear();
  return `ORD-${yr}-${n}`;
}

/** Yeni sipariş kaydet, ID döndür. */
export function createOrder(data: Omit<Order, "id" | "status" | "createdAt" | "timeline" | "messages">): Order {
  const now = new Date().toISOString();
  const order: Order = {
    ...data,
    id: genId(),
    status: "TALEP_ALINDI",
    createdAt: now,
    timeline: [
      { stage: "TALEP_ALINDI", date: now, note: "Talebin bize ulaştı. Selin 24 saat içinde dönecek." },
    ],
    messages: [
      {
        id: "m0",
        from: "atelier",
        authorName: "Selin · Atölye",
        text: "Selam! Talebini aldık. En geç yarın akşam ölçü ve eskiz konusunda sana döneceğim. ✦",
        date: now,
      },
    ],
  };
  const all = read();
  all.unshift(order);
  write(all);
  return order;
}

/** Mesaj ekle. */
export function addMessage(orderId: string, msg: Omit<OrderMessage, "id" | "date">): Order | null {
  const all = read();
  const i = all.findIndex((o) => o.id === orderId);
  if (i < 0) return null;
  all[i].messages.push({
    ...msg,
    id: `m${Date.now()}`,
    date: new Date().toISOString(),
  });
  write(all);
  return all[i];
}

/** Bir sonraki aşamaya ilerlet (demo amaçlı). */
export function advanceOrder(id: string, note?: string): Order | null {
  const all = read();
  const i = all.findIndex((o) => o.id === id);
  if (i < 0) return null;
  const cur = all[i];
  const idx = STAGES.findIndex((s) => s.key === cur.status);
  if (idx < 0 || idx >= STAGES.length - 1) return cur;
  const next = STAGES[idx + 1];
  cur.status = next.key;
  cur.timeline.push({
    stage: next.key,
    date: new Date().toISOString(),
    note: note ?? next.desc,
  });
  write(all);
  return cur;
}

export function listOrders(): Order[] {
  return read();
}

export function getOrder(id: string): Order | null {
  return read().find((o) => o.id === id) ?? null;
}

/** React hook — orders + reactivity */
export function useOrders() {
  const [orders, setOrders] = React.useState<Order[]>([]);

  const refresh = React.useCallback(() => setOrders(read()), []);

  React.useEffect(() => {
    refresh();
    const onStorage = (e: StorageEvent) => {
      if (e.key === KEY) refresh();
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [refresh]);

  return { orders, refresh };
}

export function progressPercent(status: OrderStage): number {
  const idx = STAGES.findIndex((s) => s.key === status);
  return Math.round(((idx + 1) / STAGES.length) * 100);
}

export function stageIndex(status: OrderStage): number {
  return STAGES.findIndex((s) => s.key === status);
}
