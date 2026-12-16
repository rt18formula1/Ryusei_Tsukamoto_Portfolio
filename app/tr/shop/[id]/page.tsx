import { getProductById } from "@/lib/supabase-queries";
import { localizedMetadata } from "@/lib/i18n-metadata";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product: any = await getProductById(id);
  const name = product ? product.name_ja || product.name_en : "Ürün";
  const description = product
    ? product.description_ja || product.description_en
    : "Mağaza ürünü.";
  return localizedMetadata({
    path: `/shop/${id}`,
    language: "tr",
    title: `${name} | Mağaza | Ryusei Tsukamoto Portföyü`,
    description: String(description || "Mağaza ürünü.").slice(0, 160),
    image: product?.image_url ?? undefined,
  });
}

export { default } from "@/app/shop/[id]/page";
