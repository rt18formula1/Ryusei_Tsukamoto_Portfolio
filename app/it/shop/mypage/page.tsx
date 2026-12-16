import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/mypage",
  language: "it",
  title: "Il mio account | Shop | Portfolio di Ryusei Tsukamoto",
  description: "Controlla lo stato dei tuoi ordini.",
  noIndex: true,
});

export { default } from "@/app/shop/mypage/page";
