import { Link } from "@tanstack/react-router";
import { Phone, MessageCircle, Truck, Heart } from "lucide-react";
import logoImg from "@/assets/vasfi-bey-logo.png";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border/60 bg-secondary/40">
      <div className="container mx-auto grid gap-10 px-4 py-14 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <img
              src={logoImg}
              alt="Vasfi Bey logo"
              loading="lazy"
              width={40}
              height={40}
              className="h-10 w-10 object-contain"
            />
            <span className="font-script text-2xl text-primary">Vasfi Bey</span>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">
            Doğadan sofranıza güvenle gelen taze süt, peynir, yoğurt ve yumurta.
          </p>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold text-foreground">Menü</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/" className="hover:text-primary">Ana Sayfa</Link></li>
            <li><Link to="/urunlerimiz" className="hover:text-primary">Ürünlerimiz</Link></li>
            <li><Link to="/kurban-kesimi" className="hover:text-primary">Kurban Kesimi</Link></li>
            <li><Link to="/hakkimizda" className="hover:text-primary">Hakkımızda</Link></li>
            <li><Link to="/iletisim" className="hover:text-primary">İletişim</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold text-foreground">İletişim</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-primary" /> 0537 576 85 85</li>
            <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-primary" /> 0530 877 85 72</li>
            <li className="flex items-center gap-2"><MessageCircle className="h-4 w-4 text-primary" /> WhatsApp Sipariş</li>
            <li className="flex items-center gap-2"><Truck className="h-4 w-4 text-primary" /> Kapıda Teslimat</li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold text-foreground">Sloganımız</h4>
          <p className="font-script text-2xl leading-tight text-primary">
            "Doğadan Sofranıza,<br />Sofranızın Vazgeçilmezi"
          </p>
        </div>
      </div>

      <div className="border-t border-border/60 py-5 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Vasfi Bey · Doğal, Sağlıklı, Güvenilir
        <span className="mx-2 inline-flex items-center"><Heart className="h-3 w-3 text-accent" /></span>
      </div>
    </footer>
  );
}
