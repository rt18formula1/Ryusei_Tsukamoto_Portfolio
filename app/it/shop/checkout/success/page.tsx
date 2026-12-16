import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/checkout/success",
  language: "it",
  title: "Grazie per il tuo ordine | Shop | Portfolio di Ryusei Tsukamoto",
  description: "Il tuo ordine è stato ricevuto.",
  noIndex: true,
});

export { default } from "@/app/shop/checkout/success/page";
