"use client";

import Link from "next/link";
import { LanguageSwitcher } from "@/components/language-switcher";
import { tr } from "@/lib/i18n";
import QRCode from "react-qr-code";
import { ArrowLeft, Copy, ExternalLink } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "@/components/providers/language-provider";

const cardUrl = "https://ryusei-tsukamoto.meteora-cs.com/links";

export function QrCardClient() {
  const { language, localize } = useLanguage();
  const [copied, setCopied] = useState(false);

  async function copyUrl() {
    await navigator.clipboard.writeText(cardUrl);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  return (
    <main className="min-h-screen bg-[#f4f4f1] px-4 py-8 text-black sm:px-8 sm:py-12">
      <div className="mx-auto max-w-md">
        <div className="mb-8 flex items-center justify-between"><Link href={localize("/")} className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-black/50 hover:text-black"><ArrowLeft size={14} className="rtl:-scale-x-100" /> Back to Map</Link><LanguageSwitcher /></div>
        <section className="overflow-hidden rounded-[2rem] bg-black p-7 text-white shadow-2xl sm:p-9">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white/45">Portfolio QR Card</p>
              <h1 className="mt-3 text-3xl font-black tracking-tight">Ryusei Tsukamoto</h1>
              <p className="mt-2 text-sm text-white/60">Creator / Developer</p>
            </div>
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-xl text-black">RT</div>
          </div>
          <div className="mt-8 rounded-3xl bg-white p-5">
            <QRCode value={cardUrl} size={260} style={{ height: "auto", maxWidth: "100%", width: "100%" }} bgColor="#ffffff" fgColor="#000000" />
          </div>
          <p className="mt-5 text-center text-xs leading-5 text-white/60">Scan to open profile, projects, activity history, and links.</p>
          <div className="mt-6 grid grid-cols-2 gap-3">
            <button type="button" onClick={copyUrl} className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-4 py-3 text-xs font-black uppercase tracking-widest text-black transition hover:bg-white/80"><Copy size={14} /> {copied ? "Copied" : "Copy URL"}</button>
            <a href={cardUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-4 py-3 text-xs font-black uppercase tracking-widest transition hover:bg-white/10"><ExternalLink size={14} /> Open</a>
          </div>
        </section>
        <p className="mt-6 text-center text-xs leading-5 text-black/50">{tr(language, "Apple Walletの正式なパス（.pkpass）はApple Developer証明書で署名する必要があります。証明書設定後、このQRカードをWalletパスへ拡張できます。", "An official Apple Wallet pass (.pkpass) must be signed with an Apple Developer certificate. Once that is set up, this QR card can be extended into a Wallet pass.", "正式的 Apple Wallet 通行证（.pkpass）需要使用 Apple Developer 证书签名。完成设置后，这张 QR 卡片即可扩展为 Wallet 通行证。", "Apple Wallet의 정식 패스(.pkpass)는 Apple Developer 인증서로 서명해야 합니다. 인증서 설정 후 이 QR 카드를 Wallet 패스로 확장할 수 있습니다.", "Un pase oficial de Apple Wallet (.pkpass) debe firmarse con un certificado de Apple Developer. Una vez configurado, esta tarjeta QR podrá ampliarse a un pase de Wallet.", "Un pass Apple Wallet officiel (.pkpass) doit être signé avec un certificat Apple Developer. Une fois configuré, cette carte QR pourra être étendue à un pass Wallet.", "Ein offizieller Apple-Wallet-Pass (.pkpass) muss mit einem Apple-Developer-Zertifikat signiert werden. Nach der Konfiguration kann diese QR-Karte zu einem Wallet-Pass erweitert werden.", "Un pass ufficiale Apple Wallet (.pkpass) deve essere firmato con un certificato Apple Developer. Una volta configurato, questa carta QR potrà essere estesa a un pass Wallet.", "Um passe oficial do Apple Wallet (.pkpass) precisa ser assinado com um certificado Apple Developer. Depois dessa configuração, este cartão QR poderá ser estendido para um passe do Wallet.", "Een officiële Apple Wallet-pas (.pkpass) moet worden ondertekend met een Apple Developer-certificaat. Zodra dat is ingesteld, kan deze QR-kaart worden uitgebreid tot een Wallet-pas.", "يجب توقيع تصريح Apple Wallet الرسمي (.pkpass) بشهادة Apple Developer. وبمجرد إعداد ذلك، يمكن توسيع بطاقة QR هذه لتصبح تصريح Wallet.", "Официальный пропуск Apple Wallet (.pkpass) должен быть подписан сертификатом Apple Developer. После настройки эту QR-карту можно будет расширить до пропуска Wallet.", "Resmi bir Apple Wallet geçiş kartı (.pkpass), bir Apple Developer sertifikasıyla imzalanmalıdır. Bu kurulum tamamlandığında bu QR kartı bir Wallet geçiş kartına genişletilebilir.", "Oficjalna karta Apple Wallet (.pkpass) musi być podpisana certyfikatem Apple Developer. Po jego skonfigurowaniu tę kartę QR będzie można rozszerzyć do karty Wallet.", "Ett officiellt Apple Wallet-pass (.pkpass) måste signeras med ett Apple Developer-certifikat. När det är konfigurerat kan det här QR-kortet utökas till ett Wallet-pass.")}</p>
      </div>
    </main>
  );
}
