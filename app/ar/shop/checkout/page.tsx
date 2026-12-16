import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/checkout",
  language: "ar",
  title: "إتمام الشراء | المتجر | معرض أعمال Ryusei Tsukamoto",
  description: "أكمل عملية الشراء.",
  noIndex: true,
});

export { default } from "@/app/shop/checkout/page";
