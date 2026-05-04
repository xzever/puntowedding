import * as React from "react";
import Link from "next/link";

const STEPS = [
  { n: "01", t: "BAŞVURU", d: "Online formla başlıyoruz. Hikayenizi anlatıyorsunuz.", s: "TAMAMLANDI" },
  { n: "02", t: "İLK GÖRÜŞME", d: "Lara atölyemizde tasarım danışmanıyla tanışma.", s: "TAMAMLANDI" },
  { n: "03", t: "ÖLÇÜ & SKİZ", d: "Vücut ölçüleri ve elbise eskizinin son hali.", s: "GÜNCEL" },
  { n: "04", t: "KUMAŞ & DANTEL", d: "Calais ve Como'dan kumaş örnekleri sizinle birlikte seçilir.", s: "" },
  { n: "05", t: "1. PROVA", d: "Kalıp aşamasında, müslin (mockup) prova.", s: "" },
  { n: "06", t: "2. PROVA", d: "Asıl kumaşta dikim, detayların belirginleşmesi.", s: "" },
  { n: "07", t: "SON DÜZELTME", d: "Düğünden 2 hafta önce — kuyruk, dantel, aksesuar uyumu.", s: "" },
  { n: "08", t: "TESLİM", d: "Elbiseniz size özel sandığında atölyemizden teslim edilir.", s: "" },
];

