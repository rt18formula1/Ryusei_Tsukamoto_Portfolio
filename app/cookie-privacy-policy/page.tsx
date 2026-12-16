"use client";
import { Suspense } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/providers/language-provider";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { LanguageSwitcher } from "@/components/language-switcher";

const ja = {
  lang: "ja" as const,
  title: "プライバシーポリシー / Cookie ポリシー",
  updated: "最終更新日：2026年7月17日",
  intro: "rt18_formula1（以下「当サイト」）は、ユーザーのプライバシーを尊重し、個人情報の適切な取扱いに努めます。本ポリシーは当サイトにおける情報の収集・利用・管理方法についてご説明するものです。",
  tocTitle: "目次",
  switchLabel: "English",
  backHome: "← ホームに戻る",
  contact: "お問い合わせ →",
  sections: [
    { id: "s1", title: "1. 収集する情報", body: [
      "当サイトでは、以下の情報を収集することがあります。",
      "● アクセスログ（IPアドレス・ブラウザ種別・閲覧ページ・参照元URL・端末情報）：Google Analytics により匿名化された状態で収集されます。個人を特定する情報は含まれません。",
      "● お問い合わせ・ご依頼フォーム：氏名・メールアドレス・フォームに入力された内容。",
      "● ショップご利用時：配送先氏名・住所・メールアドレス・注文内容。決済情報（クレジットカード番号等）は Stripe により安全に処理され、当サイトのサーバーには保存されません。",
      "● Cookie・ローカルストレージ：言語設定・カート内容・Cookie同意状態などを保存するために使用します。",
    ]},
    { id: "s2", title: "2. 情報の利用目的", body: [
      "収集した情報は以下の目的に限り使用します。",
      "● サービスの提供・改善・パーソナライズ",
      "● お問い合わせ・ご依頼への対応",
      "● 商品の注文処理・配送手配",
      "● サイトアクセス状況の分析とコンテンツ改善",
      "● 法令に基づく義務の履行",
    ]},
    { id: "s3", title: "3. Cookie について", body: [
      "当サイトでは、以下の目的で Cookie およびローカルストレージを使用しています。",
      "● Google Analytics によるアクセス解析（詳細は第4条参照）",
      "● 言語設定（日本語 / 英語）の保持",
      "● ショッピングカート情報の一時保存",
      "● Cookie 同意バナーの表示管理",
      "初回アクセス時に表示される Cookie 同意バナーで「拒否」を選択された場合、解析系の Cookie は設定されません。ブラウザの設定から Cookie を無効にすることもできますが、一部機能が正常に動作しなくなる場合があります。",
    ]},
    { id: "s4", title: "4. Google Analytics", body: [
      "当サイトは Google LLC が提供する Google Analytics を使用しています。Google Analytics は Cookie を使用してアクセスデータを収集しますが、個人を特定する情報は収集しません。",
      "収集されたデータは Google のサーバーに送信・保管され、Google のプライバシーポリシーに従って取り扱われます。",
      "データ収集を拒否するには Google アナリティクス オプトアウト ブラウザ アドオン（https://tools.google.com/dlpage/gaoptout）をご利用ください。",
      "Google プライバシーポリシー：https://policies.google.com/privacy",
    ]},
    { id: "s5", title: "5. 第三者への情報提供", body: [
      "当サイトは、以下の場合を除き、ユーザーの個人情報を第三者に提供しません。",
      "● ユーザーご本人の同意がある場合",
      "● 法令に基づく開示が必要な場合",
      "● サービス提供に必要な業務委託先（配送業者・Stripe等の決済サービス）への提供。これらの事業者は当サイトの個人情報を目的外に使用することはできません。",
      "現時点で当サイトが利用する主な第三者サービス：",
      "  ・Supabase（DB・認証）／Vercel（ホスティング）／Stripe（決済）／Google Analytics／Google Forms",
    ]},
    { id: "s6", title: "6. セキュリティ", body: [
      "当サイトは個人情報への不正アクセス・級失・破壊・改ざん・漏えいを防ぐため、適切な技術的・組織的なセキュリティ措置を講じています。",
      "・通信はすべて HTTPS（TLS 暗号化）で保護されています。",
      "・認証機能は Supabase Auth により管理されています。",
      "・決済情報は Stripe が処理し、当サイトのデータベースには一切保存されません。",
      "ただし、インターネットを経由した情報送信の完全な安全性を保証することはできません。",
    ]},
    { id: "s7", title: "7. 外部リンク", body: [
      "当サイトには、Instagram・X（Twitter）・YouTube・TikTok・Tumblr・Bluesky・note・Threads・LINE・GitHub・Suzuri など、外部サービスへのリンクが含まれています。",
      "これらのサービスにおける個人情報の取扱いについては、当サイトは責任を負いかねません。各サービスのプライバシーポリシーをご確認ください。",
    ]},
    { id: "s8", title: "8. 未成年者のプライバシー", body: [
      "当サイトは13歳未満の方からの意図的な個人情報収集を行っておりません。13歳未満の方がお問い合わせフォームを通じて個人情報を送信された場合、確認後速やかに削除します。",
    ]},
    { id: "s9", title: "9. ユーザーの権利", body: [
      "当サイトに提供された個人情報について、以下の権利を行使できます。",
      "● 開示・確認の請求",
      "● 訂正・追加・削除の請求",
      "● 利用停止・消去の請求",
      "ご請求はサイト内のお問い合わせフォームよりご連絡ください。本人確認を行ったうえで、法令の範囲内で対応いたします。",
    ]},
    { id: "s10", title: "10. お問い合わせ", body: [
      "本ポリシーに関するご質問・個人情報の開示・訂正・削除のご依頼は、サイト内のお問い合わせフォーム、または contact@meteora-cs.com よりご連絡ください。",
      "なお、法令下の義務に基づく場合を除き、ご本人確認後に対応いたします。",
    ]},
    { id: "s11", title: "11. ポリシーの変更", body: [
      "本ポリシーは必要に応じて改定することがあります。重要な変更がある場合は本ページ上でお知らせします。",
      "最新のプライバシーポリシーは常に本ページに掃載されます。",
    ]},
  ],
};

const en = {
  lang: "en" as const,
  title: "Privacy Policy & Cookie Policy",
  updated: "Last updated: July 17, 2026",
  intro: 'rt18_formula1 (the "Site") is committed to protecting your privacy. This policy explains how we collect, use, and manage information when you use this Site.',
  tocTitle: "Table of Contents",
  switchLabel: "日本語",
  backHome: "← Back to Home",
  contact: "Contact →",
  sections: [
    { id: "s1", title: "1. Information We Collect", body: [
      "We may collect the following information:",
      "● Access logs (IP address, browser type, pages visited, referrer URL, device info): collected anonymously via Google Analytics.",
      "● Contact / request forms: name, email address, and the content you submit.",
      "● Shop purchases: delivery name, address, email, and order details. Payment info is processed by Stripe and never stored on our servers.",
      "● Cookies & local storage: used to store language preference, cart contents, and cookie-consent state.",
    ]},
    { id: "s2", title: "2. How We Use Your Information", body: [
      "Collected information is used solely for:",
      "● Providing, maintaining, and improving services",
      "● Responding to inquiries and requests",
      "● Processing orders and arranging delivery",
      "● Analysing site traffic and improving content",
      "● Complying with legal obligations",
    ]},
    { id: "s3", title: "3. Cookies", body: [
      "We use cookies and local storage for:",
      "● Google Analytics for access analytics (see Section 4)",
      "● Saving language preferences (Japanese / English)",
      "● Temporarily storing shopping cart contents",
      "● Managing the cookie consent banner",
      'If you decline in the cookie consent banner, analytics cookies will not be set. You can also disable cookies in browser settings, though some features may not function correctly.',
    ]},
    { id: "s4", title: "4. Google Analytics", body: [
      "This Site uses Google Analytics by Google LLC. It collects data anonymously via cookies and does not identify individuals.",
      "Data is sent to Google servers and handled per Google's Privacy Policy.",
      "To opt out: https://tools.google.com/dlpage/gaoptout",
      "Google Privacy Policy: https://policies.google.com/privacy",
    ]},
    { id: "s5", title: "5. Sharing with Third Parties", body: [
      "We do not share your personal information except:",
      "● With your explicit consent",
      "● When required by law",
      "● With service providers necessary to operate the Site (carriers, Stripe, etc.).",
      "Key third-party services: Supabase (DB & auth) / Vercel (hosting) / Stripe (payments) / Google Analytics / Google Forms",
    ]},
    { id: "s6", title: "6. Security", body: [
      "We implement appropriate security measures to protect personal information.",
      "· All communications use HTTPS (TLS encryption).",
      "· Authentication is managed by Supabase Auth.",
      "· Payment info is processed by Stripe and never stored in our database.",
      "However, we cannot guarantee complete security over the internet.",
    ]},
    { id: "s7", title: "7. External Links", body: [
      "This Site links to Instagram, X (Twitter), YouTube, TikTok, Tumblr, Bluesky, note, Threads, LINE, GitHub, and Suzuri.",
      "We are not responsible for their privacy practices. Please review each service's privacy policy.",
    ]},
    { id: "s8", title: "8. Children's Privacy", body: [
      "We do not knowingly collect personal information from children under 13. If we learn a child under 13 submitted info via our forms, we will delete it promptly.",
    ]},
    { id: "s9", title: "9. Your Rights", body: [
      "You may request:",
      "● Access and confirmation",
      "● Correction, addition, or deletion",
      "● Suspension of use or erasure",
      "Contact us via the contact form. We will respond after verifying your identity.",
    ]},
    { id: "s10", title: "10. Contact", body: [
      "For questions or requests about your personal information, please use the contact form on the Site or email contact@meteora-cs.com.",
      "We will respond after verifying your identity, except where required by law.",
    ]},
    { id: "s11", title: "11. Changes to This Policy", body: [
      "This policy may be revised as necessary. Significant changes will be announced on on this page.",
      "The latest version is always available on this page.",
    ]},
  ],
};

