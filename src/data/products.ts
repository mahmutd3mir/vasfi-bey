import milk from "@/assets/product-milk.jpg";
import cheese from "@/assets/product-cheese.jpg";
import yogurt from "@/assets/product-yogurt.jpg";
import eggs from "@/assets/product-eggs.jpg";

export type Product = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  features: string[];
  image: string;
};

export const products: Product[] = [
  {
    slug: "dogal-sut",
    name: "Doğal Süt",
    tagline: "Taze ve Katkısız",
    description:
      "Köyümüzde özenle bakılan ineklerimizden günlük sağılan, hiçbir katkı maddesi içermeyen taze ve doğal sütümüz.",
    features: ["Günlük taze", "Hormonsuz", "Katkı maddesiz", "Cam şişede"],
    image: milk,
  },
  {
    slug: "dogal-peynir",
    name: "Doğal Peynir",
    tagline: "Tam Yağlı",
    description:
      "Geleneksel yöntemlerle üretilen, tam yağlı, lezzetli ve doyurucu köy peynirimiz. Kahvaltılarınızın vazgeçilmezi.",
    features: ["Tam yağlı", "Geleneksel üretim", "Doğal mayalı", "Tuzu dengeli"],
    image: cheese,
  },
  {
    slug: "dogal-yogurt",
    name: "Doğal Yoğurt",
    tagline: "Ev Yapımı",
    description:
      "Süzülmüş, kıvamlı, bolca kaymaklı ev yapımı yoğurdumuz. Sağlık ve lezzeti birlikte sunar.",
    features: ["Ev yapımı", "Kaymaklı", "Probiyotik", "Doğal mayalı"],
    image: yogurt,
  },
  {
    slug: "taze-yumurta",
    name: "Taze Yumurta",
    tagline: "Köy Yumurtası",
    description:
      "Doğada özgürce gezen tavuklarımızdan, her gün toplanan A kalite taze köy yumurtaları.",
    features: ["Gezen tavuk", "Günlük taze", "Doğal yem", "A kalite"],
    image: eggs,
  },
];
