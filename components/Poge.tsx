import * as React from "react";
import { Img } from "./Img";

/* Büyük el yazısı sayfa başlığı — Catalog / Checkout / Atelier */
export interface PageTitleProps {
  children: React.ReactNode;
  size?: "xl" | "lg" | "md" | "sm";
  echo?: boolean;
  align?: "left" | "center" | "right";
  style?: React.CSSProperties;
}

export function PageTitle({
  children,
  size = "lg",
  echo = true,
  align = "left",
  style,
}: PageTitleProps) {
  const cls = `pw-page-title pw-page-title--${size}`;
  return (
    <div style={{ position: "relative", textAlign: align, ...style }}>
      <div className={cls}>{children}</div>
      {echo && (
        <div
          className="pw-page-title-echo"
          aria-hidden="true"
          style={{ position: "absolute", top: "36%", left: 0, right: 0, textAlign: align }}
        >
          {children}
        </div>
      )}
    </div>
  );
}

/* Numaralandırılmış section başlığı: "01 — KOLEKSİYON" */
export interface SectionLabelProps {
  no?: number | string;
  children: React.ReactNode;
  style?: React.CSSProperties;
}

export function SectionLabel({ no, children, style }: SectionLabelProps) {
  return (
    <div className="pw-section-no" style={style}>
      {no !== undefined && (
        <span style={{ color: "var(--ink)", fontWeight: 700 }}>
          {String(no).padStart(2, "0")}
        </span>
      )}
      <span>{children}</span>
    </div>
  );
}

/* Breadcrumb */
export interface CrumbsProps {
  items: string[];
  style?: React.CSSProperties;
}

export function Crumbs({ items, style }: CrumbsProps) {
  return (
    <div className="pw-crumbs" style={style}>
      {items.map((it, i) => (
        <span key={i}>
          {i > 0 && <span className="sep">/</span>}
          <a>{it}</a>
        </span>
      ))}
    </div>
  );
}

/* APPLY tarzı küçük pill buton */
export interface PillProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "fill" | "ghost" | "blue";
}

export function Pill({ variant = "fill", className = "", children, ...rest }: PillProps) {
  const cls =
    variant === "ghost" ? "pw-pill pw-pill--ghost" :
    variant === "blue" ? "pw-pill pw-pill--blue" : "pw-pill";
  return (
    <button className={`${cls} ${className}`} {...rest}>
      {children}
    </button>
  );
}

/* Ürün kartı — POGE varyantı (sol-hizalı, isim altı kısa çizgi) */
export interface ProductCardProps {
  name: string;
  price: string;
  seed?: string;
  tag?: string;
  style?: React.CSSProperties;
}

export function ProductCard({ name, price, seed = "bride1", tag, style }: ProductCardProps) {
  return (
    <div className="pw-prod pw-prod--poge" style={style}>
      <div className="pw-prod-img" style={{ aspectRatio: "3/4" }}>
        <Img seed={seed} w={400} h={540} />
      </div>
      <div className="pw-prod-meta">
        {tag && (
          <div className="pw-eyebrow" style={{ marginBottom: 8, fontSize: 9 }}>
            {tag}
          </div>
        )}
        <div className="pw-prod-name">{name}</div>
        <div className="pw-prod-price">{price}</div>
      </div>
    </div>
  );
}

/* Form alanı — label + input */
export interface FieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export function Field({ label, style, ...rest }: FieldProps) {
  return (
    <div style={style}>
      {label && <label className="pw-label">{label}</label>}
      <input className="pw-field" {...rest} />
    </div>
  );
}

/* Spec satırı — ürün detay için */
export interface SpecListProps {
  items: [string, string][];
  style?: React.CSSProperties;
}

export function SpecList({ items, style }: SpecListProps) {
  return (
    <dl style={{ margin: 0, ...style }}>
      {items.map(([k, v], i) => (
        <div key={i} className="pw-spec">
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}

/* Miktar -/+ */
export interface QtyProps {
  value?: number;
  style?: React.CSSProperties;
}

export function Qty({ value = 1, style }: QtyProps) {
  return (
    <div className="pw-qty" style={style}>
      <button aria-label="Azalt">−</button>
      <div className="pw-qty-val">{value}</div>
      <button aria-label="Arttır">+</button>
    </div>
  );
}

/* "View in" mockup çerçevesi — desktop / mobile preview için */
export interface ViewFrameProps {
  label?: string;
  w?: number | string;
  h?: number | string;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}

export function ViewFrame({ label, w, h, children, style }: ViewFrameProps) {
  return (
    <div
      className="pw-view-frame"
      data-label={label}
      style={{ width: w, height: h, ...style }}
    >
      {children}
    </div>
  );
}
