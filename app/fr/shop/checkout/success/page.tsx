import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/checkout/success",
  language: "fr",
  title: "Merci pour votre commande | Boutique | Portfolio de Ryusei Tsukamoto",
  description: "Votre commande a été reçue.",
  noIndex: true,
});

export { default } from "@/app/shop/checkout/success/page";
