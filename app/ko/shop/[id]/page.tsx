import { getProductById } from "@/lib/supabase-queries";
import { localizedMetadata } from "@/lib/i18n-metadata";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product: any = await getProductById(id);
  const name = product ? product.name_ja || product.name_en : "상품";
  const description = product
    ? product.description_ja || product.description_en
    : "숍 상품입니다.";
  return localizedMetadata({
    path: `/shop/${id}`,
    language: "ko",
    title: `${name} | 숍 | 츠카모토 류세이 포트폴리오`,
    description: String(description || "숍 상품입니다.").slice(0, 160),
    image: product?.image_url ?? undefined,
  });
}

export { default } from "@/app/shop/[id]/page";
