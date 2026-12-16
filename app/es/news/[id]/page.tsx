import { getNewsById } from "@/lib/supabase-queries";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const dynamic = "force-dynamic";
export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = await getNewsById(id);
  const title = (item?.title_ja || item?.title_en) || "Noticias";
  const description =
    ((item?.body_ja || item?.body_en || "") as string)
      .replace(/\[portfolio:[a-f0-9-]+\]/g, "")
      .slice(0, 160) || "Noticias y artículos de Ryusei Tsukamoto.";
  return localizedMetadata({
    path: `/news/${id}`,
    language: "es",
    title: `${title} | Portafolio de Ryusei Tsukamoto`,
    description,
    image: item?.image_url ?? undefined,
  });
}

export { default } from "@/app/news/[id]/page";
