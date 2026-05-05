import { Link } from "@tanstack/react-router";
import { Phone } from "lucide-react";
import logoImg from "@/assets/vasfi-bey-logo.png";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur-md">
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2">
          <img
            src={logoImg}
            alt="Vasfi Bey logo"
            width={44}
            height={44}
            className="h-11 w-11 object-contain"
          />
          <div className="leading-tight">
            <div className="font-script text-2xl text-primary">Vasfi Bey</div>
            <div className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
              Doğadan Sofranıza
            </div>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {[
            { to: "/", label: "Ana Sayfa" },
            { to: "/urunlerimiz", label: "Ürünlerimiz" },
            { to: "/kurban-kesimi", label: "Kurban Kesimi" },
            { to: "/hakkimizda", label: "Hakkımızda" },
            { to: "/iletisim", label: "İletişim" },
          ].map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
              activeProps={{ className: "text-primary font-semibold" }}
              activeOptions={{ exact: l.to === "/" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <a
          href="tel:+905375768585"
          className="hidden items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-sm transition-transform hover:scale-105 sm:flex"
        >
          <Phone className="h-4 w-4" /> 0537 576 85 85
        </a>
      </div>

      {/* mobile nav */}
      <nav className="flex items-center justify-center gap-5 border-t border-border/60 py-2 text-sm md:hidden">
        {[
          { to: "/", label: "Ana Sayfa" },
          { to: "/urunlerimiz", label: "Ürünler" },
          { to: "/kurban-kesimi", label: "Kurban" },
          { to: "/hakkimizda", label: "Hakkımızda" },
          { to: "/iletisim", label: "İletişim" },
        ].map((l) => (
          <Link
            key={l.to}
            to={l.to}
            className="text-foreground/80"
            activeProps={{ className: "text-primary font-semibold" }}
            activeOptions={{ exact: l.to === "/" }}
          >
            {l.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
