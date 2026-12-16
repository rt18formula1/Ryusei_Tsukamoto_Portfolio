import { localizedMetadata } from "@/lib/i18n-metadata";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return localizedMetadata({
    path: `/portfolio/dev/${id}`,
    language: "zh",
    title: "开发项目 | 塚本隆正作品集",
    description: "塚本隆正（rt18.dev）的开发项目。",
  });
}

export { default } from "@/app/portfolio/dev/[id]/page";
