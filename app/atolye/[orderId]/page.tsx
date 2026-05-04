"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";
import { SiteShell } from "@/components/SiteShell";
import { Img } from "@/components/Img";
import {
  STAGES, getOrder, advanceOrder, addMessage, progressPercent, stageIndex,
  type Order,
} from "@/lib/orders";

export default function AtolyeOrderPage() {
  const params = useParams<{ orderId: string }>();
  const [order, setOrder] = React.useState<Order | null>(null);
  const [msgText, setMsgText] = React.useState("");
  const [stageNote, setStageNote] = React.useState("");

  const load = React.useCallback(() => {
    if (!params.orderId) return;
    setOrder(getOrder(params.orderId));
  }, [params.orderId]);

  React.useEffect(() => { load(); }, [load]);

  if (!order) {
    return (
      <SiteShell>
        <div className="pw-siparis-empty">
          <h1 className="pw-display">Sipariş bulunamadı</h1>
          <Link href="/atolye" className="pw-btn" style={{ marginTop: 14 }}>
            ← ATÖLYE PANELİ
          </Link>
        </div>
      </SiteShell>
    );
  }

  const pct = progressPercent(order.status);
  const curIdx = stageIndex(order.status);
  const isDone = order.status === "TESLIM";

  const sendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!msgText.trim()) return;
    addMessage(order.id, {
      from: "atelier",
      authorName: "Selin · Atölye",
      text: msgText.trim(),
    });
    setMsgText("");
    load();
  };

  const advance = () => {
    advanceOrder(order.id, stageNote.trim() || undefined);
    setStageNote("");
    load();
  };

  return (
    <SiteShell>
      <div className="pw-order">
        <header className="pw-order-head">
          <Link href="/atolye" className="pw-mono pw-order-back">
            ← ATÖLYE PANELİ
          </Link>
          <div className="pw-tag" style={{ color: "var(--muted)" }}>
            ADMIN · {order.id}
          </div>
          <h1 className="pw-display pw-order-title">
            {order.customerName} · {order.modelName}
          </h1>
          <div className="pw-mono pw-muted" style={{ fontSize: 11 }}>
            {order.customerEmail} · DÜĞÜN: {order.weddingDate || "—"} · {order.weddingPlace || "—"}
          </div>
        </header>

        {/* Aşama yönetimi */}
        <section className="pw-order-card">
          <div className="pw-order-card-img">
            <Img seed={order.modelImg} w={400} h={520} />
          </div>
          <div className="pw-order-card-body">
            <div className="pw-tag" style={{ color: "var(--muted)" }}>MEVCUT AŞAMA</div>
            <div className="pw-display" style={{ fontSize: 28, marginTop: 4 }}>
              {STAGES.find((s) => s.key === order.status)?.label}
            </div>

            <div className="pw-mono" style={{
              fontSize: 11, marginTop: 18, display: "flex", justifyContent: "space-between",
            }}>
              <span>İLERLEME</span>
              <span>{curIdx + 1} / {STAGES.length} — %{pct}</span>
            </div>
            <div className="pw-order-bar">
              <div style={{ width: `${pct}%` }} />
            </div>

            {!isDone ? (
              <div style={{ marginTop: 18 }}>
                <label className="pw-label">Aşama notu (opsiyonel)</label>
                <input
                  className="pw-field"
                  placeholder="Müşteriye gösterilecek kısa not..."
                  value={stageNote}
                  onChange={(e) => setStageNote(e.target.value)}
                />
                <button
                  className="pw-btn pw-btn-fill"
                  style={{ marginTop: 14 }}
                  onClick={advance}
                >
                  → SONRAKİ AŞAMAYA İLERLET
                  ({STAGES[curIdx + 1]?.label})
                </button>
              </div>
            ) : (
              <div className="pw-mono" style={{ fontSize: 11, color: "var(--muted)", marginTop: 14 }}>
                ✓ TÜM SÜREÇ TAMAMLANDI
              </div>
            )}
          </div>
        </section>

        {/* Timeline */}
        <section className="pw-order-timeline">
          <div className="pw-mono pw-tag" style={{ color: "var(--muted)", marginBottom: 18 }}>
            SÜREÇ
          </div>
          {STAGES.map((s, i) => {
            const entry = order.timeline.find((t) => t.stage === s.key);
            const done = i <= curIdx;
            const isCurrent = i === curIdx;
            return (
              <div
                key={s.key}
                className={`pw-order-step ${done ? "done" : ""} ${isCurrent ? "current" : ""}`}
              >
                <div className="pw-order-step-dot">
                  {done ? "✓" : String(i + 1).padStart(2, "0")}
                </div>
                <div className="pw-order-step-body">
                  <div className="pw-order-step-label pw-mono">{s.label}</div>
                  <div className="pw-order-step-desc pw-serif">
                    {entry?.note ?? s.desc}
                  </div>
                  {entry?.date && (
                    <div className="pw-order-step-date pw-mono pw-muted">
                      {new Date(entry.date).toLocaleString("tr-TR")}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </section>

        {/* Mesajlaşma */}
        <section className="pw-order-chat">
          <div className="pw-mono pw-tag" style={{ color: "var(--muted)", marginBottom: 18 }}>
            MÜŞTERİYLE YAZIŞMA
          </div>
          <div className="pw-chat-list">
            {order.messages.map((m) => (
              <div
                key={m.id}
                className={`pw-chat-msg ${m.from === "atelier" ? "self" : "other"}`}
              >
                <div className="pw-chat-meta pw-mono">
                  {m.authorName} · {new Date(m.date).toLocaleString("tr-TR")}
                </div>
                <div className="pw-chat-bubble pw-serif">{m.text}</div>
              </div>
            ))}
          </div>
          <form className="pw-chat-form" onSubmit={sendMessage}>
            <input
              className="pw-field"
              placeholder={`${order.customerName}'a yaz...`}
              value={msgText}
              onChange={(e) => setMsgText(e.target.value)}
            />
            <button type="submit" className="pw-btn pw-btn-fill" disabled={!msgText.trim()}>
              GÖNDER →
            </button>
          </form>
        </section>

        {/* Müşteri detayları (atölye için bilgi) */}
        <section className="pw-order-summary">
          <div className="pw-mono pw-tag" style={{ color: "var(--muted)", marginBottom: 18 }}>
            MÜŞTERİ TALEBİ
          </div>
          <dl className="pw-siparis-summary">
            <div><dt>Hikaye</dt><dd>{order.storyNote || "—"}</dd></div>
            <div><dt>Tarz</dt><dd>{order.styleNote || "—"}</dd></div>
            <div><dt>Renk</dt><dd>{order.color?.toUpperCase()}</dd></div>
            <div><dt>Dantel</dt><dd>{order.lace?.toUpperCase()}</dd></div>
            <div><dt>Kuyruk</dt><dd>{order.train?.toUpperCase()}</dd></div>
            <div><dt>Aksesuar</dt><dd>{order.acc?.toUpperCase()}</dd></div>
            <div><dt>Bütçe</dt><dd>{order.budget || "—"}</dd></div>
            {order.measurements && (
              <div>
                <dt>Ölçüler</dt>
                <dd>
                  {Object.entries(order.measurements)
                    .filter(([, v]) => v)
                    .map(([k, v]) => `${k}: ${v}cm`)
                    .join(" · ") || "—"}
                </dd>
              </div>
            )}
          </dl>
          {order.selfieDataUrl && (
            <div style={{ marginTop: 16 }}>
              <div className="pw-tag" style={{ color: "var(--muted)" }}>MÜŞTERİ FOTOĞRAFI</div>
              <Image
                src={order.selfieDataUrl}
                alt=""
                width={220}
                height={220}
                unoptimized
                style={{
                  marginTop: 8,
                  maxWidth: 220,
                  width: "100%",
                  height: "auto",
                  border: "1px solid var(--ink)",
                }}
              />
            </div>
          )}
        </section>
      </div>
    </SiteShell>
  );
}
