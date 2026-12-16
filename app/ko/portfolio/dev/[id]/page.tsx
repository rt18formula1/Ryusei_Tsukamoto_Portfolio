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
    language: "ko",
    title: "개발 프로젝트 | 츠카모토 류세이 포트폴리오",
    description: "츠카모토 류세이(rt18.dev)의 개발 프로젝트입니다.",
  });
}

export { default } from "@/app/portfolio/dev/[id]/page";
