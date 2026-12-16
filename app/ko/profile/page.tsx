import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const metadata = localizedMetadata({
  path: "/profile",
  language: "ko",
  title: "프로필 | 츠카모토 류세이 포트폴리오",
  description: "츠카모토 류세이의 프로필, 활동 이력, 주요 공개 서비스와 작품, 활동명 및 SNS 링크.",
});

export { default } from "@/app/profile/page";
