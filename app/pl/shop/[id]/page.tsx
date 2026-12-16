import { getProductById } from "@/lib/supabase-queries";
import { localizedMetadata } from "@/lib/i18n-metadata";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product: any = await getProductById(id);
  const name = product ? product.name_ja || product.name_en : "Produkt";
  const description = product
    ? product.description_ja || product.description_en
    : "Produkt sklepowy.";
  return localizedMetadata({
    path: `/shop/${id}`,
    language: "pl",
    title: `${name} | Sklep | Portfolio Ryusei Tsukamoto`,
    description: String(description || "Produkt sklepowy.").slice(0, 160),
    image: product?.image_url ?? undefined,
  });
}

export { default } from "@/app/shop/[id]/page";
