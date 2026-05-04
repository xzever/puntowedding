import * as React from "react";
import Link from "next/link";
import { Img } from "@/components/Img";

export function Manifesto() {
  return (
    <section
      className="pw-manifesto"
      style={{
        padding: "96px 32px",
        display: "grid",
        gridTemplateColumns: "1fr 2fr",
        gap: 48,
        alignItems: "start",
      }}
    >
      <div>
        <div className="pw-tag" style={{ color: "var(--muted)", marginBottom: 14 }}>
          03 — MANİFESTO
        </div>
        <div style={{ aspectRatio: "3/4", position: "relative" }}>
          <Img seed="atelier1" w={500} h={680} />
        </div>
      </div>
      <div>
        <h2
          className="pw-display"
          style={{ fontSize: "clamp(48px, 6vw, 84px)", lineHeight: 0.95 }}
        >
          BİR{" "}
          <span style={{ color: "transparent", WebkitTextStroke: "1.5px var(--ink)" }}>
            GÜN
          </span>{" "}
          İÇİN
          <br />
          DEĞİL, BİR
          <br />
          <span
            className="pw-script"
            style={{
              fontFamily: "var(--script)",
              textTransform: "none",
              fontStyle: "italic",
            }}
          >
            ömür
          </span>{" "}
          için
          <br />
          DİKİLİR.
        </h2>
        <div style={{ height: 48 }} />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 }}>
          <p
            className="pw-serif"
            style={{ fontSize: 15, lineHeight: 1.55, fontStyle: "italic" }}
          >
            Her elbise; ölçü, prova, dikim ve son düzeltmeden geçer. 4 ay boyunca
            yalnızca sizinle ilgileniriz. Dantel, Calais&apos;den; ipek, Como&apos;dan;
            tasarım, sizin hikayenizden.
          </p>
          <p className="pw-serif" style={{ fontSize: 15, lineHeight: 1.55 }}>
            Atölyemiz Lara&apos;da, sessiz bir aralıkta. Randevuyla ziyaret edebilir,
            terzilerimizle kendi modelinizi birlikte tasarlayabilirsiniz.
            <br />
            <br />
            <Link
              href="/hikayeler"
              className="pw-mono"
              style={{
                fontSize: 10,
                letterSpacing: ".14em",
                borderBottom: "1px solid var(--ink)",
              }}
            >
              HİKAYEMİZİ OKUYUN →
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
