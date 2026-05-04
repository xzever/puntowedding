"use client";

import * as React from "react";
import NextImage from "next/image";
import { useRouter } from "next/navigation";
import { Img } from "@/components/Img";
import { Lightbox } from "@/components/Lightbox";
import { useRequireAuth } from "@/components/auth/AuthProvider";
import {
  COLLECTION, CATEGORIES, imagesOf,
  type Category, type CollectionItem,
} from "@/lib/collection";

export function Koleksiyon() {
  const [active, setActive] = React.useState<Category | "ALL">("ALL");
  const [lightbox, setLightbox] = React.useState<{ item: CollectionItem; idx: number } | null>(null);
  const guarded = useRequireAuth();
  const router = useRouter();

  const filtered = React.useMemo(
    () =>
      active === "ALL"
        ? COLLECTION
        : COLLECTION.filter((p) => p.cat === active),
    [active]
  );

  return (
    <section id="koleksiyon" className="pw-lookbook">
      {/* HEAD — sade başlık + filtre */}
      <header className="pw-lb-head">
        <div className="pw-lb-head-l">
          <div className="pw-tag" style={{ color: "var(--muted)" }}>
            SS · MMXXVI · {COLLECTION.length} PARÇA
          </div>
          <h1 className="pw-display pw-lb-title">KOLEKSİYON</h1>
        </div>
        <div className="pw-lb-head-r">
          <p
            className="pw-serif"
            style={{
              fontSize: 16,
              fontStyle: "italic",
              lineHeight: 1.5,
              maxWidth: 380,
              color: "var(--ink)",
              opacity: 0.85,
            }}
          >
            Her elbise sizin için tek tek dikilir. Doğal kumaşlar, el işi danteller,
            geleneksel kalıplar.
          </p>
        </div>
      </header>

      {/* TABS */}
      <div className="pw-lb-tabs">
        {CATEGORIES.map((c) => {
          const count =
            c.key === "ALL"
              ? COLLECTION.length
              : COLLECTION.filter((p) => p.cat === c.key).length;
          if (count === 0 && c.key !== "ALL") return null;
          const isActive = active === c.key;
          return (
            <button
              key={c.key}
              onClick={() => setActive(c.key)}
              className="pw-lb-tab"
              style={{
                borderBottom: isActive
                  ? "1px solid var(--ink)"
                  : "1px solid transparent",
                color: isActive ? "var(--ink)" : "var(--muted)",
                fontWeight: isActive ? 700 : 400,
              }}
            >
              {c.label}
              <span className="pw-lb-tab-count">{count}</span>
            </button>
          );
        })}
      </div>

      {/* GRID — 2 kolon, alternating offset */}
      <div className="pw-lb-grid">
        {filtered.map((p, i) => (
          <article
            key={p.n}
            className="pw-lb-card"
            style={{
              // her ikinci kart aşağı kayık — editöryel ritim
              marginTop: i % 2 === 1 ? "clamp(40px, 6vw, 96px)" : 0,
            }}
          >
            <button
              type="button"
              className="pw-lb-card-img"
              onClick={() => setLightbox({ item: p, idx: 0 })}
              aria-label={`${p.n} fotoğraflarını büyüt`}
              style={{ cursor: "zoom-in", border: "none", padding: 0 }}
            >
              {p.localImg ? (
                <NextImage
                  src={p.localImg}
                  alt={p.n}
                  fill
                  sizes="(max-width: 600px) 50vw, (max-width: 1024px) 33vw, 50vw"
                  style={{
                    objectFit: "cover",
                    filter: "grayscale(1) contrast(1.05)",
                  }}
                />
              ) : (
                <Img seed={p.img} w={700} h={900} />
              )}
              {p.tag && <span className="pw-lb-card-tag">{p.tag}</span>}
              <div className="pw-lb-card-no">
                {String(i + 1).padStart(2, "0")}
              </div>
              {imagesOf(p).length > 1 && (
                <div className="pw-lb-card-multi">
                  +{imagesOf(p).length}
                </div>
              )}
            </button>

            <div className="pw-lb-card-body">
              <div className="pw-lb-card-cat pw-mono">{p.cat}</div>
              <h3 className="pw-display pw-lb-card-name">{p.n}</h3>
              <div className="pw-lb-card-sub pw-mono">{p.s}</div>
              {p.story && (
                <p className="pw-serif pw-lb-card-story">{p.story}</p>
              )}
              <div className="pw-lb-card-foot">
                <span className="pw-lb-card-price pw-mono">{p.p}</span>
                <button
                  className="pw-btn pw-btn-fill"
                  onClick={() => guarded("teklif", () => router.push(`/siparis/${p.n}`))}
                >
                  TEKLİF AL →
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Lightbox — tıklanan ürünün galerisi */}
      <Lightbox
        open={lightbox !== null}
        onClose={() => setLightbox(null)}
        images={lightbox ? imagesOf(lightbox.item) : []}
        startIndex={lightbox?.idx ?? 0}
        title={lightbox?.item.n}
        subtitle={lightbox ? `${lightbox.item.cat} · ${lightbox.item.s}` : undefined}
      />

      {/* CTA bant */}
      <div className="pw-lb-cta">
        <h3 className="pw-display">
          Hayalini kurduğun elbise burada yoksa,
          <br />
          <span className="pw-script" style={{ textTransform: "none" }}>
            seninle birlikte tasarlarız.
          </span>
        </h3>
        <a
          href="/iletisim"
          className="pw-btn pw-btn-fill"
          style={{ marginTop: 24 }}
        >
          RANDEVU AL →
        </a>
      </div>
    </section>
  );
}
