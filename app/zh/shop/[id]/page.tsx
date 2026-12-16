import { getProductById } from "@/lib/supabase-queries";
import { localizedMetadata } from "@/lib/i18n-metadata";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product: any = await getProductById(id);
  const name = product ? product.name_ja || product.name_en : "商品";
  const description = product
    ? product.description_ja || product.description_en
    : "商店商品。";
  return localizedMetadata({
    path: `/shop/${id}`,
    language: "zh",
    title: `${name} | 商店 | 塚本隆正作品集`,
    description: String(description || "商店商品。").slice(0, 160),
    image: product?.image_url ?? undefined,
  });
}

export { default } from "@/app/shop/[id]/page";
