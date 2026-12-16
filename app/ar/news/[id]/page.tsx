import { getNewsById } from "@/lib/supabase-queries";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const dynamic = "force-dynamic";
export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = await getNewsById(id);
  const title = (item?.title_ja || item?.title_en) || "الأخبار";
  const description =
    ((item?.body_ja || item?.body_en || "") as string)
      .replace(/\[portfolio:[a-f0-9-]+\]/g, "")
      .slice(0, 160) || "أخبار ومقالات Ryusei Tsukamoto.";
  return localizedMetadata({
    path: `/news/${id}`,
    language: "ar",
    title: `${title} | معرض أعمال Ryusei Tsukamoto`,
    description,
    image: item?.image_url ?? undefined,
  });
}

export { default } from "@/app/news/[id]/page";
