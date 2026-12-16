import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/mypage",
  language: "ko",
  title: "마이페이지 | 숍 | 츠카모토 류세이 포트폴리오",
  description: "주문과 커미션 상태 확인.",
  noIndex: true,
});

export { default } from "@/app/shop/mypage/page";
