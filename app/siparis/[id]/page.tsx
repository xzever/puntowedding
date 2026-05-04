"use client";

import * as React from "react";
import Image from "next/image";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import { Img } from "@/components/Img";
import { useAuth } from "@/components/auth/AuthProvider";
import { COLLECTION } from "@/lib/collection";
import { createOrder } from "@/lib/orders";

const STEPS = ["MODEL & HİKAYE", "ÖLÇÜ", "FOTOĞRAF", "RENK & DETAY", "ONAY"] as const;

export default function SiparisPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { user, openLogin } = useAuth();

  const model = React.useMemo(
    () => COLLECTION.find((p) => p.n === params.id?.toUpperCase()) || COLLECTION[0],
    [params.id]
  );

  const [step, setStep] = React.useState(0);

  // Form state
  const [weddingDate, setWeddingDate] = React.useState("");
  const [weddingPlace, setWeddingPlace] = React.useState("");
  const [styleNote, setStyleNote] = React.useState("");
  const [storyNote, setStoryNote] = React.useState("");

  const [m, setM] = React.useState({
    boy: "", gogus: "", bel: "", kalca: "", kol: "", omuz: "", topuk: "",
  });

  const [selfie, setSelfie] = React.useState<string | null>(null);

  const [color, setColor] = React.useState("ivory");
  const [lace, setLace] = React.useState("calais");
  const [train, setTrain] = React.useState("orta");
  const [acc, setAcc] = React.useState("duvak");
  const [budget, setBudget] = React.useState("");

  React.useEffect(() => {
    if (!user) openLogin("teklif");
  }, [user, openLogin]);

  if (!user) {
    return (
      <SiteShell>
        <div className="pw-siparis-empty">
          <h1 className="pw-display">Önce üye girişi yap.</h1>
          <p className="pw-serif">Sipariş başlatabilmen için üye girişi gerekli.</p>
        </div>
      </SiteShell>
    );
  }

  const onSelfie = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => setSelfie(reader.result as string);
    reader.readAsDataURL(f);
  };

  const submit = () => {
    const order = createOrder({
      modelId: model.n,
      modelName: model.n,
      modelImg: model.img,
      customerName: user.name,
      customerEmail: user.email,
      weddingDate, weddingPlace, styleNote, storyNote,
      measurements: m,
      selfieDataUrl: selfie ?? undefined,
      color, lace, train, acc, budget,
    });
    router.push(`/hesabim/siparis/${order.id}`);
  };

  return (
    <SiteShell>
      <div className="pw-siparis">
        {/* HEAD */}
        <header className="pw-siparis-head">
          <div className="pw-tag" style={{ color: "var(--muted)" }}>
            SİPARİŞ · {model.n}
          </div>
          <div className="pw-siparis-head-row">
            <div className="pw-siparis-model">
              <Img seed={model.img} w={200} h={260} />
            </div>
            <div>
              <h1 className="pw-display pw-siparis-title">{model.n}</h1>
              <div className="pw-mono" style={{ fontSize: 11, color: "var(--muted)" }}>
                {model.s}
              </div>
              <div className="pw-mono" style={{ fontSize: 13, marginTop: 8 }}>
                {model.p}
              </div>
            </div>
          </div>

          {/* progress */}
          <div className="pw-siparis-progress">
            {STEPS.map((s, i) => (
              <div
                key={s}
                className={`pw-siparis-step ${i === step ? "active" : ""} ${i < step ? "done" : ""}`}
              >
                <span className="pw-siparis-step-no">{String(i + 1).padStart(2, "0")}</span>
                <span className="pw-siparis-step-label">{s}</span>
              </div>
            ))}
          </div>
        </header>

        {/* BODY */}
        <div className="pw-siparis-body">
          {step === 0 && (
            <div className="pw-fieldset">
              <h3 className="pw-display" style={{ fontSize: 28 }}>HİKAYENİ ANLAT</h3>
              <p className="pw-serif" style={{ fontStyle: "italic", color: "var(--muted)" }}>
                Bu modeli neden seçtin? Düğününün hikayesini bizimle paylaş.
              </p>
              <div>
                <label className="pw-label">Düğün tarihi</label>
                <input className="pw-field" type="date"
                  value={weddingDate} onChange={(e) => setWeddingDate(e.target.value)} />
              </div>
              <div>
                <label className="pw-label">Düğün yeri</label>
                <select className="pw-field" value={weddingPlace}
                  onChange={(e) => setWeddingPlace(e.target.value)}>
                  <option value="">Seç</option>
                  <option>Kıyı</option><option>Saray / Şato</option><option>Kır / Bağ</option>
                  <option>Şehir / Otel</option><option>Civil / Nikah dairesi</option>
                </select>
              </div>
              <div>
                <label className="pw-label">Tarz notu</label>
                <select className="pw-field" value={styleNote}
                  onChange={(e) => setStyleNote(e.target.value)}>
                  <option value="">Seç</option>
                  <option>Sade</option><option>Cüretkar</option>
                  <option>Klasik</option><option>Bohem</option><option>Karışık</option>
                </select>
              </div>
              <div>
                <label className="pw-label">Hikayen</label>
                <textarea className="pw-field" rows={4}
                  placeholder="Kısaca anlatabilirsen sevinirim..."
                  value={storyNote} onChange={(e) => setStoryNote(e.target.value)} />
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="pw-fieldset">
              <h3 className="pw-display" style={{ fontSize: 28 }}>ÖLÇÜLERİN</h3>
              <p className="pw-serif" style={{ fontStyle: "italic", color: "var(--muted)" }}>
                Tüm ölçüler santimetre cinsinden. Emin değilsen yaklaşık yaz, atölyede kesinleştiririz.
              </p>
              <div className="pw-siparis-grid2">
                {[
                  ["boy","Boy"],["gogus","Göğüs"],["bel","Bel"],["kalca","Kalça"],
                  ["kol","Kol uzunluğu"],["omuz","Omuz genişliği"],["topuk","Topuk yüksekliği"],
                ].map(([k, l]) => (
                  <div key={k}>
                    <label className="pw-label">{l} (cm)</label>
                    <input className="pw-field" type="number"
                      value={(m as Record<string, string>)[k]}
                      onChange={(e) => setM({ ...m, [k]: e.target.value })} />
                  </div>
                ))}
              </div>
              <p className="pw-mono" style={{ fontSize: 10, color: "var(--muted)", marginTop: 8 }}>
                ★ Ölçü almayı bilmiyorum → atölyemizde randevuyla ölçü alalım.
              </p>
            </div>
          )}

          {step === 2 && (
            <div className="pw-fieldset">
              <h3 className="pw-display" style={{ fontSize: 28 }}>FOTOĞRAFINI YÜKLE</h3>
              <p className="pw-serif" style={{ fontStyle: "italic", color: "var(--muted)" }}>
                Sadece atölye görür. Ön görünüş yeterli — kalıpçı bunlara bakarak öneriler hazırlar.
              </p>
              {selfie ? (
                <div className="pw-siparis-selfie">
                  <Image src={selfie} alt="" width={320} height={420} unoptimized />
                  <button className="pw-btn" onClick={() => setSelfie(null)}>
                    DEĞİŞTİR
                  </button>
                </div>
              ) : (
                <label className="pw-siparis-upload">
                  <input type="file" accept="image/*" hidden onChange={onSelfie} />
                  <span>+ FOTOĞRAF YÜKLE</span>
                  <span style={{ fontSize: 10, color: "var(--muted)" }}>
                    (ya da telefondan kameraya geç)
                  </span>
                </label>
              )}
            </div>
          )}

          {step === 3 && (
            <div className="pw-fieldset">
              <h3 className="pw-display" style={{ fontSize: 28 }}>RENK & DETAY</h3>
              <div>
                <label className="pw-label">Beden rengi</label>
                <div className="pw-siparis-pills">
                  {["ivory","kırık beyaz","champagne","şampanya"].map((c) => (
                    <button key={c} type="button"
                      onClick={() => setColor(c)}
                      className={`pw-siparis-pill ${color === c ? "active" : ""}`}>
                      {c.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="pw-label">Dantel</label>
                <div className="pw-siparis-pills">
                  {["calais","chantilly","yok"].map((c) => (
                    <button key={c} type="button"
                      onClick={() => setLace(c)}
                      className={`pw-siparis-pill ${lace === c ? "active" : ""}`}>
                      {c.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="pw-label">Kuyruk</label>
                <div className="pw-siparis-pills">
                  {["yok","kısa","orta","uzun (3m+)"].map((c) => (
                    <button key={c} type="button"
                      onClick={() => setTrain(c)}
                      className={`pw-siparis-pill ${train === c ? "active" : ""}`}>
                      {c.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="pw-label">Aksesuar</label>
                <div className="pw-siparis-pills">
                  {["duvak","bel kuşağı","yok"].map((c) => (
                    <button key={c} type="button"
                      onClick={() => setAcc(c)}
                      className={`pw-siparis-pill ${acc === c ? "active" : ""}`}>
                      {c.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="pw-label">Bütçe aralığı</label>
                <input className="pw-field" placeholder="örn. 50.000 – 80.000 ₺"
                  value={budget} onChange={(e) => setBudget(e.target.value)} />
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="pw-fieldset">
              <h3 className="pw-display" style={{ fontSize: 28 }}>ÖZET & ONAY</h3>
              <dl className="pw-siparis-summary">
                <div><dt>Model</dt><dd>{model.n} · {model.s}</dd></div>
                <div><dt>Düğün</dt><dd>{weddingDate || "—"} · {weddingPlace || "—"}</dd></div>
                <div><dt>Tarz</dt><dd>{styleNote || "—"}</dd></div>
                <div><dt>Ölçüler</dt><dd>
                  {Object.entries(m).filter(([,v]) => v).map(([k,v]) => `${k}: ${v}`).join(" · ") || "—"}
                </dd></div>
                <div><dt>Renk</dt><dd>{color.toUpperCase()}</dd></div>
                <div><dt>Dantel</dt><dd>{lace.toUpperCase()}</dd></div>
                <div><dt>Kuyruk</dt><dd>{train.toUpperCase()}</dd></div>
                <div><dt>Aksesuar</dt><dd>{acc.toUpperCase()}</dd></div>
                <div><dt>Bütçe</dt><dd>{budget || "—"}</dd></div>
                <div><dt>Fotoğraf</dt><dd>{selfie ? "Yüklü ✓" : "Yok"}</dd></div>
              </dl>
              <p className="pw-serif" style={{ fontStyle: "italic", color: "var(--muted)", marginTop: 8 }}>
                Talebin atölyeye iletilecek. Selin 24 saat içinde sana dönecek.
              </p>
            </div>
          )}
        </div>

        {/* NAV */}
        <div className="pw-siparis-nav">
          {step > 0 ? (
            <button className="pw-btn" onClick={() => setStep(step - 1)}>← GERİ</button>
          ) : (
            <Link href="/koleksiyon" className="pw-btn">← KOLEKSİYONA DÖN</Link>
          )}
          {step < STEPS.length - 1 ? (
            <button className="pw-btn pw-btn-fill" onClick={() => setStep(step + 1)}>
              DEVAM ET →
            </button>
          ) : (
            <button className="pw-btn pw-btn-fill" onClick={submit}>
              TALEBİ GÖNDER →
            </button>
          )}
        </div>
      </div>
    </SiteShell>
  );
}