const zh = {
  lang: "zh" as const,
  title: "隐私政策与 Cookie 政策",
  updated: "最后更新：2026年7月17日",
  intro: "rt18_formula1（以下简称“本站”）致力于保护您的隐私。本政策说明本站如何收集、使用和管理信息。",
  tocTitle: "目录",
  switchLabel: "中文",
  backHome: "← 返回首页",
  contact: "联系我们 →",
  sections: [
    { id: "s1", title: "1. 收集的信息", body: [
      "本站可能收集以下信息：",
      "● 访问日志（IP 地址、浏览器类型、浏览页面、来源 URL、设备信息）：通过 Google Analytics 以匿名方式收集，不包含可识别个人身份的信息。",
      "● 联系・委托表单：姓名、电子邮箱及您提交的内容。",
      "● 商店购买：收货人姓名、地址、电子邮箱与订单内容。支付信息（信用卡号等）由 Stripe 安全处理，不会保存在本站服务器上。",
      "● Cookie 与本地存储：用于保存语言设置、购物车内容与 Cookie 同意状态等。",
    ]},
    { id: "s2", title: "2. 信息的使用目的", body: [
      "收集的信息仅用于以下目的：",
      "● 提供、维护与改善服务",
      "● 回复咨询与委托",
      "● 处理订单与安排配送",
      "● 分析网站访问情况并改善内容",
      "● 履行法律法规规定的义务",
    ]},
    { id: "s3", title: "3. 关于 Cookie", body: [
      "本站将 Cookie 与本地存储用于以下目的：",
      "● 通过 Google Analytics 进行访问分析（详见第 4 条）",
      "● 保存语言设置（日语 / 英语 / 简体中文）",
      "● 临时保存购物车信息",
      "● 管理 Cookie 同意横幅的显示",
      "如果您在 Cookie 同意横幅中选择拒绝，将不会设置分析类 Cookie。您也可以在浏览器设置中禁用 Cookie，但部分功能可能无法正常使用。",
    ]},
    { id: "s4", title: "4. Google Analytics", body: [
      "本站使用 Google LLC 提供的 Google Analytics。该服务通过 Cookie 收集访问数据，但不会收集可识别个人身份的信息。",
      "收集的数据将发送至 Google 服务器并保存，按照 Google 的隐私政策处理。",
      "如需拒绝数据收集，请使用 Google Analytics 停用浏览器插件（https://tools.google.com/dlpage/gaoptout）。",
      "Google 隐私政策：https://policies.google.com/privacy",
    ]},
    { id: "s5", title: "5. 向第三方提供信息", body: [
      "除以下情况外，本站不会向第三方提供您的个人信息：",
      "● 已获得您本人同意",
      "● 法律法规要求披露",
      "● 提供给运营本站所必需的业务委托方（配送公司、Stripe 等支付服务）。这些服务商不得将本站个人信息用于约定目的之外。",
      "本站目前使用的主要第三方服务：",
      "  ・Supabase（数据库・认证）／Vercel（托管）／Stripe（支付）／Google Analytics／Google Forms",
    ]},
    { id: "s6", title: "6. 安全", body: [
      "本站采取适当的技术与组织安全措施，防止个人信息被未经授权访问、丢失、破坏、篡改或泄露。",
      "・所有通信均通过 HTTPS（TLS 加密）保护。",
      "・认证功能由 Supabase Auth 管理。",
      "・支付信息由 Stripe 处理，绝不会保存在本站数据库中。",
      "但我们无法保证互联网传输的绝对安全。",
    ]},
    { id: "s7", title: "7. 外部链接", body: [
      "本站包含指向 Instagram、X（Twitter）、YouTube、TikTok、Tumblr、Bluesky、note、Threads、LINE、GitHub、Suzuri 等外部服务的链接。",
      "对于这些服务的个人信息处理，本站不承担责任。请查看各服务的隐私政策。",
    ]},
    { id: "s8", title: "8. 未成年人的隐私", body: [
      "本站不会有意收集 13 岁以下儿童的个人信息。如发现 13 岁以下儿童通过表单提交了个人信息，将在确认后立即删除。",
    ]},
    { id: "s9", title: "9. 您的权利", body: [
      "对于您向本站提供的个人信息，您可以行使以下权利：",
      "● 请求披露・确认",
      "● 请求更正・补充・删除",
      "● 请求停止使用・清除",
      "请通过本站联系表单与我们联系。我们将在核实身份后，在法律法规范围内处理。",
    ]},
    { id: "s10", title: "10. 联系我们", body: [
      "如对本政策有疑问，或需要请求披露、更正、删除个人信息，请通过本站联系表单或 contact@meteora-cs.com 联系我们。",
      "除法律法规另有规定外，我们将在核实身份后处理。",
    ]},
    { id: "s11", title: "11. 政策变更", body: [
      "本政策可能根据需要修订。重要变更将在本页面公布。",
      "最新版本始终发布在本页面。",
    ]},
  ],
};

const ko = {
  lang: "ko" as const,
  title: "개인정보처리방침 / 쿠키 정책",
  updated: "최종 업데이트: 2026년 7월 17일",
  intro: "rt18_formula1(이하 \"본 사이트\")은 사용자의 개인정보를 존중하고 적절히 취급하기 위해 노력합니다. 본 정책은 본 사이트에서 정보를 수집·이용·관리하는 방법을 설명합니다.",
  tocTitle: "목차",
  switchLabel: "한국어",
  backHome: "← 홈으로 돌아가기",
  contact: "문의하기 →",
  sections: [
    { id: "s1", title: "1. 수집하는 정보", body: [
      "본 사이트는 다음과 같은 정보를 수집할 수 있습니다.",
      "● 접속 로그(IP 주소, 브라우저 종류, 열람 페이지, 참조 URL, 기기 정보): Google Analytics를 통해 익명화된 상태로 수집됩니다. 개인을 특정하는 정보는 포함되지 않습니다.",
      "● 문의·의뢰 양식: 이름, 이메일 주소, 양식에 입력된 내용.",
      "● 숍 이용 시: 배송지 이름, 주소, 이메일 주소, 주문 내용. 결제 정보(신용카드 번호 등)는 Stripe가 안전하게 처리하며 본 사이트 서버에는 저장되지 않습니다.",
      "● 쿠키·로컬 스토리지: 언어 설정, 장바구니 내용, 쿠키 동의 상태 등을 저장하기 위해 사용합니다.",
    ]},
    { id: "s2", title: "2. 정보의 이용 목적", body: [
      "수집한 정보는 다음 목적에 한해 사용합니다.",
      "● 서비스 제공·개선·개인화",
      "● 문의·의뢰 대응",
      "● 상품 주문 처리·배송 수배",
      "● 사이트 접속 현황 분석과 콘텐츠 개선",
      "● 법령에 따른 의무 이행",
    ]},
    { id: "s3", title: "3. 쿠키에 대하여", body: [
      "본 사이트는 다음 목적으로 쿠키와 로컬 스토리지를 사용합니다.",
      "● Google Analytics를 통한 접속 분석(자세한 내용은 제4조 참조)",
      "● 언어 설정(일본어 / 영어 / 간체 중국어 / 한국어) 유지",
      "● 쇼핑 장바구니 정보의 임시 저장",
      "● 쿠키 동의 배너 표시 관리",
      "처음 접속할 때 표시되는 쿠키 동의 배너에서 \"거부\"를 선택하면 분석용 쿠키는 설정되지 않습니다. 브라우저 설정에서 쿠키를 비활성화할 수도 있지만 일부 기능이 정상 작동하지 않을 수 있습니다.",
    ]},
    { id: "s4", title: "4. Google Analytics", body: [
      "본 사이트는 Google LLC가 제공하는 Google Analytics를 사용합니다. Google Analytics는 쿠키를 사용해 접속 데이터를 수집하지만 개인을 특정하는 정보는 수집하지 않습니다.",
      "수집된 데이터는 Google 서버로 전송·보관되며 Google 개인정보처리방침에 따라 취급됩니다.",
      "데이터 수집을 거부하려면 Google Analytics 옵트아웃 브라우저 애드온(https://tools.google.com/dlpage/gaoptout)을 이용해 주세요.",
      "Google 개인정보처리방침: https://policies.google.com/privacy",
    ]},
    { id: "s5", title: "5. 제3자에게 정보 제공", body: [
      "본 사이트는 다음 경우를 제외하고 사용자의 개인정보를 제3자에게 제공하지 않습니다.",
      "● 사용자 본인의 동의가 있는 경우",
      "● 법령에 따라 공개가 필요한 경우",
      "● 서비스 제공에 필요한 업무 위탁처(배송 업체, Stripe 등 결제 서비스)에 제공하는 경우. 이들 사업자는 본 사이트의 개인정보를 목적 외로 사용할 수 없습니다.",
      "현재 본 사이트가 이용하는 주요 제3자 서비스:",
      "  ・Supabase(DB·인증)／Vercel(호스팅)／Stripe(결제)／Google Analytics／Google Forms",
    ]},
    { id: "s6", title: "6. 보안", body: [
      "본 사이트는 개인정보에 대한 무단 접근, 분실, 파괴, 변조, 유출을 방지하기 위해 적절한 기술적·조직적 보안 조치를 취하고 있습니다.",
      "・통신은 모두 HTTPS(TLS 암호화)로 보호됩니다.",
      "・인증 기능은 Supabase Auth로 관리됩니다.",
      "・결제 정보는 Stripe가 처리하며 본 사이트 데이터베이스에는 일절 저장되지 않습니다.",
      "다만 인터넷을 통한 정보 전송의 완전한 안전성을 보장할 수는 없습니다.",
    ]},
    { id: "s7", title: "7. 외부 링크", body: [
      "본 사이트에는 Instagram, X(Twitter), YouTube, TikTok, Tumblr, Bluesky, note, Threads, LINE, GitHub, Suzuri 등 외부 서비스 링크가 포함되어 있습니다.",
      "이들 서비스에서의 개인정보 취급에 대해 본 사이트는 책임을 지지 않습니다. 각 서비스의 개인정보처리방침을 확인해 주세요.",
    ]},
    { id: "s8", title: "8. 미성년자의 개인정보", body: [
      "본 사이트는 13세 미만으로부터 의도적으로 개인정보를 수집하지 않습니다. 13세 미만이 문의 양식을 통해 개인정보를 전송한 경우 확인 후 신속히 삭제합니다.",
    ]},
    { id: "s9", title: "9. 사용자의 권리", body: [
      "본 사이트에 제공한 개인정보에 대해 다음 권리를 행사할 수 있습니다.",
      "● 공개·확인 청구",
      "● 정정·추가·삭제 청구",
      "● 이용 정지·삭제 청구",
      "청구는 사이트 내 문의 양식으로 연락해 주세요. 본인 확인 후 법령 범위 내에서 대응합니다.",
    ]},
    { id: "s10", title: "10. 문의", body: [
      "본 정책에 관한 질문이나 개인정보 공개·정정·삭제 요청은 사이트 내 문의 양식 또는 contact@meteora-cs.com으로 연락해 주세요.",
      "법령상 의무에 따른 경우를 제외하고 본인 확인 후 대응합니다.",
    ]},
    { id: "s11", title: "11. 정책 변경", body: [
      "본 정책은 필요에 따라 개정할 수 있습니다. 중요한 변경이 있으면 본 페이지에서 알려드립니다.",
      "최신 개인정보처리방침은 항상 본 페이지에 게시됩니다.",
    ]},
  ],
};

