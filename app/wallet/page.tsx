import { QrCardClient } from "@/components/qr-card/qr-card-client";

import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/wallet",
  language: "ja",
  title: "QRカード｜塚本隆正（Ryusei Tsukamoto）ポートフォリオ",
  description: "塚本隆正（Ryusei Tsukamoto）ポートフォリオのQRカードです。",
});

export default function WalletPage() {
  return <QrCardClient />;
}
