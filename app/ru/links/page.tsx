import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const metadata = localizedMetadata({
  path: "/links",
  language: "ru",
  title: "Ссылки | Портфолио Ryusei Tsukamoto",
  description: "Профиль, история деятельности, проекты и внешние ссылки Ryusei Tsukamoto.",
});

export { default } from "@/app/links/page";
