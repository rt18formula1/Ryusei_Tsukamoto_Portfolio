import { getPortfolioById } from "@/lib/supabase-queries";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const dynamic = "force-dynamic";
export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = await getPortfolioById(id);
  const title = (item?.title_ja || item?.title_en) || "作品集";
  const description =
    (item?.body_ja || item?.body_en || "").slice(0, 160) || "塚本隆正的作品。";
  return localizedMetadata({
    path: `/portfolio/${id}`,
    language: "zh",
    title: `${title} | 塚本隆正作品集`,
    description,
    image: item?.image_url ?? undefined,
  });
}

export { default } from "@/app/portfolio/[id]/page";
