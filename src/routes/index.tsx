import { createFileRoute, Link } from "@tanstack/react-router";
import { Leaf, MilkIcon, Heart, Egg, Phone, MessageCircle, Truck, ShieldCheck, ArrowRight, Beef } from "lucide-react";
import heroImg from "@/assets/vasfi-bey-hero.jpeg";
import farmImg from "@/assets/farm-landscape.jpg";
import etImg from "@/assets/et-kesimi.jpg";
import { products } from "@/data/products";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Vasfi Bey — Batman Doğal Süt, Peynir, Yoğurt ve Köy Yumurtası" },
      { name: "description", content: "Batman'da doğal süt, peynir, yoğurt ve taze köy yumurtası. WhatsApp ile sipariş verin, kapınıza teslim." },
      { name: "keywords", content: "batman sütçü, batman süt, batman peynir, batman yoğurt, batman köy yumurtası, vasfi bey, doğal süt batman, organik süt batman, çiğ süt batman, ev sütü batman, gezen tavuk yumurtası batman, sütçü batman whatsapp" },
      { property: "og:title", content: "Vasfi Bey — Batman Doğal Süt Ürünleri" },
      { property: "og:description", content: "Doğal süt, peynir, yoğurt ve taze yumurta. Batman'da kapıda teslimat." },
    ],
  }),
  component: HomePage,
});

const features = [
  { icon: Leaf, title: "%100 Doğal", desc: "Hiçbir katkı maddesi yok" },
  { icon: MilkIcon, title: "Yerli Üretim", desc: "Kendi köyümüzden" },
  { icon: ShieldCheck, title: "Katkısız ve Saf", desc: "Saf ve güvenli" },
  { icon: Heart, title: "Güvenle Tüketin", desc: "Aileniz için" },
  { icon: Egg, title: "Taze Yumurta", desc: "Günlük toplanır" },
];

