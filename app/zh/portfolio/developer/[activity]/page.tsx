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
    language: "zh",
    title: `${activity} | 开发者 | 塚本隆正作品集`,
    description: `${activity} 下的开发项目与作品（塚本隆正 / rt18.dev）。`,
  });
}

export { default } from "@/app/portfolio/developer/[activity]/page";
