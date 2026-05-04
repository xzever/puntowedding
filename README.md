# Punto Wedding — Next.js

Bağımsız gelinlik atölyesi web sitesi · Next.js 15 (App Router) + TypeScript + Tailwind + next/font.
Tasarım dili: editöryel siyah-beyaz, POGE-ilhamlı.

---

## Hızlı başlangıç

```bash
cd punto-next
npm install
npm run dev
```

Sonra tarayıcıda `http://localhost:3000` adresini aç.

> Build: `npm run build` &nbsp; · &nbsp; Prod: `npm start` &nbsp; · &nbsp; Lint: `npm run lint`

---

## Sayfa haritası

| Yol | Dosya | Karşılığı |
|---|---|---|
| `/` | `app/page.tsx` | Anasayfa |
| `/koleksiyon` | `app/koleksiyon/page.tsx` | Koleksiyon (katalog ızgarası) |
| `/hikayeler` | `app/hikayeler/page.tsx` | Journal / blog |
| `/iletisim` | `app/iletisim/page.tsx` | Randevu formu + atölye bilgisi |
| `/takip` | `app/takip/page.tsx` | Sipariş süreç takibi (timeline) |
| `/sistem` | `app/sistem/page.tsx` | Tasarım sistemi önizlemesi (renk, tipografi, bileşenler) |

---

## Klasör yapısı

```
punto-next/
├─ app/
│  ├─ layout.tsx        # html + body + next/font
│  ├─ globals.css       # tüm tasarım tokenları + .pw-* sınıfları
│  ├─ page.tsx          # /
│  ├─ koleksiyon/page.tsx
│  ├─ hikayeler/page.tsx
│  ├─ iletisim/page.tsx
│  ├─ takip/page.tsx
│  └─ sistem/page.tsx
├─ components/
│  ├─ Logo.tsx          # Punto · Wedding · MMXXVI logo bloğu
│  ├─ Icon.tsx          # 18 SVG ikonu (search, heart, bag, ...)
│  ├─ TopBar.tsx        # üst gezinti (next/link aktif sayfa highlight)
│  ├─ MobileBars.tsx    # MTopBar + MBottomBar
│  ├─ Footer.tsx        # siyah footer (4 sütun + bülten)
│  ├─ Img.tsx           # next/image wrapper, picsum.photos seed map
│  ├─ Tile.tsx          # kesik çizgi placeholder kutusu
│  └─ Poge.tsx          # PageTitle, SectionLabel, Crumbs, Pill,
│                       # ProductCard, Field, SpecList, Qty, ViewFrame
├─ lib/
│  └─ collection.ts     # COLLECTION verisi (8 model)
├─ public/              # statik varlıklar (boş — picsum kullanıyoruz)
├─ next.config.ts
├─ tailwind.config.ts
├─ tsconfig.json
├─ postcss.config.mjs
└─ package.json
```

---

## Tasarım sistemi

### Renkler (CSS değişkenleri + Tailwind class'ları)

| Token | CSS | Tailwind | Hex |
|---|---|---|---|
| Paper | `var(--paper)` | `bg-paper` | `#fafaf7` |
| Paper 2 | `var(--paper-2)` | `bg-paper-2` | `#f3f1ec` |
| Ink | `var(--ink)` | `text-ink bg-ink` | `#0a0a0a` |
| Muted | `var(--muted)` | `text-muted` | `#7a7a76` |
| Accent · Blush | `var(--accent)` | `bg-accent` | `#e9d5cc` |
| Accent · Blue | `var(--accent-blue)` | `bg-accent-blue` | `#cfe1f1` |

### Tipografi (next/font)

| Rol | Font | CSS değişkeni | Tailwind |
|---|---|---|---|
| Display (büyük başlık) | Archivo Black | `--font-display` | `font-display` |
| Script (sayfa başlığı) | Allura | `--font-script` | `font-script` |
| Script alt | Pinyon Script | `--font-script-alt` | `font-script-alt` |
| Mono / etiket | Space Mono | `--font-mono` | `font-mono` |
| Serif / italik | Cormorant Garamond | `--font-serif` | `font-serif` |
| Sans | Inter | `--font-sans` | `font-sans` |

