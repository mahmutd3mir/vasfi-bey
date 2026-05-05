import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";

import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Vasfi Bey — Doğadan Sofranıza Doğal Süt, Peynir, Yoğurt ve Yumurta" },
      { name: "description", content: "Vasfi Bey: Doğal süt, peynir, yoğurt ve taze köy yumurtası. Doğadan sofranıza güvenle, kapınıza teslim." },
      { name: "author", content: "Vasfi Bey" },
      { property: "og:title", content: "Vasfi Bey — Doğadan Sofranıza Doğal Süt, Peynir, Yoğurt ve Yumurta" },
      { property: "og:description", content: "Vasfi Bey: Doğal süt, peynir, yoğurt ve taze köy yumurtası. Doğadan sofranıza güvenle, kapınıza teslim." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Vasfi Bey — Doğadan Sofranıza Doğal Süt, Peynir, Yoğurt ve Yumurta" },
      { name: "twitter:description", content: "Vasfi Bey: Doğal süt, peynir, yoğurt ve taze köy yumurtası. Doğadan sofranıza güvenle, kapınıza teslim." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/2e00cffd-0717-430b-876f-ba108058e56a/id-preview-b79daf1b--94f007ab-a7e2-47c4-9b34-815d513bdbcd.lovable.app-1777813002242.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/2e00cffd-0717-430b-876f-ba108058e56a/id-preview-b79daf1b--94f007ab-a7e2-47c4-9b34-815d513bdbcd.lovable.app-1777813002242.png" },
      { name: "keywords", content: "batman sütçü, batman süt, batman peynir, batman yoğurt, batman köy yumurtası, batman doğal süt ürünleri, batman organik süt, vasfi bey, vasfi bey süt, vasfi bey batman, batman süt siparişi, batman whatsapp süt, batman ev sütü, batman taze süt, batman çiğ süt, batman beyaz peynir, batman tulum peynir, batman doğal yoğurt, batman gezen tavuk yumurtası, batman süt teslimat, batman organik yumurta, sütçü batman, peynirci batman, yoğurtçu batman, doğal süt batman, köy ürünleri batman" },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { name: "googlebot", content: "index, follow" },
      { name: "geo.region", content: "TR-72" },
      { name: "geo.placename", content: "Batman" },
      { name: "language", content: "Turkish" },
      { property: "og:locale", content: "tr_TR" },
      { property: "og:site_name", content: "Vasfi Bey" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "canonical", href: "https://vasfi-bey.lovable.app" },
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: "Vasfi Bey",
          image: "https://vasfi-bey.lovable.app/og.png",
          description: "Batman'da doğal süt, peynir, yoğurt ve köy yumurtası üretimi. WhatsApp ile sipariş, kapıda teslimat.",
          url: "https://vasfi-bey.lovable.app",
          telephone: ["+905375768585", "+905308778572"],
          address: {
            "@type": "PostalAddress",
            addressLocality: "Batman",
            addressRegion: "Batman",
            addressCountry: "TR",
          },
          areaServed: "Batman",
          priceRange: "₺₺",
          servesCuisine: "Süt Ürünleri",
          makesOffer: [
            { "@type": "Offer", itemOffered: { "@type": "Product", name: "Doğal Süt" } },
            { "@type": "Offer", itemOffered: { "@type": "Product", name: "Köy Peyniri" } },
            { "@type": "Offer", itemOffered: { "@type": "Product", name: "Doğal Yoğurt" } },
            { "@type": "Offer", itemOffered: { "@type": "Product", name: "Köy Yumurtası" } },
          ],
          sameAs: [],
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return (
    <>
      <SiteHeader />
      <main className="min-h-[calc(100vh-5rem)]">
        <Outlet />
      </main>
      <SiteFooter />
      <WhatsAppFloat />
    </>
  );
}
