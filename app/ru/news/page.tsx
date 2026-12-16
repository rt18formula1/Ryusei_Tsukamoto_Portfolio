import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const revalidate = 60;
export const metadata = localizedMetadata({
  path: "/news",
  language: "ru",
  title: "Новости | Портфолио Ryusei Tsukamoto",
  description: "Новости и статьи о деятельности Ryusei Tsukamoto.",
});

export { default } from "@/app/news/page";
