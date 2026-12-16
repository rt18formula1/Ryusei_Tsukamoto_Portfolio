import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/auth/login",
  language: "sv",
  title: "Logga in | Butik | Portfolio Ryusei Tsukamoto",
  description: "Logga in i butiken.",
  noIndex: true,
});

export { default } from "@/app/shop/auth/login/page";
