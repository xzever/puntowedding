"use client";

import * as React from "react";
import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import { Img } from "@/components/Img";
import { useAuth } from "@/components/auth/AuthProvider";
import { useOrders, STAGES, progressPercent } from "@/lib/orders";

export default function HesabimPage() {
  const { user, openLogin, logout } = useAuth();
  const { orders } = useOrders();

  React.useEffect(() => {
    if (!user) openLogin();
  }, [user, openLogin]);

  if (!user) {
    return (
      <SiteShell>
        <div className="pw-siparis-empty">
          <h1 className="pw-display">Üye girişi gerekli</h1>
        </div>
      </SiteShell>
    );
  }

  return (
    <SiteShell>
      <div className="pw-hesabim">
        <header className="pw-hesabim-head">
          <div className="pw-tag" style={{ color: "var(--muted)" }}>HESAP</div>
          <h1 className="pw-display pw-hesabim-title">
            MERHABA, <span style={{ textTransform: "uppercase" }}>{user.name}</span>
          </h1>
          <div className="pw-hesabim-meta">
            <span className="pw-mono">{user.email}</span>
            <span className="pw-dot" />
            <span className="pw-mono">{user.provider.toUpperCase()} ile giriş</span>
            <span className="pw-dot" />
            <button className="pw-mono pw-hesabim-logout" onClick={logout}>
              ÇIKIŞ YAP
            </button>
          </div>
        </header>

        <section>
          <div className="pw-hesabim-section-title">
            <h2 className="pw-mono">SİPARİŞLERİM ({orders.length})</h2>
            <Link href="/koleksiyon" className="pw-btn">+ YENİ SİPARİŞ</Link>
          </div>

          {orders.length === 0 ? (
            <div className="pw-hesabim-empty">
              <p className="pw-serif" style={{ fontStyle: "italic", color: "var(--muted)" }}>
                Henüz siparişin yok. Koleksiyondan beğendiğin modelle başlayabilirsin.
              </p>
              <Link href="/koleksiyon" className="pw-btn pw-btn-fill" style={{ marginTop: 14 }}>
                KOLEKSİYONU GÖR →
              </Link>
            </div>
          ) : (
            <div className="pw-hesabim-list">
              {orders.map((o) => {
                const pct = progressPercent(o.status);
                const stageLabel = STAGES.find((s) => s.key === o.status)?.label;
                return (
                  <Link key={o.id} href={`/hesabim/siparis/${o.id}`} className="pw-hesabim-card">
                    <div className="pw-hesabim-card-img">
                      <Img seed={o.modelImg} w={300} h={400} />
                    </div>
                    <div className="pw-hesabim-card-body">
                      <div className="pw-tag" style={{ color: "var(--muted)" }}>
                        {o.id} · {new Date(o.createdAt).toLocaleDateString("tr-TR")}
                      </div>
                      <h3 className="pw-display pw-hesabim-card-name">{o.modelName}</h3>

                      <div className="pw-hesabim-card-stage">
                        <span className="pw-mono">{stageLabel}</span>
                        <span className="pw-mono pw-muted">%{pct}</span>
                      </div>
                      <div className="pw-hesabim-card-bar">
                        <div style={{ width: `${pct}%` }} />
                      </div>

                      <div className="pw-hesabim-card-foot">
                        <span className="pw-mono">DÜĞÜN · {o.weddingDate || "—"}</span>
                        <span className="pw-mono">DETAY →</span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </SiteShell>
  );
}
