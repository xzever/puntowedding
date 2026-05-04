import * as React from "react";
import NextImage from "next/image";
import { Icon } from "@/components/Icon";

const COLLECTIONS = ["BRIDAL", "CIVIL", "İKİNCİ GÜN", "DAVET", "BİLMİYORUM"];

export function Iletisim() {
  return (
    <section id="iletisim" className="pw-iletisim">
      {/* masthead */}
      <div
        className="pw-iletisim-head"
        style={{
          position: "relative",
          borderBottom: "1px solid var(--ink)",
        }}
      >
        <div className="pw-tag" style={{ color: "var(--muted)" }}>
          İLETİŞİM · MMXXVI
        </div>
        <div className="pw-iletisim-title-row">
          <h2 className="pw-display pw-iletisim-title">RANDEVU</h2>
          <span className="pw-script pw-iletisim-script">alalım</span>
        </div>
        <p
          className="pw-serif"
          style={{
            fontSize: "clamp(15px, 1.1vw, 18px)",
            fontStyle: "italic",
            marginTop: 24,
            maxWidth: 520,
            lineHeight: 1.5,
          }}
        >
          Atölye yalnızca randevuyla ziyaret edilir. Aşağıdaki formu doldurun; en geç
          24 saat içinde sizi arayalım.
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr", gap: 0 }}>
        {/* form */}
        <div
          style={{
            padding: "56px 56px 64px",
            borderRight: "1px dashed var(--ink)",
          }}
        >
          <div className="pw-tag" style={{ color: "var(--muted)", marginBottom: 24 }}>
            FORM · 01
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 24,
              marginBottom: 8,
            }}
          >
            <div>
              <div className="pw-tag" style={{ color: "var(--muted)" }}>AD</div>
              <input
                className="pw-field"
                placeholder="İsminiz"
                style={{ borderBottom: "1px dashed var(--ink)" }}
              />
            </div>
            <div>
              <div className="pw-tag" style={{ color: "var(--muted)" }}>SOYAD</div>
              <input
                className="pw-field"
                placeholder="Soyadınız"
                style={{ borderBottom: "1px dashed var(--ink)" }}
              />
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 24,
              marginBottom: 8,
              marginTop: 24,
            }}
          >
            <div>
              <div className="pw-tag" style={{ color: "var(--muted)" }}>TELEFON</div>
              <input
                className="pw-field"
                placeholder="+90 5__ ___ __ __"
                style={{ borderBottom: "1px dashed var(--ink)" }}
              />
            </div>
            <div>
              <div className="pw-tag" style={{ color: "var(--muted)" }}>E-POSTA</div>
              <input
                className="pw-field"
                placeholder="ornek@punto.com"
                style={{ borderBottom: "1px dashed var(--ink)" }}
              />
            </div>
          </div>

          <div style={{ marginTop: 24 }}>
            <div className="pw-tag" style={{ color: "var(--muted)" }}>DÜĞÜN TARİHİ</div>
            <div
              style={{
                borderBottom: "1px dashed var(--ink)",
                padding: "10px 0",
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <span style={{ fontFamily: "var(--mono)", fontSize: 13, color: "var(--muted)" }}>
                GG / AA / YYYY
              </span>
              <Icon k="chev-d" s={14} />
            </div>
          </div>

          <div style={{ marginTop: 32 }}>
            <div className="pw-tag" style={{ color: "var(--muted)", marginBottom: 10 }}>
              İLGİLENDİĞİNİZ KOLEKSİYON
            </div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              {COLLECTIONS.map((t, i) => (
                <button
                  key={t}
                  className="pw-mono"
                  style={{
                    fontSize: 10,
                    letterSpacing: ".14em",
                    padding: "8px 14px",
                    border: "1px solid var(--ink)",
                    background: i === 0 ? "var(--ink)" : "var(--paper)",
                    color: i === 0 ? "var(--paper)" : "var(--ink)",
                  }}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div style={{ marginTop: 32 }}>
            <div className="pw-tag" style={{ color: "var(--muted)" }}>HİKAYENİZ</div>
            <textarea
              placeholder="Düğününüzden, hayalinizdeki elbiseden bahsedin..."
              style={{
                border: "1px dashed var(--ink)",
                padding: "12px 14px",
                marginTop: 8,
                minHeight: 96,
                width: "100%",
                fontFamily: "var(--mono)",
                fontSize: 13,
                color: "var(--ink)",
                background: "transparent",
                outline: "none",
                resize: "vertical",
              }}
            />
          </div>

          <div
            style={{
              marginTop: 36,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 16,
            }}
          >
            <label
              className="pw-mono"
              style={{
                fontSize: 10,
                letterSpacing: ".14em",
                color: "var(--muted)",
                display: "flex",
                alignItems: "center",
                gap: 8,
                cursor: "pointer",
              }}
            >
              <span
                style={{
                  display: "inline-block",
                  width: 14,
                  height: 14,
                  border: "1px solid var(--ink)",
                }}
              />
              KVKK METNİNİ OKUDUM, ONAYLIYORUM
            </label>
            <button className="pw-btn pw-btn-fill" style={{ padding: "14px 32px" }}>
              FORMU GÖNDER →
            </button>
          </div>
        </div>

        {/* info */}
        <div style={{ padding: "56px 48px" }}>
          <div className="pw-tag" style={{ color: "var(--muted)" }}>ATÖLYE · 02</div>
          <h3 className="pw-display" style={{ fontSize: 36, marginTop: 10, lineHeight: 1 }}>
            LARA<br />ANTALYA
          </h3>
          <div
            style={{
              aspectRatio: "3/2",
              position: "relative",
              marginTop: 24,
              marginBottom: 24,
              border: "1px solid var(--ink)",
              background: "#0a0a0a",
              overflow: "hidden",
            }}
          >
            <NextImage
              src="/88.jpg"
              alt="Punto Wedding atölye"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              style={{
                objectFit: "cover",
                filter: "grayscale(1) contrast(1.05)",
              }}
            />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
            <div>
              <div className="pw-tag" style={{ color: "var(--muted)" }}>ADRES</div>
              <div
                className="pw-serif"
                style={{ fontStyle: "italic", fontSize: 15, marginTop: 6, lineHeight: 1.5 }}
              >
                Lara Cad. No: 47<br />Muratpaşa · 07230<br />Antalya
              </div>
            </div>
            <div>
              <div className="pw-tag" style={{ color: "var(--muted)" }}>SAATLER</div>
              <div
                className="pw-serif"
                style={{ fontStyle: "italic", fontSize: 15, marginTop: 6, lineHeight: 1.5 }}
              >
                Pzt – Cum · 11.00 – 19.00<br />Cumartesi · 12.00 – 17.00<br />Pazar · randevuyla
              </div>
            </div>
            <div>
              <div className="pw-tag" style={{ color: "var(--muted)" }}>TELEFON</div>
              <div
                className="pw-serif"
                style={{ fontStyle: "italic", fontSize: 15, marginTop: 6 }}
              >
                +90 242 324 26 26
              </div>
            </div>
            <div>
              <div className="pw-tag" style={{ color: "var(--muted)" }}>E-POSTA</div>
              <div
                className="pw-serif"
                style={{ fontStyle: "italic", fontSize: 15, marginTop: 6 }}
              >
                atolye@punto-wedding.com
              </div>
            </div>
          </div>

          <div
            style={{
              marginTop: 32,
              border: "1px solid var(--ink)",
              padding: "18px 22px",
              background: "var(--paper-2)",
            }}
          >
            <div className="pw-tag" style={{ color: "var(--muted)" }}>ATÖLYE</div>
            <div className="pw-display" style={{ fontSize: 22, marginTop: 6 }}>
              PUNTO WEDDING
            </div>
            <div
              className="pw-serif"
              style={{ fontStyle: "italic", fontSize: 13, marginTop: 6, color: "var(--muted)" }}
            >
              Lara, Antalya · randevuyla
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