const es = {
  lang: "es" as const,
  title: "Política de privacidad / Política de cookies",
  updated: "Última actualización: 17 de julio de 2026",
  intro: "rt18_formula1 (en adelante, \"este sitio\") respeta la privacidad de los usuarios y se esfuerza por tratar adecuadamente la información personal. Esta política explica cómo este sitio recopila, utiliza y gestiona la información.",
  tocTitle: "Índice",
  switchLabel: "Español",
  backHome: "← Volver al inicio",
  contact: "Contacto →",
  sections: [
    { id: "s1", title: "1. Información que recopilamos", body: [
      "Este sitio puede recopilar la siguiente información:",
      "● Registros de acceso (dirección IP, tipo de navegador, páginas visitadas, URL de referencia e información del dispositivo): se recopilan de forma anonimizada mediante Google Analytics y no incluyen información que identifique a personas.",
      "● Formularios de contacto y encargo: nombre, correo electrónico y contenido enviado en el formulario.",
      "● Al usar la tienda: nombre y dirección de entrega, correo electrónico y detalles del pedido. La información de pago (como números de tarjeta de crédito) la procesa Stripe de forma segura y no se almacena en los servidores de este sitio.",
      "● Cookies y almacenamiento local: se utilizan para guardar la configuración de idioma, el contenido del carrito y el estado de consentimiento de cookies, entre otros.",
    ]},
    { id: "s2", title: "2. Finalidad del uso de la información", body: [
      "La información recopilada se utiliza únicamente para los siguientes fines:",
      "● Prestación, mejora y personalización de los servicios",
      "● Respuesta a consultas y encargos",
      "● Procesamiento de pedidos y organización de entregas",
      "● Análisis del tráfico del sitio y mejora del contenido",
      "● Cumplimiento de obligaciones legales",
    ]},
    { id: "s3", title: "3. Sobre las cookies", body: [
      "Este sitio utiliza cookies y almacenamiento local con los siguientes fines:",
      "● Análisis de acceso mediante Google Analytics (véase la sección 4)",
      "● Conservación de la configuración de idioma (japonés / inglés / chino simplificado / coreano / español)",
      "● Almacenamiento temporal de la información del carrito de la compra",
      "● Gestión de la visualización del banner de consentimiento de cookies",
      "Si eliges \"Rechazar\" en el banner de consentimiento de cookies que aparece en tu primera visita, no se instalarán cookies de análisis. También puedes desactivar las cookies en la configuración de tu navegador, aunque algunas funciones podrían no funcionar correctamente.",
    ]},
    { id: "s4", title: "4. Google Analytics", body: [
      "Este sitio utiliza Google Analytics, proporcionado por Google LLC. Google Analytics utiliza cookies para recopilar datos de acceso, pero no recopila información que identifique a personas.",
      "Los datos recopilados se envían a los servidores de Google, donde se almacenan y se tratan conforme a la Política de privacidad de Google.",
      "Para rechazar la recopilación de datos, utiliza el complemento de inhabilitación de Google Analytics para navegadores (https://tools.google.com/dlpage/gaoptout).",
      "Política de privacidad de Google: https://policies.google.com/privacy",
    ]},
    { id: "s5", title: "5. Cesión de información a terceros", body: [
      "Este sitio no cede la información personal de los usuarios a terceros, salvo en los siguientes casos:",
      "● Cuando el propio usuario ha dado su consentimiento",
      "● Cuando la divulgación sea necesaria por ley",
      "● Cesión a contratistas necesarios para la prestación del servicio (empresas de reparto, servicios de pago como Stripe, etc.). Estas empresas no pueden utilizar la información personal de este sitio para fines distintos de los previstos.",
      "Principales servicios de terceros que utiliza actualmente este sitio:",
      "  · Supabase (base de datos y autenticación) / Vercel (alojamiento) / Stripe (pagos) / Google Analytics / Google Forms",
    ]},
    { id: "s6", title: "6. Seguridad", body: [
      "Este sitio adopta medidas de seguridad técnicas y organizativas adecuadas para evitar el acceso no autorizado, la pérdida, la destrucción, la alteración y la filtración de información personal.",
      "· Todas las comunicaciones están protegidas con HTTPS (cifrado TLS).",
      "· La autenticación se gestiona mediante Supabase Auth.",
      "· La información de pago la procesa Stripe y nunca se almacena en la base de datos de este sitio.",
      "No obstante, no podemos garantizar la seguridad absoluta de la transmisión de información por internet.",
    ]},
    { id: "s7", title: "7. Enlaces externos", body: [
      "Este sitio contiene enlaces a servicios externos como Instagram, X (Twitter), YouTube, TikTok, Tumblr, Bluesky, note, Threads, LINE, GitHub y Suzuri.",
      "Este sitio no se responsabiliza del tratamiento de la información personal en esos servicios. Consulta la política de privacidad de cada servicio.",
    ]},
    { id: "s8", title: "8. Privacidad de los menores", body: [
      "Este sitio no recopila intencionadamente información personal de menores de 13 años. Si un menor de 13 años envía información personal a través del formulario de contacto, la eliminaremos rápidamente tras comprobarlo.",
    ]},
    { id: "s9", title: "9. Derechos del usuario", body: [
      "Puedes ejercer los siguientes derechos sobre la información personal que hayas proporcionado a este sitio:",
      "● Solicitud de divulgación y confirmación",
      "● Solicitud de corrección, adición o eliminación",
      "● Solicitud de suspensión del uso o supresión",
      "Realiza tu solicitud a través del formulario de contacto del sitio. Responderemos tras verificar tu identidad, dentro de los límites legales.",
    ]},
    { id: "s10", title: "10. Contacto", body: [
      "Para preguntas sobre esta política o solicitudes de divulgación, corrección o eliminación de información personal, contáctanos a través del formulario de contacto del sitio o en contact@meteora-cs.com.",
      "Salvo obligación legal en contrario, responderemos tras verificar tu identidad.",
    ]},
    { id: "s11", title: "11. Cambios en esta política", body: [
      "Esta política puede revisarse cuando sea necesario. Los cambios importantes se anunciarán en esta página.",
      "La política de privacidad más reciente siempre estará publicada en esta página.",
    ]},
  ],
};

const fr = {
  lang: "fr" as const,
  title: "Politique de confidentialité / Politique relative aux cookies",
  updated: "Dernière mise à jour : 17 juillet 2026",
  intro: "rt18_formula1 (ci-après « ce site ») respecte la vie privée des utilisateurs et s'efforce de traiter les informations personnelles de manière appropriée. Cette politique explique comment ce site collecte, utilise et gère les informations.",
  tocTitle: "Sommaire",
  switchLabel: "Français",
  backHome: "← Retour à l'accueil",
  contact: "Contact →",
  sections: [
    { id: "s1", title: "1. Informations collectées", body: [
      "Ce site peut collecter les informations suivantes :",
      "● Journaux d'accès (adresse IP, type de navigateur, pages consultées, URL de référence et informations sur l'appareil) : collectés de manière anonymisée via Google Analytics, sans informations permettant d'identifier des personnes.",
      "● Formulaires de contact et de commande : nom, adresse e-mail et contenu envoyé via le formulaire.",
      "● Lors de l'utilisation de la boutique : nom et adresse de livraison, adresse e-mail et détails de la commande. Les informations de paiement (telles que les numéros de carte de crédit) sont traitées en toute sécurité par Stripe et ne sont pas stockées sur les serveurs de ce site.",
      "● Cookies et stockage local : utilisés notamment pour enregistrer les paramètres de langue, le contenu du panier et l'état du consentement aux cookies.",
    ]},
    { id: "s2", title: "2. Finalité de l'utilisation des informations", body: [
      "Les informations collectées sont utilisées uniquement aux fins suivantes :",
      "● Fourniture, amélioration et personnalisation des services",
      "● Réponse aux demandes et aux commandes",
      "● Traitement des commandes et organisation des livraisons",
      "● Analyse du trafic du site et amélioration du contenu",
      "● Respect des obligations légales",
    ]},
    { id: "s3", title: "3. À propos des cookies", body: [
      "Ce site utilise des cookies et le stockage local aux fins suivantes :",
      "● Analyse d'audience via Google Analytics (voir section 4)",
      "● Conservation des paramètres de langue (japonais / anglais / chinois simplifié / coréen / espagnol / français)",
      "● Stockage temporaire des informations du panier",
      "● Gestion de l'affichage de la bannière de consentement aux cookies",
      "Si vous choisissez « Refuser » dans la bannière de consentement aux cookies affichée lors de votre première visite, aucun cookie d'analyse ne sera installé. Vous pouvez également désactiver les cookies dans les paramètres de votre navigateur, mais certaines fonctions pourraient ne pas fonctionner correctement.",
    ]},
    { id: "s4", title: "4. Google Analytics", body: [
      "Ce site utilise Google Analytics, fourni par Google LLC. Google Analytics utilise des cookies pour collecter des données d'accès, mais ne collecte pas d'informations permettant d'identifier des personnes.",
      "Les données collectées sont envoyées aux serveurs de Google, où elles sont stockées et traitées conformément à la Politique de confidentialité de Google.",
      "Pour refuser la collecte de données, utilisez le module complémentaire de navigateur pour la désactivation de Google Analytics (https://tools.google.com/dlpage/gaoptout).",
      "Politique de confidentialité de Google : https://policies.google.com/privacy",
    ]},
    { id: "s5", title: "5. Transmission d'informations à des tiers", body: [
      "Ce site ne transmet pas les informations personnelles des utilisateurs à des tiers, sauf dans les cas suivants :",
      "● Lorsque l'utilisateur lui-même a donné son consentement",
      "● Lorsque la divulgation est requise par la loi",
      "● Transmission à des prestataires nécessaires à la fourniture du service (sociétés de livraison, services de paiement tels que Stripe, etc.). Ces sociétés ne peuvent pas utiliser les informations personnelles de ce site à des fins autres que celles prévues.",
      "Principaux services tiers actuellement utilisés par ce site :",
      "  · Supabase (base de données et authentification) / Vercel (hébergement) / Stripe (paiements) / Google Analytics / Google Forms",
    ]},
    { id: "s6", title: "6. Sécurité", body: [
      "Ce site met en œuvre des mesures de sécurité techniques et organisationnelles appropriées pour empêcher l'accès non autorisé, la perte, la destruction, l'altération et la fuite d'informations personnelles.",
      "· Toutes les communications sont protégées par HTTPS (chiffrement TLS).",
      "· L'authentification est gérée par Supabase Auth.",
      "· Les informations de paiement sont traitées par Stripe et ne sont jamais stockées dans la base de données de ce site.",
      "Toutefois, nous ne pouvons pas garantir la sécurité absolue de la transmission d'informations sur internet.",
    ]},
    { id: "s7", title: "7. Liens externes", body: [
      "Ce site contient des liens vers des services externes tels qu'Instagram, X (Twitter), YouTube, TikTok, Tumblr, Bluesky, note, Threads, LINE, GitHub et Suzuri.",
      "Ce site n'est pas responsable du traitement des informations personnelles sur ces services. Veuillez consulter la politique de confidentialité de chaque service.",
    ]},
    { id: "s8", title: "8. Confidentialité des mineurs", body: [
      "Ce site ne collecte pas intentionnellement d'informations personnelles auprès d'enfants de moins de 13 ans. Si un enfant de moins de 13 ans envoie des informations personnelles via le formulaire de contact, nous les supprimerons rapidement après vérification.",
    ]},
    { id: "s9", title: "9. Droits de l'utilisateur", body: [
      "Vous pouvez exercer les droits suivants concernant les informations personnelles que vous avez fournies à ce site :",
      "● Demande de divulgation et de confirmation",
      "● Demande de correction, d'ajout ou de suppression",
      "● Demande de suspension de l'utilisation ou d'effacement",
      "Effectuez votre demande via le formulaire de contact du site. Nous répondrons après vérification de votre identité, dans les limites légales.",
    ]},
    { id: "s10", title: "10. Contact", body: [
      "Pour toute question sur cette politique ou toute demande de divulgation, de correction ou de suppression d'informations personnelles, contactez-nous via le formulaire de contact du site ou à contact@meteora-cs.com.",
      "Sauf obligation légale contraire, nous répondrons après vérification de votre identité.",
    ]},
    { id: "s11", title: "11. Modifications de cette politique", body: [
      "Cette politique peut être révisée si nécessaire. Les modifications importantes seront annoncées sur cette page.",
      "La politique de confidentialité la plus récente sera toujours publiée sur cette page.",
    ]},
  ],
};

