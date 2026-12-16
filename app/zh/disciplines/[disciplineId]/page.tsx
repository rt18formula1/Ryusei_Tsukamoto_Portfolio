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
    language: "zh",
    title: `${name} | 塚本隆正作品集`,
    description: `${name} 的活动与作品（塚本隆正）。`,
  });
}

export { default } from "@/app/disciplines/[disciplineId]/page";
