import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/auth/register",
  language: "en",
  title: "Sign Up | Shop | Ryusei Tsukamoto Portfolio",
  description: "Create a shop account.",
  noIndex: true,
});

export { default } from "@/app/shop/auth/register/page";
