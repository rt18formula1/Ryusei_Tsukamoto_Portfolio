import { localizedMetadata } from "@/lib/i18n-metadata";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ disciplineId: string }>;
}) {
  const { disciplineId } = await params;
  const name = disciplineId.charAt(0).toUpperCase() + disciplineId.slice(1);
  return localizedMetadata({
    path: `/disciplines/${disciplineId}`,
    language: "fr",
    title: `${name} | Portfolio de Ryusei Tsukamoto`,
    description: `Activités et œuvres de ${name} (Ryusei Tsukamoto).`,
  });
}

export { default } from "@/app/disciplines/[disciplineId]/page";
