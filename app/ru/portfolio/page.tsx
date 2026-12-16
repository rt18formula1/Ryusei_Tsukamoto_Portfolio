import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const revalidate = 60;
export const metadata = localizedMetadata({
  path: "/portfolio",
  language: "ru",
  title: "Портфолио | Ryusei Tsukamoto",
  description: "Проекты разработки, иллюстрации и музыкальные работы Ryusei Tsukamoto.",
});

export { default } from "@/app/portfolio/page";
