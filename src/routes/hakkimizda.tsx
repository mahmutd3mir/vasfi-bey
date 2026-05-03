import { createFileRoute } from "@tanstack/react-router";
import { Leaf, Heart, ShieldCheck, Truck } from "lucide-react";
import farmImg from "@/assets/farm-landscape.jpg";
import heroImg from "@/assets/vasfi-bey-hero.jpeg";

export const Route = createFileRoute("/hakkimizda")({
  head: () => ({
    meta: [
      { title: "Hakkımızda — Vasfi Bey, Batman'ın Doğal Sütçüsü" },
      { name: "description", content: "Vasfi Bey ailesi olarak Batman'da geleneksel yöntemlerle doğal süt, peynir, yoğurt ve köy yumurtası üretiyoruz." },
      { name: "keywords", content: "vasfi bey kim, batman sütçü, batman süt üreticisi, batman doğal süt çiftliği, batman köy ürünleri, vasfi bey hakkında" },
      { property: "og:title", content: "Hakkımızda — Vasfi Bey Batman" },
      { property: "og:description", content: "Köyden sofranıza uzanan doğal lezzetin hikayesi." },
    ],
  }),
  component: AboutPage,
});

const values = [
  { icon: Leaf, title: "Doğal Üretim", desc: "Hiçbir katkı, hormon veya kimyasal kullanmıyoruz." },
  { icon: Heart, title: "Sevgiyle Bakım", desc: "Hayvanlarımıza özen gösterir, doğal yemle besleriz." },
  { icon: ShieldCheck, title: "Güvenilir Kalite", desc: "Her ürün, kendi ailemize sunduğumuz kalitede." },
  { icon: Truck, title: "Kapıda Teslimat", desc: "Taze ürünler hızlıca kapınıza ulaşır." },
];

function AboutPage() {
  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 -z-10 opacity-25"
          style={{ backgroundImage: `url(${farmImg})`, backgroundSize: "cover", backgroundPosition: "center" }}
        />
        <div className="absolute inset-0 -z-10" style={{ background: "var(--gradient-hero)" }} />

        <div className="container mx-auto px-4 py-20 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-accent">Hakkımızda</p>
          <h1 className="mt-3 font-script text-6xl text-primary md:text-7xl">Vasfi Bey'in Hikayesi</h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">
            Köyümüzün yemyeşil çayırlarında, dedelerimizden öğrendiğimiz geleneksel yöntemlerle
            ürettiğimiz doğal lezzetleri sofranıza taşıyoruz.
          </p>
        </div>
      </section>

      {/* STORY */}
      <section className="container mx-auto grid items-center gap-10 px-4 py-16 md:grid-cols-2">
        <img
          src={heroImg}
          alt="Vasfi Bey ve doğal ürünleri"
          loading="lazy"
          width={1080}
          height={1440}
          className="rounded-3xl object-cover"
          style={{ boxShadow: "var(--shadow-rustic)" }}
        />
        <div>
          <h2 className="font-script text-5xl text-primary">Doğadan Sofranıza</h2>
          <div className="mt-5 space-y-4 text-base text-muted-foreground">
            <p>
              Vasfi Bey olarak yıllardır köyümüzde inek besliyor, doğanın bize sunduğu en saf
              lezzetleri ailelerin sofralarına ulaştırmak için çalışıyoruz.
            </p>
            <p>
              İneklerimizi doğal merada otlatır, tavuklarımızı serbest dolaştırır,
              ürünlerimizi günlük olarak hazırlarız. Hiçbir katkı maddesi, hiçbir hormon, hiçbir kimyasal kullanmıyoruz.
            </p>
            <p>
              Çünkü biliyoruz ki sağlıklı bir yaşamın temeli, doğal beslenmedir.
              <strong className="text-primary"> Sofranızın vazgeçilmezi olmak</strong>, bizim için en büyük gurur.
            </p>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="container mx-auto px-4 py-12">
        <div className="mb-10 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-accent">Değerlerimiz</p>
          <h2 className="mt-2 font-script text-5xl text-primary">Neden Vasfi Bey?</h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => (
            <div
              key={v.title}
              className="rounded-2xl border border-border bg-card p-6 text-center"
              style={{ boxShadow: "var(--shadow-card)" }}
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <v.icon className="h-7 w-7" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-primary">{v.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container mx-auto px-4 py-12 text-center">
        <p className="font-script text-4xl text-primary md:text-5xl">
          "Doğal, Sağlıklı, Güvenilir — Sofranızın Vazgeçilmezi"
        </p>
      </section>
    </div>
  );
}
