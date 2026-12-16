import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/auth/login",
  language: "en",
  title: "Log In | Shop | Ryusei Tsukamoto Portfolio",
  description: "Log in to the shop.",
  noIndex: true,
});

export { default } from "@/app/shop/auth/login/page";
