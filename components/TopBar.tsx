"use client";

import * as React from "react";
import Link from "next/link";
import { Logo } from "./Logo";
import { Icon } from "./Icon";
import { Highlights } from "./Highlights";
import { useAuth } from "./auth/AuthProvider";

export interface TopBarProps {
  transparent?: boolean;
  overlay?: boolean;
}

export function TopBar({ transparent = false, overlay = false }: TopBarProps) {
  const { user, openLogin } = useAuth();
  return (
    <div
      className="pw-topbar"
      style={{
        position: overlay ? "static" : "sticky",
        top: 0,
        zIndex: 100,
        background: transparent ? "transparent" : "var(--paper)",
        borderBottom: "none",
        padding: "50px 32px 20px",
        minHeight: 64,
        display: "flex",
        alignItems: "center",
        gap: 32,
      }}
    >
      {/* LOGO — sol-üst */}
      <Link
        href="/"
        aria-label="Anasayfa"
        style={{
          position: "absolute",
          top: 38,
          left: 24,
          zIndex: 2,
          lineHeight: 0,
        }}
      >
        <Logo />
      </Link>

      {/* HIGHLIGHTS — desktop'ta logo ile aynı hizada, ortada */}
      <div
        className="pw-topbar-highlights pw-desktop-only"
        style={{
          flex: 1,
          marginLeft: "clamp(180px, 18vw, 260px)",
          display: "flex",
          justifyContent: "center",
          minWidth: 0,
          overflow: "hidden",
        }}
      >
        <Highlights transparent />
      </div>
      <span className="pw-mobile-only" style={{ flex: 1 }} />

      <div className="pw-icons" style={{ gap: 18 }}>
        <span style={{ width: 14 }} />
        <a
          href="https://instagram.com/puntowedding"
          target="_blank"
          rel="noopener noreferrer"
          className="pw-icon"
          aria-label="Instagram"
          style={{ border: "none", width: 28, height: 28 }}
        >
          <Icon k="instagram" s={22} />
        </a>
        <a
          href="https://facebook.com/puntowedding"
          target="_blank"
          rel="noopener noreferrer"
          className="pw-icon"
          aria-label="Facebook"
          style={{ border: "none", width: 28, height: 28 }}
        >
          <Icon k="facebook" s={22} />
        </a>
        <a
          href="https://pinterest.com/puntowedding"
          target="_blank"
          rel="noopener noreferrer"
          className="pw-icon"
          aria-label="Pinterest"
          style={{ border: "none", width: 28, height: 28 }}
        >
          <Icon k="pinterest" s={22} />
        </a>
        <a
          href="https://youtube.com/@puntowedding"
          target="_blank"
          rel="noopener noreferrer"
          className="pw-icon"
          aria-label="YouTube"
          style={{ border: "none", width: 28, height: 28 }}
        >
          <Icon k="youtube" s={22} />
        </a>

        <span style={{ width: 14 }} />
        {user ? (
          <Link
            href="/hesabim"
            className="pw-icon"
            aria-label={`${user.name} — hesabım`}
            title={`${user.name} (${user.email}) — Hesabım`}
            style={{
              width: 32,
              height: 32,
              background: "var(--ink)",
              color: "var(--paper)",
              fontFamily: "var(--mono)",
              fontSize: 11,
              fontWeight: 700,
              textDecoration: "none",
            }}
          >
            {user.name.charAt(0).toUpperCase()}
          </Link>
        ) : (
          <button
            className="pw-icon"
            aria-label="Giriş yap"
            onClick={() => openLogin()}
            style={{ width: 32, height: 32 }}
          >
            <Icon k="user" s={16} />
          </button>
        )}
        <button className="pw-icon" aria-label="Sepet" style={{ width: 32, height: 32 }}>
          <Icon k="bag" s={16} />
        </button>
      </div>
    </div>
  );
}
