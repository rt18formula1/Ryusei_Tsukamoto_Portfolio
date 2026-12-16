import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const revalidate = 60;
export const metadata = localizedMetadata({
  path: "/news",
  language: "es",
  title: "Noticias | Portafolio de Ryusei Tsukamoto",
  description: "Noticias y artículos sobre las actividades de Ryusei Tsukamoto.",
});

export { default } from "@/app/news/page";
