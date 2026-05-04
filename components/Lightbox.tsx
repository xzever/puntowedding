"use client";

import * as React from "react";
import NextImage from "next/image";

export interface LightboxProps {
  open: boolean;
  onClose: () => void;
  /** Galeri görselleri */
  images: string[];
  /** Açılış indeksi */
  startIndex?: number;
  /** Üst başlık (model adı vb) */
  title?: string;
  /** Alt etiket (kategori vs) */
  subtitle?: string;
}

export function Lightbox({ open, onClose, images, startIndex = 0, title, subtitle }: LightboxProps) {
  const [idx, setIdx] = React.useState(startIndex);

  React.useEffect(() => {
    if (open) setIdx(startIndex);
  }, [open, startIndex]);

  // Klavye: ←/→/Esc
  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") prev();
      else if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, idx, images.length]);

  // Body scroll lock
  React.useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prevOverflow; };
  }, [open]);

  // Touch swipe
  const touchX = React.useRef<number | null>(null);
  const touchY = React.useRef<number | null>(null);
  const onTouchStart = (e: React.TouchEvent) => {
    touchX.current = e.touches[0].clientX;
    touchY.current = e.touches[0].clientY;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchX.current == null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    const dy = (touchY.current ?? 0) - e.changedTouches[0].clientY;
    // Yatay swipe (yukarı kaydırmadan büyük olmalı)
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
      if (dx > 0) prev(); else next();
    }
    // Aşağı swipe → kapat
    else if (dy < -80) onClose();
    touchX.current = null;
    touchY.current = null;
  };

  const next = React.useCallback(() => {
    setIdx((i) => (i + 1) % images.length);
  }, [images.length]);
  const prev = React.useCallback(() => {
    setIdx((i) => (i - 1 + images.length) % images.length);
  }, [images.length]);

  if (!open || images.length === 0) return null;

  return (
    <div
      className="pw-lb-overlay"
      onClick={onClose}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {/* X — sabit tepede sağda, çok belirgin */}
      <button
        className="pw-lb-close"
        onClick={(e) => { e.stopPropagation(); onClose(); }}
        aria-label="Kapat"
      >
        ×
      </button>

      {/* üst bant — başlık + sayaç (X dışarda) */}
      <div className="pw-lb-bar pw-lb-top" onClick={(e) => e.stopPropagation()}>
        <div className="pw-lb-meta">
          {subtitle && <div className="pw-tag" style={{ color: "rgba(255,255,255,.6)" }}>{subtitle}</div>}
          {title && <div className="pw-display" style={{ fontSize: 20, color: "#fff" }}>{title}</div>}
        </div>
        <div className="pw-lb-counter pw-mono">
          {String(idx + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
        </div>
      </div>

      {/* görsel — tıklayınca da kapanır */}
      <div className="pw-lb-stage" onClick={onClose}>
        <NextImage
          key={idx}
          src={images[idx]}
          alt={title ?? ""}
          fill
          sizes="100vw"
          style={{
            objectFit: "contain",
            filter: "grayscale(1) contrast(1.05)",
            pointerEvents: "none", // tıklama overlay'a düşsün
          }}
          priority
        />
      </div>

      {/* prev/next butonlar (desktop) */}
      {images.length > 1 && (
        <>
          <button
            className="pw-lb-arrow pw-lb-arrow-l"
            onClick={(e) => { e.stopPropagation(); prev(); }}
            aria-label="Önceki"
          >
            ‹
          </button>
          <button
            className="pw-lb-arrow pw-lb-arrow-r"
            onClick={(e) => { e.stopPropagation(); next(); }}
            aria-label="Sonraki"
          >
            ›
          </button>
        </>
      )}

      {/* alt: dot indikatörler */}
      {images.length > 1 && (
        <div className="pw-lb-dots">
          {images.map((_, i) => (
            <button
              key={i}
              className={`pw-lb-dot ${i === idx ? "active" : ""}`}
              onClick={(e) => { e.stopPropagation(); setIdx(i); }}
              aria-label={`Görsel ${i + 1}`}
            />
          ))}
        </div>
      )}

      {/* alt ipucu */}
      <div
        className="pw-lb-hint pw-mono"
        onClick={(e) => e.stopPropagation()}
      >
        ← → ile veya parmakla kaydır · ESC kapat · BOŞLUĞA TIKLA
      </div>
    </div>
  );
}