function HomePage() {
  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 -z-10 opacity-30"
          style={{
            backgroundImage: `url(${farmImg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0 -z-10" style={{ background: "var(--gradient-hero)" }} />

        <div className="container mx-auto grid items-center gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
              <Leaf className="h-3.5 w-3.5" /> Doğadan Sofranıza
            </span>
            <h1 className="mt-5 font-script text-6xl leading-[0.95] text-primary md:text-7xl">
              Vasfi Bey'den
            </h1>
            <p className="mt-3 font-script text-3xl text-foreground/80 md:text-4xl">
              Doğal Lezzet, Sağlıklı Yaşam
            </p>
            <p className="mt-5 max-w-lg text-base text-muted-foreground md:text-lg">
              Sütümüz, peynirimiz, yoğurdumuz ve yumurtamız;{" "}
              <strong className="text-primary">doğadan sofranıza</strong>, güvenle gelir.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/urunlerimiz"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground shadow-md transition-transform hover:scale-105"
              >
                Ürünlerimizi Keşfet <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="https://wa.me/905375768585"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-6 py-3 font-semibold text-whatsapp-foreground shadow-md transition-transform hover:scale-105"
              >
                <MessageCircle className="h-5 w-5" /> WhatsApp Sipariş
              </a>
            </div>

            {/* feature icons */}
            <div className="mt-10 grid grid-cols-5 gap-3">
              {features.map((f) => (
                <div key={f.title} className="flex flex-col items-center text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-sm">
                    <f.icon className="h-6 w-6" />
                  </div>
                  <div className="mt-2 text-[10px] font-bold uppercase leading-tight text-primary">
                    {f.title}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 -z-10 rounded-3xl bg-primary/5 blur-2xl" />
            <img
              src={heroImg}
              alt="Vasfi Bey doğal süt ürünleri"
              width={1080}
              height={1440}
              className="rounded-3xl object-cover shadow-rustic"
              style={{ boxShadow: "var(--shadow-rustic)" }}
            />
            <div className="absolute -bottom-5 -left-5 hidden rounded-2xl bg-accent px-5 py-3 text-sm font-bold uppercase text-accent-foreground shadow-lg md:block">
              Doğadan Sofranıza
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCTS PREVIEW */}
      <section className="container mx-auto px-4 py-20">
        <div className="mb-10 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-accent">Ürünlerimiz</p>
          <h2 className="mt-2 font-script text-5xl text-primary">Sofranızın Vazgeçilmezi</h2>
          <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
            Köyümüzden taze taze toplanır, doğrudan kapınıza gelir.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p) => (
            <Link
              key={p.slug}
              to="/urunlerimiz"
              className="group overflow-hidden rounded-2xl border border-border bg-card transition-transform hover:-translate-y-1"
              style={{ boxShadow: "var(--shadow-card)" }}
            >
              <div className="aspect-square overflow-hidden bg-muted">
                <img
                  src={p.image}
                  alt={p.name}
                  loading="lazy"
                  width={768}
                  height={768}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                  {p.tagline}
                </p>
                <h3 className="mt-1 font-script text-2xl text-primary">{p.name}</h3>
                <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{p.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* KURBAN / ADAK / SADAKA */}
      <section className="container mx-auto px-4 pb-4">
        <Link
          to="/kurban-kesimi"
          className="group grid overflow-hidden rounded-3xl border border-border bg-card md:grid-cols-2"
          style={{ boxShadow: "var(--shadow-card)" }}
        >
          <div className="relative aspect-[4/3] overflow-hidden bg-muted md:aspect-auto">
            <img
              src={etImg}
              alt="Batman kurban, adak ve sadaka kesimi - helal et"
              loading="lazy"
              width={1280}
              height={896}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-accent-foreground shadow">
              <Beef className="h-3.5 w-3.5" /> Yeni Hizmet
            </span>
          </div>
          <div className="flex flex-col justify-center p-8 md:p-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-accent">
              Helal Kesim Hizmeti
            </p>
            <h2 className="mt-2 font-script text-4xl text-primary md:text-5xl">
              Kurban, Adak & Sadaka Kesimi
            </h2>
            <p className="mt-4 text-base text-muted-foreground">
              İslami şartlara tam uygun şekilde, ehil kişiler tarafından
              hijyenik ortamda <strong className="text-primary">küçükbaş ve
              büyükbaş</strong> hayvan kesimi siparişleriniz alınır. Adaklık,
              sadaka ve kurbanlık kesimleriniz titizlikle hazırlanır;
              parçalanmış ve paketlenmiş olarak adresinize teslim edilir.
            </p>
            <span className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-transform group-hover:scale-105">
              Detayları İncele <ArrowRight className="h-4 w-4" />
            </span>
          </div>
        </Link>
      </section>

      <section className="container mx-auto px-4 pb-8">
        <div
          className="overflow-hidden rounded-3xl bg-primary text-primary-foreground"
          style={{ background: "var(--gradient-leaf)" }}
        >
          <div className="grid gap-8 p-8 md:grid-cols-2 md:p-12">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-4 py-2 text-sm font-bold text-whatsapp-foreground">
                <MessageCircle className="h-4 w-4" /> BİR İLETİŞİM
              </div>
              <h2 className="mt-4 font-script text-5xl">Ürünleriniz Kapıda!</h2>
              <p className="mt-3 max-w-md text-primary-foreground/90">
                Sipariş verin, taze ve güvenilir ürünler kapınıza gelsin.
              </p>
              <div className="mt-5 flex items-center gap-2 text-sm">
                <Truck className="h-5 w-5" /> Kapıda teslimat • <ShieldCheck className="h-5 w-5" /> Güvenli ödeme
              </div>
            </div>
            <div className="flex flex-col justify-center gap-3">
              <a
                href="tel:+905375768585"
                className="flex items-center gap-3 rounded-2xl bg-background/95 px-6 py-4 text-lg font-bold text-primary transition-transform hover:scale-[1.02]"
              >
                <Phone className="h-6 w-6" /> 0537 576 85 85
              </a>
              <a
                href="tel:+905308778572"
                className="flex items-center gap-3 rounded-2xl bg-background/95 px-6 py-4 text-lg font-bold text-primary transition-transform hover:scale-[1.02]"
              >
                <Phone className="h-6 w-6" /> 0530 877 85 72
              </a>
              <a
                href="https://wa.me/905375768585"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-2xl bg-whatsapp px-6 py-4 text-lg font-bold text-whatsapp-foreground transition-transform hover:scale-[1.02]"
              >
                <MessageCircle className="h-6 w-6" /> WhatsApp ile Sipariş Ver
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SLOGAN STRIP */}
      <section className="container mx-auto px-4 py-14 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-accent">
          🌿 Doğal · Sağlıklı · Güvenilir
        </p>
        <p className="mx-auto mt-4 max-w-2xl font-script text-4xl text-primary md:text-5xl">
          "Sofranızın Vazgeçilmezi"
        </p>
      </section>
    </div>
  );
}
