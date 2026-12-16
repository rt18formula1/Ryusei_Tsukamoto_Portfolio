import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/checkout/success",
  language: "es",
  title: "Gracias por tu pedido | Tienda | Portafolio de Ryusei Tsukamoto",
  description: "Tu pedido ha sido recibido.",
  noIndex: true,
});

export { default } from "@/app/shop/checkout/success/page";
