"use client";
import { useCart } from "./cart-context";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { getMyProfile } from "@/lib/supabase-queries";
import { supabase } from "@/lib/supabaseClient";
import { useLanguage } from "@/components/providers/language-provider";

export function CheckoutClient() {
  const { language: lang, localize } = useLanguage();
  const { items, totalPrice } = useCart();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  const [checkoutError, setCheckoutError] = useState("");
  const [postalLoading, setPostalLoading] = useState(false);
  const router = useRouter();

  const [shipping, setShipping] = useState({
    lastName: "",
    firstName: "",
    postalCode: "",
    prefecture: "",
    city: "",
    address1: "",
    address2: "",
    country: "Japan",
  });

  // All items digital/skill -> no physical shipping needed
  const isAllDigital = items.every(i => i.type === "digital" || i.type === "skill");

  const requiredFields = isAllDigital
    ? []
    : [shipping.lastName, shipping.firstName, shipping.postalCode, shipping.prefecture, shipping.city, shipping.address1];

  const canCheckout = requiredFields.every(v => v.trim().length > 0) && items.length > 0 && !loading;

  useEffect(() => {
    async function init() {
      if (!supabase) {
        setCheckoutError(lang === "zh" ? "此环境尚未配置商店认证。" : lang === "ko" ? "이 환경에는 숍 인증이 설정되어 있지 않습니다." : lang === "es" ? "La autenticación de la tienda no está configurada en este entorno." : lang === "fr" ? "L'authentification de la boutique n'est pas configurée dans cet environnement." : lang === "de" ? "Die Shop-Authentifizierung ist in dieser Umgebung nicht konfiguriert." : lang === "it" ? "L'autenticazione dello shop non è configurata in questo ambiente." : lang === "pt" ? "A autenticação da loja não está configurada neste ambiente." : lang === "nl" ? "De winkelauthenticatie is niet geconfigureerd in deze omgeving." : lang === "ar" ? "مصادقة المتجر غير مهيأة في هذه البيئة." : lang === "ru" ? "Аутентификация магазина не настроена в этой среде."  : lang === "tr" ? "Bu ortamda mağaza kimlik doğrulaması yapılandırılmamış." : lang === "pl" ? "Uwierzytelnianie sklepu nie jest skonfigurowane w tym środowisku." : lang === "sv" ? "Butikens autentisering är inte konfigurerad i den här miljön.": "Shop authentication is not configured in this environment.");
        setLoading(false);
        return;
      }
      const { data: { user: authUser } } = await supabase.auth.getUser();
      if (!authUser) {
        router.push(localize("/shop/auth/login") + "?next=" + localize("/shop/checkout"));
        return;
      }
      const profile = await getMyProfile();
      setUser(authUser);
      if (profile) {
        setShipping({
          lastName: profile.last_name || "",
          firstName: profile.first_name || "",
          postalCode: profile.postal_code || "",
          prefecture: profile.prefecture || "",
          city: profile.city || "",
          address1: profile.address_line1 || "",
          address2: profile.address_line2 || "",
          country: profile.country || "Japan",
        });
      }
      setLoading(false);
    }
    init();
  }, [router]);

  const fetchAddress = async () => {
    if (shipping.postalCode.replace(/-/g, "").length < 7) return;
    setPostalLoading(true);
    try {
      const code = shipping.postalCode.replace(/-/g, "");
      const res = await fetch(`https://zipcloud.ibsnet.co.jp/api/search?zipcode=${code}`);
      const data = await res.json();
      if (data.results?.[0]) {
        setShipping(s => ({
          ...s,
          prefecture: data.results[0].address1,
          city: data.results[0].address2 + data.results[0].address3,
        }));
      }
    } catch {}
    setPostalLoading(false);
  };

  const handleCheckout = async () => {
    setCheckoutError("");
    if (!isAllDigital && !canCheckout) {
      setCheckoutError(lang === "zh" ? "请填写必填的配送信息后再继续。" : lang === "ko" ? "필수 배송 정보를 입력한 뒤 계속해 주세요." : lang === "es" ? "Completa los campos de envío obligatorios antes de continuar." : lang === "fr" ? "Veuillez remplir les champs de livraison obligatoires avant de continuer." : lang === "de" ? "Bitte füllen Sie vor dem Fortfahren die erforderlichen Lieferfelder aus." : lang === "it" ? "Compila i campi di consegna obbligatori prima di continuare." : lang === "pt" ? "Preencha os campos de envio obrigatórios antes de continuar." : lang === "nl" ? "Vul de verplichte verzendvelden in voordat je verdergaat." : lang === "ar" ? "يرجى إكمال حقول الشحن المطلوبة قبل المتابعة." : lang === "ru" ? "Заполните обязательные поля доставки, прежде чем продолжить."  : lang === "tr" ? "Devam etmeden önce zorunlu teslimat bilgilerini doldurun." : lang === "pl" ? "Przed kontynuowaniem wypełnij wymagane pola dotyczące wysyłki." : lang === "sv" ? "Fyll i de obligatoriska fraktuppgifterna innan du fortsätter.": "Please complete the required shipping fields before continuing.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/shop/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items, userId: user?.id, shipping: isAllDigital ? null : shipping }),
      });
      const data = await res.json();
      console.log("[checkout] response:", res.status, data);
      if (data.url) {
        window.location.href = data.url;
        return; // prevent finally from resetting loading
      }
      // Error path
      const msg = data.error || `Server error (${res.status})`;
      setCheckoutError(msg);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err: any) {
      console.error("[checkout] fetch error:", err);
      setCheckoutError(err?.message || (lang === "zh" ? "无法开始结账，请重试。" : lang === "ko" ? "결제를 시작할 수 없습니다. 다시 시도해 주세요." : lang === "es" ? "No se pudo iniciar el pago. Inténtalo de nuevo." : lang === "fr" ? "Impossible de démarrer le paiement. Veuillez réessayer." : lang === "de" ? "Die Zahlung konnte nicht gestartet werden. Bitte versuchen Sie es erneut." : lang === "it" ? "Impossibile avviare il pagamento. Riprova." : lang === "pt" ? "Não foi possível iniciar o pagamento. Tente novamente." : lang === "nl" ? "Het afrekenen starten is mislukt. Probeer het opnieuw." : lang === "ar" ? "فشل بدء إتمام الشراء. يرجى المحاولة مرة أخرى." : lang === "ru" ? "Не удалось начать оформление. Повторите попытку."  : lang === "tr" ? "Ödeme başlatılamadı. Lütfen tekrar deneyin." : lang === "pl" ? "Nie udało się rozpocząć finalizacji zakupu. Spróbuj ponownie." : lang === "sv" ? "Det gick inte att starta kassan. Försök igen.": "Failed to initiate checkout. Please try again."));
      window.scrollTo({ top: 0, behavior: "smooth" });
    } finally {
      setLoading(false);
    }
  };

  const inputClass = "w-full p-4 bg-gray-50 rounded-2xl text-sm font-bold border border-black/5 focus:bg-white focus:border-black/20 focus:outline-none transition-colors";
  const labelClass = "text-[10px] font-black text-gray-400 uppercase tracking-widest";

  if (loading && !user) return (
    <div className="max-w-4xl mx-auto px-4 py-24 text-center">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-black mx-auto" />
    </div>
  );

  if (!supabase) return (
    <div className="max-w-3xl mx-auto px-4 py-24">
      <div className="rounded-3xl border border-black/10 bg-gray-50 p-8 text-center">
        <h1 className="text-2xl font-black tracking-tight mb-3">{lang === "zh" ? "无法结账" : lang === "ko" ? "결제할 수 없습니다" : lang === "es" ? "Pago no disponible" : lang === "fr" ? "Paiement indisponible" : lang === "de" ? "Zahlung nicht verfügbar" : lang === "it" ? "Pagamento non disponibile" : lang === "pt" ? "Pagamento indisponível" : lang === "nl" ? "Afrekenen niet beschikbaar" : lang === "ar" ? "إتمام الشراء غير متاح" : lang === "ru" ? "Оформление недоступно"  : lang === "tr" ? "Ödeme kullanılamıyor" : lang === "pl" ? "Finalizacja zakupu niedostępna" : lang === "sv" ? "Kassan är inte tillgänglig": "Checkout unavailable"}</h1>
        <p className="text-sm font-bold text-gray-500">{checkoutError}</p>
      </div>
    </div>
  );

  if (items.length === 0) { router.push(localize("/shop/cart")); return null; }

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-400 mb-8">
        <a href={localize("/shop")} className="hover:text-black transition-colors">{lang === "zh" ? "商店" : lang === "ko" ? "숍" : lang === "es" ? "Tienda" : lang === "fr" ? "Boutique" : lang === "de" ? "Shop" : lang === "it" ? "Shop" : lang === "pt" ? "Loja" : lang === "nl" ? "Winkel" : lang === "ar" ? "المتجر" : lang === "ru" ? "Магазин"  : lang === "tr" ? "Mağaza" : lang === "pl" ? "Sklep" : lang === "sv" ? "Butik": "Shop"}</a>
        <span>/</span>
        <a href={localize("/shop/cart")} className="hover:text-black transition-colors">{lang === "zh" ? "购物车" : lang === "ko" ? "장바구니" : lang === "es" ? "Carrito" : lang === "fr" ? "Panier" : lang === "de" ? "Warenkorb" : lang === "it" ? "Carrello" : lang === "pt" ? "Carrinho" : lang === "nl" ? "Winkelwagen" : lang === "ar" ? "سلة التسوق" : lang === "ru" ? "Корзина"  : lang === "tr" ? "Sepet" : lang === "pl" ? "Koszyk" : lang === "sv" ? "Varukorg": "Cart"}</a>
        <span>/</span>
        <span className="text-black font-medium">{lang === "zh" ? "结账" : lang === "ko" ? "결제" : lang === "es" ? "Pago" : lang === "fr" ? "Paiement" : lang === "de" ? "Zahlung" : lang === "it" ? "Pagamento" : lang === "pt" ? "Pagamento" : lang === "nl" ? "Afrekenen" : lang === "ar" ? "إتمام الشراء" : lang === "ru" ? "Оформление заказа"  : lang === "tr" ? "Ödeme" : lang === "pl" ? "Finalizacja zakupu" : lang === "sv" ? "Kassa": "Checkout"}</span>
      </div>

      <h1 className="text-4xl font-black tracking-tighter mb-10">{lang === "zh" ? "结账" : lang === "ko" ? "결제" : lang === "es" ? "Pago" : lang === "fr" ? "Paiement" : lang === "de" ? "Zahlung" : lang === "it" ? "Pagamento" : lang === "pt" ? "Pagamento" : lang === "nl" ? "Afrekenen" : lang === "ar" ? "إتمام الشراء" : lang === "ru" ? "Оформление заказа"  : lang === "tr" ? "Ödeme" : lang === "pl" ? "Finalizacja zakupu" : lang === "sv" ? "Kassa": "Checkout"}</h1>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Left: Forms */}
        <div className="flex-1 space-y-10">

          {/* Digital-only notice */}
          {isAllDigital && (
            <div className="flex items-start gap-3 p-4 bg-blue-50 border border-blue-100 rounded-2xl">
              <span className="text-xl">⚡</span>
              <div>
                <p className="font-black text-sm text-blue-800">{lang === "zh" ? "数字交付" : lang === "ko" ? "디지털 배송" : lang === "es" ? "Entrega digital" : lang === "fr" ? "Livraison numérique" : lang === "de" ? "Digitale Lieferung" : lang === "it" ? "Consegna digitale" : lang === "pt" ? "Entrega digital" : lang === "nl" ? "Digitale levering" : lang === "ar" ? "التسليم الرقمي" : lang === "ru" ? "Цифровая доставка"  : lang === "tr" ? "Dijital teslimat" : lang === "pl" ? "Dostawa cyfrowa" : lang === "sv" ? "Digital leverans": "Digital Delivery"}</p>
                <p className="text-xs text-blue-600 mt-0.5">{lang === "zh" ? "无需填写配送地址。付款后内容将发送至您的邮箱。" : lang === "ko" ? "배송 주소 입력이 필요 없습니다. 결제 후 콘텐츠가 이메일로 전송됩니다." : lang === "es" ? "No se requiere dirección de envío. El contenido se enviará a tu correo tras el pago." : lang === "fr" ? "Aucune adresse de livraison requise. Le contenu sera envoyé à votre adresse e-mail après le paiement." : lang === "de" ? "Keine Lieferadresse erforderlich. Der Inhalt wird nach der Zahlung an Ihre E-Mail-Adresse gesendet." : lang === "it" ? "Nessun indirizzo di consegna richiesto. Il contenuto verrà inviato al tuo indirizzo e-mail dopo il pagamento." : lang === "pt" ? "Não é necessário endereço de envio. O conteúdo será enviado para o seu e-mail após o pagamento." : lang === "nl" ? "Geen verzendadres nodig. De inhoud wordt na betaling naar je e-mail gestuurd." : lang === "ar" ? "لا يلزم عنوان شحن. سيُرسل المحتوى إلى بريدك الإلكتروني بعد الدفع." : lang === "ru" ? "Адрес доставки не требуется. Контент будет отправлен на вашу почту после оплаты."  : lang === "tr" ? "Teslimat adresi gerekmez. İçerik, ödemeden sonra e-postanıza gönderilir." : lang === "pl" ? "Adres wysyłki nie jest wymagany. Treść zostanie dostarczona na Twój adres e-mail po płatności." : lang === "sv" ? "Ingen leveransadress krävs. Innehållet levereras till din e-postadress efter betalning.": "No shipping address required. Content will be delivered to your email after payment."}</p>
              </div>
            </div>
          )}

          {/* Shipping Info */}
          {!isAllDigital && (
            <section className="space-y-5">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 bg-black text-white rounded-full flex items-center justify-center font-black text-xs">1</div>
                <h2 className="text-lg font-black uppercase tracking-tight">{lang === "zh" ? "配送信息" : lang === "ko" ? "배송 정보" : lang === "es" ? "Información de envío" : lang === "fr" ? "Informations de livraison" : lang === "de" ? "Lieferinformationen" : lang === "it" ? "Informazioni di consegna" : lang === "pt" ? "Informações de envio" : lang === "nl" ? "Verzendgegevens" : lang === "ar" ? "معلومات الشحن" : lang === "ru" ? "Информация о доставке"  : lang === "tr" ? "Teslimat Bilgileri" : lang === "pl" ? "Informacje o wysyłce" : lang === "sv" ? "Fraktinformation": "Shipping Information"}</h2>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className={labelClass}>{lang === "zh" ? "姓" : lang === "ko" ? "성" : lang === "es" ? "Apellidos" : lang === "fr" ? "Nom de famille" : lang === "de" ? "Nachname" : lang === "it" ? "Cognome" : lang === "pt" ? "Sobrenome" : lang === "nl" ? "Achternaam" : lang === "ar" ? "اسم العائلة" : lang === "ru" ? "Фамилия"  : lang === "tr" ? "Soyad" : lang === "pl" ? "Nazwisko" : lang === "sv" ? "Efternamn": "Last Name"} <span className="text-red-400">*</span></label>
                  <input type="text" value={shipping.lastName}
                    onChange={e => setShipping({ ...shipping, lastName: e.target.value })}
                    className={inputClass} placeholder="Yamada" />
                </div>
                <div className="space-y-1.5">
                  <label className={labelClass}>{lang === "zh" ? "名" : lang === "ko" ? "이름" : lang === "es" ? "Nombre" : lang === "fr" ? "Prénom" : lang === "de" ? "Vorname" : lang === "it" ? "Nome" : lang === "pt" ? "Nome" : lang === "nl" ? "Voornaam" : lang === "ar" ? "الاسم الأول" : lang === "ru" ? "Имя"  : lang === "tr" ? "Ad" : lang === "pl" ? "Imię" : lang === "sv" ? "Förnamn": "First Name"} <span className="text-red-400">*</span></label>
                  <input type="text" value={shipping.firstName}
                    onChange={e => setShipping({ ...shipping, firstName: e.target.value })}
                    className={inputClass} placeholder="Taro" />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className={labelClass}>{lang === "zh" ? "邮政编码" : lang === "ko" ? "우편번호" : lang === "es" ? "Código postal" : lang === "fr" ? "Code postal" : lang === "de" ? "Postleitzahl" : lang === "it" ? "Codice postale" : lang === "pt" ? "Código postal" : lang === "nl" ? "Postcode" : lang === "ar" ? "الرمز البريدي" : lang === "ru" ? "Почтовый индекс"  : lang === "tr" ? "Posta Kodu" : lang === "pl" ? "Kod pocztowy" : lang === "sv" ? "Postnummer": "Postal Code"} <span className="text-red-400">*</span></label>
                <div className="flex gap-2">
                  <input type="text" value={shipping.postalCode}
                    onChange={e => setShipping({ ...shipping, postalCode: e.target.value.replace(/[^0-9-]/g, "").slice(0, 8) })}
                    onBlur={fetchAddress}
                    className={inputClass + " flex-1"} placeholder="1234567" maxLength={8} />
                  <button onClick={fetchAddress} disabled={shipping.postalCode.replace(/-/g, "").length < 7 || postalLoading}
                    className="px-4 py-3 bg-black text-white rounded-2xl text-xs font-bold hover:bg-gray-900 disabled:opacity-40 whitespace-nowrap">
                    {postalLoading ? "..." : lang === "zh" ? "自动填写" : lang === "ko" ? "자동 입력" : lang === "es" ? "Autocompletar" : lang === "fr" ? "Remplissage auto." : lang === "de" ? "Automatisch ausfüllen." : lang === "it" ? "Compila automaticamente." : lang === "pt" ? "Preencher automaticamente" : lang === "nl" ? "Automatisch invullen" : lang === "ar" ? "الملء التلقائي" : lang === "ru" ? "Заполнить автоматически"  : lang === "tr" ? "Otomatik doldur" : lang === "pl" ? "Uzupełnij automatycznie" : lang === "sv" ? "Fyll i automatiskt": "Auto-fill"}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className={labelClass}>{lang === "zh" ? "都道府县" : lang === "ko" ? "도도부현" : lang === "es" ? "Prefectura" : lang === "fr" ? "Préfecture" : lang === "de" ? "Präfektur" : lang === "it" ? "Prefettura" : lang === "pt" ? "Província" : lang === "nl" ? "Prefectuur" : lang === "ar" ? "المحافظة" : lang === "ru" ? "Префектура"  : lang === "tr" ? "İl (Prefektörlük)" : lang === "pl" ? "Prefektura" : lang === "sv" ? "Prefektur": "Prefecture"} <span className="text-red-400">*</span></label>
                  <input type="text" value={shipping.prefecture}
                    onChange={e => setShipping({ ...shipping, prefecture: e.target.value })}
                    className={inputClass} placeholder="Tokyo" />
                </div>
                <div className="space-y-1.5">
                  <label className={labelClass}>{lang === "zh" ? "市区町村" : lang === "ko" ? "시구정촌" : lang === "es" ? "Ciudad" : lang === "fr" ? "Ville" : lang === "de" ? "Stadt" : lang === "it" ? "Città" : lang === "pt" ? "Cidade" : lang === "nl" ? "Stad" : lang === "ar" ? "المدينة" : lang === "ru" ? "Город"  : lang === "tr" ? "Şehir" : lang === "pl" ? "Miasto" : lang === "sv" ? "Stad": "City"} <span className="text-red-400">*</span></label>
                  <input type="text" value={shipping.city}
                    onChange={e => setShipping({ ...shipping, city: e.target.value })}
                    className={inputClass} placeholder="Shibuya-ku" />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className={labelClass}>{lang === "zh" ? "地址（1）" : lang === "ko" ? "주소(1)" : lang === "es" ? "Dirección (línea 1)" : lang === "fr" ? "Adresse (ligne 1)" : lang === "de" ? "Adresse (Zeile 1)" : lang === "it" ? "Indirizzo (riga 1)" : lang === "pt" ? "Endereço (linha 1)" : lang === "nl" ? "Adresregel 1" : lang === "ar" ? "سطر العنوان 1" : lang === "ru" ? "Адрес, строка 1"  : lang === "tr" ? "Adres (1. satır)" : lang === "pl" ? "Adres, linia 1" : lang === "sv" ? "Adressrad 1": "Address Line 1"} <span className="text-red-400">*</span></label>
                <input type="text" value={shipping.address1}
                  onChange={e => setShipping({ ...shipping, address1: e.target.value })}
                  className={inputClass} placeholder="1-2-3 Shinjuku" />
              </div>

              <div className="space-y-1.5">
                <label className={labelClass}>{lang === "zh" ? "地址（2）" : lang === "ko" ? "주소(2)" : lang === "es" ? "Dirección (línea 2)" : lang === "fr" ? "Adresse (ligne 2)" : lang === "de" ? "Adresse (Zeile 2)" : lang === "it" ? "Indirizzo (riga 2)" : lang === "pt" ? "Endereço (linha 2)" : lang === "nl" ? "Adresregel 2" : lang === "ar" ? "سطر العنوان 2" : lang === "ru" ? "Адрес, строка 2"  : lang === "tr" ? "Adres (2. satır)" : lang === "pl" ? "Adres, linia 2" : lang === "sv" ? "Adressrad 2": "Address Line 2"} <span className="text-gray-300">(Optional)</span></label>
                <input type="text" value={shipping.address2}
                  onChange={e => setShipping({ ...shipping, address2: e.target.value })}
                  className={inputClass} placeholder="Room 101" />
              </div>

              <div className="space-y-1.5">
                <label className={labelClass}>{lang === "zh" ? "国家" : lang === "ko" ? "국가" : lang === "es" ? "País" : lang === "fr" ? "Pays" : lang === "de" ? "Land" : lang === "it" ? "Paese" : lang === "pt" ? "País" : lang === "nl" ? "Land" : lang === "ar" ? "الدولة" : lang === "ru" ? "Страна"  : lang === "tr" ? "Ülke" : lang === "pl" ? "Kraj" : lang === "sv" ? "Land": "Country"} <span className="text-red-400">*</span></label>
                <select value={shipping.country}
                  onChange={e => setShipping({ ...shipping, country: e.target.value })}
                  className={inputClass + " bg-gray-50 appearance-none"}>
                  {["Japan","United States","United Kingdom","Australia","Canada","France","Germany","Italy","Spain","Netherlands","Belgium","Singapore","China","South Korea","Taiwan","Hong Kong","Other"].map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
            </section>
          )}

          {/* Payment */}
          <section className="space-y-4">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-8 bg-black text-white rounded-full flex items-center justify-center font-black text-xs">{isAllDigital ? "1" : "2"}</div>
              <h2 className="text-lg font-black uppercase tracking-tight">{lang === "zh" ? "支付" : lang === "ko" ? "결제" : lang === "es" ? "Pago" : lang === "fr" ? "Paiement" : lang === "de" ? "Zahlung" : lang === "it" ? "Pagamento" : lang === "pt" ? "Pagamento" : lang === "nl" ? "Betaling" : lang === "ar" ? "الدفع" : lang === "ru" ? "Оплата"  : lang === "tr" ? "Ödeme" : lang === "pl" ? "Płatność" : lang === "sv" ? "Betalning": "Payment"}</h2>
            </div>
            <div className="p-6 border border-black/10 rounded-2xl bg-gray-50 flex items-center gap-4">
              <span className="text-3xl">💳</span>
              <div>
                <p className="font-bold text-sm">{lang === "zh" ? "Stripe 安全结账" : lang === "ko" ? "Stripe 안전 결제" : lang === "es" ? "Pago seguro con Stripe" : lang === "fr" ? "Paiement sécurisé avec Stripe" : lang === "de" ? "Sichere Zahlung mit Stripe" : lang === "it" ? "Pagamento sicuro con Stripe" : lang === "pt" ? "Pagamento seguro com Stripe" : lang === "nl" ? "Veilig afrekenen met Stripe" : lang === "ar" ? "إتمام شراء آمن عبر Stripe" : lang === "ru" ? "Безопасное оформление через Stripe"  : lang === "tr" ? "Stripe ile güvenli ödeme" : lang === "pl" ? "Bezpieczna finalizacja zakupu Stripe" : lang === "sv" ? "Säker kassa med Stripe": "Stripe Secure Checkout"}</p>
                <p className="text-xs text-gray-400 mt-0.5">{lang === "zh" ? "支持信用卡、Apple Pay、Google Pay 等" : lang === "ko" ? "신용카드, Apple Pay, Google Pay 등 지원" : lang === "es" ? "Tarjeta de crédito, Apple Pay, Google Pay y más" : lang === "fr" ? "Carte de crédit, Apple Pay, Google Pay et plus" : lang === "de" ? "Kreditkarte, Apple Pay, Google Pay und mehr" : lang === "it" ? "Carta di credito, Apple Pay, Google Pay e altro" : lang === "pt" ? "Cartão de crédito, Apple Pay, Google Pay e mais" : lang === "nl" ? "Creditcard, Apple Pay, Google Pay en meer" : lang === "ar" ? "بطاقة ائتمان وApple Pay وGoogle Pay وغيرها" : lang === "ru" ? "Банковская карта, Apple Pay, Google Pay и другое"  : lang === "tr" ? "Kredi kartı, Apple Pay, Google Pay ve daha fazlası" : lang === "pl" ? "Karta kredytowa, Apple Pay, Google Pay i inne" : lang === "sv" ? "Kreditkort, Apple Pay, Google Pay med mera": "Credit card, Apple Pay, Google Pay and more"}</p>
              </div>
            </div>
            {checkoutError && (
              <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-bold text-red-600">
                {checkoutError}
              </div>
            )}
          </section>
        </div>

        {/* Right: Order Summary */}
        <div className="w-full lg:w-[380px]">
          <div className="bg-black text-white rounded-3xl p-8 shadow-2xl sticky top-8">
            <h2 className="text-base font-black uppercase tracking-widest mb-6">{lang === "zh" ? "订单摘要" : lang === "ko" ? "주문 요약" : lang === "es" ? "Resumen del pedido" : lang === "fr" ? "Récapitulatif de la commande" : lang === "de" ? "Bestellübersicht" : lang === "it" ? "Riepilogo dell'ordine" : lang === "pt" ? "Resumo do pedido" : lang === "nl" ? "Besteloverzicht" : lang === "ar" ? "ملخص الطلب" : lang === "ru" ? "Сводка заказа"  : lang === "tr" ? "Sipariş Özeti" : lang === "pl" ? "Podsumowanie zamówienia" : lang === "sv" ? "Beställningssammanfattning": "Order Summary"}</h2>

            <div className="space-y-4 mb-8 max-h-[280px] overflow-y-auto">
              {items.map(item => (
                <div key={item.id} className="flex justify-between items-start gap-4">
                  <div className="flex items-start gap-3 flex-1 min-w-0">
                    {item.image_url ? (
                      <img src={item.image_url} alt={item.name_en} className="w-10 h-10 rounded-lg object-cover shrink-0" />
                    ) : (
                      <div className="w-10 h-10 rounded-lg bg-white/10 shrink-0" />
                    )}
                    <div className="min-w-0">
                      <p className="font-bold text-sm leading-tight truncate">{item.name_en}</p>
                      <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-0.5">
                        {item.type} · Qty {item.quantity}
                      </p>
                    </div>
                  </div>
                  <p className="font-black text-sm shrink-0">&yen;{(item.price * item.quantity).toLocaleString()}</p>
                </div>
              ))}
            </div>

            <div className="space-y-3 pt-6 border-t border-white/10 mb-8">
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-400 text-[10px] font-black uppercase tracking-widest">{lang === "zh" ? "小计" : lang === "ko" ? "소계" : lang === "es" ? "Subtotal" : lang === "fr" ? "Sous-total" : lang === "de" ? "Zwischensumme" : lang === "it" ? "Subtotale" : lang === "pt" ? "Subtotal" : lang === "nl" ? "Subtotaal" : lang === "ar" ? "المجموع الفرعي" : lang === "ru" ? "Промежуточный итог"  : lang === "tr" ? "Ara Toplam" : lang === "pl" ? "Suma częściowa" : lang === "sv" ? "Delsumma": "Subtotal"}</span>
                <span className="font-bold text-gray-200">&yen;{totalPrice.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-400 text-[10px] font-black uppercase tracking-widest">{lang === "zh" ? "配送" : lang === "ko" ? "배송" : lang === "es" ? "Envío" : lang === "fr" ? "Livraison" : lang === "de" ? "Lieferung" : lang === "it" ? "Consegna" : lang === "pt" ? "Envio" : lang === "nl" ? "Verzending" : lang === "ar" ? "الشحن" : lang === "ru" ? "Доставка"  : lang === "tr" ? "Kargo" : lang === "pl" ? "Wysyłka" : lang === "sv" ? "Frakt": "Shipping"}</span>
                <span className="font-bold text-green-400">{isAllDigital ? "N/A" : "FREE"}</span>
              </div>
              <div className="pt-4 border-t border-white/10 flex justify-between items-center">
                <span className="font-black text-lg uppercase tracking-tight">{lang === "zh" ? "合计" : lang === "ko" ? "합계" : lang === "es" ? "Total" : lang === "fr" ? "Total" : lang === "de" ? "Gesamt" : lang === "it" ? "Totale" : lang === "pt" ? "Total" : lang === "nl" ? "Totaal" : lang === "ar" ? "الإجمالي" : lang === "ru" ? "Итого"  : lang === "tr" ? "Toplam" : lang === "pl" ? "Razem" : lang === "sv" ? "Totalt": "Total"}</span>
                <span className="font-black text-3xl">&yen;{totalPrice.toLocaleString()}</span>
              </div>
            </div>

            <button onClick={handleCheckout} disabled={!isAllDigital && !canCheckout}
              className="w-full py-5 bg-white text-black rounded-2xl font-black text-sm hover:bg-gray-100 transition-all shadow-lg active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed">
              {loading ? (lang === "zh" ? "跳转中..." : lang === "ko" ? "이동 중..." : lang === "es" ? "Redirigiendo..." : lang === "fr" ? "Redirection..." : lang === "de" ? "Weiterleitung..." : lang === "it" ? "Reindirizzamento..." : lang === "pt" ? "Redirecionando..." : lang === "nl" ? "Doorverwijzen..." : lang === "ar" ? "جارٍ التحويل..." : lang === "ru" ? "Перенаправление..."  : lang === "tr" ? "Yönlendiriliyor..." : lang === "pl" ? "Przekierowywanie..." : lang === "sv" ? "Omdirigerar...": "Redirecting...") : lang === "zh" ? `支付 ¥${totalPrice.toLocaleString()}` : lang === "ko" ? `¥${totalPrice.toLocaleString()} 결제` : lang === "es" ? `Pagar ¥${totalPrice.toLocaleString()}` : lang === "fr" ? `Payer ¥${totalPrice.toLocaleString()}` : lang === "pt" ? `Pagar ¥${totalPrice.toLocaleString()}` : lang === "nl" ? `Betaal ¥${totalPrice.toLocaleString()}` : lang === "ar" ? `ادفع ¥${totalPrice.toLocaleString()}` : lang === "ru" ? `Оплатить ¥${totalPrice.toLocaleString()}`  : lang === "tr" ? `¥${totalPrice.toLocaleString()} öde` : lang === "pl" ? `Zapłać ¥${totalPrice.toLocaleString()}` : lang === "sv" ? `Betala ¥${totalPrice.toLocaleString()}`: `Pay ¥${totalPrice.toLocaleString()}`}
            </button>

            <p className="text-[10px] text-center text-gray-500 font-bold mt-5 uppercase tracking-widest">
              Secured by Stripe
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
