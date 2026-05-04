"use client";

import * as React from "react";
import { useToast } from "./Toast";

export interface ShareSheetProps {
  open: boolean;
  onClose: () => void;
  /** Paylaşılan hikayenin başlığı (mesaj metnine girer) */
  title: string;
  /** Hedef URL — paylaşıldığında bu açılır */
  url: string;
  /** İsteğe bağlı kapak görseli URL (Pinterest için) */
  image?: string;
}

interface Provider {
  k: string;
  label: string;
  /** Tıklandığında ne yapılacak */
  fire: (p: { title: string; url: string; image?: string }) => void;
  /** Renkli SVG ikon */
  icon: React.ReactNode;
}

/** Sade — sadece 4 ana platform */
const PROVIDERS: Provider[] = [
  {
    k: "whatsapp",
    label: "WhatsApp",
    fire: ({ title, url }) => {
      const text = encodeURIComponent(`${title}\n${url}`);
      window.open(`https://wa.me/?text=${text}`, "_blank", "noopener");
    },
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="#25D366">
        <path d="M20 12a8 8 0 1 1-14.5-4.7l-1.2 4.4 4.5-1.2A8 8 0 0 0 20 12zm-8-6a6 6 0 0 0-5.1 9.1l-.6 2.3 2.4-.6A6 6 0 1 0 12 6zm3.6 7.5c-.2-.1-1.1-.5-1.3-.6-.2-.1-.3-.1-.4.1l-.6.7c-.1.1-.2.1-.4 0-.6-.3-1.4-.9-2-1.6-.2-.3 0-.3.1-.5l.3-.4c.1-.1.1-.2.1-.4l-.5-1.2c-.2-.4-.4-.4-.5-.4h-.4c-.1 0-.4.1-.6.4-.2.2-.7.7-.7 1.7s.8 2 .9 2.1c.1.1 1.5 2.4 3.7 3.2.5.2.9.4 1.3.4.5 0 .9-.1 1.2-.3.3-.1.9-.5 1-1 .1-.4.1-.7.1-.8 0-.1-.1-.1-.3-.2z" />
      </svg>
    ),
  },
  {
    k: "instagram",
    label: "Instagram",
    fire: async ({ title, url }) => {
      if (typeof navigator !== "undefined" && (navigator as Navigator).share) {
        try {
          await (navigator as Navigator).share({ title, url, text: title });
          return;
        } catch { /* iptal */ }
      }
      try {
        await navigator.clipboard.writeText(`${title} ${url}`);
      } catch {}
      window.open("https://www.instagram.com/puntowedding/", "_blank", "noopener");
    },
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#E4405F" strokeWidth="1.8">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r=".7" fill="#E4405F" />
      </svg>
    ),
  },
  {
    k: "facebook",
    label: "Facebook",
    fire: ({ url }) => {
      window.open(
        `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
        "_blank", "noopener,width=600,height=600"
      );
    },
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="#1877F2">
        <path d="M22 12a10 10 0 1 0-11.6 9.9v-7H8v-3h2.4V9.5c0-2.4 1.4-3.7 3.6-3.7 1 0 2.1.2 2.1.2v2.3h-1.2c-1.2 0-1.5.7-1.5 1.5V12H16l-.4 3h-2.2v7A10 10 0 0 0 22 12z" />
      </svg>
    ),
  },
  {
    k: "copy",
    label: "Bağlantıyı kopyala",
    fire: async ({ url }) => {
      try {
        await navigator.clipboard.writeText(url);
      } catch {
        prompt("Bağlantıyı kopyala:", url);
      }
    },
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="1.6">
        <rect x="9" y="9" width="11" height="11" rx="2" />
        <path d="M5 15V5a2 2 0 0 1 2-2h10" />
      </svg>
    ),
  },
];

export function ShareSheet({ open, onClose, title, url, image }: ShareSheetProps) {
  const [absUrl, setAbsUrl] = React.useState(url);
  const toast = useToast();

  React.useEffect(() => {
    if (typeof window !== "undefined" && url.startsWith("/")) {
      setAbsUrl(`${window.location.origin}${url}`);
    } else {
      setAbsUrl(url);
    }
  }, [url]);

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  /** Web Share API — mobile native share */
  const tryNativeShare = async () => {
    if (typeof navigator !== "undefined" && (navigator as Navigator).share) {
      try {
        await (navigator as Navigator).share({ title, url: absUrl, text: title });
        onClose();
        return true;
      } catch { /* user cancelled */ }
    }
    return false;
  };

  return (
    <div
      className="pw-share-overlay"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="pw-share-sheet" role="dialog" aria-modal="true">
        <button className="pw-share-close" onClick={onClose} aria-label="Kapat">×</button>

        <div className="pw-share-head">
          <div className="pw-tag" style={{ color: "var(--muted)" }}>PAYLAŞ</div>
          <h3 className="pw-display pw-share-title">{title}</h3>
        </div>

        {/* Native share button (mobile) */}
        {typeof navigator !== "undefined" && (navigator as Navigator).share && (
          <button
            type="button"
            className="pw-btn pw-btn-fill pw-btn-block"
            style={{ marginBottom: 14 }}
            onClick={tryNativeShare}
          >
            CİHAZIN PAYLAŞ MENÜSÜNÜ AÇ
          </button>
        )}

        <div className="pw-share-grid">
          {PROVIDERS.map((p) => (
            <button
              key={p.k}
              type="button"
              className="pw-share-item"
              onClick={() => {
                p.fire({ title, url: absUrl, image });
                if (p.k === "copy") toast("Bağlantı kopyalandı");
                setTimeout(onClose, 200);
              }}
            >
              <span className="pw-share-icon">{p.icon}</span>
              <span className="pw-share-label">{p.label}</span>
            </button>
          ))}
        </div>

        <div className="pw-share-link">
          <span className="pw-mono">{absUrl}</span>
        </div>
      </div>
    </div>
  );
}
