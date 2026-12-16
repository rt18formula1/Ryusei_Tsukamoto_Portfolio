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
    language: "en",
    title: `${activity} | Developer | Ryusei Tsukamoto Portfolio`,
    description: `Developer projects and works under ${activity} by Ryusei Tsukamoto (rt18.dev).`,
  });
}

export { default } from "@/app/portfolio/developer/[activity]/page";
