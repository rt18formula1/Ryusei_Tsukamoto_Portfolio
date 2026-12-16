import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const revalidate = 60;
export const metadata = localizedMetadata({
  path: "/news",
  language: "pt",
  title: "Notícias | Portfólio de Ryusei Tsukamoto",
  description: "Notícias e artigos sobre as atividades de Ryusei Tsukamoto.",
});

export { default } from "@/app/news/page";
