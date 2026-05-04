"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "./Logo";
import { Icon, IconName } from "./Icon";

export interface MTopBarProps {
  transparent?: boolean;
  overlay?: boolean;
}

/**
 * Instagram tarzı mobile top bar:
 * - Sol: logo (prominent)
 * - Sağ: heart + bag (action icons)
 * - Şeffaf zemin, ince
 */
export function MTopBar({ transparent = false, overlay = false }: MTopBarProps) {
  return (
    <div
      className="pw-m-topbar"
      style={{
        background: transparent ? "transparent" : "var(--paper)",
        borderBottom: "none",
        color: "var(--ink)",
        position: overlay ? "static" : "sticky",
        padding: "16px 16px 12px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <Link href="/" aria-label="Anasayfa" style={{ lineHeight: 0 }}>
        <Logo size={56} />
      </Link>
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <a
          href="https://instagram.com/puntowedding"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
          style={{ color: "var(--ink)" }}
        >
          <Icon k="instagram" s={22} />
        </a>
        <button aria-label="Sepet" style={{ color: "var(--ink)" }}>
          <Icon k="bag" s={22} />
        </button>
      </div>
    </div>
  );
}

interface BottomItem { k: string; l: string; i: IconName; href: string; center?: boolean }
const ITEMS: BottomItem[] = [
  { k: "home", l: "ANASAYFA",   i: "home",  href: "/" },
  { k: "col",  l: "KOLEKSİYON", i: "dress", href: "/koleksiyon" },
  { k: "ac",   l: "HESABIM",    i: "user",  href: "/hesabim", center: true },
  { k: "st",   l: "HİKAYELER",  i: "book",  href: "/hikayeler" },
  { k: "ct",   l: "İLETİŞİM",   i: "mail",  href: "/iletisim" },
];

/**
 * Instagram tarzı mobile bottom nav:
 * - 5 ikon eşit aralıklı, fixed alt
 * - Aktif olan dolu/highlighted, diğerleri muted
 */
export function MBottomBar() {
  const pathname = usePathname();
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <div
      className="pw-m-bottombar pw-bb-raised"
      style={{
        background: "var(--paper)",
        borderTop: "1px solid rgba(255,255,255,0.12)",
      }}
    >
      {ITEMS.map((it) => {
        const active = isActive(it.href);
        if (it.center) {
          // Ortadaki buton — çıkıntılı, yuvarlak, prominent
          return (
            <Link
              key={it.k}
              href={it.href}
              className="pw-bb-center"
              style={{ textDecoration: "none" }}
            >
              <div
                className="pw-bb-center-circle"
                style={{
                  background: active ? "var(--ink)" : "var(--paper)",
                  borderColor: "var(--ink)",
                  color: active ? "var(--paper)" : "var(--ink)",
                }}
              >
                <Icon
                  k={it.i}
                  s={26}
                  color={active ? "var(--paper)" : "var(--ink)"}
                />
              </div>
              <span
                className="pw-bb-label"
                style={{ color: active ? "var(--ink)" : "var(--muted)", fontWeight: active ? 600 : 400 }}
              >
                {it.l}
              </span>
            </Link>
          );
        }
        return (
          <Link
            key={it.k}
            href={it.href}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 4,
              padding: "10px 0 12px",
              color: active ? "var(--ink)" : "var(--muted)",
              borderRight: "none",
              textDecoration: "none",
              background: "transparent",
              fontWeight: active ? 600 : 400,
            }}
          >
            <Icon
              k={it.i}
              s={22}
              color={active ? "var(--ink)" : "var(--muted)"}
            />
            <span
              style={{
                fontFamily: "var(--mono)",
                fontSize: 8,
                letterSpacing: ".12em",
                textTransform: "uppercase",
              }}
            >
              {it.l}
            </span>
          </Link>
        );
      })}
    </div>
  );
}