const de = {
  lang: "de" as const,
  title: "Datenschutzerklärung / Cookie-Richtlinie",
  updated: "Zuletzt aktualisiert: 17. Juli 2026",
  intro: "rt18_formula1 (im Folgenden „diese Website“) respektiert die Privatsphäre der Nutzer und bemüht sich um einen angemessenen Umgang mit personenbezogenen Informationen. Diese Richtlinie erklärt, wie diese Website Informationen erhebt, nutzt und verwaltet.",
  tocTitle: "Inhaltsverzeichnis",
  switchLabel: "Deutsch",
  backHome: "← Zurück zur Startseite",
  contact: "Kontakt →",
  sections: [
    { id: "s1", title: "1. Erhobene Informationen", body: [
      "Diese Website kann die folgenden Informationen erheben:",
      "● Zugriffsprotokolle (IP-Adresse, Browsertyp, besuchte Seiten, Referrer-URL und Geräteinformationen): werden über Google Analytics anonymisiert erhoben, ohne personenidentifizierende Informationen.",
      "● Kontakt- und Auftragsanfrageformulare: Name, E-Mail-Adresse und der über das Formular gesendete Inhalt.",
      "● Bei Nutzung des Shops: Name und Adresse für die Lieferung, E-Mail-Adresse und Bestelldetails. Zahlungsinformationen (wie Kreditkartennummern) werden sicher von Stripe verarbeitet und nicht auf den Servern dieser Website gespeichert.",
      "● Cookies und lokaler Speicher: werden unter anderem zum Speichern von Spracheinstellungen, Warenkorbinhalt und Cookie-Einwilligungsstatus verwendet.",
    ]},
    { id: "s2", title: "2. Zweck der Informationsnutzung", body: [
      "Die erhobenen Informationen werden nur für die folgenden Zwecke verwendet:",
      "● Bereitstellung, Verbesserung und Personalisierung der Dienste",
      "● Beantwortung von Anfragen und Aufträgen",
      "● Bearbeitung von Bestellungen und Organisation der Lieferung",
      "● Analyse des Website-Traffics und Verbesserung der Inhalte",
      "● Einhaltung gesetzlicher Pflichten",
    ]},
    { id: "s3", title: "3. Über Cookies", body: [
      "Diese Website verwendet Cookies und lokalen Speicher für die folgenden Zwecke:",
      "● Zugriffsanalyse über Google Analytics (siehe Abschnitt 4)",
      "● Speicherung der Spracheinstellungen (Japanisch / Englisch / vereinfachtes Chinesisch / Koreanisch / Spanisch / Französisch / Deutsch)",
      "● Vorübergehende Speicherung der Warenkorbinformationen",
      "● Verwaltung der Anzeige des Cookie-Einwilligungsbanners",
      "Wenn Sie im beim ersten Besuch angezeigten Cookie-Einwilligungsbanner „Ablehnen“ wählen, werden keine Analyse-Cookies gesetzt. Sie können Cookies auch in den Browsereinstellungen deaktivieren, einige Funktionen funktionieren dann jedoch möglicherweise nicht korrekt.",
    ]},
    { id: "s4", title: "4. Google Analytics", body: [
      "Diese Website nutzt Google Analytics, bereitgestellt von Google LLC. Google Analytics verwendet Cookies, um Zugriffsdaten zu erheben, erhebt jedoch keine personenidentifizierenden Informationen.",
      "Die erhobenen Daten werden an die Server von Google gesendet, dort gespeichert und gemäß der Datenschutzerklärung von Google behandelt.",
      "Um die Datenerhebung abzulehnen, nutzen Sie das Browser-Add-on zur Deaktivierung von Google Analytics (https://tools.google.com/dlpage/gaoptout).",
      "Datenschutzerklärung von Google: https://policies.google.com/privacy",
    ]},
    { id: "s5", title: "5. Weitergabe von Informationen an Dritte", body: [
      "Diese Website gibt personenbezogene Informationen der Nutzer nicht an Dritte weiter, außer in den folgenden Fällen:",
      "● Wenn der Nutzer selbst seine Einwilligung gegeben hat",
      "● Wenn die Offenlegung gesetzlich erforderlich ist",
      "● Weitergabe an Dienstleister, die für die Bereitstellung des Dienstes erforderlich sind (Lieferunternehmen, Zahlungsdienste wie Stripe usw.). Diese Unternehmen dürfen die personenbezogenen Informationen dieser Website nicht für andere als die vorgesehenen Zwecke verwenden.",
      "Wichtigste derzeit von dieser Website genutzte Drittanbieter-Dienste:",
      "  · Supabase (Datenbank und Authentifizierung) / Vercel (Hosting) / Stripe (Zahlungen) / Google Analytics / Google Forms",
    ]},
    { id: "s6", title: "6. Sicherheit", body: [
      "Diese Website setzt angemessene technische und organisatorische Sicherheitsmaßnahmen ein, um unbefugten Zugriff, Verlust, Zerstörung, Veränderung und Weitergabe personenbezogener Informationen zu verhindern.",
      "· Alle Kommunikation ist durch HTTPS (TLS-Verschlüsselung) geschützt.",
      "· Die Authentifizierung wird von Supabase Auth verwaltet.",
      "· Zahlungsinformationen werden von Stripe verarbeitet und niemals in der Datenbank dieser Website gespeichert.",
      "Wir können jedoch die absolute Sicherheit der Informationsübertragung über das Internet nicht garantieren.",
    ]},
    { id: "s7", title: "7. Externe Links", body: [
      "Diese Website enthält Links zu externen Diensten wie Instagram, X (Twitter), YouTube, TikTok, Tumblr, Bluesky, note, Threads, LINE, GitHub und Suzuri.",
      "Diese Website ist nicht für den Umgang mit personenbezogenen Informationen bei diesen Diensten verantwortlich. Bitte prüfen Sie die Datenschutzerklärung jedes Dienstes.",
    ]},
    { id: "s8", title: "8. Privatsphäre von Minderjährigen", body: [
      "Diese Website erhebt nicht absichtlich personenbezogene Informationen von Kindern unter 13 Jahren. Wenn ein Kind unter 13 Jahren über das Kontaktformular personenbezogene Informationen sendet, löschen wir diese nach Prüfung umgehend.",
    ]},
    { id: "s9", title: "9. Rechte der Nutzer", body: [
      "Sie können die folgenden Rechte in Bezug auf die personenbezogenen Informationen ausüben, die Sie dieser Website bereitgestellt haben:",
      "● Antrag auf Offenlegung und Bestätigung",
      "● Antrag auf Korrektur, Ergänzung oder Löschung",
      "● Antrag auf Aussetzung der Nutzung oder Löschung",
      "Stellen Sie Ihren Antrag über das Kontaktformular der Website. Wir antworten nach Identitätsprüfung im gesetzlichen Rahmen.",
    ]},
    { id: "s10", title: "10. Kontakt", body: [
      "Bei Fragen zu dieser Richtlinie oder Anträgen auf Offenlegung, Korrektur oder Löschung personenbezogener Informationen kontaktieren Sie uns über das Kontaktformular der Website oder unter contact@meteora-cs.com.",
      "Sofern keine gesetzliche Pflicht entgegensteht, antworten wir nach Identitätsprüfung.",
    ]},
    { id: "s11", title: "11. Änderungen dieser Richtlinie", body: [
      "Diese Richtlinie kann bei Bedarf überarbeitet werden. Wichtige Änderungen werden auf dieser Seite bekannt gegeben.",
      "Die aktuellste Datenschutzerklärung wird immer auf dieser Seite veröffentlicht.",
    ]},
  ],
};

const it = {
  lang: "it" as const,
  title: "Informativa sulla privacy / Cookie",
  updated: "Ultimo aggiornamento: 17 luglio 2026",
  intro: "rt18_formula1 (di seguito “questo sito”) rispetta la privacy degli utenti e si impegna a trattare adeguatamente le informazioni personali. Questa informativa spiega come questo sito raccoglie, utilizza e gestisce le informazioni.",
  tocTitle: "Indice",
  switchLabel: "Italiano",
  backHome: "← Torna alla pagina principale",
  contact: "Contatti →",
  sections: [
    { id: "s1", title: "1. Informazioni raccolte", body: [
      "Questo sito può raccogliere le seguenti informazioni:",
      "● Registri di accesso (indirizzo IP, tipo di browser, pagine visitate, URL di riferimento e informazioni sul dispositivo): raccolti in forma anonimizzata tramite Google Analytics, senza informazioni che identificano le persone.",
      "● Moduli di contatto e di richiesta di commissione: nome, indirizzo e-mail e contenuto inviato tramite il modulo.",
      "● Quando usi lo shop: nome e indirizzo per la consegna, indirizzo e-mail e dettagli dell’ordine. Le informazioni di pagamento (come i numeri di carta di credito) sono elaborate in modo sicuro da Stripe e non vengono conservate sui server di questo sito.",
      "● Cookie e archiviazione locale: utilizzati, tra l’altro, per conservare le impostazioni della lingua, il contenuto del carrello e lo stato del consenso ai cookie.",
    ]},
    { id: "s2", title: "2. Finalità dell'utilizzo delle informazioni", body: [
      "Le informazioni raccolte sono utilizzate solo per le seguenti finalità:",
      "● Fornitura, miglioramento e personalizzazione dei servizi",
      "● Risposta a richieste e commissioni",
      "● Elaborazione degli ordini e organizzazione della consegna",
      "● Analisi del traffico del sito e miglioramento dei contenuti",
      "● Adempimento degli obblighi di legge",
    ]},
    { id: "s3", title: "3. Cookie", body: [
      "Questo sito utilizza cookie e archiviazione locale per le seguenti finalità:",
      "● Analisi degli accessi tramite Google Analytics (vedi sezione 4)",
      "● Conservazione delle impostazioni della lingua (giapponese / inglese / cinese semplificato / coreano / spagnolo / francese / tedesco / italiano)",
      "● Conservazione temporanea delle informazioni del carrello",
      "● Gestione della visualizzazione del banner di consenso ai cookie",
      "Se nel banner di consenso ai cookie mostrato alla prima visita scegli “Rifiuta”, non verranno impostati cookie di analisi. Puoi anche disattivare i cookie nelle impostazioni del browser, ma alcune funzioni potrebbero non funzionare correttamente.",
    ]},
    { id: "s4", title: "4. Google Analytics", body: [
      "Questo sito utilizza Google Analytics, fornito da Google LLC. Google Analytics usa i cookie per raccogliere dati di accesso, ma non raccoglie informazioni che identificano le persone.",
      "I dati raccolti vengono inviati ai server di Google, vi sono conservati e trattati secondo l'informativa sulla privacy di Google.",
      "Per rifiutare la raccolta dei dati, usa il componente aggiuntivo del browser per la disattivazione di Google Analytics (https://tools.google.com/dlpage/gaoptout).",
      "Informativa sulla privacy di Google: https://policies.google.com/privacy",
    ]},
    { id: "s5", title: "5. Condivisione delle informazioni con terzi", body: [
      "Questo sito non condivide le informazioni personali degli utenti con terzi, salvo nei seguenti casi:",
      "● Quando l'utente stesso ha dato il proprio consenso",
      "● Quando la divulgazione è richiesta dalla legge",
      "● Condivisione con fornitori di servizi necessari per la fornitura del servizio (aziende di consegna, servizi di pagamento come Stripe, ecc.). Queste aziende non possono utilizzare le informazioni personali di questo sito per finalità diverse da quelle previste.",
      "Principali servizi di terze parti attualmente utilizzati da questo sito:",
      "  · Supabase (database e autenticazione) / Vercel (hosting) / Stripe (pagamenti) / Google Analytics / Google Forms",
    ]},
    { id: "s6", title: "6. Sicurezza", body: [
      "Questo sito adotta misure di sicurezza tecniche e organizzative adeguate per prevenire accessi non autorizzati, perdita, distruzione, alterazione e divulgazione delle informazioni personali.",
      "· Tutte le comunicazioni sono protette da HTTPS (crittografia TLS).",
      "· L'autenticazione è gestita da Supabase Auth.",
      "· Le informazioni di pagamento sono elaborate da Stripe e non vengono mai conservate nel database di questo sito.",
      "Non possiamo tuttavia garantire la sicurezza assoluta della trasmissione delle informazioni via Internet.",
    ]},
    { id: "s7", title: "7. Link esterni", body: [
      "Questo sito contiene link a servizi esterni come Instagram, X (Twitter), YouTube, TikTok, Tumblr, Bluesky, note, Threads, LINE, GitHub e Suzuri.",
      "Questo sito non è responsabile del trattamento delle informazioni personali presso tali servizi. Consulta l'informativa sulla privacy di ciascun servizio.",
    ]},
    { id: "s8", title: "8. Privacy dei minori", body: [
      "Questo sito non raccoglie intenzionalmente informazioni personali di bambini sotto i 13 anni. Se un bambino sotto i 13 anni invia informazioni personali tramite il modulo di contatto, le elimineremo prontamente dopo la verifica.",
    ]},
    { id: "s9", title: "9. Diritti degli utenti", body: [
      "Puoi esercitare i seguenti diritti riguardo alle informazioni personali che hai fornito a questo sito:",
      "● Richiesta di divulgazione e conferma",
      "● Richiesta di correzione, integrazione o cancellazione",
      "● Richiesta di sospensione dell'utilizzo o cancellazione",
      "Invia la tua richiesta tramite il modulo di contatto del sito. Risponderemo dopo la verifica dell'identità, nei limiti previsti dalla legge.",
    ]},
    { id: "s10", title: "10. Contatti", body: [
      "Per domande su questa informativa o richieste di divulgazione, correzione o cancellazione delle informazioni personali, contattaci tramite il modulo di contatto del sito o all'indirizzo contact@meteora-cs.com.",
      "Salvo obblighi di legge contrari, risponderemo dopo la verifica dell'identità.",
    ]},
    { id: "s11", title: "11. Modifiche a questa informativa", body: [
      "Questa informativa può essere rivista se necessario. Le modifiche importanti saranno annunciate su questa pagina.",
      "L'informativa sulla privacy più recente sarà sempre pubblicata su questa pagina.",
    ]},
  ],
};

