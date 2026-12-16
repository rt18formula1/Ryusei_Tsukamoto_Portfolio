import { getDevProjects, getPortfolioActivities } from "@/lib/supabase-queries";
import { buildUnifiedHierarchy } from "@/lib/admin-hierarchy-service";
import { projectIsPublished } from "@/lib/portfolio-projects";
import type { DbPortfolioActivity } from "@/types/portfolio-hierarchy";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ activity: string; content: string }>;
}) {
  const { activity: activitySlug, content: contentSlug } = await params;
  const [dbProjects, activities] = await Promise.all([
    getDevProjects(),
    getPortfolioActivities("developer"),
  ]);
  const hierarchy = buildUnifiedHierarchy(
    dbProjects.filter(projectIsPublished),
    activities as DbPortfolioActivity[]
  );
  const discipline = hierarchy.disciplines.find((item) => item.id === "developer");
  const activity = discipline?.activities.find((item) => item.slug === activitySlug);
  const content = activity?.contents.find((item) => item.slug === contentSlug);
  return localizedMetadata({
    path: `/portfolio/developer/${activitySlug}/${contentSlug}`,
    language: "ko",
    title: `${content?.name || "개발 프로젝트"} | 개발자 | 츠카모토 류세이 포트폴리오`,
    description: content?.description || "츠카모토 류세이(rt18.dev)의 개발 프로젝트입니다.",
  });
}

export { default } from "@/app/portfolio/developer/[activity]/[content]/page";
