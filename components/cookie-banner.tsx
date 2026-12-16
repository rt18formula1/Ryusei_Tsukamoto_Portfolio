"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/providers/language-provider";

const COOKIE_KEY = "rt18_cookie_consent";

type ConsentState = "accepted" | "rejected" | null;

const COPY = {
  ja: {
    title: "Cookie について",
    body: "このサイトはGoogle Analytics などの Cookie を使用してアクセス解析・利便性向上を行っています。同意することで最適なエクスペリエンスを提供できます。",
    accept: "すべて同意",
    reject: "同意しない",
    detail: "詳細 →",
    detailTitle: "Cookie の詳細設定",
    back: "← 戻る",
    essential: "必須 Cookie",
    alwaysOn: "常に有効",
    essentialBody: "サイトの基本機能（ログイン状態の保持など）に必要です。",
    analytics: "分析 Cookie",
    analyticsBody: "アクセス状況の把握・サービス改善のために使用します。個人を特定する情報は収集しません。",
    notePrefix: "設定はいつでも変更できます。詳しくは",
    noteLink: "プライバシーポリシー",
    noteSuffix: "をご確認ください。",
  },
  en: {
    title: "About Cookies",
    body: "This site uses cookies such as Google Analytics for traffic analysis and to improve your experience. By consenting, we can provide the best possible experience.",
    accept: "Accept all",
    reject: "Decline",
    detail: "Details →",
    detailTitle: "Cookie Settings",
    back: "← Back",
    essential: "Essential Cookies",
    alwaysOn: "Always on",
    essentialBody: "Required for basic site features such as keeping you signed in.",
    analytics: "Analytics Cookies",
    analyticsBody: "Used to understand traffic and improve the service. No personally identifying information is collected.",
    notePrefix: "You can change this setting at any time. See our ",
    noteLink: "Privacy Policy",
    noteSuffix: " for details.",
  },
  zh: {
    title: "关于 Cookie",
    body: "本站使用 Google Analytics 等 Cookie 进行访问分析并提升便利性。同意后可获得最佳体验。",
    accept: "全部同意",
    reject: "不同意",
    detail: "详情 →",
    detailTitle: "Cookie 详细设置",
    back: "← 返回",
    essential: "必需 Cookie",
    alwaysOn: "始终启用",
    essentialBody: "网站基本功能（如保持登录状态）所必需。",
    analytics: "分析 Cookie",
    analyticsBody: "用于了解访问情况并改善服务。不会收集可识别个人身份的信息。",
    notePrefix: "可随时更改设置。详情请查看",
    noteLink: "隐私政策",
    noteSuffix: "。",
  },
  ko: {
    title: "쿠키에 대하여",
    body: "이 사이트는 Google Analytics 등의 쿠키를 사용해 접속 분석과 편의성 향상을 하고 있습니다. 동의하시면 최적의 경험을 제공할 수 있습니다.",
    accept: "모두 동의",
    reject: "동의하지 않음",
    detail: "자세히 →",
    detailTitle: "쿠키 상세 설정",
    back: "← 돌아가기",
    essential: "필수 쿠키",
    alwaysOn: "항상 활성화",
    essentialBody: "사이트의 기본 기능(로그인 상태 유지 등)에 필요합니다.",
    analytics: "분석 쿠키",
    analyticsBody: "접속 현황 파악과 서비스 개선을 위해 사용합니다. 개인을 특정하는 정보는 수집하지 않습니다.",
    notePrefix: "설정은 언제든지 변경할 수 있습니다. 자세한 내용은 ",
    noteLink: "개인정보처리방침",
    noteSuffix: "을 확인해 주세요.",
  },
  es: {
    title: "Sobre las cookies",
    body: "Este sitio usa cookies como Google Analytics para analizar el tráfico y mejorar tu experiencia. Al dar tu consentimiento, podemos ofrecerte la mejor experiencia posible.",
    accept: "Aceptar todo",
    reject: "Rechazar",
    detail: "Detalles →",
    detailTitle: "Configuración de cookies",
    back: "← Volver",
    essential: "Cookies esenciales",
    alwaysOn: "Siempre activas",
    essentialBody: "Necesarias para funciones básicas del sitio, como mantener tu sesión iniciada.",
    analytics: "Cookies de análisis",
    analyticsBody: "Se usan para conocer el tráfico y mejorar el servicio. No se recopila información que identifique a personas.",
    notePrefix: "Puedes cambiar esta configuración en cualquier momento. Consulta nuestra ",
    noteLink: "Política de privacidad",
    noteSuffix: " para más detalles.",
  },
  fr: {
    title: "À propos des cookies",
    body: "Ce site utilise des cookies tels que Google Analytics pour analyser le trafic et améliorer votre expérience. En donnant votre consentement, nous pouvons vous offrir la meilleure expérience possible.",
    accept: "Tout accepter",
    reject: "Refuser",
    detail: "Détails →",
    detailTitle: "Paramètres des cookies",
    back: "← Retour",
    essential: "Cookies essentiels",
    alwaysOn: "Toujours actifs",
    essentialBody: "Nécessaires aux fonctions de base du site, comme le maintien de votre connexion.",
    analytics: "Cookies d'analyse",
    analyticsBody: "Utilisés pour connaître le trafic et améliorer le service. Aucune information permettant d'identifier des personnes n'est collectée.",
    notePrefix: "Vous pouvez modifier ce paramètre à tout moment. Consultez notre ",
    noteLink: "Politique de confidentialité",
    noteSuffix: " pour plus de détails.",
  },
  de: {
    title: "Über Cookies",
    body: "Diese Website nutzt Cookies wie Google Analytics, um den Traffic zu analysieren und Ihr Erlebnis zu verbessern. Mit Ihrer Einwilligung können wir Ihnen das bestmögliche Erlebnis bieten.",
    accept: "Alle akzeptieren",
    reject: "Ablehnen",
    detail: "Details →",
    detailTitle: "Cookie-Einstellungen",
    back: "← Zurück",
    essential: "Essenzielle Cookies",
    alwaysOn: "Immer aktiv",
    essentialBody: "Erforderlich für grundlegende Website-Funktionen, etwa um Ihre Anmeldung aufrechtzuerhalten.",
    analytics: "Analyse-Cookies",
    analyticsBody: "Werden verwendet, um den Traffic zu verstehen und den Service zu verbessern. Es werden keine personenidentifizierenden Informationen erhoben.",
    notePrefix: "Sie können diese Einstellung jederzeit ändern. Siehe unsere ",
    noteLink: "Datenschutzerklärung",
    noteSuffix: " für weitere Details.",
  }, it: {
    title: "Informazioni sui cookie",
    body: "Questo sito utilizza cookie come Google Analytics per analizzare il traffico e migliorare la tua esperienza. Con il tuo consenso possiamo offrirti la migliore esperienza possibile.",
    accept: "Accetta tutto",
    reject: "Rifiuta",
    detail: "Dettagli →",
    detailTitle: "Impostazioni dei cookie",
    back: "← Indietro",
    essential: "Cookie essenziali",
    alwaysOn: "Sempre attivi",
    essentialBody: "Necessari per le funzioni di base del sito, come mantenere attivo il tuo accesso.",
    analytics: "Cookie di analisi",
    analyticsBody: "Utilizzati per comprendere il traffico e migliorare il servizio. Non vengono raccolte informazioni che identificano le persone.",
    notePrefix: "Puoi modificare questa impostazione in qualsiasi momento. Consulta la nostra ",
    noteLink: "Informativa sulla privacy",
    noteSuffix: " per maggiori dettagli.",
  }, pt: {
    title: "Sobre os cookies",
    body: "Este site usa cookies como os do Google Analytics para analisar o tráfego e melhorar a sua experiência. Com o seu consentimento, podemos oferecer a melhor experiência possível.",
    accept: "Aceitar tudo",
    reject: "Recusar",
    detail: "Detalhes →",
    detailTitle: "Configurações de cookies",
    back: "← Voltar",
    essential: "Cookies essenciais",
    alwaysOn: "Sempre ativos",
    essentialBody: "Necessários para as funções básicas do site, como manter você conectado.",
    analytics: "Cookies de análise",
    analyticsBody: "Usados para entender o tráfego e melhorar o serviço. Nenhuma informação que identifique pessoas é coletada.",
    notePrefix: "Você pode alterar esta configuração a qualquer momento. Consulte a nossa ",
    noteLink: "Política de privacidade",
    noteSuffix: " para mais detalhes.",
  }
, nl: {
    title: "Over cookies",
    body: "Deze website gebruikt cookies, zoals die van Google Analytics, om verkeer te analyseren en je ervaring te verbeteren. Met je toestemming kunnen we de best mogelijke ervaring bieden.",
    accept: "Alles accepteren",
    reject: "Weigeren",
    detail: "Details →",
    detailTitle: "Cookie-instellingen",
    back: "← Terug",
    essential: "Essentiële cookies",
    alwaysOn: "Altijd actief",
    essentialBody: "Noodzakelijk voor basisfuncties van de website, zoals ingelogd blijven.",
    analytics: "Analytische cookies",
    analyticsBody: "Worden gebruikt om verkeer te begrijpen en de dienst te verbeteren. Er wordt geen informatie verzameld die personen identificeert.",
    notePrefix: "Je kunt deze instelling op elk moment wijzigen. Zie ons ",
    noteLink: "Privacybeleid",
    noteSuffix: " voor meer details.",
  }, ar: {
    title: "حول ملفات تعريف الارتباط",
    body: "يستخدم هذا الموقع ملفات تعريف الارتباط، مثل ملفات Google Analytics، لتحليل حركة الزيارات وتحسين تجربتك. وبموافقتك يمكننا تقديم أفضل تجربة ممكنة.",
    accept: "قبول الكل",
    reject: "رفض",
    detail: "التفاصيل ←",
    detailTitle: "إعدادات ملفات تعريف الارتباط",
    back: "رجوع →",
    essential: "ملفات تعريف الارتباط الأساسية",
    alwaysOn: "مفعّلة دائمًا",
    essentialBody: "ضرورية للوظائف الأساسية للموقع، مثل البقاء مسجلًا للدخول.",
    analytics: "ملفات تعريف الارتباط التحليلية",
    analyticsBody: "تُستخدم لفهم حركة الزيارات وتحسين الخدمة. ولا تُجمع أي معلومات تحدد هوية الأفراد.",
    notePrefix: "يمكنك تغيير هذا الإعداد في أي وقت. راجع ",
    noteLink: "سياسة الخصوصية",
    noteSuffix: " لمزيد من التفاصيل.",
  }, ru: {
    title: "О файлах cookie",
    body: "Этот сайт использует файлы cookie, например Google Analytics, для анализа трафика и улучшения вашего опыта. Ваше согласие позволит нам обеспечить наилучший опыт.",
    accept: "Принять все",
    reject: "Отклонить",
    detail: "Подробнее →",
    detailTitle: "Настройки cookie",
    back: "← Назад",
    essential: "Необходимые cookie",
    alwaysOn: "Всегда включены",
    essentialBody: "Необходимы для базовых функций сайта, например для сохранения входа в аккаунт.",
    analytics: "Аналитические cookie",
    analyticsBody: "Используются для анализа трафика и улучшения сервиса. Персональные данные не собираются.",
    notePrefix: "Вы можете изменить эту настройку в любое время. См. нашу ",
    noteLink: "Политика конфиденциальности",
    noteSuffix: " для подробностей.",
  }, tr: {
    title: "Çerezler hakkında",
    body: "Bu site, trafiği analiz etmek ve deneyiminizi iyileştirmek için Google Analytics gibi çerezler kullanır. Onayınız en iyi deneyimi sunmamızı sağlar.",
    accept: "Tümünü kabul et",
    reject: "Reddet",
    detail: "Ayrıntılar →",
    detailTitle: "Çerez ayarları",
    back: "← Geri",
    essential: "Zorunlu çerezler",
    alwaysOn: "Her zaman açık",
    essentialBody: "Hesap oturumunu sürdürmek gibi temel site işlevleri için gereklidir.",
    analytics: "Analitik çerezler",
    analyticsBody: "Trafiği analiz etmek ve hizmeti iyileştirmek için kullanılır. Kişisel bilgi toplanmaz.",
    notePrefix: "Bu ayarı her zaman değiştirebilirsiniz. Ayrıntılar için ",
    noteLink: "Gizlilik Politikası",
    noteSuffix: " sayfamıza bakın.",
  }, pl: {
    title: "O plikach cookie",
    body: "Ta strona używa plików cookie, takich jak Google Analytics, do analizy ruchu i poprawy Twoich doświadczeń. Wyrażając zgodę, pozwalasz nam zapewnić jak najlepsze doświadczenia.",
    accept: "Akceptuj wszystkie",
    reject: "Odrzuć",
    detail: "Szczegóły →",
    detailTitle: "Ustawienia plików cookie",
    back: "← Wstecz",
    essential: "Niezbędne pliki cookie",
    alwaysOn: "Zawsze włączone",
    essentialBody: "Wymagane do podstawowych funkcji strony, takich jak utrzymanie zalogowania.",
    analytics: "Analityczne pliki cookie",
    analyticsBody: "Służą do zrozumienia ruchu i ulepszania usługi. Nie są zbierane żadne informacje identyfikujące osoby.",
    notePrefix: "Możesz zmienić to ustawienie w każdej chwili. Zobacz naszą ",
    noteLink: "Politykę prywatności",
    noteSuffix: " aby uzyskać szczegółowe informacje.",
  }, sv: {
    title: "Om cookies",
    body: "Den här webbplatsen använder cookies, såsom Google Analytics, för att analysera trafiken och förbättra din upplevelse. Genom att ge ditt samtycke låter du oss ge dig bästa möjliga upplevelse.",
    accept: "Acceptera alla",
    reject: "Avvisa",
    detail: "Detaljer →",
    detailTitle: "Cookieinställningar",
    back: "← Tillbaka",
    essential: "Nödvändiga cookies",
    alwaysOn: "Alltid på",
    essentialBody: "Krävs för grundläggande funktioner på webbplatsen, till exempel för att hålla dig inloggad.",
    analytics: "Analyscookies",
    analyticsBody: "Används för att förstå trafiken och förbättra tjänsten. Ingen personidentifierande information samlas in.",
    notePrefix: "Du kan ändra den här inställningen när som helst. Se vår ",
    noteLink: "integritetspolicy",
    noteSuffix: " för mer information.",
  }} as const;