const pt = {
  lang: "pt" as const,
  title: "Política de privacidade / Cookies",
  updated: "Última atualização: 17 de julho de 2026",
  intro: "rt18_formula1 (doravante “este site”) respeita a privacidade dos usuários e se compromete a tratar as informações pessoais de forma adequada. Esta política explica como este site coleta, usa e gerencia as informações.",
  tocTitle: "Índice",
  switchLabel: "Português",
  backHome: "← Voltar à página inicial",
  contact: "Contato →",
  sections: [
    { id: "s1", title: "1. Informações coletadas", body: [
      "Este site pode coletar as seguintes informações:",
      "● Registros de acesso (endereço IP, tipo de navegador, páginas visitadas, URL de referência e informações do dispositivo): coletados de forma anonimizada pelo Google Analytics, sem informações que identifiquem pessoas.",
      "● Formulários de contato e de pedido de encomenda: nome, e-mail e conteúdo enviado pelo formulário.",
      "● Ao usar a loja: nome e endereço para entrega, e-mail e detalhes do pedido. As informações de pagamento (como números de cartão de crédito) são processadas com segurança pela Stripe e não são armazenadas nos servidores deste site.",
      "● Cookies e armazenamento local: usados, entre outras coisas, para guardar as configurações de idioma, o conteúdo do carrinho e o estado do consentimento de cookies.",
    ]},
    { id: "s2", title: "2. Finalidade do uso das informações", body: [
      "As informações coletadas são usadas apenas para as seguintes finalidades:",
      "● Fornecimento, melhoria e personalização dos serviços",
      "● Resposta a dúvidas e encomendas",
      "● Processamento de pedidos e organização da entrega",
      "● Análise do tráfego do site e melhoria do conteúdo",
      "● Cumprimento de obrigações legais",
    ]},
    { id: "s3", title: "3. Cookies", body: [
      "Este site usa cookies e armazenamento local para as seguintes finalidades:",
      "● Análise de acessos pelo Google Analytics (veja a seção 4)",
      "● Armazenamento das configurações de idioma (japonês / inglês / chinês simplificado / coreano / espanhol / francês / alemão / italiano / português)",
      "● Armazenamento temporário das informações do carrinho",
      "● Gerenciamento da exibição do banner de consentimento de cookies",
      "Se você escolher “Recusar” no banner de consentimento de cookies exibido na primeira visita, nenhum cookie de análise será definido. Você também pode desativar os cookies nas configurações do navegador, mas algumas funções podem não funcionar corretamente.",
    ]},
    { id: "s4", title: "4. Google Analytics", body: [
      "Este site usa o Google Analytics, fornecido pela Google LLC. O Google Analytics usa cookies para coletar dados de acesso, mas não coleta informações que identifiquem pessoas.",
      "Os dados coletados são enviados aos servidores do Google, onde são armazenados e tratados de acordo com a política de privacidade do Google.",
      "Para recusar a coleta de dados, use o complemento do navegador para desativação do Google Analytics (https://tools.google.com/dlpage/gaoptout).",
      "Política de privacidade do Google: https://policies.google.com/privacy",
    ]},
    { id: "s5", title: "5. Compartilhamento de informações com terceiros", body: [
      "Este site não compartilha as informações pessoais dos usuários com terceiros, exceto nos seguintes casos:",
      "● Quando o próprio usuário deu o seu consentimento",
      "● Quando a divulgação é exigida por lei",
      "● Compartilhamento com prestadores de serviços necessários para o fornecimento do serviço (empresas de entrega, serviços de pagamento como a Stripe, etc.). Essas empresas não podem usar as informações pessoais deste site para finalidades diferentes das previstas.",
      "Principais serviços de terceiros atualmente usados por este site:",
      "  · Supabase (banco de dados e autenticação) / Vercel (hospedagem) / Stripe (pagamentos) / Google Analytics / Google Forms",
    ]},
    { id: "s6", title: "6. Segurança", body: [
      "Este site adota medidas de segurança técnicas e organizacionais adequadas para prevenir acesso não autorizado, perda, destruição, alteração e divulgação de informações pessoais.",
      "· Todas as comunicações são protegidas por HTTPS (criptografia TLS).",
      "· A autenticação é gerenciada pelo Supabase Auth.",
      "· As informações de pagamento são processadas pela Stripe e nunca são armazenadas no banco de dados deste site.",
      "No entanto, não podemos garantir a segurança absoluta da transmissão de informações pela Internet.",
    ]},
    { id: "s7", title: "7. Links externos", body: [
      "Este site contém links para serviços externos como Instagram, X (Twitter), YouTube, TikTok, Tumblr, Bluesky, note, Threads, LINE, GitHub e Suzuri.",
      "Este site não é responsável pelo tratamento de informações pessoais nesses serviços. Consulte a política de privacidade de cada serviço.",
    ]},
    { id: "s8", title: "8. Privacidade de menores", body: [
      "Este site não coleta intencionalmente informações pessoais de crianças menores de 13 anos. Se uma criança menor de 13 anos enviar informações pessoais pelo formulário de contato, nós as excluiremos prontamente após a verificação.",
    ]},
    { id: "s9", title: "9. Direitos dos usuários", body: [
      "Você pode exercer os seguintes direitos em relação às informações pessoais que forneceu a este site:",
      "● Solicitação de divulgação e confirmação",
      "● Solicitação de correção, complementação ou exclusão",
      "● Solicitação de suspensão do uso ou exclusão",
      "Envie a sua solicitação pelo formulário de contato do site. Responderemos após a verificação de identidade, dentro dos limites previstos em lei.",
    ]},
    { id: "s10", title: "10. Contato", body: [
      "Para perguntas sobre esta política ou solicitações de divulgação, correção ou exclusão de informações pessoais, entre em contato conosco pelo formulário de contato do site ou pelo e-mail contact@meteora-cs.com.",
      "Salvo obrigações legais em contrário, responderemos após a verificação de identidade.",
    ]},
    { id: "s11", title: "11. Alterações a esta política", body: [
      "Esta política pode ser revisada quando necessário. Alterações importantes serão anunciadas nesta página.",
      "A política de privacidade mais recente estará sempre publicada nesta página.",
    ]},
  ],
};

const nl = {
  lang: "nl" as const,
  title: "Privacybeleid / Cookiebeleid",
  updated: "Laatst bijgewerkt: 17 juli 2026",
  intro: "rt18_formula1 (hierna “deze website”) respecteert de privacy van gebruikers en zet zich in voor een zorgvuldige omgang met persoonsgegevens. Dit beleid legt uit hoe deze website informatie verzamelt, gebruikt en beheert.",
  tocTitle: "Inhoudsopgave",
  switchLabel: "Nederlands",
  backHome: "← Terug naar home",
  contact: "Contact →",
  sections: [
    { id: "s1", title: "1. Verzamelde informatie", body: [
      "Deze website kan de volgende informatie verzamelen:",
      "● Toegangslogboeken (IP-adres, browsertype, bezochte pagina's, verwijzende URL en apparaatinformatie): geanonimiseerd verzameld door Google Analytics, zonder informatie die personen identificeert.",
      "● Contact- en opdrachtformulieren: naam, e-mailadres en de inhoud die via het formulier is verzonden.",
      "● Bij gebruik van de winkel: naam en adres voor levering, e-mailadres en bestelgegevens. Betalingsinformatie (zoals creditcardnummers) wordt veilig verwerkt door Stripe en niet opgeslagen op de servers van deze website.",
      "● Cookies en lokale opslag: onder meer gebruikt om taalinstellingen, inhoud van de winkelwagen en de status van cookietoestemming te bewaren.",
    ]},
    { id: "s2", title: "2. Doel van het gebruik van informatie", body: [
      "De verzamelde informatie wordt alleen voor de volgende doeleinden gebruikt:",
      "● Levering, verbetering en personalisatie van diensten",
      "● Beantwoorden van vragen en opdrachten",
      "● Verwerking van bestellingen en organisatie van levering",
      "● Analyse van websiteverkeer en verbetering van inhoud",
      "● Nakoming van wettelijke verplichtingen",
    ]},
    { id: "s3", title: "3. Cookies", body: [
      "Deze website gebruikt cookies en lokale opslag voor de volgende doeleinden:",
      "● Toegangsanalyse door Google Analytics (zie sectie 4)",
      "● Bewaren van taalinstellingen (Japans / Engels / vereenvoudigd Chinees / Koreaans / Spaans / Frans / Duits / Italiaans / Portugees / Nederlands)",
      "● Tijdelijke opslag van winkelwageninformatie",
      "● Beheer van de weergave van de cookietoestemmingsbanner",
      "Als je “Weigeren” kiest in de cookietoestemmingsbanner die bij het eerste bezoek wordt getoond, worden er geen analytische cookies geplaatst. Je kunt cookies ook uitschakelen in je browserinstellingen, maar sommige functies werken dan mogelijk niet correct.",
    ]},
    { id: "s4", title: "4. Google Analytics", body: [
      "Deze website gebruikt Google Analytics, aangeboden door Google LLC. Google Analytics gebruikt cookies om toegangsgegevens te verzamelen, maar verzamelt geen informatie die personen identificeert.",
      "De verzamelde gegevens worden naar de servers van Google gestuurd, waar ze worden opgeslagen en behandeld volgens het privacybeleid van Google.",
      "Gebruik de browseradd-on voor het uitschakelen van Google Analytics (https://tools.google.com/dlpage/gaoptout) om gegevensverzameling te weigeren.",
      "Privacybeleid van Google: https://policies.google.com/privacy",
    ]},
    { id: "s5", title: "5. Delen van informatie met derden", body: [
      "Deze website deelt persoonsgegevens van gebruikers niet met derden, behalve in de volgende gevallen:",
      "● Wanneer de gebruiker zelf toestemming heeft gegeven",
      "● Wanneer openbaarmaking wettelijk vereist is",
      "● Delen met dienstverleners die nodig zijn voor het leveren van de dienst (bezorgbedrijven, betaaldiensten zoals Stripe, enz.). Deze bedrijven mogen de persoonsgegevens van deze website niet voor andere doeleinden gebruiken dan voorzien.",
      "Belangrijkste diensten van derden die deze website momenteel gebruikt:",
      "  · Supabase (database en authenticatie) / Vercel (hosting) / Stripe (betalingen) / Google Analytics / Google Forms",
    ]},
    { id: "s6", title: "6. Beveiliging", body: [
      "Deze website neemt passende technische en organisatorische beveiligingsmaatregelen om ongeautoriseerde toegang, verlies, vernietiging, wijziging en openbaarmaking van persoonsgegevens te voorkomen.",
      "· Alle communicatie wordt beschermd door HTTPS (TLS-versleuteling).",
      "· Authenticatie wordt beheerd door Supabase Auth.",
      "· Betalingsinformatie wordt verwerkt door Stripe en nooit opgeslagen in de database van deze website.",
      "We kunnen de absolute veiligheid van informatieoverdracht via internet echter niet garanderen.",
    ]},
    { id: "s7", title: "7. Externe links", body: [
      "Deze website bevat links naar externe diensten zoals Instagram, X (Twitter), YouTube, TikTok, Tumblr, Bluesky, note, Threads, LINE, GitHub en Suzuri.",
      "Deze website is niet verantwoordelijk voor de omgang met persoonsgegevens bij die diensten. Raadpleeg het privacybeleid van elke dienst.",
    ]},
    { id: "s8", title: "8. Privacy van minderjarigen", body: [
      "Deze website verzamelt niet bewust persoonsgegevens van kinderen jonger dan 13 jaar. Als een kind jonger dan 13 jaar persoonsgegevens verzendt via het contactformulier, verwijderen we deze onmiddellijk na verificatie.",
    ]},
    { id: "s9", title: "9. Rechten van gebruikers", body: [
      "Je kunt de volgende rechten uitoefenen met betrekking tot de persoonsgegevens die je aan deze website hebt verstrekt:",
      "● Verzoek tot openbaarmaking en bevestiging",
      "● Verzoek tot correctie, aanvulling of verwijdering",
      "● Verzoek tot stopzetting van gebruik of verwijdering",
      "Stuur je verzoek via het contactformulier van de website. We reageren na identiteitsverificatie, binnen de grenzen van de wet.",
    ]},
    { id: "s10", title: "10. Contact", body: [
      "Neem voor vragen over dit beleid of verzoeken tot openbaarmaking, correctie of verwijdering van persoonsgegevens contact met ons op via het contactformulier van de website of per e-mail op contact@meteora-cs.com.",
      "Tenzij wettelijke verplichtingen anders bepalen, reageren we na identiteitsverificatie.",
    ]},
    { id: "s11", title: "11. Wijzigingen in dit beleid", body: [
      "Dit beleid kan indien nodig worden herzien. Belangrijke wijzigingen worden op deze pagina aangekondigd.",
      "Het meest recente privacybeleid wordt altijd op deze pagina gepubliceerd.",
    ]},
  ],
};

