import { localizedMetadata } from "@/lib/i18n-metadata";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ activity: string }>;
}) {
  const { activity } = await params;
  return localizedMetadata({
    path: `/portfolio/developer/${activity}`,
    language: "pt",
    title: `${activity} | Desenvolvedor | Portfólio de Ryusei Tsukamoto`,
    description: `Projetos de desenvolvimento e obras em ${activity} (Ryusei Tsukamoto / rt18.dev).`,
  });
}

export { default } from "@/app/portfolio/developer/[activity]/page";
