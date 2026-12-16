import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/mypage",
  language: "tr",
  title: "Hesabım | Mağaza | Ryusei Tsukamoto Portföyü",
  description: "Siparişlerinizin durumunu kontrol edin.",
  noIndex: true,
});

export { default } from "@/app/shop/mypage/page";
