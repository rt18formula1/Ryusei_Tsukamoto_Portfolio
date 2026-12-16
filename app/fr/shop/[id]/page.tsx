import { getProductById } from "@/lib/supabase-queries";
import { localizedMetadata } from "@/lib/i18n-metadata";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product: any = await getProductById(id);
  const name = product ? product.name_ja || product.name_en : "Produit";
  const description = product
    ? product.description_ja || product.description_en
    : "Produit de la boutique.";
  return localizedMetadata({
    path: `/shop/${id}`,
    language: "fr",
    title: `${name} | Boutique | Portfolio de Ryusei Tsukamoto`,
    description: String(description || "Produit de la boutique.").slice(0, 160),
    image: product?.image_url ?? undefined,
  });
}

export { default } from "@/app/shop/[id]/page";
