export type Category = "BRIDAL" | "CIVIL" | "İKİNCİ GÜN" | "DAVET";

export interface CollectionItem {
  n: string;          // model adı
  s: string;          // kumaş / silüet açıklaması
  p: string;          // fiyat
  img: string;        // image seed (fallback)
  localImg?: string;  // /resimler/...jpg — kapak fotoğrafı
  gallery?: string[]; // ek fotoğraflar — lightbox'ta swipe
  cat: Category;      // kategori
  tag?: string;       // YENİ / COUTURE / etc
  story?: string;     // kısa öykü (1 cümle)
}

/** Bir modele ait tüm fotoğrafları döner (kapak + gallery) */
export function imagesOf(item: CollectionItem): string[] {
  const arr: string[] = [];
  if (item.localImg) arr.push(item.localImg);
  if (item.gallery) arr.push(...item.gallery);
  return arr;
}

export const COLLECTION: CollectionItem[] = [
  {
    n: "CELESTE",
    s: "İPEK MİKADO · A KESİM",
    p: "48.500 ₺",
    img: "bride2",
    localImg: "/resimler/black-white-vintage-portrait.jpg",
    gallery: [
      "/resimler/fashion-portrait-pretty-brunette-woman-trendy-hat-stylish-glasses-posing-shutters-black-white-toning.jpg",
      "/resimler/high-fashion-look-glamor-portrait-beautiful-sexy-stylish-caucasian-young-woman-model-black-clothes-posing-near-wall.jpg",
    ],
    cat: "BRIDAL",
    tag: "YENİ",
    story: "Üç katmanlı tül etek, sırt dekoltesinde el dikimi inci.",
  },
  {
    n: "ALBA",
    s: "DANTEL · BALON KOL",
    p: "62.000 ₺",
    img: "bride3",
    localImg: "/resimler/charming-lady-white-shirt-with-black-lace-jeans-smiling-cafe-woman-with-bright-lips-short-hair-holds-flower-inside.jpg",
    cat: "BRIDAL",
    story: "Calais danteli, balon kol, A kesim — klasik bir vaat.",
  },
  {
    n: "NUIT",
    s: "KORSE · TÜYLÜ ETEK",
    p: "74.000 ₺",
    img: "bride4",
    localImg: "/resimler/high-fashion-look-glamor-portrait-beautiful-sexy-stylish-caucasian-young-woman-model-black-clothes-posing-near-wall.jpg",
    cat: "BRIDAL",
    tag: "COUTURE",
    story: "Tüylü organze etek, korseli üst — geceyle dans eden bir silüet.",
  },
  {
    n: "CIEL",
    s: "TÜL · MİNİMAL",
    p: "39.800 ₺",
    img: "bride5",
    localImg: "/resimler/fashion-photo-young-magnificent-woman-black-shirt.jpg",
    cat: "BRIDAL",
    story: "Minimal üst, geniş tül etek — yalın ama akılda kalır.",
  },
  {
    n: "AMARA",
    s: "SATEN · DROP BEL",
    p: "52.000 ₺",
    img: "bride6",
    localImg: "/resimler/fashion-portrait-pretty-brunette-woman-trendy-hat-stylish-glasses-posing-shutters-black-white-toning.jpg",
    cat: "BRIDAL",
    story: "İpeksi saten, drop bel hattı — 30'ların zarif çağrışımı.",
  },
  {
    n: "LUCE",
    s: "KORSE · KUYRUKLU",
    p: "88.000 ₺",
    img: "bride7",
    localImg: "/resimler/front-view-goth-teenager-posing-studio.jpg",
    cat: "BRIDAL",
    tag: "YENİ",
    story: "Üç metrelik kuyruk, korseli üst — büyük tören için.",
  },
  {
    n: "OLIVE",
    s: "KIRIK BEYAZ · KISA",
    p: "34.000 ₺",
    img: "bride8",
    localImg: "/resimler/confident-beautiful-young-woman-holding-handbag-her-hands.jpg",
    cat: "CIVIL",
    story: "Diz altı uzunluk, kırık beyaz krep — nikah dairesi için ideal.",
  },
  {
    n: "IRIS",
    s: "BUSTİYE · DANTEL",
    p: "56.000 ₺",
    img: "bride9",
    localImg: "/resimler/full-length-shot-stylish-woman-dressed-trousers-blouse-beret-high-heeled-shoes.jpg",
    cat: "İKİNCİ GÜN",
    story: "İkinci gün için bustiye + ipek pantolon ikilisi.",
  },
  {
    n: "AURORA",
    s: "İPEK · ASIMETRİK",
    p: "44.000 ₺",
    img: "bride1",
    localImg: "/resimler/beautiful-fashionable-woman-stylish-dress-showing-different-poses.jpg",
    cat: "DAVET",
    tag: "YENİ",
    story: "Davet için asimetrik kesim, ipek krep — sahnenin önünden geçer.",
  },
  {
    n: "MARGOT",
    s: "POPLİN · KISA",
    p: "29.000 ₺",
    img: "bride1",
    localImg: "/resimler/blonde-woman-straw-hat-standing-near-wall-with-barefoot.jpg",
    cat: "CIVIL",
    story: "Kıyıdaki nikahlar için: hafif poplin, hasır şapkayla.",
  },
  {
    n: "VEGA",
    s: "JEAN BLOK · MİKS",
    p: "26.500 ₺",
    img: "bride1",
    localImg: "/resimler/circular-fashion-fast-fashion-brands.jpg",
    cat: "İKİNCİ GÜN",
    story: "İkinci gün için günlük şıklık — denim ile karışım.",
  },
  {
    n: "OPHELIA",
    s: "SİYAH · TEK PARÇA",
    p: "47.500 ₺",
    img: "bride1",
    localImg: "/resimler/funny-crazy-glamor-stylish-sexy-smiling-beautiful-blond-young-woman-model-black-hipster-clothes.jpg",
    cat: "DAVET",
    story: "Akşam daveti için: derin siyah, basit silüet.",
  },
  {
    n: "ESME",
    s: "KORSE · İPEK",
    p: "78.000 ₺",
    img: "bride1",
    localImg: "/resimler/high-fashion-look-glamor-portrait-beautiful-sexy-stylish-caucasian-young-woman-model-black-clothes-posing-near-wall (1).jpg",
    cat: "DAVET",
    tag: "COUTURE",
    story: "Couture davet — el dikimi, modüler korse.",
  },
  {
    n: "PRIMA",
    s: "RENKLİ · CASUAL",
    p: "22.500 ₺",
    img: "bride1",
    localImg: "/resimler/portrait-beautiful-happy-sweet-smiling-blonde-woman-girl-casual-hipster-colorful-clothes-jacket.jpg",
    cat: "İKİNCİ GÜN",
    story: "Daha rahat ikinci gün opsiyonu — casual ama kesinlikle özel.",
  },
  {
    n: "SOLEIL",
    s: "SARI · MİDİ",
    p: "35.000 ₺",
    img: "bride1",
    localImg: "/resimler/portrait-woman-yellow-scene.jpg",
    cat: "DAVET",
    tag: "YENİ",
    story: "Sarı krep, midi boy — gün yemekleri, kır düğünleri.",
  },
  {
    n: "MUSA",
    s: "STÜDYO · POSE",
    p: "—",
    img: "bride1",
    localImg: "/resimler/poster-fashion-show-by-person.jpg",
    cat: "DAVET",
    story: "Defile parçası — sergi için, isteğe özel uyarlanır.",
  },
  {
    n: "FLORA",
    s: "BLOK RENK · SOKAK",
    p: "31.000 ₺",
    img: "bride1",
    localImg: "/resimler/pretty-cheerful-stylish-blond-girl-with-shopping-bags-rejoicing-after-shopping-outdoor.jpg",
    cat: "İKİNCİ GÜN",
    story: "Sokak şıklığı, blok renk — ikinci gün için canlı.",
  },
  {
    n: "ATELIER",
    s: "MANKEN · STÜDYO",
    p: "—",
    img: "bride1",
    localImg: "/resimler/woman-model-demonstrating-cloths.jpg",
    cat: "DAVET",
    story: "Atölye sunumu — birden fazla parça birleştirilebilir.",
  },
];

export const CATEGORIES: { key: Category | "ALL"; label: string; count?: number }[] = [
  { key: "ALL", label: "TÜMÜ" },
  { key: "BRIDAL", label: "BRIDAL" },
  { key: "CIVIL", label: "CIVIL" },
  { key: "İKİNCİ GÜN", label: "İKİNCİ GÜN" },
  { key: "DAVET", label: "DAVET" },
];
