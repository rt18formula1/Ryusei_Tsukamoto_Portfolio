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
    language: "fr",
    title: "Projet de développement | Portfolio de Ryusei Tsukamoto",
    description: "Projet de développement de Ryusei Tsukamoto (rt18.dev).",
  });
}

export { default } from "@/app/portfolio/dev/[id]/page";
