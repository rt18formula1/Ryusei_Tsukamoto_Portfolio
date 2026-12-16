import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/mypage",
  language: "fr",
  title: "Mon compte | Boutique | Portfolio de Ryusei Tsukamoto",
  description: "Consultez l'état de vos commandes.",
  noIndex: true,
});

export { default } from "@/app/shop/mypage/page";
