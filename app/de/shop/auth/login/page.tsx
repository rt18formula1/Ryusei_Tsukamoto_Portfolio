import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/auth/login",
  language: "de",
  title: "Anmelden | Shop | Portfolio von Ryusei Tsukamoto",
  description: "Melden Sie sich im Shop an.",
  noIndex: true,
});

export { default } from "@/app/shop/auth/login/page";