export function Takip() {
  return (
    <section id="takip">
      {/* masthead */}
      <div
        style={{
          padding: "72px 32px 32px",
          display: "grid",
          gridTemplateColumns: "2fr 1fr",
          gap: 48,
          alignItems: "flex-end",
          borderBottom: "1px solid var(--ink)",
        }}
      >
        <div>
          <div className="pw-tag" style={{ color: "var(--muted)" }}>
            SİPARİŞ · #PW-2026-0247
          </div>
          <h2
            className="pw-display"
            style={{ fontSize: "clamp(56px, 8vw, 120px)", lineHeight: 0.9, marginTop: 12 }}
          >
            SÜREÇ<br />TAKİBİ.
          </h2>
          <p
            className="pw-serif"
            style={{
              fontSize: 18,
              fontStyle: "italic",
              marginTop: 24,
              maxWidth: 560,
              lineHeight: 1.5,
            }}
          >
            Bir Punto Wedding elbisesi 4 ay süren bir diyalogun sonunda dikilir. Atölyemiz
            her aşamada size yazar.
          </p>
        </div>
        <div style={{ textAlign: "right" }}>
          <div
            className="pw-script"
            style={{ fontSize: "clamp(56px, 6vw, 84px)", lineHeight: 0.9 }}
          >
            4 ay
          </div>
          <div
            className="pw-mono"
            style={{
              fontSize: 11,
              letterSpacing: ".18em",
              marginTop: 6,
              color: "var(--muted)",
            }}
          >
            ORTALAMA SÜRE
          </div>
        </div>
      </div>

      {/* progress card */}
      <div style={{ padding: "48px 32px" }}>
        <div
          style={{
            border: "1px solid var(--ink)",
            padding: "32px 40px",
            background: "var(--paper)",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              marginBottom: 28,
              flexWrap: "wrap",
              gap: 16,
            }}
          >
            <div>
              <div className="pw-tag" style={{ color: "var(--muted)" }}>MÜŞTERİ</div>
              <div className="pw-display" style={{ fontSize: 28, marginTop: 6 }}>
                ELİF YILDIRIM
              </div>
              <div
                className="pw-mono"
                style={{
                  fontSize: 10,
                  letterSpacing: ".14em",
                  color: "var(--muted)",
                  marginTop: 4,
                }}
              >
                DÜĞÜN · 14 EYLÜL 2026 · KIYI
              </div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div className="pw-tag" style={{ color: "var(--muted)" }}>MODEL</div>
              <div className="pw-display" style={{ fontSize: 28, marginTop: 6 }}>
                ALBA
              </div>
              <div
                className="pw-mono"
                style={{
                  fontSize: 10,
                  letterSpacing: ".14em",
                  color: "var(--muted)",
                  marginTop: 4,
                }}
              >
                DANTEL · BALON KOL · İVORİ
              </div>
            </div>
          </div>

          {/* progress bar */}
          <div style={{ marginTop: 8 }}>
            <div
              className="pw-mono"
              style={{
                fontSize: 10,
                letterSpacing: ".14em",
                display: "flex",
                justifyContent: "space-between",
                marginBottom: 10,
              }}
            >
              <span>İLERLEME</span>
              <span>3 / 8 — %38</span>
            </div>
            <div
              style={{
                height: 14,
                border: "1px solid var(--ink)",
                position: "relative",
                background: "var(--paper-2)",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  bottom: 0,
                  width: "38%",
                  background:
                    "repeating-linear-gradient(135deg, var(--ink) 0 4px, transparent 4px 8px), var(--ink)",
                }}
              />
            </div>
          </div>

          {/* timeline */}
          <div
            style={{
              marginTop: 40,
              display: "grid",
              gridTemplateColumns: "repeat(8,1fr)",
              position: "relative",
            }}
          >
            {STEPS.map((st, i) => {
              const done = st.s === "TAMAMLANDI";
              const cur = st.s === "GÜNCEL";
              return (
                <div key={i} style={{ padding: "0 8px", position: "relative" }}>
                  <div
                    style={{
                      width: 30,
                      height: 30,
                      border: "1px solid var(--ink)",
                      background: done ? "var(--ink)" : "var(--paper)",
                      color: done ? "var(--paper)" : "var(--ink)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: "var(--mono)",
                      fontSize: 10,
                      letterSpacing: ".05em",
                      position: "relative",
                      zIndex: 1,
                      ...(cur
                        ? { boxShadow: "0 0 0 4px var(--paper-2), 0 0 0 5px var(--ink)" }
                        : {}),
                    }}
                  >
                    {done ? "✓" : st.n}
                  </div>
                  {i < 7 && (
                    <div
                      style={{
                        position: "absolute",
                        top: 14,
                        left: 30 + 8,
                        right: -8,
                        height: 1,
                        background: done ? "var(--ink)" : "transparent",
                        backgroundImage: !done
                          ? "linear-gradient(to right, var(--ink) 50%, transparent 50%)"
                          : "none",
                        backgroundSize: "6px 1px",
                        zIndex: 0,
                      }}
                    />
                  )}
                  <div
                    className="pw-mono"
                    style={{ fontSize: 9, letterSpacing: ".14em", marginTop: 14 }}
                  >
                    {st.t}
                  </div>
                  <p
                    className="pw-serif"
                    style={{
                      fontSize: 12,
                      fontStyle: "italic",
                      marginTop: 6,
                      lineHeight: 1.4,
                      color: "var(--muted)",
                    }}
                  >
                    {st.d}
                  </p>
                  {st.s && (
                    <div
                      className="pw-mono"
                      style={{
                        display: "inline-block",
                        marginTop: 8,
                        fontSize: 8,
                        letterSpacing: ".16em",
                        border: "1px solid var(--ink)",
                        padding: "2px 6px",
                        background: cur ? "var(--ink)" : "transparent",
                        color: cur ? "var(--paper)" : "var(--ink)",
                      }}
                    >
                      {st.s}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* notes / messages */}
      <div
        style={{
          padding: "8px 32px 64px",
          display: "grid",
          gridTemplateColumns: "1.2fr 1fr",
          gap: 32,
        }}
      >
        <div style={{ border: "1px dashed var(--ink)", padding: "24px 28px" }}>
          <div className="pw-tag" style={{ color: "var(--muted)" }}>
            ATÖLYEDEN MEKTUP · 28 NİSAN 2026
          </div>
          <h4 className="pw-display" style={{ fontSize: 22, marginTop: 8 }}>
            SEVGİLİ ELİF,
          </h4>
          <p
            className="pw-serif"
            style={{ fontSize: 15, fontStyle: "italic", marginTop: 10, lineHeight: 1.55 }}
          >
            Kalıp ekibimiz ölçülerinizi ve eskizi son hali ile yarın akşam sizinle
            paylaşacak. Calais&apos;ten gelen üç dantel örneğini de yanımıza alacağız —
            provada birlikte karar veriyoruz.
            <br />
            <br />
            Sevgiyle,
            <br />
            <span className="pw-script" style={{ fontSize: 24 }}>
              Selin · Atölye Yönetmeni
            </span>
          </p>
        </div>
        <div>
          <div
            style={{
              border: "1px solid var(--ink)",
              padding: "20px 24px",
              marginBottom: 16,
            }}
          >
            <div className="pw-tag" style={{ color: "var(--muted)" }}>
              SONRAKI RANDEVU
            </div>
            <div className="pw-display" style={{ fontSize: 32, marginTop: 8 }}>
              04 MAYIS
            </div>
            <div className="pw-mono" style={{ fontSize: 11, letterSpacing: ".14em", marginTop: 6 }}>
              14:00 · ATÖLYE · LARA
            </div>
            <button
              className="pw-btn pw-btn-fill pw-btn-block"
              style={{ marginTop: 16 }}
            >
              RANDEVUYA EKLE
            </button>
          </div>
          <div style={{ border: "1px dashed var(--ink)", padding: "20px 24px" }}>
            <div className="pw-tag" style={{ color: "var(--muted)" }}>
              SORUN MU VAR?
            </div>
            <p
              className="pw-serif"
              style={{
                fontSize: 14,
                fontStyle: "italic",
                margin: "8px 0 14px",
                lineHeight: 1.5,
              }}
            >
              Atölye yönetmeniniz Selin&apos;e doğrudan yazabilirsiniz.
            </p>
            <Link href="/iletisim" className="pw-btn pw-btn-block">SELİN&apos;E YAZ →</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
