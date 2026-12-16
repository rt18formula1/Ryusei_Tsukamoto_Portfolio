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
    language: "ko",
    title: `${activity} | 개발자 | 츠카모토 류세이 포트폴리오`,
    description: `${activity} 아래의 개발 프로젝트와 작품(츠카모토 류세이 / rt18.dev).`,
  });
}

export { default } from "@/app/portfolio/developer/[activity]/page";
