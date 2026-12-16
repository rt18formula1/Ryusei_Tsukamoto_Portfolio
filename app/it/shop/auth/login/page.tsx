import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/auth/login",
  language: "it",
  title: "Accedi | Shop | Portfolio di Ryusei Tsukamoto",
  description: "Accedi allo shop.",
  noIndex: true,
});

export { default } from "@/app/shop/auth/login/page";
