"use client";

import * as React from "react";
import { useAuth } from "./AuthProvider";

const ACTION_LABELS: Record<string, { title: string; sub: string }> = {
  teklif: {
    title: "TEKLİF AL",
    sub: "Modele özel teklif almak için önce üye olman gerekiyor.",
  },
  soru: {
    title: "SORU SOR",
    sub: "Soru göndermek için önce üye olmalısın.",
  },
  yorum: {
    title: "YORUM YAP",
    sub: "Yorum yapmak için önce giriş yapman gerekiyor.",
  },
  default: {
    title: "GİRİŞ YAP",
    sub: "Devam etmek için üye girişi yap. 30 saniye sürer.",
  },
};

export function LoginModal() {
  const { isLoginOpen, closeLogin, loginAs, loginAction } = useAuth();
  const [tab, setTab] = React.useState<"social" | "email">("social");
  const [email, setEmail] = React.useState("");
  const [name, setName] = React.useState("");

  React.useEffect(() => {
    if (!isLoginOpen) {
      setTab("social");
      setEmail("");
      setName("");
    }
  }, [isLoginOpen]);

  // ESC ile kapat
  React.useEffect(() => {
    if (!isLoginOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLogin();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isLoginOpen, closeLogin]);

  if (!isLoginOpen) return null;

  const labels = ACTION_LABELS[loginAction || "default"] ?? ACTION_LABELS.default;

  const handleEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    loginAs({
      name: name.trim() || email.split("@")[0],
      email: email.trim(),
      provider: "email",
    });
  };

  const handleGoogle = () => {
    // Demo: gerçek OAuth backend'e bağlanır
    loginAs({
      name: "Google Kullanıcı",
      email: "user@gmail.com",
      provider: "google",
    });
  };

  const handleFacebook = () => {
    loginAs({
      name: "Facebook Kullanıcı",
      email: "user@facebook.com",
      provider: "facebook",
    });
  };

  return (
    <div
      className="pw-login-overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeLogin();
      }}
    >
      <div className="pw-login-modal" role="dialog" aria-modal="true">
        <button
          className="pw-login-close"
          onClick={closeLogin}
          aria-label="Kapat"
        >
          ×
        </button>

        <div className="pw-login-head">
          <div className="pw-script" style={{ fontSize: 36, lineHeight: 1, opacity: 0.7 }}>
            Punto
          </div>
          <h2 className="pw-display pw-login-title">{labels.title}</h2>
          <p className="pw-serif pw-login-sub">{labels.sub}</p>
        </div>

        {/* Tab değiştir: sosyal / e-posta */}
        <div className="pw-login-tabs">
          <button
            className={`pw-login-tab ${tab === "social" ? "active" : ""}`}
            onClick={() => setTab("social")}
          >
            HIZLI GİRİŞ
          </button>
          <button
            className={`pw-login-tab ${tab === "email" ? "active" : ""}`}
            onClick={() => setTab("email")}
          >
            E-POSTA İLE
          </button>
        </div>

        {tab === "social" && (
          <div className="pw-login-social">
            <button
              type="button"
              className="pw-login-prov pw-login-prov--google"
              onClick={handleGoogle}
            >
              <svg width="20" height="20" viewBox="0 0 48 48" aria-hidden>
                <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3c-1.6 4.6-6 8-11.3 8-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 8 3l5.6-5.6C34.5 6.6 29.5 4.5 24 4.5 13.2 4.5 4.5 13.2 4.5 24S13.2 43.5 24 43.5 43.5 34.8 43.5 24c0-1.2-.1-2.4-.4-3.5z" />
                <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 8 3l5.6-5.6C34.5 6.6 29.5 4.5 24 4.5 16.3 4.5 9.7 8.8 6.3 14.7z" />
                <path fill="#4CAF50" d="M24 43.5c5.4 0 10.3-2.1 14-5.4l-6.5-5.5c-2 1.4-4.6 2.3-7.5 2.3-5.3 0-9.7-3.4-11.3-8L6.1 31.6C9.4 37.6 16.1 43.5 24 43.5z" />
                <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.3-2.3 4.3-4.3 5.7l6.5 5.5c-.5.4 7-5 7-15.2 0-1.2-.1-2.4-.4-3.5z" />
              </svg>
              Google ile devam et
            </button>

            <button
              type="button"
              className="pw-login-prov pw-login-prov--facebook"
              onClick={handleFacebook}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden fill="#1877F2">
                <path d="M22 12a10 10 0 1 0-11.6 9.9v-7H8v-3h2.4V9.5c0-2.4 1.4-3.7 3.6-3.7 1 0 2.1.2 2.1.2v2.3h-1.2c-1.2 0-1.5.7-1.5 1.5V12H16l-.4 3h-2.2v7A10 10 0 0 0 22 12z" />
              </svg>
              Facebook ile devam et
            </button>

            <button
              type="button"
              className="pw-login-prov"
              onClick={() => setTab("email")}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <rect x="3" y="6" width="18" height="13" />
                <path d="M3 7 l9 7 l9 -7" />
              </svg>
              E-posta ile devam et
            </button>
          </div>
        )}

        {tab === "email" && (
          <form className="pw-login-form" onSubmit={handleEmail}>
            <div>
              <label className="pw-label">Ad</label>
              <input
                className="pw-field"
                type="text"
                placeholder="ADINIZ"
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="name"
              />
            </div>
            <div>
              <label className="pw-label">E-posta</label>
              <input
                className="pw-field"
                type="email"
                placeholder="MAIL@PUNTO.COM"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
              />
            </div>
            <button type="submit" className="pw-btn pw-btn-fill pw-btn-block">
              GİRİŞ YAP →
            </button>
          </form>
        )}

        <div className="pw-login-foot">
          Üye olarak{" "}
          <a href="#" style={{ borderBottom: "1px solid var(--ink)" }}>
            KVKK Aydınlatma
          </a>{" "}
          metnini kabul etmiş sayılırsın.
        </div>
      </div>
    </div>
  );
}