const ar = {
  lang: "ar" as const,
  title: "سياسة الخصوصية / سياسة ملفات تعريف الارتباط",
  updated: "آخر تحديث: 17 يوليو 2026",
  intro: "يحترم rt18_formula1 (يُشار إليه فيما يلي بـ «هذا الموقع») خصوصية المستخدمين ويلتزم بالتعامل السليم مع المعلومات الشخصية. تشرح هذه السياسة كيفية جمع هذا الموقع للمعلومات واستخدامها وإدارتها.",
  tocTitle: "جدول المحتويات",
  switchLabel: "العربية",
  backHome: "العودة إلى الرئيسية →",
  contact: "تواصل ←",
  sections: [
    { id: "s1", title: "1. المعلومات التي نجمعها", body: [
      "قد يجمع هذا الموقع المعلومات التالية:",
      "● سجلات الوصول (عنوان IP ونوع المتصفح والصفحات التي تمت زيارتها وعنوان URL المُحيل ومعلومات الجهاز): تُجمع بشكل مجهول عبر Google Analytics ولا تتضمن معلومات تحدد هوية الأفراد.",
      "● نماذج التواصل / الطلبات: الاسم والبريد الإلكتروني ومحتوى النموذج المُدخل.",
      "● عند استخدام المتجر: اسم مستلم الشحن وعنوانه وبريده الإلكتروني وتفاصيل الطلب. وتُعالج معلومات الدفع (مثل رقم بطاقة الائتمان) بأمان عبر Stripe ولا تُحفظ على خادم هذا الموقع.",
      "● ملفات تعريف الارتباط والتخزين المحلي: تُستخدم لحفظ إعدادات اللغة ومحتويات سلة التسوق وحالة الموافقة على ملفات تعريف الارتباط وغيرها.",
    ]},
    { id: "s2", title: "2. الغرض من استخدام المعلومات", body: [
      "تُستخدم المعلومات المجموعة للأغراض التالية فقط:",
      "● تقديم الخدمات وتحسينها وتخصيصها",
      "● الرد على الاستفسارات والطلبات",
      "● معالجة طلبات المنتجات وترتيب الشحن",
      "● تحليل حركة زيارات الموقع وتحسين المحتوى",
      "● الوفاء بالالتزامات القانونية",
    ]},
    { id: "s3", title: "3. ملفات تعريف الارتباط", body: [
      "يستخدم هذا الموقع ملفات تعريف الارتباط والتخزين المحلي للأغراض التالية:",
      "● تحليل الوصول عبر Google Analytics (راجع القسم 4 لمزيد من التفاصيل)",
      "● حفظ إعدادات اللغة (اليابانية / الإنجليزية / الصينية المبسطة / الكورية / الإسبانية / الفرنسية / الألمانية / الإيطالية / البرتغالية / الهولندية / العربية)",
      "● الحفظ المؤقت لمعلومات سلة التسوق",
      "● إدارة عرض شريط الموافقة على ملفات تعريف الارتباط",
      "إذا اخترت «الرفض» في شريط الموافقة عند أول زيارة، فلن تُضبط ملفات تعريف الارتباط التحليلية. ويمكنك أيضًا تعطيل ملفات تعريف الارتباط من إعدادات المتصفح، لكن بعض الوظائف قد لا تعمل بشكل صحيح.",
    ]},
    { id: "s4", title: "4. Google Analytics", body: [
      "يستخدم هذا الموقع Google Analytics المقدم من Google LLC. ويجمع Google Analytics بيانات الوصول باستخدام ملفات تعريف الارتباط، لكنه لا يجمع معلومات تحدد هوية الأفراد.",
      "تُرسل البيانات المجموعة إلى خوادم Google وتُحفظ لديها وتُعامل وفق سياسة خصوصية Google.",
      "لرفض جمع البيانات، استخدم إضافة إلغاء الاشتراك في Google Analytics للمتصفح (https://tools.google.com/dlpage/gaoptout).",
      "سياسة خصوصية Google: https://policies.google.com/privacy",
    ]},
    { id: "s5", title: "5. تقديم المعلومات لأطراف ثالثة", body: [
      "لا يقدم هذا الموقع المعلومات الشخصية للمستخدمين لأطراف ثالثة إلا في الحالات التالية:",
      "● عند الحصول على موافقة المستخدم نفسه",
      "● عند الحاجة إلى الإفصاح بموجب القانون",
      "● التقديم لجهات متعاقدة لازمة لتقديم الخدمة (شركات الشحن وخدمات الدفع مثل Stripe). ولا يجوز لهذه الجهات استخدام المعلومات الشخصية لهذا الموقع لأغراض أخرى.",
      "الخدمات الخارجية الرئيسية التي يستخدمها هذا الموقع حاليًا:",
      "  ・Supabase (قاعدة البيانات والمصادقة) / Vercel (الاستضافة) / Stripe (الدفع) / Google Analytics / Google Forms",
    ]},
    { id: "s6", title: "6. الأمان", body: [
      "يتخذ هذا الموقع تدابير أمنية تقنية وتنظيمية مناسبة لمنع الوصول غير المصرح به إلى المعلومات الشخصية وفقدانها وتدميرها وتعديلها وتسربها.",
      "・جميع الاتصالات محمية عبر HTTPS (تشفير TLS).",
      "・تُدار وظيفة المصادقة عبر Supabase Auth.",
      "・تُعالج معلومات الدفع عبر Stripe ولا تُحفظ إطلاقًا في قاعدة بيانات هذا الموقع.",
      "ومع ذلك، لا يمكننا ضمان الأمان الكامل عبر الإنترنت.",
    ]},
    { id: "s7", title: "7. الروابط الخارجية", body: [
      "يرتبط هذا الموقع بخدمات خارجية مثل Instagram وX (Twitter) وYouTube وTikTok وTumblr وBluesky وnote وThreads وLINE وGitHub وSuzuri.",
      "لسنا مسؤولين عن ممارسات الخصوصية في تلك الخدمات. يرجى مراجعة سياسة خصوصية كل خدمة.",
    ]},
    { id: "s8", title: "8. خصوصية الأطفال", body: [
      "لا نجمع عن علم معلومات شخصية من الأطفال دون سن 13 عامًا. وإذا علمنا أن طفلًا دون 13 عامًا أرسل معلومات عبر نماذجنا، فسنحذفها على الفور.",
    ]},
    { id: "s9", title: "9. حقوقك", body: [
      "يمكنك طلب ما يلي بشأن معلوماتك الشخصية:",
      "● الوصول والتأكيد",
      "● التصحيح أو الإضافة أو الحذف",
      "● إيقاف الاستخدام أو المحو",
      "تواصل معنا عبر نموذج التواصل. وسنرد بعد التحقق من هويتك.",
    ]},
    { id: "s10", title: "10. التواصل", body: [
      "للأسئلة أو الطلبات المتعلقة بمعلوماتك الشخصية، يرجى استخدام نموذج التواصل في الموقع أو مراسلتنا على contact@meteora-cs.com.",
      "سنرد بعد التحقق من هويتك، إلا في الحالات التي يقتضيها القانون.",
    ]},
    { id: "s11", title: "11. تغييرات هذه السياسة", body: [
      "قد تُراجع هذه السياسة عند الحاجة. وستُعلن التغييرات المهمة في هذه الصفحة.",
      "تُنشر أحدث سياسة خصوصية دائمًا في هذه الصفحة.",
    ]},
  ],
};

