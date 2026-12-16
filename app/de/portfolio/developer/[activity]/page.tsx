import { localizedMetadata } from "@/lib/i18n-metadata";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ activity: string }>;
}) {
  const { activity } = await params;
  return localizedMetadata({
    path: `/portfolio/developer/${activity}`,
    language: "de",
    title: `${activity} | Entwickler | Portfolio von Ryusei Tsukamoto`,
    description: `Entwicklungsprojekte und Werke in ${activity} (Ryusei Tsukamoto / rt18.dev).`,
  });
}

export { default } from "@/app/portfolio/developer/[activity]/page";
