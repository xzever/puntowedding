import * as React from "react";
import NextImage from "next/image";

export interface LogoProps {
  /** Logo yüksekliği (px). Genişlik aspect ratio (≈2.25) ile orantılı. */
  size?: number;
}

/**
 * Punto Wedding marka logosu — public/punto.png.
 * Beyaz/açık gri logo, transparan arka plan → koyu tema ile direkt uyumlu.
 */
export function Logo({ size = 95 }: LogoProps) {
  // Orijinal: 1283 x 570 → aspect ≈ 2.25
  const w = Math.round(size * 2.25);
  const h = size;

  return (
    <NextImage
      src="/punto.png"
      alt="Punto Wedding"
      width={w}
      height={h}
      priority
      style={{
        width: w,
        height: h,
        objectFit: "contain",
        display: "block",
      }}
    />
  );
}
