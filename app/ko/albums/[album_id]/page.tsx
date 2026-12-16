import { getAlbumsByType } from "@/lib/supabase-queries";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ album_id: string }> }) {
  const { album_id } = await params;
  const albums = await getAlbumsByType("portfolio");
  const album = albums.find((a) => a.id === album_id);
  return localizedMetadata({
    path: `/albums/${album_id}`,
    language: "ko",
    title: `${(album?.name_ja || album?.name_en) || "앨범"} | 츠카모토 류세이 포트폴리오`,
    description: (album?.description_ja || album?.description_en) || "츠카모토 류세이의 포트폴리오 앨범입니다.",
    image: album?.cover_image_url ?? undefined,
  });
}

export { default } from "@/app/albums/[album_id]/page";
