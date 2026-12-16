"use client";
import { useState, useEffect } from "react";
import { LanguageSwitcher } from "@/components/language-switcher";
import { tr } from "@/lib/i18n";
import Link from "next/link";
import { useLanguage } from "@/components/providers/language-provider";
import { supabase } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";

const t = {
  ja: {
    back: "ショップに戻る",
    title: "イラストコミッション",
    subtitle: "F1オリジナルイラストのオーダーメイド",
    howTitle: "流れ",
    steps: ["依頼","確認","見積もり","承認","契約","制作","確認","決済","納品"],
    loginPrompt: "コミッションの依頼にはログインが必要です。",
    loginBtn: "ログインして依頼する",
    detailLabel: "依頼内容 *",
    detailPlaceholder: "ドライバー・レース・スタイルなど、希望のイラストをご記入ください",
    budgetLabel: "予算（円）",
    budgetNote: "任意",
    budgetPlaceholder: "例: 5000",
    submit: "依頼を送信する",
    submitting: "送信中...",
    successTitle: "依頼を受け付けました！",
    successBody: "内容を確認のうえ、数日以内にご連絡いたします。",
    mypage: "マイページを見る",
    backToShop: "ショップに戻る",
    newRequest: "新しく依頼する",
  },
  en: {
    back: "Back to Shop",
    title: "Illustration Commission",
    subtitle: "Custom F1 illustrations made to order",
    howTitle: "How it works",
    steps: ["Request","Review","Quote","Approve","Agreement","Produce","Check","Payment","Delivery"],
    loginPrompt: "Please log in to submit a commission request.",
    loginBtn: "Login to Continue",
    detailLabel: "Request Details *",
    detailPlaceholder: "Describe your request: driver, race, style, etc.",
    budgetLabel: "Budget (JPY)",
    budgetNote: "optional",
    budgetPlaceholder: "e.g. 5000",
    submit: "Submit Request",
    submitting: "Submitting...",
    successTitle: "Request Submitted!",
    successBody: "Thank you for your commission request. We will review it and get back to you within a few days.",
    mypage: "View My Page",
    backToShop: "Back to Shop",
    newRequest: "Submit another request",
  },
  zh: {
    back: "返回商店",
    title: "插画委托",
    subtitle: "定制原创 F1 插画",
    howTitle: "流程",
    steps: ["委托","确认","报价","批准","签约","制作","确认","付款","交付"],
    loginPrompt: "提交委托需要先登录。",
    loginBtn: "登录后继续",
    detailLabel: "委托内容 *",
    detailPlaceholder: "请填写您希望的插画内容：车手、比赛、风格等",
    budgetLabel: "预算（日元）",
    budgetNote: "可选",
    budgetPlaceholder: "例：5000",
    submit: "提交委托",
    submitting: "发送中...",
    successTitle: "委托已收到！",
    successBody: "感谢您的委托。我们确认后会在数日内与您联系。",
    mypage: "查看我的页面",
    backToShop: "返回商店",
    newRequest: "再次委托",
  },
  ko: {
    back: "숍으로 돌아가기",
    title: "일러스트 커미션",
    subtitle: "F1 오리지널 일러스트 맞춤 제작",
    howTitle: "진행 순서",
    steps: ["의뢰","확인","견적","승인","계약","제작","확인","결제","납품"],
    loginPrompt: "커미션을 의뢰하려면 로그인이 필요합니다.",
    loginBtn: "로그인하고 계속하기",
    detailLabel: "의뢰 내용 *",
    detailPlaceholder: "드라이버, 레이스, 스타일 등 원하는 일러스트를 적어 주세요",
    budgetLabel: "예산(엔)",
    budgetNote: "선택",
    budgetPlaceholder: "예: 5000",
    submit: "의뢰 전송하기",
    submitting: "전송 중...",
    successTitle: "의뢰를 접수했습니다!",
    successBody: "커미션 의뢰 감사합니다. 내용을 확인한 뒤 며칠 이내에 연락드리겠습니다.",
    mypage: "마이페이지 보기",
    backToShop: "숍으로 돌아가기",
    newRequest: "새로 의뢰하기",
  },
  es: {
    back: "Volver a la tienda",
    title: "Encargo de ilustración",
    subtitle: "Ilustraciones originales de F1 hechas a medida",
    howTitle: "Cómo funciona",
    steps: ["Encargo","Revisión","Presupuesto","Aprobación","Acuerdo","Producción","Revisión","Pago","Entrega"],
    loginPrompt: "Inicia sesión para enviar una solicitud de encargo.",
    loginBtn: "Iniciar sesión para continuar",
    detailLabel: "Detalles del encargo *",
    detailPlaceholder: "Describe tu encargo: piloto, carrera, estilo, etc.",
    budgetLabel: "Presupuesto (JPY)",
    budgetNote: "opcional",
    budgetPlaceholder: "ej.: 5000",
    submit: "Enviar encargo",
    submitting: "Enviando...",
    successTitle: "¡Encargo enviado!",
    successBody: "Gracias por tu solicitud de encargo. La revisaremos y te responderemos en unos días.",
    mypage: "Ver Mi página",
    backToShop: "Volver a la tienda",
    newRequest: "Enviar otro encargo",
  },
  fr: {
    back: "Retour à la boutique",
    title: "Commande d'illustration",
    subtitle: "Illustrations F1 originales sur mesure",
    howTitle: "Comment ça marche",
    steps: ["Commande","Examen","Devis","Approbation","Accord","Production","Vérification","Paiement","Livraison"],
    loginPrompt: "Connectez-vous pour envoyer une demande de commande.",
    loginBtn: "Se connecter pour continuer",
    detailLabel: "Détails de la commande *",
    detailPlaceholder: "Décrivez votre commande : pilote, course, style, etc.",
    budgetLabel: "Budget (JPY)",
    budgetNote: "facultatif",
    budgetPlaceholder: "ex. : 5000",
    submit: "Envoyer la commande",
    submitting: "Envoi en cours...",
    successTitle: "Commande envoyée !",
    successBody: "Merci pour votre demande de commande. Nous l'examinerons et vous répondrons sous quelques jours.",
    mypage: "Voir Mon compte",
    backToShop: "Retour à la boutique",
    newRequest: "Envoyer une autre commande",
  },
  de: {
    back: "Zurück zum Shop",
    title: "Illustrationsauftrag",
    subtitle: "Maßgefertigte originale F1-Illustrationen",
    howTitle: "So funktioniert es",
    steps: ["Auftrag","Prüfung","Kostenvoranschlag","Genehmigung","Vereinbarung","Produktion","Prüfung","Zahlung","Lieferung"],
    loginPrompt: "Melden Sie sich an, um eine Auftragsanfrage zu senden.",
    loginBtn: "Anmelden, um fortzufahren",
    detailLabel: "Auftragsdetails *",
    detailPlaceholder: "Beschreiben Sie Ihren Auftrag: Fahrer, Rennen, Stil usw.",
    budgetLabel: "Budget (JPY)",
    budgetNote: "optional",
    budgetPlaceholder: "z. B.: 5000",
    submit: "Auftrag senden",
    submitting: "Wird gesendet...",
    successTitle: "Auftrag gesendet!",
    successBody: "Vielen Dank für Ihre Auftragsanfrage. Wir werden sie prüfen und Ihnen innerhalb weniger Tage antworten.",
    mypage: "Mein Konto ansehen",
    backToShop: "Zurück zum Shop",
    newRequest: "Weiteren Auftrag senden",
  }, it: {
    back: "Torna allo shop",
    title: "Commissione di illustrazione",
    subtitle: "Illustrazioni di F1 originali su misura",
    howTitle: "Come funziona",
    steps: ["Commissione","Revisione","Preventivo","Approvazione","Accordo","Produzione","Revisione","Pagamento","Consegna"],
    loginPrompt: "Accedi per inviare una richiesta di commissione.",
    loginBtn: "Accedi per continuare",
    detailLabel: "Dettagli della commissione *",
    detailPlaceholder: "Descrivi la tua commissione: pilota, gara, stile, ecc.",
    budgetLabel: "Budget (JPY)",
    budgetNote: "facoltativo",
    budgetPlaceholder: "Es.: 5000",
    submit: "Invia la richiesta",
    submitting: "Invio in corso...",
    successTitle: "Richiesta inviata!",
    successBody: "Grazie per la tua richiesta di commissione. La esamineremo e ti risponderemo entro pochi giorni.",
    mypage: "Vedi il mio account",
    backToShop: "Torna allo shop",
    newRequest: "Invia un'altra commissione",
  }, pt: {
    back: "Voltar à loja",
    title: "Encomenda de ilustração",
    subtitle: "Ilustrações originais de F1 sob medida",
    howTitle: "Como funciona",
    steps: ["Encomenda","Análise","Orçamento","Aprovação","Acordo","Produção","Revisão","Pagamento","Entrega"],
    loginPrompt: "Entre para enviar um pedido de encomenda.",
    loginBtn: "Entrar para continuar",
    detailLabel: "Detalhes da encomenda *",
    detailPlaceholder: "Descreva a sua encomenda: piloto, corrida, estilo, etc.",
    budgetLabel: "Orçamento (JPY)",
    budgetNote: "opcional",
    budgetPlaceholder: "Ex.: 5000",
    submit: "Enviar o pedido",
    submitting: "Enviando...",
    successTitle: "Pedido enviado!",
    successBody: "Obrigado pelo seu pedido de encomenda. Vamos analisá-lo e responder em poucos dias.",
    mypage: "Ver minha página",
    backToShop: "Voltar à loja",
    newRequest: "Enviar outra encomenda",
  }
, nl: {
    back: "Terug naar winkel",
    title: "Illustratieopdracht",
    subtitle: "Originele F1-illustraties op maat",
    howTitle: "Hoe het werkt",
    steps: ["Aanvraag","Beoordeling","Offerte","Goedkeuring","Overeenkomst","Productie","Controle","Betaling","Levering"],
    loginPrompt: "Log in om een opdrachtverzoek te versturen.",
    loginBtn: "Log in om verder te gaan",
    detailLabel: "Details van de opdracht *",
    detailPlaceholder: "Beschrijf je opdracht: coureur, race, stijl, enz.",
    budgetLabel: "Budget (JPY)",
    budgetNote: "optioneel",
    budgetPlaceholder: "bijv. 5000",
    submit: "Verzoek versturen",
    submitting: "Versturen...",
    successTitle: "Verzoek verzonden!",
    successBody: "Bedankt voor je opdrachtverzoek. We beoordelen het en reageren binnen enkele dagen.",
    mypage: "Mijn pagina bekijken",
    backToShop: "Terug naar winkel",
    newRequest: "Nog een opdracht versturen",
  }, ar: {
    back: "العودة إلى المتجر",
    title: "طلب رسم",
    subtitle: "رسوم F1 أصلية حسب الطلب",
    howTitle: "كيف يعمل",
    steps: ["الطلب","المراجعة","عرض السعر","الموافقة","الاتفاق","الإنتاج","التحقق","الدفع","التسليم"],
    loginPrompt: "سجّل الدخول لإرسال طلب رسم.",
    loginBtn: "سجّل الدخول للمتابعة",
    detailLabel: "تفاصيل الطلب *",
    detailPlaceholder: "صِف طلبك: السائق، السباق، الأسلوب، إلخ.",
    budgetLabel: "الميزانية (JPY)",
    budgetNote: "اختياري",
    budgetPlaceholder: "مثال: 5000",
    submit: "إرسال الطلب",
    submitting: "جارٍ الإرسال...",
    successTitle: "تم إرسال الطلب!",
    successBody: "شكرًا لطلبك. سنراجعه ونرد عليك خلال بضعة أيام.",
    mypage: "عرض صفحتي",
    backToShop: "العودة إلى المتجر",
    newRequest: "إرسال طلب آخر",
  }, ru: {
    back: "Назад в магазин",
    title: "Заказ иллюстрации",
    subtitle: "Иллюстрации F1 на заказ",
    howTitle: "Как это работает",
    steps: ["Заявка","Рассмотрение","Оценка стоимости","Подтверждение","Договор","Производство","Проверка","Оплата","Доставка"],
    loginPrompt: "Войдите, чтобы отправить заявку на индивидуальный заказ.",
    loginBtn: "Войти и продолжить",
    detailLabel: "Детали запроса *",
    detailPlaceholder: "Опишите ваш запрос: пилот, гонка, стиль и т. д.",
    budgetLabel: "Бюджет (JPY)",
    budgetNote: "необязательно",
    budgetPlaceholder: "например, 5000",
    submit: "Отправить заявку",
    submitting: "Отправка...",
    successTitle: "Заявка отправлена!",
    successBody: "Спасибо за заявку на индивидуальный заказ. Мы рассмотрим её и свяжемся с вами в течение нескольких дней.",
    mypage: "Моя страница",
    backToShop: "Назад в магазин",
    newRequest: "Отправить ещё одну заявку",
  }, tr: {
    back: "Mağazaya dön",
    title: "İllüstrasyon Siparişi",
    subtitle: "Sipariş üzerine F1 illüstrasyonları",
    howTitle: "Nasıl çalışır",
    steps: ["Başvuru","İnceleme","Fiyat teklifi","Onay","Sözleşme","Üretim","Kontrol","Ödeme","Teslimat"],
    loginPrompt: "Özel sipariş başvurusu göndermek için giriş yapın.",
    loginBtn: "Giriş yap ve devam et",
    detailLabel: "Talep ayrıntıları *",
    detailPlaceholder: "Talebinizi açıklayın: pilot, yarış, tarz vb.",
    budgetLabel: "Bütçe (JPY)",
    budgetNote: "isteğe bağlı",
    budgetPlaceholder: "örn. 5000",
    submit: "Başvuruyu gönder",
    submitting: "Gönderiliyor...",
    successTitle: "Başvuru gönderildi!",
    successBody: "Özel sipariş başvurunuz için teşekkürler. İnceleyip birkaç gün içinde size dönüş yapacağız.",
    mypage: "Hesabım",
    backToShop: "Mağazaya dön",
    newRequest: "Yeni başvuru gönder",
  }, pl: {
    back: "Powrót do sklepu",
    title: "Zamówienie ilustracji",
    subtitle: "Indywidualne ilustracje F1 na zamówienie",
    howTitle: "Jak to działa",
    steps: ["Zamówienie","Weryfikacja","Wycena","Akceptacja","Umowa","Realizacja","Sprawdzenie","Płatność","Dostawa"],
    loginPrompt: "Zaloguj się, aby wysłać zamówienie indywidualne.",
    loginBtn: "Zaloguj się, aby kontynuować",
    detailLabel: "Szczegóły zamówienia *",
    detailPlaceholder: "Opisz swoje zamówienie: kierowca, wyścig, styl itd.",
    budgetLabel: "Budżet (JPY)",
    budgetNote: "opcjonalnie",
    budgetPlaceholder: "np. 5000",
    submit: "Wyślij zamówienie",
    submitting: "Wysyłanie...",
    successTitle: "Zamówienie wysłane!",
    successBody: "Dziękujemy za zamówienie indywidualne. Przeanalizujemy je i odezwiemy się w ciągu kilku dni.",
    mypage: "Zobacz moje konto",
    backToShop: "Powrót do sklepu",
    newRequest: "Wyślij kolejne zamówienie",
  }, sv: {
    back: "Tillbaka till butiken",
    title: "Illustrationsbeställning",
    subtitle: "Skräddarsydda F1-illustrationer på beställning",
    howTitle: "Så fungerar det",
    steps: ["Beställning","Granskning","Offert","Godkännande","Avtal","Produktion","Kontroll","Betalning","Leverans"],
    loginPrompt: "Logga in för att skicka en specialbeställning.",
    loginBtn: "Logga in för att fortsätta",
    detailLabel: "Beställningsdetaljer *",
    detailPlaceholder: "Beskriv din beställning: förare, tävling, stil osv.",
    budgetLabel: "Budget (JPY)",
    budgetNote: "valfritt",
    budgetPlaceholder: "t.ex. 5000",
    submit: "Skicka beställning",
    submitting: "Skickar...",
    successTitle: "Beställningen har skickats!",
    successBody: "Tack för din specialbeställning. Vi granskar den och återkommer inom några dagar.",
    mypage: "Visa mitt konto",
    backToShop: "Tillbaka till butiken",
    newRequest: "Skicka en ny beställning",
  }};

