import { MessageCircle } from "lucide-react";

export function WhatsAppFloat() {
  const msg = encodeURIComponent("Merhaba Vasfi Bey, ürünleriniz hakkında bilgi almak istiyorum.");
  return (
    <a
      href={`https://wa.me/905375768585?text=${msg}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp ile sipariş ver"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-whatsapp px-5 py-3 font-semibold text-whatsapp-foreground shadow-rustic transition-transform hover:scale-105"
      style={{ boxShadow: "var(--shadow-rustic)" }}
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">WhatsApp Sipariş</span>
    </a>
  );
}
