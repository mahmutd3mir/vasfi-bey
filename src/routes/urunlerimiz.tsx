import { createFileRoute } from "@tanstack/react-router";
import { Check, MessageCircle, Phone } from "lucide-react";
import { products } from "@/data/products";

export const Route = createFileRoute("/urunlerimiz")({
  head: () => ({
    meta: [
      { title: "Ürünlerimiz — Batman Doğal Süt, Peynir, Yoğurt, Köy Yumurtası" },
      { name: "description", content: "Vasfi Bey'in Batman'daki tüm doğal ürünleri: çiğ süt, beyaz peynir, tulum peyniri, ev yoğurdu ve gezen tavuk yumurtası." },
      { name: "keywords", content: "batman peynir, batman beyaz peynir, batman tulum peyniri, batman yoğurt, batman çiğ süt, batman köy yumurtası, batman gezen tavuk yumurtası, vasfi bey ürünleri, batman doğal süt ürünleri" },
      { property: "og:title", content: "Ürünlerimiz — Vasfi Bey Batman" },
      { property: "og:description", content: "Tüm doğal süt ürünlerimiz ve köy yumurtamız." },
    ],
  }),
  component: ProductsPage,
});

function ProductsPage() {
  return (
    <div className="container mx-auto px-4 py-14">
      <header className="mb-12 text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-accent">Ürünlerimiz</p>
        <h1 className="mt-2 font-script text-5xl text-primary md:text-6xl">Doğanın En Saf Hali</h1>
        <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
          Köyümüzde geleneksel yöntemlerle ürettiğimiz, hiçbir katkı maddesi içermeyen doğal ürünlerimiz.
        </p>
      </header>

      <div className="space-y-12">
        {products.map((p, i) => (
          <article
            key={p.slug}
            id={p.slug}
            className={`grid items-center gap-8 rounded-3xl border border-border bg-card p-6 md:grid-cols-2 md:p-10 ${
              i % 2 === 1 ? "md:[&>img]:order-2" : ""
            }`}
            style={{ boxShadow: "var(--shadow-card)" }}
          >
            <img
              src={p.image}
              alt={p.name}
              loading="lazy"
              width={768}
              height={768}
              className={`aspect-square w-full rounded-2xl object-cover ${i % 2 === 1 ? "md:order-2" : ""}`}
            />
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-accent">
                {p.tagline}
              </p>
              <h2 className="mt-1 font-script text-5xl text-primary">{p.name}</h2>
              <p className="mt-4 text-base text-muted-foreground">{p.description}</p>

              <ul className="mt-6 grid grid-cols-2 gap-2">
                {p.features.map((f) => (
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
                  href={`https://wa.me/905375768585?text=${encodeURIComponent(
                    `Merhaba, ${p.name} hakkında bilgi almak istiyorum.`
                  )}`}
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
          </article>
        ))}
      </div>
    </div>
  );
}
