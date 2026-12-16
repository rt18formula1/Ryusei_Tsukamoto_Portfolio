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
    language: "ru",
    title: `${activity} | Разработчик | Портфолио Ryusei Tsukamoto`,
    description: `Проекты разработки и работы в области ${activity} (Ryusei Tsukamoto / rt18.dev).`,
  });
}

export { default } from "@/app/portfolio/developer/[activity]/page";
