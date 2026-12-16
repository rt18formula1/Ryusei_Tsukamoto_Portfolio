import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const metadata = localizedMetadata({
  path: "/profile",
  language: "ru",
  title: "Профиль | Портфолио Ryusei Tsukamoto",
  description: "Профиль, история деятельности, основные опубликованные сервисы и работы, открытые идентичности и ссылки на соцсети Ryusei Tsukamoto.",
});

export { default } from "@/app/profile/page";
