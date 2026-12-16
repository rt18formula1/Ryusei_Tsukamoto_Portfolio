import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/checkout",
  language: "es",
  title: "Pago | Tienda | Portafolio de Ryusei Tsukamoto",
  description: "Completa tu compra.",
  noIndex: true,
});

export { default } from "@/app/shop/checkout/page";
