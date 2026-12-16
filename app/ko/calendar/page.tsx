import { localizedMetadata } from "@/lib/i18n-metadata";
export const revalidate = 3600;
export const metadata = localizedMetadata({
  path: "/calendar",
  language: "ko",
  title: "캘린더 | 츠카모토 류세이 포트폴리오",
  description: "츠카모토 류세이의 일정과 이벤트 캘린더.",
});

export { default } from "@/app/calendar/page";
