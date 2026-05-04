"use client";

import type { Order, OrderStage } from "./orders";

const KEY = "punto.orders";
const SEEDED_KEY = "punto.seeded.v3";

interface DemoSpec {
  modelName: string;
  modelImg: string;
  customerName: string;
  customerEmail: string;
  weddingDate: string;
  weddingPlace: string;
  styleNote: string;
  storyNote: string;
  color: string;
  lace: string;
  train: string;
  acc: string;
  budget: string;
  measurements: Order["measurements"];
  status: OrderStage;
  daysAgo: number;
  messages: { from: "customer" | "atelier"; authorName: string; text: string; daysOffset: number; }[];
}

const STAGE_ORDER: OrderStage[] = [
  "TALEP_ALINDI", "TASARIM_ONAYI", "OLCU_KESINLESTI", "KUMAS_SIPARISI",
  "KUMAS_GELDI", "PROVA_1", "PROVA_2", "SON_DUZELTME", "TESLIM",
];

const STAGE_LABELS: Record<OrderStage, string> = {
  TALEP_ALINDI:    "TALEP ALINDI",
  TASARIM_ONAYI:   "TASARIM ONAYI",
  OLCU_KESINLESTI: "ÖLÇÜ KESİNLEŞTİ",
  KUMAS_SIPARISI:  "KUMAŞ SİPARİŞİ",
  KUMAS_GELDI:     "KUMAŞ GELDİ",
  PROVA_1:         "1. PROVA",
  PROVA_2:         "2. PROVA",
  SON_DUZELTME:    "SON DÜZELTME",
  TESLIM:          "TESLİM",
};

const STAGE_NOTES: Record<OrderStage, string> = {
  TALEP_ALINDI:    "Talebin alındı, Selin 24 saat içinde dönecek.",
  TASARIM_ONAYI:   "Eskiz hazır — onayını bekliyoruz.",
  OLCU_KESINLESTI: "Ölçüler kalıp ekibinde, sırada kumaş seçimi.",
  KUMAS_SIPARISI:  "Calais'e dantel siparişi verildi · 7 gün.",
  KUMAS_GELDI:     "Kumaşlar atölyede — ön kesim hazırlığı başladı.",
  PROVA_1:         "Müslin prova hazır, randevu için arıyoruz.",
  PROVA_2:         "Asıl kumaşta dikim sürüyor.",
  SON_DUZELTME:    "Düğüne 2 hafta — kuyruk + dantel uyumu son rötuşta.",
  TESLIM:          "Elbisen sandığında, atölyeden teslim alabilirsin.",
};

