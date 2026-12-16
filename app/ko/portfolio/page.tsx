import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const revalidate = 60;
export const metadata = localizedMetadata({
  path: "/portfolio",
  language: "ko",
  title: "포트폴리오 | 츠카모토 류세이",
  description: "츠카모토 류세이의 개발 프로젝트, 일러스트와 음악 작품.",
});

export { default } from "@/app/portfolio/page";
