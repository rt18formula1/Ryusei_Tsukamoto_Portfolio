import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const metadata = localizedMetadata({
  path: "/portfolio/developer",
  language: "ru",
  title: "Разработчик | Портфолио Ryusei Tsukamoto",
  description: "Веб-разработка под именем rt18.dev: веб-приложения, инструменты и автоматизация.",
});

export { default } from "@/app/portfolio/developer/page";
