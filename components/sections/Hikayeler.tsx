"use client";

import * as React from "react";
import { useRequireAuth } from "@/components/auth/AuthProvider";
import { useIsSaved, toggleSaved } from "@/lib/saved";
import { useToast } from "@/components/Toast";
import { ShareSheet } from "@/components/ShareSheet";
import { InquiryModal } from "@/components/InquiryModal";

interface Reel {
  id: string;
  src: string;
  poster?: string;
  title: string;
  cat: string;
  date: string;
  desc: string;
  img?: string;
}

const REELS: Reel[] = [
  {
    id: "1",
    src: "/1.mp4",
    title: "ELİF & MERT — KAPADOKYA",
    cat: "GERÇEK DÜĞÜN",
    date: "06.25",
    desc: "Üç katmanlı tül, balon altında bir nikah ve katlanan bir mektup.",
  },
  {
    id: "2",
    src: "/2.mp4",
    title: "DANTEL NEREDEN GELİR?",
    cat: "ATÖLYE",
    date: "04.26",
    desc: "Calais atölyelerinde geçirdiğimiz üç gün — üç dikiş, üç hikaye.",
  },
  {
    id: "3",
    src: "/3.mov",
    title: "İKİNCİ GÜN ELBİSESİ",
    cat: "STİL NOTU",
    date: "03.26",
    desc: "Düğünden sonra giyilebilen, sade ve cüretkar tasarımlar.",
  },
  {
    id: "4",
    src: "/4.mov",
    title: "PROVA · UZUN BİR DİYALOG",
    cat: "SÜREÇ",
    date: "02.26",
    desc: "Ölçüden son düzeltmeye kadar geçen 4 ay nasıl kurgulanır?",
  },
  {
    id: "5",
    src: "/5.mp4",
    title: "ZEYNEP — KIYI DÜĞÜNÜ",
    cat: "GERÇEK DÜĞÜN",
    date: "01.26",
    desc: "Bodrum kıyısında, ipek mikado ile yalın bir tören.",
  },
  {
    id: "6",
    src: "/6.mp4",
    title: "NIGHT VOWS — KOLEKSİYON",
    cat: "KOLEKSİYON",
    date: "12.25",
    desc: "Geceye dair yedi parça. Cüretkar, sade, kalıcı.",
  },
  {
    id: "7",
    src: "/7.mp4",
    title: "PUNTO ATÖLYE — BİR GÜN",
    cat: "ATÖLYE",
    date: "11.25",
    desc: "Şafaktan akşama, atölyenin sessiz koreografisi.",
  },
];

export const REEL_IDS = REELS.map((r) => r.id);

