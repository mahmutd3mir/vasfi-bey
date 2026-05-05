import { createFileRoute } from "@tanstack/react-router";
import { Phone, MessageCircle, Truck, Clock, MapPin } from "lucide-react";

export const Route = createFileRoute("/iletisim")({
  head: () => ({
    meta: [
      { title: "İletişim — Vasfi Bey Batman, WhatsApp Süt Siparişi" },
      { name: "description", content: "Vasfi Bey'e ulaşın: 0537 576 85 85 ve 0530 877 85 72. Batman'da WhatsApp ile hızlı süt-peynir-yoğurt siparişi, kapıda teslimat." },
      { name: "keywords", content: "batman sütçü iletişim, batman süt siparişi, batman whatsapp süt, vasfi bey telefon, batman süt teslimat, batman peynir siparişi" },
      { property: "og:title", content: "İletişim — Vasfi Bey Batman" },
      { property: "og:description", content: "Telefon ve WhatsApp ile sipariş verin." },
    ],
  }),
  component: ContactPage,
});

const phones = [
  { num: "0537 576 85 85", tel: "+905375768585", wa: "905375768585" },
  { num: "0530 877 85 72", tel: "+905308778572", wa: "905308778572" },
];

function ContactPage() {
  const msg = encodeURIComponent("Merhaba Vasfi Bey, sipariş vermek istiyorum.");
  return (
    <div className="container mx-auto px-4 py-16">
      <header className="mb-12 text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-accent">İletişim</p>
        <h1 className="mt-2 font-script text-6xl text-primary">Bir İletişim, Ürünleriniz Kapıda!</h1>
        <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
          Sipariş verin, taze ve güvenilir ürünler kapınıza gelsin.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        {phones.map((p) => (
          <div
            key={p.num}
            className="rounded-3xl border border-border bg-card p-8"
            style={{ boxShadow: "var(--shadow-card)" }}
          >
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Phone className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Telefon</p>
                <p className="text-2xl font-bold text-primary">{p.num}</p>
              </div>
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <a
                href={`tel:${p.tel}`}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground"
              >
                <Phone className="h-4 w-4" /> Hemen Ara
              </a>
              <a
                href={`https://wa.me/${p.wa}?text=${msg}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-whatsapp px-5 py-3 text-sm font-semibold text-whatsapp-foreground"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Info strip */}
      <div
        className="mt-10 grid gap-6 rounded-3xl p-8 text-primary-foreground sm:grid-cols-3"
        style={{ background: "var(--gradient-leaf)" }}
      >
        {[
          { icon: Truck, title: "Kapıda Teslimat", desc: "Taze ürünler kapınızda" },
          { icon: Clock, title: "Hızlı Sipariş", desc: "Aynı gün hazırlık" },
          { icon: MapPin, title: "Köyden Direkt", desc: "Aracısız üretici fiyatı" },
        ].map((i) => (
          <div key={i.title} className="flex items-start gap-3">
            <i.icon className="mt-1 h-7 w-7 flex-shrink-0" />
            <div>
              <p className="font-bold">{i.title}</p>
              <p className="text-sm text-primary-foreground/85">{i.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <p className="mt-12 text-center font-script text-4xl text-primary">
        "Doğadan Sofranıza, Sofranızın Vazgeçilmezi"
      </p>
    </div>
  );
}
