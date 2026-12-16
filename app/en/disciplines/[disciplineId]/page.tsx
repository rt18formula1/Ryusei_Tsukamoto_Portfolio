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
    language: "en",
    title: `${name} | Ryusei Tsukamoto Portfolio`,
    description: `${name} activities and works by Ryusei Tsukamoto.`,
  });
}

export { default } from "@/app/disciplines/[disciplineId]/page";
