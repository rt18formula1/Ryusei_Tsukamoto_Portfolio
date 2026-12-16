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
    language: "zh",
    title: `${content?.name || "开发项目"} | 开发者 | 塚本隆正作品集`,
    description: content?.description || "塚本隆正（rt18.dev）的开发项目。",
  });
}

export { default } from "@/app/portfolio/developer/[activity]/[content]/page";
