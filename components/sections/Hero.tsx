import * as React from "react";
import Link from "next/link";

export function Hero() {
  return (
    <section
      id="hero"
      className="pw-hero"
      style={{
        position: "relative",
        padding: 0,
        minHeight: "100%",
        height: "100%",
        overflow: "hidden",
        background: "#000",
      }}
    >
      {/* TAM EKRAN VİDEO ARKA PLAN */}
      <video
        src="/woman.mp4"
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          filter: "grayscale(1) contrast(1.05) brightness(0.65)",
          zIndex: 0,
        }}
      />

      {/* karartı katmanı */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.25) 35%, rgba(0,0,0,0.25) 65%, rgba(0,0,0,0.7) 100%)",
          pointerEvents: "none",
          zIndex: 1,
        }}
      />

      {/* İÇERİK */}
      <div className="pw-hero-content">
        {/* SOL — metin */}
        <div className="pw-hero-text">
          <div className="pw-tag" style={{ color: "rgba(255,255,255,0.7)" }}>
            EDITORIAL · 01 / SS·26
          </div>
          <div style={{ height: 24 }} />
          <h1
            className="pw-display pw-hero-title"
            style={{
              marginTop: 0,
              lineHeight: 0.92,
              color: "#fff",
              textShadow: "0 2px 24px rgba(0,0,0,0.5)",
            }}
          >
            QUIET<br />VOWS,<br />LOUD<br />CRAFT.
          </h1>
          <div style={{ height: 24 }} />
          <p
            className="pw-serif pw-hero-lead"
            style={{
              fontStyle: "italic",
              lineHeight: 1.45,
              color: "#fff",
              textShadow: "0 1px 12px rgba(0,0,0,0.6)",
            }}
          >
            Punto Wedding, her dikişin bir vaat olduğuna inanan bağımsız bir gelinlik
            atölyesidir. Doğal kumaşlar, el işi danteller, geleneksel kalıplar.
          </p>
          <div style={{ height: 28 }} />
          <div className="pw-hero-cta">
            <Link href="/iletisim" className="pw-btn pw-btn-fill">
              RANDEVU AL
            </Link>
            <Link
              href="/koleksiyon"
              className="pw-btn"
              style={{
                background: "rgba(0,0,0,0.35)",
                backdropFilter: "blur(4px)",
                WebkitBackdropFilter: "blur(4px)",
                color: "#fff",
                borderColor: "rgba(255,255,255,0.4)",
              }}
            >
              KOLEKSİYONU GÖR →
            </Link>
          </div>
        </div>

        {/* Dik çizgi — sadece desktop'ta */}
        <div className="pw-hero-divider" />

        {/* SAĞ — "Yes" yazısı */}
        <div className="pw-hero-yes-wrap">
          <div className="pw-hero-yes">
            <span className="pw-script pw-yes-anim">Yes</span>
          </div>
        </div>
      </div>
    </section>
  );
}
