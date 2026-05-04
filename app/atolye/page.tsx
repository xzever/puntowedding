"use client";

import * as React from "react";
import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import { Img } from "@/components/Img";
import { useOrders, STAGES, progressPercent } from "@/lib/orders";
import { resetDemoSeed } from "@/lib/seed";

export default function AtolyePage() {
  const { orders } = useOrders();
  const [filter, setFilter] = React.useState<"all" | "active" | "done">("all");

  const filtered = React.useMemo(() => {
    if (filter === "active") return orders.filter((o) => o.status !== "TESLIM");
    if (filter === "done") return orders.filter((o) => o.status === "TESLIM");
    return orders;
  }, [orders, filter]);

  return (
    <SiteShell>
      <div className="pw-hesabim">
        <header className="pw-hesabim-head">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12 }}>
            <div>
              <div className="pw-tag" style={{ color: "var(--muted)" }}>ATÖLYE PANELİ · ADMIN</div>
              <h1 className="pw-display pw-hesabim-title">SİPARİŞ YÖNETİMİ</h1>
              <p className="pw-serif" style={{ fontStyle: "italic", color: "var(--muted)", marginTop: 8 }}>
                Tüm gelen talepleri buradan yönetir, aşamayı ilerletir ve müşteriye yazarsın.
              </p>
            </div>
            <button
              className="pw-btn"
              style={{ fontSize: 9, padding: "6px 12px" }}
              onClick={() => {
                if (confirm("Tüm siparişleri silip demo verisini yeniden yükle?")) {
                  resetDemoSeed();
                  location.reload();
                }
              }}
              title="localStorage'ı temizle ve demo verisini yeniden yükle"
            >
              ↻ DEMO SIFIRLA
            </button>
          </div>
        </header>

        <div className="pw-hesabim-section-title">
          <h2 className="pw-mono">SİPARİŞLER ({filtered.length})</h2>
          <div style={{ display: "flex", gap: 10 }}>
            {[
              { k: "all", l: "TÜMÜ" },
              { k: "active", l: "AKTİF" },
              { k: "done", l: "TAMAMLANDI" },
            ].map((f) => (
              <button
                key={f.k}
                onClick={() => setFilter(f.k as "all" | "active" | "done")}
                className="pw-mono"
                style={{
                  fontSize: 10,
                  letterSpacing: ".14em",
                  padding: "6px 12px",
                  border: "1px solid var(--ink)",
                  background: filter === f.k ? "var(--ink)" : "transparent",
                  color: filter === f.k ? "var(--paper)" : "var(--ink)",
                  cursor: "pointer",
                }}
              >
                {f.l}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="pw-hesabim-empty">
            <p className="pw-serif" style={{ fontStyle: "italic", color: "var(--muted)" }}>
              Bu kategoride sipariş yok.
            </p>
          </div>
        ) : (
          <div className="pw-hesabim-list">
            {filtered.map((o) => {
              const pct = progressPercent(o.status);
              const stageLabel = STAGES.find((s) => s.key === o.status)?.label;
              const lastMsg = o.messages[o.messages.length - 1];
              return (
                <Link
                  key={o.id}
                  href={`/atolye/${o.id}`}
                  className="pw-hesabim-card"
                >
                  <div className="pw-hesabim-card-img">
                    <Img seed={o.modelImg} w={300} h={400} />
                  </div>
                  <div className="pw-hesabim-card-body">
                    <div className="pw-tag" style={{ color: "var(--muted)" }}>
                      {o.id} · {new Date(o.createdAt).toLocaleDateString("tr-TR")}
                    </div>
                    <h3 className="pw-display pw-hesabim-card-name">
                      {o.customerName || "—"} · {o.modelName}
                    </h3>
                    <div className="pw-mono" style={{ fontSize: 10, color: "var(--muted)" }}>
                      {o.customerEmail || "—"} · DÜĞÜN: {o.weddingDate || "—"}
                    </div>

                    <div className="pw-hesabim-card-stage">
                      <span className="pw-mono">{stageLabel}</span>
                      <span className="pw-mono pw-muted">%{pct}</span>
                    </div>
                    <div className="pw-hesabim-card-bar">
                      <div style={{ width: `${pct}%` }} />
                    </div>

                    {lastMsg && (
                      <div
                        className="pw-mono"
                        style={{
                          fontSize: 10,
                          color: "var(--muted)",
                          marginTop: 10,
                          fontStyle: "italic",
                        }}
                      >
                        SON MESAJ · {lastMsg.from === "customer" ? lastMsg.authorName : "SELİN"}: &ldquo;
                        {lastMsg.text.slice(0, 60)}
                        {lastMsg.text.length > 60 && "…"}&rdquo;
                      </div>
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </SiteShell>
  );
}