export default function CommissionPage() {
  const router = useRouter();
  const { language: lang, localize } = useLanguage();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [detail, setDetail] = useState("");
  const [budget, setBudget] = useState("");

  useEffect(() => {
    const checkUser = async () => {
      if (!supabase) { setLoading(false); return; }
      const { data } = await supabase.auth.getUser();
      setUser(data.user);
      setLoading(false);
    };
    checkUser();
  }, []);

  const c = t[lang];

  const handleSubmit = async () => {
    if (!supabase) return;
    if (!user) { router.push(localize("/shop/auth/login")); return; }
    if (!detail.trim()) { setError(tr(lang, "依頼内容を入力してください", "Please describe your request", "请填写委托内容", "의뢰 내용을 입력해 주세요", "Describe tu encargo, por favor", "Veuillez décrire votre commande", "Bitte beschreiben Sie Ihren Auftrag", "Descrivi la tua commissione", "Descreva o seu pedido", "Beschrijf je aanvraag", "يرجى وصف طلبك", "Опишите ваш запрос", "Lütfen talebinizi açıklayın", "Opisz swoje zamówienie", "Beskriv din beställning")); return; }
    setSubmitting(true);
    setError("");
    const { error: dbError } = await supabase.from("commissions").insert({
      user_id: user.id,
      detail: detail.trim(),
      budget: budget ? parseInt(budget) : null,
      status: "requested",
    });
    if (dbError) { setError(dbError.message); setSubmitting(false); }
    else setSubmitted(true);
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-black" />
    </div>
  );

  if (submitted) return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 className="text-2xl font-black mb-4">{c.successTitle}</h1>
        <p className="text-gray-500 text-sm mb-8">{c.successBody}</p>
        <div className="flex gap-3 justify-center">
          <Link href={localize("/shop/mypage")} className="px-6 py-3 bg-black text-white rounded-xl text-sm font-bold hover:bg-gray-900 transition-colors">{c.mypage}</Link>
          <Link href={localize("/shop")} className="px-6 py-3 border border-black rounded-xl text-sm font-bold hover:bg-black hover:text-white transition-colors">{c.backToShop}</Link>
        </div>
      </div>
    </div>
  );

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-2">
        <Link href={localize("/shop")} className="text-sm text-gray-400 hover:text-black transition-colors">{c.back}</Link>
        <LanguageSwitcher />
      </div>
      <div className="mb-10 mt-4">
        <h1 className="text-3xl font-black tracking-tighter mb-2">{c.title}</h1>
        <p className="text-gray-500 text-sm">{c.subtitle}</p>
      </div>
      <div className="bg-gray-50 rounded-2xl p-6 mb-8">
        <h2 className="font-black text-xs uppercase tracking-widest text-gray-400 mb-4">{c.howTitle}</h2>
        <div className="flex flex-wrap gap-2">
          {c.steps.map((s, i) => (
            <div key={i} className="flex items-center gap-1">
              {i > 0 && <span className="text-gray-300 text-xs">&#8594;</span>}
              <span className={`px-2 py-1 rounded-full text-xs font-bold ${i === 0 ? "bg-black text-white" : "bg-white border border-black/10 text-gray-500"}`}>{s}</span>
            </div>
          ))}
        </div>
      </div>
      {!user ? (
        <div className="border border-black/10 rounded-2xl p-8 text-center">
          <p className="text-gray-600 mb-4 text-sm">{c.loginPrompt}</p>
          <Link href={localize("/shop/auth/login")} className="inline-block bg-black text-white px-6 py-3 rounded-xl text-sm font-bold hover:bg-gray-900 transition-colors">{c.loginBtn}</Link>
        </div>
      ) : (
        <div className="space-y-6">
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-3">{c.detailLabel}</label>
            <textarea value={detail} onChange={(e) => setDetail(e.target.value)} rows={6}
              className="w-full border border-black/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-black resize-none"
              placeholder={c.detailPlaceholder} />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-3">
              {c.budgetLabel} <span className="normal-case font-normal text-gray-400">- {c.budgetNote}</span>
            </label>
            <input type="number" value={budget} onChange={(e) => setBudget(e.target.value)}
              className="w-full border border-black/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-black"
              placeholder={c.budgetPlaceholder} />
          </div>
          {error && <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm text-red-600">{error}</div>}
          <button onClick={handleSubmit} disabled={submitting || !detail.trim()}
            className="w-full bg-black text-white rounded-xl py-4 font-bold hover:bg-gray-900 transition-colors disabled:opacity-50">
            {submitting ? c.submitting : c.submit}
          </button>
        </div>
      )}
    </div>
  );
}