### Hazır CSS sınıfları (`.pw-*`)

`globals.css` içinde tanımlı utility'ler:

- `.pw` — kök kapsayıcı (mono, ink, paper)
- `.pw-display` / `.pw-serif` / `.pw-mono` / `.pw-script` / `.pw-tag`
- `.pw-page-title` (+`--xl --lg --md --sm`) ve `.pw-page-title-echo` — POGE büyük el yazısı sayfa başlığı
- `.pw-section-no` — "01 — KOLEKSİYON" eyebrow
- `.pw-btn` (+`-fill -block`), `.pw-pill` (+`--ghost --blue`), `.pw-size`, `.pw-qty`
- `.pw-field`, `.pw-label`, `.pw-fieldset`, `.pw-radio`
- `.pw-prod` (+`--poge`) — ürün kartı varyantları
- `.pw-catalog` — 4-kolon kesik çizgi ızgara
- `.pw-spec` — ürün detay özellik listesi
- `.pw-crumbs` — breadcrumb
- `.pw-rule` / `.pw-rule-solid` / `.pw-hdash` / `.pw-vdash` — ayraçlar
- `.pw-logo`, `.pw-topbar`, `.pw-m-topbar`, `.pw-m-bottombar`
- `.pw-crop` — fotoğrafa köşe işaretleri
- `.pw-eyebrow`, `.pw-dot`, `.pw-view-frame`

### Hazır React bileşenleri

`components/Poge.tsx` — POGE imza bileşenleri:

- `<PageTitle size="xl|lg|md|sm" echo>` — büyük el yazısı sayfa başlığı (echo'lu)
- `<SectionLabel no={2}>KOLEKSİYON</SectionLabel>`
- `<Crumbs items={["HOME","CATALOG","CELESTE"]} />`
- `<Pill variant="fill|blue|ghost">APPLY</Pill>`
- `<ProductCard name=".." price=".." seed=".." tag=".." />`
- `<Field label=".." placeholder=".." />`
- `<SpecList items={[["MATERIAL","SİLK"], ...]} />`
- `<Qty value={1} />`
- `<ViewFrame label="DESKTOP" w={1200} h={800}>...</ViewFrame>`

---

## Görseller

Şu anda `picsum.photos` üzerinden seed-map ile yer tutucu gelinlik fotoğrafları yükleniyor (`components/Img.tsx`). Gerçek varlıklarla değiştirmek için:

1. Görselleri `public/images/` altına koy.
2. `components/Img.tsx` içindeki `SEED_MAP`'i `{ bride1: "/images/bride1.jpg", ... }` şeklinde güncelle ve `<NextImage>` `src` mantığını sabit yola çevir.

`next.config.ts` `picsum.photos` ve `fastly.picsum.photos` için remotePatterns ile yapılandırıldı.

---

## Henüz yapılmadı / sonraki adımlar

- **Mobil duyarlı (responsive) düzen.** Şu an sayfalar `maxWidth: 1440` ile masaüstü düzeni render ediyor. Eski `.jsx` dosyalarındaki `*Mobile` varyantları (390×844 mockup'ları) media query veya ayrı `<MobilePage>` bileşenleri olarak gelecek.
- **Gerçek form gönderimi.** Şu anda tüm form alanları görsel — Server Action veya bir API rotasıyla bağlanması gerek.
- **Ürün detay sayfası.** Katalog kartlarındaki "İNCELE" → `/koleksiyon/[slug]/page.tsx` rotası.
- **Sepet & ödeme akışı.** POGE checkout referansından çevirilebilir.
- **CMS bağlama** (opsiyonel) — Sanity, Strapi veya MDX dosyalarıyla hikayeler.
- **SEO / OpenGraph görselleri.** `app/layout.tsx` `metadata` zenginleştirilebilir.

---

## Kaynak (eski mockup)

`punto/` klasöründeki orijinal `.jsx` mockup dosyaları, Babel-in-browser ile çalışan tasarım taslağıdır. Referans olarak korunabilir; bu Next.js projesi onun yerini alır.
