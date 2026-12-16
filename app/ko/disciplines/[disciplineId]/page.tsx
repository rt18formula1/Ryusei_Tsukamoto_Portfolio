import { localizedMetadata } from "@/lib/i18n-metadata";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ disciplineId: string }>;
}) {
  const { disciplineId } = await params;
  const name = disciplineId.charAt(0).toUpperCase() + disciplineId.slice(1);
  return localizedMetadata({
    path: `/disciplines/${disciplineId}`,
    language: "ko",
    title: `${name} | 츠카모토 류세이 포트폴리오`,
    description: `${name} 활동과 작품(츠카모토 류세이).`,
  });
}

export { default } from "@/app/disciplines/[disciplineId]/page";
