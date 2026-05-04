"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";
import { SiteShell } from "@/components/SiteShell";
import { Img } from "@/components/Img";
import { useAuth } from "@/components/auth/AuthProvider";
import {
  STAGES, getOrder, advanceOrder, addMessage, progressPercent, stageIndex,
  type Order,
} from "@/lib/orders";

export default function OrderDetailPage() {
  const params = useParams<{ orderId: string }>();
  const { user } = useAuth();
  const [order, setOrder] = React.useState<Order | null>(null);
  const [msgText, setMsgText] = React.useState("");

  const load = React.useCallback(() => {
    if (!params.orderId) return;
    setOrder(getOrder(params.orderId));
  }, [params.orderId]);

  React.useEffect(() => { load(); }, [load]);

  const sendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!order || !msgText.trim() || !user) return;
    addMessage(order.id, {
      from: "customer",
      authorName: user.name,
      text: msgText.trim(),
    });
    setMsgText("");
    load();
  };

  if (!order) {
    return (
      <SiteShell>
        <div className="pw-siparis-empty">
          <h1 className="pw-display">Sipariş bulunamadı</h1>
          <Link href="/hesabim" className="pw-btn" style={{ marginTop: 14 }}>← HESABIM</Link>
        </div>
      </SiteShell>
    );
  }

  const pct = progressPercent(order.status);
  const curIdx = stageIndex(order.status);
  const isDone = order.status === "TESLIM";

  const next = () => {
    advanceOrder(order.id);
    load();
  };

  return (
    <SiteShell>
      <div className="pw-order">
        <header className="pw-order-head">
          <Link href="/hesabim" className="pw-mono pw-order-back">← HESABIM</Link>
          <div className="pw-tag" style={{ color: "var(--muted)" }}>{order.id}</div>
          <h1 className="pw-display pw-order-title">{order.modelName}</h1>
          <div className="pw-mono pw-muted" style={{ fontSize: 11 }}>
            {new Date(order.createdAt).toLocaleString("tr-TR")} · DÜĞÜN: {order.weddingDate || "—"}
          </div>
        </header>

        <section className="pw-order-card">
          <div className="pw-order-card-img">
            <Img seed={order.modelImg} w={400} h={520} />
          </div>
          <div className="pw-order-card-body">
            <div className="pw-tag" style={{ color: "var(--muted)" }}>DURUM</div>
            <div className="pw-display" style={{ fontSize: 28, marginTop: 4 }}>
              {STAGES.find((s) => s.key === order.status)?.label}
            </div>
            <p className="pw-serif" style={{ fontStyle: "italic", marginTop: 6, color: "var(--muted)" }}>
              {STAGES.find((s) => s.key === order.status)?.desc}
            </p>

            <div className="pw-mono" style={{
              fontSize: 11, marginTop: 18, display: "flex",
              justifyContent: "space-between",
            }}>
              <span>İLERLEME</span>
              <span>{curIdx + 1} / {STAGES.length} — %{pct}</span>
            </div>
            <div className="pw-order-bar">
              <div style={{ width: `${pct}%` }} />
            </div>

            {!isDone && (
              <button className="pw-btn pw-btn-fill" style={{ marginTop: 18 }} onClick={next}>
                BİR SONRAKİ AŞAMAYA GEÇ → (DEMO)
              </button>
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
              <div key={s.key} className={`pw-order-step ${done ? "done" : ""} ${isCurrent ? "current" : ""}`}>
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
            ATÖLYEYLE YAZIŞMA
          </div>
          <div className="pw-chat-list">
            {order.messages.map((m) => (
              <div
                key={m.id}
                className={`pw-chat-msg ${m.from === "customer" ? "self" : "other"}`}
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
              placeholder="Selin'e bir şey yaz..."
              value={msgText}
              onChange={(e) => setMsgText(e.target.value)}
            />
            <button type="submit" className="pw-btn pw-btn-fill" disabled={!msgText.trim()}>
              GÖNDER →
            </button>
          </form>
        </section>

        {/* Form özeti */}
        <section className="pw-order-summary">
          <div className="pw-mono pw-tag" style={{ color: "var(--muted)", marginBottom: 18 }}>
            SİPARİŞ DETAYLARI
          </div>
          <dl className="pw-siparis-summary">
            <div><dt>Düğün yeri</dt><dd>{order.weddingPlace || "—"}</dd></div>
            <div><dt>Tarz</dt><dd>{order.styleNote || "—"}</dd></div>
            <div><dt>Hikaye</dt><dd>{order.storyNote || "—"}</dd></div>
            <div><dt>Renk</dt><dd>{order.color?.toUpperCase()}</dd></div>
            <div><dt>Dantel</dt><dd>{order.lace?.toUpperCase()}</dd></div>
            <div><dt>Kuyruk</dt><dd>{order.train?.toUpperCase()}</dd></div>
            <div><dt>Aksesuar</dt><dd>{order.acc?.toUpperCase()}</dd></div>
            <div><dt>Bütçe</dt><dd>{order.budget || "—"}</dd></div>
            {order.measurements && Object.values(order.measurements).some(Boolean) && (
              <div>
                <dt>Ölçüler</dt>
                <dd>
                  {Object.entries(order.measurements)
                    .filter(([, v]) => v)
                    .map(([k, v]) => `${k}: ${v}cm`)
                    .join(" · ")}
                </dd>
              </div>
            )}
          </dl>
          {order.selfieDataUrl && (
            <div style={{ marginTop: 16 }}>
              <div className="pw-tag" style={{ color: "var(--muted)" }}>
                YÜKLEDİĞİN FOTOĞRAF
              </div>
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
