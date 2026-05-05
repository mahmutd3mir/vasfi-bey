import { createFileRoute } from "@tanstack/react-router";
import { Check, MessageCircle, Phone, ShieldCheck, Truck, Heart } from "lucide-react";
import etImg from "@/assets/et-kesimi.jpg";
import kucukbasImg from "@/assets/kucukbas.jpg";

export const Route = createFileRoute("/kurban-kesimi")({
  head: () => ({
    meta: [
      { title: "Kurban & Adak Kesimi — Vasfi Bey Batman Helal Et Siparişi" },
      {
        name: "description",
        content:
          "Batman'da islami şartlarda adaklık, sadaka ve kurbanlık küçükbaş & büyükbaş hayvan kesimi. Hijyenik şartlarda hazırlanır, kapıda teslim edilir.",
      },
      {
        name: "keywords",
        content:
          "batman kurban kesimi, batman adak kesimi, batman sadaka kurbanı, batman helal et, batman küçükbaş kesim, batman büyükbaş kesim, batman kurbanlık koyun, batman kurbanlık dana, vasfi bey kurban",
      },
      { property: "og:title", content: "Kurban & Adak Kesimi — Vasfi Bey Batman" },
      {
        property: "og:description",
        content:
          "İslami şartlarda adaklık, sadaka ve kurbanlık hayvan kesimi siparişi alınır.",
      },
      { property: "og:image", content: etImg },
      { name: "twitter:image", content: etImg },
    ],
  }),
  component: KurbanPage,
});

const features = [
  "İslami usullere tam uygun kesim",
  "Hijyenik ve denetimli şartlar",
  "Küçükbaş & büyükbaş seçenekleri",
  "Adak, sadaka ve kurbanlık siparişi",
  "Parçalama ve paketleme dahil",
  "Adresinize teslim seçeneği",
];

const types = [
  {
    title: "Küçükbaş Hayvan",
    desc: "Koyun ve kuzu — adak, akika ve sadaka kurbanı için ideal seçenek.",
    img: kucukbasImg,
  },
  {
    title: "Büyükbaş Hayvan",
    desc: "Dana ve sığır — kurban bayramı ve büyük adaklar için hisseli veya tam kesim.",
    img: etImg,
  },
];

function KurbanPage() {
  const wa = encodeURIComponent(
    "Merhaba Vasfi Bey, kurban / adak kesimi hakkında bilgi almak istiyorum.",
  );

  return (
    <div className="container mx-auto px-4 py-14">
      <header className="mb-12 text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-accent">
          Helal Kesim Hizmeti
        </p>
        <h1 className="mt-2 font-script text-5xl text-primary md:text-6xl">
          Kurban, Adak ve Sadaka Kesimi
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
          İslami şartlara uygun, hijyenik ortamda küçükbaş ve büyükbaş hayvan
          kesimi siparişleriniz titizlikle hazırlanır.
        </p>
      </header>

      {/* HERO INFO */}
      <section
        className="grid items-center gap-8 rounded-3xl border border-border bg-card p-6 md:grid-cols-2 md:p-10"
        style={{ boxShadow: "var(--shadow-card)" }}
      >
        <img
          src={etImg}
          alt="Batman helal et kesimi - taze parçalanmış kırmızı et"
          loading="lazy"
          width={1280}
          height={896}
          className="aspect-[4/3] w-full rounded-2xl object-cover"
        />
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-accent">
            Geleneksel & Helal
          </p>
          <h2 className="mt-1 font-script text-4xl text-primary">
            İslami Şartlarda Kesim
          </h2>
          <p className="mt-4 text-base text-muted-foreground">
            Adaklık, sadaka ve kurbanlık küçükbaş & büyükbaş hayvan kesimi
            siparişleriniz, dini usullere tam riayet edilerek, ehil kişiler
            tarafından hijyenik şartlarda gerçekleştirilir. Hayvanın seçiminden
            etin parçalanıp paketlenmesine kadar tüm süreci sizin adınıza
            yürütüyoruz.
          </p>

          <ul className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {features.map((f) => (
              <li key={f} className="flex items-center gap-2 text-sm">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Check className="h-3.5 w-3.5" />
                </span>
                {f}
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={`https://wa.me/905375768585?text=${wa}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-5 py-2.5 text-sm font-semibold text-whatsapp-foreground"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp ile Sipariş
            </a>
            <a
              href="tel:+905375768585"
              className="inline-flex items-center gap-2 rounded-full border border-primary px-5 py-2.5 text-sm font-semibold text-primary"
            >
              <Phone className="h-4 w-4" /> Ara: 0537 576 85 85
            </a>
          </div>
        </div>
      </section>

      {/* TYPES */}
      <section className="mt-12 grid gap-6 md:grid-cols-2">
        {types.map((t) => (
          <article
            key={t.title}
            className="overflow-hidden rounded-3xl border border-border bg-card"
            style={{ boxShadow: "var(--shadow-card)" }}
          >
            <img
              src={t.img}
              alt={t.title}
              loading="lazy"
              width={1280}
              height={896}
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="p-6">
              <h3 className="font-script text-3xl text-primary">{t.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{t.desc}</p>
            </div>
          </article>
        ))}
      </section>

      {/* INFO STRIP */}
      <section
        className="mt-12 grid gap-6 rounded-3xl p-8 text-primary-foreground sm:grid-cols-3"
        style={{ background: "var(--gradient-leaf)" }}
      >
        {[
          { icon: ShieldCheck, title: "Helal & Hijyenik", desc: "İslami usullere tam uygun" },
          { icon: Heart, title: "Niyetinize Göre", desc: "Adak, sadaka, kurban" },
          { icon: Truck, title: "Adrese Teslim", desc: "Parçalanmış ve paketli" },
        ].map((i) => (
          <div key={i.title} className="flex items-start gap-3">
            <i.icon className="mt-1 h-7 w-7 flex-shrink-0" />
            <div>
              <p className="font-bold">{i.title}</p>
              <p className="text-sm text-primary-foreground/85">{i.desc}</p>
            </div>
          </div>
        ))}
      </section>

      <p className="mt-12 text-center font-script text-3xl text-primary md:text-4xl">
        "Niyetiniz makbul, kesimimiz helal olsun."
      </p>
    </div>
  );
}