const SAMPLES: DemoSpec[] = [
  {
    modelName: "CELESTE",
    modelImg: "bride2",
    customerName: "Elif Yıldırım",
    customerEmail: "elif@example.com",
    weddingDate: "2026-09-14",
    weddingPlace: "Kıyı",
    styleNote: "Sade",
    storyNote: "Bodrum'da denize bakan teras, akşam üstü tören. Çok kalabalık değil.",
    color: "ivory",
    lace: "calais",
    train: "orta",
    acc: "duvak",
    budget: "60-80.000 ₺",
    measurements: { boy: "168", gogus: "88", bel: "66", kalca: "94", kol: "58", omuz: "38", topuk: "8" },
    status: "PROVA_1",
    daysAgo: 42,
    messages: [
      { from: "atelier",  authorName: "Selin · Atölye", text: "Selam Elif! Talebini aldık. Yarın eskiz konusunda sana yazıyorum. ✦", daysOffset: 0 },
      { from: "atelier",  authorName: "Selin · Atölye", text: "Eskiz hazır — bugün kalıp ekibine geçiyor.", daysOffset: 5 },
      { from: "customer", authorName: "Elif Yıldırım",  text: "Çok güzel olmuş! Sırt dekoltesi biraz daha derin olabilir mi?", daysOffset: 5 },
      { from: "atelier",  authorName: "Selin · Atölye", text: "Tabii, not aldım. 1. provada birlikte bakarız.", daysOffset: 6 },
      { from: "atelier",  authorName: "Selin · Atölye", text: "Müslin prova hazır. 4 Mayıs 14:00 nasıl olur?", daysOffset: 38 },
    ],
  },
  {
    modelName: "ALBA",
    modelImg: "bride3",
    customerName: "Zeynep Aksoy",
    customerEmail: "zeynep.a@example.com",
    weddingDate: "2026-07-22",
    weddingPlace: "Saray / Şato",
    styleNote: "Klasik",
    storyNote: "İstanbul'da, akşam yemekli düğün. Anneannem dantelci olduğu için Calais danteli özel anlamı var.",
    color: "kırık beyaz",
    lace: "calais",
    train: "uzun (3m+)",
    acc: "duvak",
    budget: "70-90.000 ₺",
    measurements: { boy: "172", gogus: "90", bel: "70", kalca: "98", kol: "60", omuz: "39", topuk: "10" },
    status: "PROVA_2",
    daysAgo: 67,
    messages: [
      { from: "atelier",  authorName: "Selin · Atölye", text: "Hoş geldin Zeynep, Calais danteli için en iyi parçayı ayırdım.", daysOffset: 0 },
      { from: "customer", authorName: "Zeynep Aksoy",   text: "Anneannemin dantelinden bir parça getirebilir miyim?", daysOffset: 2 },
      { from: "atelier",  authorName: "Selin · Atölye", text: "Çok güzel olur — kuşağa işleyebiliriz. Provada konuşalım.", daysOffset: 2 },
      { from: "atelier",  authorName: "Selin · Atölye", text: "1. prova çok iyi gitti. Asıl kumaşta dikime başlıyoruz.", daysOffset: 45 },
    ],
  },
  {
    modelName: "NUIT",
    modelImg: "bride4",
    customerName: "Defne Kaya",
    customerEmail: "defnek@example.com",
    weddingDate: "2026-12-31",
    weddingPlace: "Şehir / Otel",
    styleNote: "Cüretkar",
    storyNote: "Yılbaşı gecesi, otel salonunda — gece partisi. Couture, dramatik isterim.",
    color: "ivory",
    lace: "yok",
    train: "kısa",
    acc: "bel kuşağı",
    budget: "100.000+ ₺",
    measurements: { boy: "170", gogus: "86", bel: "64", kalca: "92", kol: "57", omuz: "37", topuk: "12" },
    status: "TASARIM_ONAYI",
    daysAgo: 8,
    messages: [
      { from: "atelier",  authorName: "Selin · Atölye", text: "Yılbaşı için harika bir hikaye Defne — couture'a girişelim.", daysOffset: 0 },
      { from: "atelier",  authorName: "Selin · Atölye", text: "Üç eskiz hazırladım, yarın paylaşacağım.", daysOffset: 4 },
    ],
  },
  {
    modelName: "OLIVE",
    modelImg: "bride8",
    customerName: "Su Demir",
    customerEmail: "sudemir@example.com",
    weddingDate: "2026-06-04",
    weddingPlace: "Civil / Nikah dairesi",
    styleNote: "Sade",
    storyNote: "Sadece nikah — kısa, beyaz, abartısız. 30 kişi.",
    color: "kırık beyaz",
    lace: "yok",
    train: "yok",
    acc: "yok",
    budget: "30-40.000 ₺",
    measurements: { boy: "165", gogus: "82", bel: "62", kalca: "88", kol: "55", omuz: "36", topuk: "6" },
    status: "TESLIM",
    daysAgo: 92,
    messages: [
      { from: "atelier",  authorName: "Selin · Atölye", text: "Selam Su, sade nikah elbisesi en sevdiğimiz işlerden.", daysOffset: 0 },
      { from: "customer", authorName: "Su Demir",       text: "Teşekkürler — minimal istiyorum, dantel olmasın hiç.", daysOffset: 1 },
      { from: "atelier",  authorName: "Selin · Atölye", text: "Anlaştık, kıvrımlı krep ile gidiyoruz.", daysOffset: 1 },
      { from: "atelier",  authorName: "Selin · Atölye", text: "Elbisen hazır, sandığa yerleştirdik. Yarın gel alabilirsin ✦", daysOffset: 88 },
      { from: "customer", authorName: "Su Demir",       text: "Mükemmel olmuş. Çok teşekkürler.", daysOffset: 90 },
    ],
  },
  {
    modelName: "LUCE",
    modelImg: "bride7",
    customerName: "Beren Acar",
    customerEmail: "berena@example.com",
    weddingDate: "2026-10-19",
    weddingPlace: "Saray / Şato",
    styleNote: "Klasik",
    storyNote: "Büyük tören, 300 kişi. Üç metrelik kuyruk istiyorum — gerçek kraliyet hissi.",
    color: "şampanya",
    lace: "chantilly",
    train: "uzun (3m+)",
    acc: "duvak",
    budget: "100.000+ ₺",
    measurements: { boy: "175", gogus: "88", bel: "68", kalca: "96", kol: "61", omuz: "40", topuk: "10" },
    status: "KUMAS_SIPARISI",
    daysAgo: 18,
    messages: [
      { from: "atelier",  authorName: "Selin · Atölye", text: "Beren hoş geldin — Saray düğünü için LUCE mükemmel seçim.", daysOffset: 0 },
      { from: "atelier",  authorName: "Selin · Atölye", text: "Eskiz onaylandı. Calais'ten Chantilly geliyor, 7 gün içinde.", daysOffset: 12 },
    ],
  },
];

