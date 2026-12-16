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
    language: "fr",
    title: `${content?.name || "Projet de développement"} | Développeur | Portfolio de Ryusei Tsukamoto`,
    description: content?.description || "Projet de développement de Ryusei Tsukamoto (rt18.dev).",
  });
}

export { default } from "@/app/portfolio/developer/[activity]/[content]/page";
