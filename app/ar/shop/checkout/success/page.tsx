import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/checkout/success",
  language: "ar",
  title: "شكرًا لطلبك | المتجر | معرض أعمال Ryusei Tsukamoto",
  description: "تم استلام طلبك.",
  noIndex: true,
});

export { default } from "@/app/shop/checkout/success/page";
