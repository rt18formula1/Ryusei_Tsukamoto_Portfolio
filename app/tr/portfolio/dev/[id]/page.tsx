import { localizedMetadata } from "@/lib/i18n-metadata";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return localizedMetadata({
    path: `/portfolio/dev/${id}`,
    language: "tr",
    title: "Geliştirme Projesi | Ryusei Tsukamoto Portföyü",
    description: "Ryusei Tsukamoto'nun geliştirme projesi (rt18.dev).",
  });
}

export { default } from "@/app/portfolio/dev/[id]/page";
