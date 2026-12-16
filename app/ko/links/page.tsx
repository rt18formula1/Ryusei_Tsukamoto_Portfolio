import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const metadata = localizedMetadata({
  path: "/links",
  language: "ko",
  title: "링크 | 츠카모토 류세이 포트폴리오",
  description: "츠카모토 류세이의 프로필, 활동 이력, 프로젝트와 외부 링크.",
});

export { default } from "@/app/links/page";
