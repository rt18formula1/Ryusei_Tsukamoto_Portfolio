import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/auth/register",
  language: "tr",
  title: "Kayıt Ol | Mağaza | Ryusei Tsukamoto Portföyü",
  description: "Mağazada bir hesap oluşturun.",
  noIndex: true,
});

export { default } from "@/app/shop/auth/register/page";
