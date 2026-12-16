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
    language: "es",
    title: `${activity} | Desarrollador | Portafolio de Ryusei Tsukamoto`,
    description: `Proyectos de desarrollo y obras en ${activity} (Ryusei Tsukamoto / rt18.dev).`,
  });
}

export { default } from "@/app/portfolio/developer/[activity]/page";
