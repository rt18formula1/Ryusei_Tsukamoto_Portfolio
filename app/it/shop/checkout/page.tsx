import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/checkout",
  language: "it",
  title: "Pagamento | Shop | Portfolio di Ryusei Tsukamoto",
  description: "Completa l'acquisto.",
  noIndex: true,
});

export { default } from "@/app/shop/checkout/page";