function makeOrder(s: DemoSpec, idx: number): Order {
  const now = Date.now();
  const created = new Date(now - s.daysAgo * 86400_000).toISOString();
  const curIdx = STAGE_ORDER.indexOf(s.status);

  // Timeline — başlangıçtan mevcut aşamaya kadar tüm geçmiş
  const timeline = STAGE_ORDER.slice(0, curIdx + 1).map((stage, i) => {
    const dayOffset = (i / Math.max(curIdx, 1)) * s.daysAgo;
    return {
      stage,
      date: new Date(now - (s.daysAgo - dayOffset) * 86400_000).toISOString(),
      note: STAGE_NOTES[stage],
    };
  });

  const messages = s.messages.map((m, i) => ({
    id: `m${idx}_${i}`,
    from: m.from,
    authorName: m.authorName,
    text: m.text,
    date: new Date(now - (s.daysAgo - m.daysOffset) * 86400_000).toISOString(),
  }));

  return {
    id: `ORD-2026-${String(247 + idx).padStart(4, "0")}`,
    modelId: s.modelName,
    modelName: s.modelName,
    modelImg: s.modelImg,
    customerName: s.customerName,
    customerEmail: s.customerEmail,
    status: s.status,
    createdAt: created,
    weddingDate: s.weddingDate,
    weddingPlace: s.weddingPlace,
    styleNote: s.styleNote,
    storyNote: s.storyNote,
    measurements: s.measurements,
    color: s.color,
    lace: s.lace,
    train: s.train,
    acc: s.acc,
    budget: s.budget,
    timeline,
    messages,
  };
}

/** İlk açılışta demo verilerini ekler. localStorage'a tek sefer marker bırakır. */
export function seedDemoIfEmpty() {
  if (typeof window === "undefined") return;
  try {
    const seeded = localStorage.getItem(SEEDED_KEY);
    if (seeded) return;
    const existing = localStorage.getItem(KEY);
    const list = existing ? (JSON.parse(existing) as Order[]) : [];
    const demoOrders = SAMPLES.map((s, i) => makeOrder(s, i));
    // Var olan siparişlerle birleştir (kullanıcının kendi siparişleri korunur)
    const merged = [...demoOrders, ...list];
    localStorage.setItem(KEY, JSON.stringify(merged));
    localStorage.setItem(SEEDED_KEY, "1");
  } catch {}
}

/** Demo veriyi sıfırla — atölye paneline buton koyabilirsin */
export function resetDemoSeed() {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(KEY);
    localStorage.removeItem(SEEDED_KEY);
    seedDemoIfEmpty();
  } catch {}
}
