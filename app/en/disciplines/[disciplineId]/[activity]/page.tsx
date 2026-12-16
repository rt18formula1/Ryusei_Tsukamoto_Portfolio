import { getActivity, getDiscipline } from "@/lib/portfolio-hierarchy";
import type { DisciplineId } from "@/types/portfolio-map";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ disciplineId: string; activity: string }>;
}) {
  const { disciplineId, activity: activitySlug } = await params;
  const discipline = getDiscipline(disciplineId as DisciplineId);
  const activity = getActivity(disciplineId as DisciplineId, activitySlug);
  const name = activity?.name || activitySlug;
  return localizedMetadata({
    path: `/disciplines/${disciplineId}/${activitySlug}`,
    language: "en",
    title: `${name} | ${discipline?.name || "Portfolio"} | Ryusei Tsukamoto Portfolio`,
    description: activity?.description || `${name} by Ryusei Tsukamoto.`,
  });
}

export { default } from "@/app/disciplines/[disciplineId]/[activity]/page";
