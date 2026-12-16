import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/mypage",
  language: "ar",
  title: "صفحتي | المتجر | معرض أعمال Ryusei Tsukamoto",
  description: "تحقق من حالة طلباتك.",
  noIndex: true,
});

export { default } from "@/app/shop/mypage/page";