const ru = {
  lang: "ru" as const,
  title: "Политика конфиденциальности и политика использования cookie",
  updated: "Последнее обновление: 17 июля 2026 г.",
  intro: "rt18_formula1 («Сайт») стремится защищать вашу конфиденциальность. Эта политика объясняет, как мы собираем, используем и управляем информацией при использовании вами этого Сайта.",
  tocTitle: "Содержание",
  switchLabel: "Русский",
  backHome: "← На главную",
  contact: "Контакт →",
  sections: [
    { id: "s1", title: "1. Информация, которую мы собираем", body: [
      "Мы можем собирать следующую информацию:",
      "● Журналы доступа (IP-адрес, тип браузера, посещённые страницы, URL источника перехода, сведения об устройстве): собираются анонимно через Google Analytics.",
      "● Формы обратной связи и запросов: имя, адрес электронной почты и отправленное вами содержимое.",
      "● Покупки в магазине: имя получателя, адрес доставки, адрес электронной почты и детали заказа. Платёжная информация обрабатывается Stripe и никогда не хранится на наших серверах.",
      "● Файлы cookie и локальное хранилище: используются для хранения языковых предпочтений, содержимого корзины и состояния согласия на cookie.",
    ]},
    { id: "s2", title: "2. Как мы используем вашу информацию", body: [
      "Собранная информация используется исключительно для:",
      "● Предоставления, поддержки и улучшения сервисов",
      "● Ответов на обращения и запросы",
      "● Обработки заказов и организации доставки",
      "● Анализа трафика сайта и улучшения контента",
      "● Соблюдения юридических обязательств",
    ]},
    { id: "s3", title: "3. Файлы cookie", body: [
      "Мы используем файлы cookie и локальное хранилище для:",
      "● Google Analytics для анализа посещений (см. раздел 4)",
      "● Сохранения языковых предпочтений (японский / английский и другие языки)",
      "● Временного хранения содержимого корзины",
      "● Управления баннером согласия на cookie",
      "Если вы отклоните согласие в баннере cookie, аналитические cookie не будут устанавливаться. Вы также можете отключить cookie в настройках браузера, однако некоторые функции могут работать некорректно.",
    ]},
    { id: "s4", title: "4. Google Analytics", body: [
      "Этот Сайт использует Google Analytics от Google LLC. Сервис собирает данные анонимно через файлы cookie и не идентифицирует отдельных лиц.",
      "Данные отправляются на серверы Google и обрабатываются в соответствии с Политикой конфиденциальности Google.",
      "Чтобы отказаться: https://tools.google.com/dlpage/gaoptout",
      "Политика конфиденциальности Google: https://policies.google.com/privacy",
    ]},
    { id: "s5", title: "5. Передача третьим лицам", body: [
      "Мы не передаём вашу персональную информацию, за исключением случаев:",
      "● С вашего явного согласия",
      "● Когда это требуется по закону",
      "● Поставщикам услуг, необходимым для работы Сайта (службы доставки, Stripe и т. д.).",
      "Основные сторонние сервисы: Supabase (база данных и аутентификация) / Vercel (хостинг) / Stripe (платежи) / Google Analytics / Google Forms",
    ]},
    { id: "s6", title: "6. Безопасность", body: [
      "Мы применяем надлежащие меры безопасности для защиты персональной информации.",
      "· Все коммуникации используют HTTPS (шифрование TLS).",
      "· Аутентификация управляется Supabase Auth.",
      "· Платёжная информация обрабатывается Stripe и никогда не хранится в нашей базе данных.",
      "Однако мы не можем гарантировать полную безопасность в интернете.",
    ]},
    { id: "s7", title: "7. Внешние ссылки", body: [
      "Этот Сайт содержит ссылки на Instagram, X (Twitter), YouTube, TikTok, Tumblr, Bluesky, note, Threads, LINE, GitHub и Suzuri.",
      "Мы не несём ответственности за их практику конфиденциальности. Пожалуйста, ознакомьтесь с политикой конфиденциальности каждого сервиса.",
    ]},
    { id: "s8", title: "8. Конфиденциальность детей", body: [
      "Мы сознательно не собираем персональную информацию детей младше 13 лет. Если нам станет известно, что ребёнок младше 13 лет отправил информацию через наши формы, мы незамедлительно её удалим.",
    ]},
    { id: "s9", title: "9. Ваши права", body: [
      "Вы можете запросить:",
      "● Доступ и подтверждение",
      "● Исправление, дополнение или удаление",
      "● Приостановку использования или стирание",
      "Свяжитесь с нами через форму обратной связи. Мы ответим после проверки вашей личности.",
    ]},
    { id: "s10", title: "10. Контакт", body: [
      "По вопросам или запросам о вашей персональной информации используйте форму обратной связи на Сайте или напишите на contact@meteora-cs.com.",
      "Мы ответим после проверки вашей личности, за исключением случаев, предусмотренных законом.",
    ]},
    { id: "s11", title: "11. Изменения этой политики", body: [
      "Эта политика может пересматриваться по мере необходимости. О значительных изменениях будет объявлено на этой странице.",
      "Самая актуальная версия всегда доступна на этой странице.",
    ]},
  ],
};

const tr = {
  lang: "tr" as const,
  title: "Gizlilik Politikası / Çerez Politikası",
  updated: "Son güncelleme: 17 Temmuz 2026",
  intro: "rt18_formula1 (\"Site\"), gizliliğinizi korumayı taahhüt eder. Bu politika, bu Siteyi kullandığınızda bilgileri nasıl topladığımızı, kullandığımızı ve yönettiğimizi açıklar.",
  tocTitle: "İçindekiler",
  switchLabel: "Türkçe",
  backHome: "← Ana sayfaya dön",
  contact: "İletişim →",
  sections: [
    { id: "s1", title: "1. Topladığımız bilgiler", body: [
      "Aşağıdaki bilgileri toplayabiliriz:",
      "● Erişim günlükleri (IP adresi, tarayıcı türü, ziyaret edilen sayfalar, yönlendiren URL, cihaz bilgileri): Google Analytics aracılığıyla anonim olarak toplanır.",
      "● İletişim ve talep formları: ad, e-posta adresi ve gönderdiğiniz içerik.",
      "● Mağaza satın alımları: alıcı adı, teslimat adresi, e-posta adresi ve sipariş ayrıntıları. Ödeme bilgileri Stripe tarafından işlenir ve sunucularımızda asla saklanmaz.",
      "● Çerezler ve yerel depolama: dil tercihlerini, sepet içeriğini ve çerez onay durumunu saklamak için kullanılır.",
    ]},
    { id: "s2", title: "2. Bilgilerinizi nasıl kullanıyoruz", body: [
      "Toplanan bilgiler yalnızca şu amaçlarla kullanılır:",
      "● Hizmetlerin sunulması, sürdürülmesi ve iyileştirilmesi",
      "● Başvurulara ve taleplere yanıt verilmesi",
      "● Siparişlerin işlenmesi ve teslimatın düzenlenmesi",
      "● Site trafiğinin analiz edilmesi ve içeriğin iyileştirilmesi",
      "● Yasal yükümlülüklere uyulması",
    ]},
    { id: "s3", title: "3. Çerezler", body: [
      "Şu amaçlarla çerezler ve yerel depolama kullanıyoruz:",
      "● Ziyaret analizi için Google Analytics (bkz. bölüm 4)",
      "● Dil tercihlerinin saklanması (Japonca / İngilizce ve diğer diller)",
      "● Sepet içeriğinin geçici olarak saklanması",
      "● Çerez onay bannerının yönetilmesi",
      "Çerez bannerında onayı reddederseniz analitik çerezler ayarlanmaz. Tarayıcı ayarlarınızdan çerezleri devre dışı da bırakabilirsiniz; ancak bazı işlevler düzgün çalışmayabilir.",
    ]},
    { id: "s4", title: "4. Google Analytics", body: [
      "Bu Site, Google LLC tarafından sunulan Google Analytics'i kullanır. Hizmet, çerezler aracılığıyla verileri anonim olarak toplar ve bireyleri tanımlamaz.",
      "Veriler Google sunucularına gönderilir ve Google Gizlilik Politikasına uygun olarak işlenir.",
      "Vazgeçmek için: https://tools.google.com/dlpage/gaoptout",
      "Google Gizlilik Politikası: https://policies.google.com/privacy",
    ]},
    { id: "s5", title: "5. Üçüncü kişilerle paylaşım", body: [
      "Kişisel bilgilerinizi şu durumlar dışında paylaşmayız:",
      "● Açık onayınızla",
      "● Yasanın gerektirdiği durumlarda",
      "● Sitenin çalışması için gerekli hizmet sağlayıcılarla (teslimat şirketleri, Stripe vb.).",
      "Başlıca üçüncü taraf hizmetler: Supabase (veritabanı ve kimlik doğrulama) / Vercel (barındırma) / Stripe (ödemeler) / Google Analytics / Google Forms",
    ]},
    { id: "s6", title: "6. Güvenlik", body: [
      "Kişisel bilgileri korumak için uygun güvenlik önlemleri uyguluyoruz.",
      "· Tüm iletişim HTTPS (TLS şifrelemesi) kullanır.",
      "· Kimlik doğrulama Supabase Auth tarafından yönetilir.",
      "· Ödeme bilgileri Stripe tarafından işlenir ve veritabanımızda asla saklanmaz.",
      "Ancak internette tam güvenliği garanti edemeyiz.",
    ]},
    { id: "s7", title: "7. Dış bağlantılar", body: [
      "Bu Site; Instagram, X (Twitter), YouTube, TikTok, Tumblr, Bluesky, note, Threads, LINE, GitHub ve Suzuri'ye bağlantılar içerir.",
      "Onların gizlilik uygulamalarından sorumlu değiliz. Lütfen her hizmetin gizlilik politikasını inceleyin.",
    ]},
    { id: "s8", title: "8. Çocukların gizliliği", body: [
      "13 yaşın altındaki çocuklardan bilerek kişisel bilgi toplamıyoruz. 13 yaşın altındaki bir çocuğun formlarımız aracılığıyla bilgi gönderdiğini öğrenirsek, bunu derhal sileriz.",
    ]},
    { id: "s9", title: "9. Haklarınız", body: [
      "Şunları talep edebilirsiniz:",
      "● Erişim ve onay",
      "● Düzeltme, ekleme veya silme",
      "● Kullanımın durdurulması veya silinmesi",
      "İletişim formu aracılığıyla bize ulaşın. Kimliğinizi doğruladıktan sonra yanıt vereceğiz.",
    ]},
    { id: "s10", title: "10. İletişim", body: [
      "Sorularınız veya kişisel bilgilerinizle ilgili talepleriniz için Sitedeki iletişim formunu kullanın ya da contact@meteora-cs.com adresine yazın.",
      "Yasanın öngördüğü durumlar dışında, kimliğinizi doğruladıktan sonra yanıt vereceğiz.",
    ]},
    { id: "s11", title: "11. Bu politikadaki değişiklikler", body: [
      "Bu politika gerektiğinde gözden geçirilebilir. Önemli değişiklikler bu sayfada duyurulur.",
      "En güncel sürüm her zaman bu sayfada bulunur.",
    ]},
  ],
};

