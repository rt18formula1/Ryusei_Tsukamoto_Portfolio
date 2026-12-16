import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/checkout",
  language: "pt",
  title: "Pagamento | Loja | Portfólio de Ryusei Tsukamoto",
  description: "Conclua a compra.",
  noIndex: true,
});

export { default } from "@/app/shop/checkout/page";
