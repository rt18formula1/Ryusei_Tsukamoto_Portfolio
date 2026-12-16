import { getAlbumsByType } from "@/lib/supabase-queries";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ album_id: string }> }) {
  const { album_id } = await params;
  const albums = await getAlbumsByType("backnumber");
  const album = albums.find((a) => a.id === album_id);
  return localizedMetadata({
    path: `/backnumber/${album_id}`,
    language: "ru",
    title: `${(album?.name_ja || album?.name_en) || "Предыдущие выпуски"} | Портфолио Ryusei Tsukamoto`,
    description: (album?.description_ja || album?.description_en) || "Архив новостей Ryusei Tsukamoto.",
    image: album?.cover_image_url ?? undefined,
  });
}

export { default } from "@/app/backnumber/[album_id]/page";