const pl = {
  lang: "pl" as const,
  title: "Polityka prywatności i polityka plików cookie",
  updated: "Ostatnia aktualizacja: 17 lipca 2026 r.",
  intro: "rt18_formula1 („Strona”) dba o ochronę Twojej prywatności. Niniejsza polityka wyjaśnia, jak zbieramy, wykorzystujemy i zarządzamy informacjami podczas korzystania z tej Strony.",
  tocTitle: "Spis treści",
  switchLabel: "Polski",
  backHome: "← Powrót do strony głównej",
  contact: "Kontakt →",
  sections: [
    { id: "s1", title: "1. Informacje, które zbieramy", body: [
      "Możemy zbierać następujące informacje:",
      "● Dzienniki dostępu (adres IP, typ przeglądarki, odwiedzane strony, adres URL strony odsyłającej, informacje o urządzeniu): zbierane anonimowo za pośrednictwem Google Analytics.",
      "● Formularze kontaktowe / zamówień: imię i nazwisko, adres e-mail oraz treść, którą przesyłasz.",
      "● Zakupy w sklepie: imię i nazwisko odbiorcy, adres, adres e-mail i szczegóły zamówienia. Informacje o płatności są przetwarzane przez Stripe i nigdy nie są przechowywane na naszych serwerach.",
      "● Pliki cookie i pamięć lokalna: służą do przechowywania preferencji językowych, zawartości koszyka i stanu zgody na pliki cookie.",
    ]},
    { id: "s2", title: "2. Jak wykorzystujemy Twoje informacje", body: [
      "Zebrane informacje są wykorzystywane wyłącznie do:",
      "● Świadczenia, utrzymywania i ulepszania usług",
      "● Odpowiadania na zapytania i zamówienia",
      "● Realizacji zamówień i organizowania dostawy",
      "● Analizowania ruchu na stronie i ulepszania treści",
      "● Wywiązywania się z obowiązków prawnych",
    ]},
    { id: "s3", title: "3. Pliki cookie", body: [
      "Używamy plików cookie i pamięci lokalnej do:",
      "● Google Analytics do analizy dostępu (zob. sekcja 4)",
      "● Zapisywania preferencji językowych (japoński / angielski)",
      "● Tymczasowego przechowywania zawartości koszyka",
      "● Zarządzania banerem zgody na pliki cookie",
      "Jeśli odmówisz w banerze zgody na pliki cookie, analityczne pliki cookie nie zostaną ustawione. Możesz także wyłączyć pliki cookie w ustawieniach przeglądarki, choć niektóre funkcje mogą nie działać prawidłowo.",
    ]},
    { id: "s4", title: "4. Google Analytics", body: [
      "Ta Strona korzysta z Google Analytics firmy Google LLC. Usługa zbiera dane anonimowo za pośrednictwem plików cookie i nie identyfikuje osób.",
      "Dane są wysyłane na serwery Google i przetwarzane zgodnie z Polityką prywatności Google.",
      "Aby zrezygnować: https://tools.google.com/dlpage/gaoptout",
      "Polityka prywatności Google: https://policies.google.com/privacy",
    ]},
    { id: "s5", title: "5. Udostępnianie osobom trzecim", body: [
      "Nie udostępniamy Twoich danych osobowych, z wyjątkiem:",
      "● Za Twoją wyraźną zgodą",
      "● Gdy wymaga tego prawo",
      "● Dostawcom usług niezbędnym do działania Strony (przewoźnikom, Stripe itp.).",
      "Kluczowe usługi zewnętrzne: Supabase (baza danych i uwierzytelnianie) / Vercel (hosting) / Stripe (płatności) / Google Analytics / Google Forms",
    ]},
    { id: "s6", title: "6. Bezpieczeństwo", body: [
      "Wdrażamy odpowiednie środki bezpieczeństwa w celu ochrony danych osobowych.",
      "· Cała komunikacja odbywa się przez HTTPS (szyfrowanie TLS).",
      "· Uwierzytelnianie jest zarządzane przez Supabase Auth.",
      "· Informacje o płatności są przetwarzane przez Stripe i nigdy nie są przechowywane w naszej bazie danych.",
      "Nie możemy jednak zagwarantować pełnego bezpieczeństwa w internecie.",
    ]},
    { id: "s7", title: "7. Linki zewnętrzne", body: [
      "Ta Strona zawiera linki do Instagrama, X (Twittera), YouTube, TikToka, Tumblra, Bluesky, note, Threads, LINE, GitHuba i Suzuri.",
      "Nie ponosimy odpowiedzialności za ich praktyki dotyczące prywatności. Zapoznaj się z polityką prywatności każdej usługi.",
    ]},
    { id: "s8", title: "8. Prywatność dzieci", body: [
      "Nie zbieramy świadomie danych osobowych dzieci poniżej 13 lat. Jeśli dowiemy się, że dziecko poniżej 13 lat przesłało informacje za pośrednictwem naszych formularzy, niezwłocznie je usuniemy.",
    ]},
    { id: "s9", title: "9. Twoje prawa", body: [
      "Możesz poprosić o:",
      "● Dostęp i potwierdzenie",
      "● Sprostowanie, uzupełnienie lub usunięcie",
      "● Zawieszenie wykorzystywania lub wymazanie",
      "Skontaktuj się z nami za pośrednictwem formularza kontaktowego. Odpowiemy po zweryfikowaniu Twojej tożsamości.",
    ]},
    { id: "s10", title: "10. Kontakt", body: [
      "W przypadku pytań lub wniosków dotyczących Twoich danych osobowych skorzystaj z formularza kontaktowego na Stronie lub napisz na contact@meteora-cs.com.",
      "Odpowiemy po zweryfikowaniu Twojej tożsamości, z wyjątkiem sytuacji wymaganych prawem.",
    ]},
    { id: "s11", title: "11. Zmiany niniejszej polityki", body: [
      "Niniejsza polityka może być w razie potrzeby aktualizowana. Istotne zmiany będą ogłaszane na tej stronie.",
      "Najnowsza wersja jest zawsze dostępna na tej stronie.",
    ]},
  ],
};

const sv = {
  lang: "sv" as const,
  title: "Integritetspolicy och cookiepolicy",
  updated: "Senast uppdaterad: 17 juli 2026",
  intro: "rt18_formula1 (\"Webbplatsen\") värnar om din integritet. Den här policyn förklarar hur vi samlar in, använder och hanterar information när du använder den här webbplatsen.",
  tocTitle: "Innehållsförteckning",
  switchLabel: "Svenska",
  backHome: "← Tillbaka till startsidan",
  contact: "Kontakt →",
  sections: [
    { id: "s1", title: "1. Information vi samlar in", body: [
      "Vi kan samla in följande information:",
      "● Åtkomstloggar (IP-adress, webbläsartyp, besökta sidor, hänvisande URL, enhetsinformation): samlas in anonymt via Google Analytics.",
      "● Kontakt- / beställningsformulär: namn, e-postadress och innehållet du skickar in.",
      "● Köp i butiken: leveransnamn, adress, e-post och orderdetaljer. Betalningsinformation behandlas av Stripe och lagras aldrig på våra servrar.",
      "● Cookies och lokal lagring: används för att lagra språkpreferens, varukorgens innehåll och cookie-samtyckets status.",
    ]},
    { id: "s2", title: "2. Hur vi använder din information", body: [
      "Insamlad information används enbart för att:",
      "● Tillhandahålla, underhålla och förbättra tjänster",
      "● Svara på förfrågningar och beställningar",
      "● Behandla beställningar och ordna leverans",
      "● Analysera webbplatstrafik och förbättra innehållet",
      "● Uppfylla rättsliga skyldigheter",
    ]},
    { id: "s3", title: "3. Cookies", body: [
      "Vi använder cookies och lokal lagring för:",
      "● Google Analytics för åtkomstanalys (se avsnitt 4)",
      "● Att spara språkpreferenser (japanska / engelska)",
      "● Att tillfälligt lagra varukorgens innehåll",
      "● Att hantera bannern för cookie-samtycke",
      "Om du avvisar i bannern för cookie-samtycke sätts inga analyscookies. Du kan också inaktivera cookies i webbläsarens inställningar, även om vissa funktioner då kanske inte fungerar korrekt.",
    ]},
    { id: "s4", title: "4. Google Analytics", body: [
      "Den här webbplatsen använder Google Analytics från Google LLC. Tjänsten samlar in data anonymt via cookies och identifierar inte individer.",
      "Data skickas till Googles servrar och hanteras enligt Googles integritetspolicy.",
      "För att välja bort: https://tools.google.com/dlpage/gaoptout",
      "Googles integritetspolicy: https://policies.google.com/privacy",
    ]},
    { id: "s5", title: "5. Delning med tredje part", body: [
      "Vi delar inte dina personuppgifter, förutom:",
      "● Med ditt uttryckliga samtycke",
      "● När det krävs enligt lag",
      "● Med tjänsteleverantörer som är nödvändiga för att driva webbplatsen (transportörer, Stripe osv.).",
      "Viktiga tredjepartstjänster: Supabase (databas och autentisering) / Vercel (hosting) / Stripe (betalningar) / Google Analytics / Google Forms",
    ]},
    { id: "s6", title: "6. Säkerhet", body: [
      "Vi vidtar lämpliga säkerhetsåtgärder för att skydda personuppgifter.",
      "· All kommunikation sker via HTTPS (TLS-kryptering).",
      "· Autentiseringen hanteras av Supabase Auth.",
      "· Betalningsinformation behandlas av Stripe och lagras aldrig i vår databas.",
      "Vi kan dock inte garantera fullständig säkerhet på internet.",
    ]},
    { id: "s7", title: "7. Externa länkar", body: [
      "Den här webbplatsen länkar till Instagram, X (Twitter), YouTube, TikTok, Tumblr, Bluesky, note, Threads, LINE, GitHub och Suzuri.",
      "Vi ansvarar inte för deras integritetspraxis. Läs varje tjänsts integritetspolicy.",
    ]},
    { id: "s8", title: "8. Barns integritet", body: [
      "Vi samlar inte medvetet in personuppgifter från barn under 13 år. Om vi får veta att ett barn under 13 år har skickat information via våra formulär raderar vi den omgående.",
    ]},
    { id: "s9", title: "9. Dina rättigheter", body: [
      "Du kan begära:",
      "● Åtkomst och bekräftelse",
      "● Rättelse, tillägg eller radering",
      "● Avbrytande av användning eller utplåning",
      "Kontakta oss via kontaktformuläret. Vi svarar efter att ha verifierat din identitet.",
    ]},
    { id: "s10", title: "10. Kontakt", body: [
      "För frågor eller förfrågningar om dina personuppgifter, använd kontaktformuläret på webbplatsen eller skriv till contact@meteora-cs.com.",
      "Vi svarar efter att ha verifierat din identitet, förutom när det krävs enligt lag.",
    ]},
    { id: "s11", title: "11. Ändringar av den här policyn", body: [
      "Den här policyn kan revideras vid behov. Viktiga ändringar meddelas på den här sidan.",
      "Den senaste versionen finns alltid tillgänglig på den här sidan.",
    ]},
  ],
};

function PrivacyContent() {
  const { language: lang, localize } = useLanguage();

  const c = { ja, en, zh, ko, es, fr, de, it, pt, nl, ar, ru, tr, pl, sv }[lang];

  return (
    <div className="max-w-3xl mx-auto px-4 py-12 md:py-20">
      <div className="flex items-start justify-between mb-8">
        <div className="flex-1 min-w-0 pe-4">
          <Link href={localize("/")} className="text-xs font-bold text-gray-400 hover:text-black transition-colors mb-3 inline-block">
            ← Home
          </Link>
          <h1 className="text-2xl md:text-4xl font-black tracking-tighter leading-tight">{c.title}</h1>
          <p className="text-xs text-gray-400 mt-2 font-bold">{c.updated}</p>
        </div>
<LanguageSwitcher className="mt-1" />
      </div>
      <p className="text-sm text-gray-600 leading-relaxed mb-10 p-5 bg-gray-50 rounded-2xl border border-black/5 font-medium">{c.intro}</p>
      <div className="mb-12 p-5 bg-black text-white rounded-2xl">
        <h2 className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 mb-4">{c.tocTitle}</h2>
        <ul className="space-y-2">
          {c.sections.map((s) => (
            <li key={s.id}><a href={`#${s.id}`} className="text-xs font-bold text-gray-300 hover:text-white transition-colors">{s.title}</a></li>
          ))}
        </ul>
      </div>
      <div className="space-y-12">
        {c.sections.map((s) => (
          <section key={s.id} id={s.id} className="scroll-mt-24">
            <h2 className="text-sm md:text-base font-black mb-4 pb-2 border-b border-black/10">{s.title}</h2>
            <div className="space-y-2">
              {s.body.map((line, i) => (
                <p key={i} className={`text-sm leading-relaxed font-medium ${line.startsWith("●") || line.startsWith("·") || line.startsWith("  ·") ? "text-gray-700 ps-2" : "text-gray-600"}`}>{line}</p>
              ))}
            </div>
          </section>
        ))}
      </div>
      <div className="mt-16 pt-8 border-t border-black/10 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <Link href={localize("/")} className="text-sm font-bold text-gray-400 hover:text-black transition-colors">{c.backHome}</Link>
        <Link href={localize("/shop/inquiry")} className="text-sm font-bold text-gray-400 hover:text-black transition-colors">{c.contact}</Link>
      </div>
    </div>
  );
}

export default function CookiePrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col text-black">
      <SiteHeader />
      <main className="flex-1">
        <Suspense fallback={<div className="py-20 text-center text-sm text-gray-400">Loading...</div>}>
          <PrivacyContent />
        </Suspense>
      </main>
      <SiteFooter />
    </div>
  );
}