function ReelArticle({ r }: { r: Reel }) {
  const sectionRef = React.useRef<HTMLElement>(null);
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const [isLiked, setIsLiked] = React.useState(false);
  const [isMuted, setIsMuted] = React.useState(true);
  const [shareOpen, setShareOpen] = React.useState(false);
  const [inquiry, setInquiry] = React.useState<"soru" | "teklif" | null>(null);
  const guarded = useRequireAuth();
  const toast = useToast();
  const [isSaved] = useIsSaved(r.id);

  const onSaveClick = () => {
    const nowSaved = toggleSaved({
      id: r.id,
      type: "reel",
      title: r.title,
      img: r.img ?? `story${r.id}`,
      url: `/hikayeler#reel-${r.id}`,
    });
    toast(nowSaved ? "Kaydedildi" : "Kayıttan çıkarıldı");
  };

  const onShareClick = () => setShareOpen(true);

  React.useEffect(() => {
    const v = videoRef.current;
    const s = sectionRef.current;
    if (!v || !s) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio > 0.5) {
          v.play().catch(() => {});
        } else {
          v.pause();
        }
      },
      { threshold: [0, 0.25, 0.5, 0.75, 1] }
    );
    obs.observe(s);
    return () => obs.disconnect();
  }, []);

  return (
    <article ref={sectionRef} id={`reel-${r.id}`} className="pw-reel">
      <div className="pw-reel-bg">
        <video
          ref={videoRef}
          src={r.src}
          loop
          muted={isMuted}
          playsInline
          preload="metadata"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
          onClick={() => {
            const v = videoRef.current;
            if (!v) return;
            if (v.paused) v.play().catch(() => {});
            else v.pause();
          }}
        />
      </div>
      <div className="pw-reel-overlay" />

      {/* Sessize/aç butonu — sol üstte küçük */}
      <button
        className="pw-reel-mute"
        onClick={() => setIsMuted((m) => !m)}
        aria-label={isMuted ? "Sesi aç" : "Sesi kapat"}
      >
        {isMuted ? (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.6">
            <path d="M11 5 l-6 5 h-3 v4 h3 l6 5 z" />
            <line x1="17" y1="9" x2="22" y2="14" />
            <line x1="22" y1="9" x2="17" y2="14" />
          </svg>
        ) : (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.6">
            <path d="M11 5 l-6 5 h-3 v4 h3 l6 5 z" />
            <path d="M16 8 a4 4 0 0 1 0 8" />
            <path d="M19 5 a8 8 0 0 1 0 14" />
          </svg>
        )}
      </button>

      {/* SAĞ — aksiyon butonları */}
      <div className="pw-reel-actions">
        <button
          className="pw-reel-act"
          onClick={() => setIsLiked((s) => !s)}
          aria-label="Beğen"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill={isLiked ? "#ff3040" : "none"}
            stroke={isLiked ? "#ff3040" : "#fff"}
            strokeWidth="1.6"
          >
            <path d="M12 20 s -8 -5 -8 -11 a4.5 4.5 0 0 1 8 -2.5 a4.5 4.5 0 0 1 8 2.5 c0 6 -8 11 -8 11 z" />
          </svg>
          <span>BEĞEN</span>
        </button>

        <button className="pw-reel-act" aria-label="Paylaş" onClick={onShareClick}>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.6">
            <path d="M3 12 l18 -8 l-7 18 l-3 -7 l-8 -3 z" />
          </svg>
          <span>PAYLAŞ</span>
        </button>

        <button
          className="pw-reel-act"
          onClick={onSaveClick}
          aria-label="Kaydet"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill={isSaved ? "#fff" : "none"}
            stroke="#fff"
            strokeWidth="1.6"
          >
            <path d="M6 3 h12 v18 l-6 -4 l-6 4 z" />
          </svg>
          <span>KAYDET</span>
        </button>

        <button
          className="pw-reel-act"
          aria-label="Teklif al"
          onClick={() => guarded("teklif", () => setInquiry("teklif"))}
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.6">
            <path d="M20 12 v7 a2 2 0 0 1 -2 2 h-12 a2 2 0 0 1 -2 -2 v-12 a2 2 0 0 1 2 -2 h7" />
            <path d="M14 4 h6 v6" />
            <line x1="10" y1="14" x2="20" y2="4" />
          </svg>
          <span>TEKLİF AL</span>
        </button>

        <button
          className="pw-reel-act"
          aria-label="Soru sor"
          onClick={() => guarded("soru", () => setInquiry("soru"))}
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.6">
            <circle cx="12" cy="12" r="9" />
            <path d="M9 9 a3 3 0 0 1 6 0 c0 2 -3 2 -3 4" />
            <circle cx="12" cy="17" r=".7" fill="#fff" />
          </svg>
          <span>SORU SOR</span>
        </button>
      </div>

      <div className="pw-reel-meta">
        <div className="pw-reel-cat">@puntowedding · {r.cat} · {r.date}</div>
        <h3 className="pw-reel-title">{r.title}</h3>
        <p className="pw-reel-desc">{r.desc}</p>
        <button
          className="pw-btn pw-btn-fill pw-reel-cta"
          onClick={() => guarded("soru", () => setInquiry("soru"))}
        >
          SORU SOR?
        </button>
      </div>

      <ShareSheet
        open={shareOpen}
        onClose={() => setShareOpen(false)}
        title={`${r.title} · @puntowedding`}
        url={`/hikayeler#reel-${r.id}`}
      />
      <InquiryModal
        open={inquiry !== null}
        onClose={() => setInquiry(null)}
        topic={r.title}
        kind={inquiry ?? "soru"}
      />
    </article>
  );
}

export function Hikayeler() {
  const containerRef = React.useRef<HTMLElement>(null);

  // Hash ile gelen reel'e scroll (anasayfadaki highlights'tan tıklayınca)
  React.useEffect(() => {
    const scrollToHash = () => {
      const hash = window.location.hash.replace("#", "");
      if (!hash) return;
      const target = document.getElementById(hash);
      if (target) {
        // Container'ın içinde scroll — element gözükür
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };
    // İlk yüklemede biraz bekle, sonra scroll et
    const t = setTimeout(scrollToHash, 100);
    window.addEventListener("hashchange", scrollToHash);
    return () => {
      clearTimeout(t);
      window.removeEventListener("hashchange", scrollToHash);
    };
  }, []);

  return (
    <section ref={containerRef} id="hikayeler" className="pw-reels">
      {REELS.map((r) => (
        <ReelArticle key={r.id} r={r} />
      ))}
    </section>
  );
}
