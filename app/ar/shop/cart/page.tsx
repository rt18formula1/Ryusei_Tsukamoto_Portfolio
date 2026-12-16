import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/cart",
  language: "ar",
  title: "سلة التسوق | المتجر | معرض أعمال Ryusei Tsukamoto",
  description: "سلة تسوق المتجر.",
  noIndex: true,
});

export { default } from "@/app/shop/cart/page";
