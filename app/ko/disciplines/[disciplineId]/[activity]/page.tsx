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
    language: "ko",
    title: `${name} | ${discipline?.name || "포트폴리오"} | 츠카모토 류세이 포트폴리오`,
    description: activity?.description || `${name}(츠카모토 류세이).`,
  });
}

export { default } from "@/app/disciplines/[disciplineId]/[activity]/page";
