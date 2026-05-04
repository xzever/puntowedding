# Punto Wedding — Deploy Rehberi

## Hızlı yerel test (bilgisayarında)

```bash
cd punto-next
npm install
npm run build
npm run start
```

`http://localhost:3000` aç.

---

## En kolay yayınlama yöntemleri (sırayla en hızlısı)

### 1. Vercel (önerilen — Next.js'i yapan firma, ücretsiz)

1. https://vercel.com/signup → GitHub ile giriş yap (ücretsiz Hobby plan)
2. Bu klasörü GitHub repo'suna yükle:
   ```bash
   cd punto-next
   git init
   git add .
   git commit -m "first deploy"
   git branch -M main
   # GitHub'da yeni boş repo aç (örn: punto-wedding-site), URL'yi buraya yapıştır
   git remote add origin https://github.com/KULLANICI_ADIN/punto-wedding-site.git
   git push -u origin main
   ```
3. Vercel'de "**New Project**" → GitHub repo'nu seç → **Deploy** (otomatik kurar)
4. ~2 dakikada `https://punto-wedding-site.vercel.app` adresinde yayında.

**Kendi domainin varsa** (ör. `punto-wedding.com`):
- Vercel → Project → Settings → Domains → "Add" → domain'ini yaz
- Domain sağlayıcında DNS kaydı (CNAME) Vercel'in verdiği adrese yönlendir
- 5 dk sonra domain ile açılır.

### 2. Netlify (alternatif, drag-drop ile)

```bash
cd punto-next
npm install
npm run build
```
Sonra https://app.netlify.com/drop adresine `.next` klasörünü sürükle.

### 3. Hostinger / VPS / Plesk

Hostinger Premium paketinde Node.js destekleniyor:
1. Hostinger panelinde "Web Sitelerim → Yönet → Node.js"
2. Repo upload veya FTP ile dosyaları yükle
3. Terminal'den:
   ```
   npm install
   npm run build
   npm run start
   ```
4. Domain'i Node.js uygulamasına bağla.

---

## Ortam değişkenleri (gerektiğinde)

Şu an demo modda — gerçek backend bağlamak istersen:

`.env.local` dosyası oluştur:
```
# Supabase (auth + database)
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...

# Resend (email)
RESEND_API_KEY=...
```

Vercel'de aynı değişkenleri **Settings → Environment Variables** altında tanımla.

---

## Klasör yapısı

```
punto-next/
├── app/                  # sayfalar (route'lar)
├── components/           # react bileşenleri
│   ├── auth/             # login modal + context
│   ├── sections/         # Hero, Koleksiyon, Hikayeler, vs
│   └── ...
├── lib/                  # iş mantığı (orders, saved, seed, collection)
├── public/               # statik dosyalar
│   ├── 1.mp4 ... 7.mp4   # Reels videoları
│   ├── 88.jpg            # iletişim görseli
│   ├── punto.mp4         # eski hero video
│   ├── woman.mp4         # mevcut hero video
│   ├── punto.png         # logo
│   └── resimler/         # 18 koleksiyon fotoğrafı
├── package.json
├── next.config.ts
├── tsconfig.json
└── tailwind.config.ts
```

---

## Sayfa rotaları

| Yol | Açıklama |
|---|---|
| `/` | Anasayfa (video hero) |
| `/koleksiyon` | 18 model lookbook (lightbox'lı) |
| `/hikayeler` | Reels video feed |
| `/iletisim` | Form + atölye bilgisi |
| `/siparis/[id]` | 5 adımlı sipariş formu |
| `/hesabim` | Kullanıcı sipariş listesi |
| `/hesabim/siparis/[orderId]` | Sipariş detay + timeline + chat |
| `/atolye` | Admin: sipariş yönetimi |
| `/atolye/[orderId]` | Admin: tek sipariş yönet |

---

## Demo veri

Site ilk açıldığında localStorage'a 5 sahte sipariş yüklenir.
`/atolye` sayfasında sağ üstte "↻ DEMO SIFIRLA" butonuyla yeniden seed yapılır.

Yayına çıktığında demo veriyi devre dışı bırakmak için
`components/auth/AuthProvider.tsx`'te `seedDemoIfEmpty()` çağrısını sil.

---

## Güncellemeler

Vercel'e yüklediysen — sadece kod değiştir, `git push` yap, otomatik deploy.

```bash
git add .
git commit -m "değişiklik açıklaması"
git push
```

---

## İletişim — Punto Wedding

- Lara, Antalya
- Tel: +90 242 324 26 26
- Email: atolye@punto-wedding.com