export function CookieBanner() {
  const { language, localize } = useLanguage();
  const c = COPY[language];
  const [consent, setConsent] = useState<ConsentState>(null);
  const [showDetail, setShowDetail] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const stored = localStorage.getItem(COOKIE_KEY) as ConsentState | null;
    setConsent(stored);
  }, []);

  const accept = () => {
    localStorage.setItem(COOKIE_KEY, "accepted");
    setConsent("accepted");
  };

  const reject = () => {
    localStorage.setItem(COOKIE_KEY, "rejected");
    setConsent("rejected");
  };

  if (!mounted || consent !== null) return null;

  return (
    <div className="fixed bottom-0 start-0 end-0 z-50 p-4 md:p-6">
      <div className="max-w-2xl mx-auto bg-white border border-black/10 rounded-2xl shadow-2xl overflow-hidden">
        {!showDetail ? (
          // Main banner
          <div className="p-6">
            <div className="flex items-start gap-3 mb-5">
              <span className="text-2xl">🍪</span>
              <div>
                <h3 className="font-black text-base mb-1">{c.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{c.body}</p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-2">
              <button
                onClick={accept}
                className="flex-1 py-3 bg-black text-white rounded-xl text-sm font-black hover:bg-gray-900 transition-colors active:scale-[0.98]"
              >
                {c.accept}
              </button>
              <button
                onClick={reject}
                className="flex-1 py-3 border border-black/20 rounded-xl text-sm font-black hover:bg-gray-50 transition-colors active:scale-[0.98]"
              >
                {c.reject}
              </button>
              <button
                onClick={() => setShowDetail(true)}
                className="sm:w-auto px-4 py-3 text-sm font-bold text-gray-400 hover:text-black transition-colors"
              >
                {c.detail}
              </button>
            </div>
          </div>
        ) : (
          // Detail view
          <div className="p-6">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-black text-base">{c.detailTitle}</h3>
              <button
                onClick={() => setShowDetail(false)}
                className="text-gray-400 hover:text-black transition-colors text-sm font-bold"
              >
                {c.back}
              </button>
            </div>
            <div className="space-y-4 mb-6">
              <div className="p-4 bg-gray-50 rounded-xl">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-black">{c.essential}</span>
                  <span className="text-[10px] font-black text-white bg-black rounded-full px-2 py-0.5">{c.alwaysOn}</span>
                </div>
                <p className="text-xs text-gray-500">{c.essentialBody}</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-xl">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-black">{c.analytics}</span>
                  <span className="text-[10px] font-bold text-gray-500">Google Analytics</span>
                </div>
                <p className="text-xs text-gray-500">{c.analyticsBody}</p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-2">
              <button
                onClick={accept}
                className="flex-1 py-3 bg-black text-white rounded-xl text-sm font-black hover:bg-gray-900 transition-colors"
              >
                {c.accept}
              </button>
              <button
                onClick={reject}
                className="flex-1 py-3 border border-black/20 rounded-xl text-sm font-black hover:bg-gray-50 transition-colors"
              >
                {c.reject}
              </button>
            </div>
            <p className="text-[10px] text-gray-400 mt-4 text-center">
              {c.notePrefix}
              <Link href={localize("/privacy")} className="underline hover:text-black">{c.noteLink}</Link>
              {c.noteSuffix}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
