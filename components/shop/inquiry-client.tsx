"use client";

import { useState } from "react";
import { tr } from "@/lib/i18n";
import Link from "next/link";
import { useLanguage } from "@/components/providers/language-provider";

export function InquiryClient() {
  const { language: lang, localize } = useLanguage();
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    orderId: "",
    subject: "",
    message: "",
  });
  
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const t = {
    title: tr(lang, "ショップに関するお問い合わせ", "Shop Inquiry", "商店咨询", "숍 관련 문의", "Consulta sobre la tienda", "Question sur la boutique", "Frage zum Shop", "Domanda sullo shop", "Dúvida sobre a loja", "Winkelvraag", "استفسار عن المتجر", "Обращение в магазин", "Mağaza İletişimi", "Zapytanie do sklepu", "Förfrågan till butiken"),
    desc: tr(lang, "商品についてのご質問やご注文に関するお問い合わせはこちらからお願いいたします。", "Please use this form for questions about products or inquiries regarding your order.", "如对商品有疑问，或需要咨询订单相关事宜，请使用此表单联系。", "상품에 대한 질문이나 주문 관련 문의는 이곳으로 부탁드립니다.", "Usa este formulario para preguntas sobre productos o consultas sobre tu pedido.", "Utilisez ce formulaire pour toute question sur les produits ou votre commande.", "Nutzen Sie dieses Formular für Fragen zu Produkten oder Ihrer Bestellung.", "Usa questo modulo per domande sui prodotti o sul tuo ordine.", "Use este formulário para perguntas sobre produtos ou dúvidas sobre o seu pedido.", "Gebruik dit formulier voor vragen over producten of vragen over je bestelling.", "يرجى استخدام هذا النموذج للأسئلة عن المنتجات أو الاستفسارات المتعلقة بطلبك.", "Используйте эту форму для вопросов о товарах или обращений по вашему заказу.", "Ürünler hakkındaki sorularınız veya siparişinizle ilgili başvurularınız için bu formu kullanın.", "Użyj tego formularza w sprawie pytań o produkty lub zapytań dotyczących zamówienia.", "Använd det här formuläret för frågor om produkter eller förfrågningar om din beställning."),
    name: tr(lang, "お名前", "Name", "姓名", "이름", "Nombre", "Prénom", "Vorname", "Nome", "Nome", "Naam", "الاسم", "Имя", "Ad Soyad", "Imię i nazwisko", "Namn"),
    namePlaceholder: tr(lang, "山田 太郎", "John Doe", "张三", "홍길동", "Juan Pérez", "Jean Dupont", "Max Mustermann", "Mario Rossi", "João Silva", "Jan de Vries", "John Doe", "Иван Иванов", "Ahmet Yılmaz", "Jan Kowalski", "Erik Svensson"),
    email: tr(lang, "メールアドレス", "Email", "电子邮箱", "이메일 주소", "Correo electrónico", "Adresse e-mail", "E-Mail-Adresse", "Indirizzo e-mail", "E-mail", "E-mailadres", "البريد الإلكتروني", "Электронная почта", "E-posta", "Adres e-mail", "E-postadress"),
    emailPlaceholder: tr(lang, "example@example.com", "example@example.com", "example@example.com", "example@example.com", "example@example.com", "example@example.com", "example@example.com", "example@example.com", "example@example.com", "example@example.com", "example@example.com", "example@example.com", "example@example.com", "example@example.com", "example@example.com"),
    orderId: tr(lang, "注文番号（任意）", "Order ID (Optional)", "订单编号（可选）", "주문 번호(선택)", "N.º de pedido (opcional)", "N° de commande (facultatif)", "Bestellnummer (optional)", "Numero d'ordine (facoltativo)", "ID do pedido (opcional)", "Bestelnummer (optioneel)", "رقم الطلب (اختياري)", "Номер заказа (необязательно)", "Sipariş Numarası (İsteğe Bağlı)", "Numer zamówienia (opcjonalnie)", "Ordernummer (valfritt)"),
    orderIdPlaceholder: tr(lang, "例: ORD-12345", "e.g. ORD-12345", "例：ORD-12345", "예: ORD-12345", "ej.: ORD-12345", "ex. : ORD-12345", "z. B.: ORD-12345", "Es.: ORD-12345", "Ex.: ORD-12345", "bijv. ORD-12345", "مثال: ORD-12345", "например: ORD-12345", "örn. ORD-12345", "np. ORD-12345", "t.ex. ORD-12345"),
    subject: tr(lang, "件名", "Subject", "主题", "제목", "Asunto", "Objet", "Betreff", "Oggetto", "Assunto", "Onderwerp", "الموضوع", "Тема", "Konu", "Temat", "Ämne"),
    subjectPlaceholder: tr(lang, "商品の配送について", "Regarding product delivery", "关于商品配送", "상품 배송에 관하여", "Sobre la entrega del producto", "À propos de la livraison du produit", "Zur Produktlieferung", "Per la consegna del prodotto", "Sobre a entrega do produto", "Over de productlevering", "بشأن تسليم المنتج", "О доставке товара", "Ürün teslimatı hakkında", "W sprawie dostawy produktu", "Angående produktleverans"),
    message: tr(lang, "お問い合わせ内容", "Message", "咨询内容", "문의 내용", "Mensaje", "Message", "Nachricht", "Messaggio", "Mensagem", "Bericht", "الرسالة", "Сообщение", "Mesaj", "Wiadomość", "Meddelande"),
    messagePlaceholder: tr(lang, "お問い合わせ内容をご記入ください", "Please enter your message here", "请填写咨询内容", "문의 내용을 입력해 주세요", "Escribe tu mensaje aquí", "Écrivez votre message ici", "Schreiben Sie hier Ihre Nachricht", "Scrivi qui il tuo messaggio", "Escreva a sua mensagem aqui", "Schrijf hier je bericht", "يرجى كتابة رسالتك هنا", "Введите ваше сообщение", "Lütfen mesajınızı buraya yazın", "Wpisz tutaj swoją wiadomość", "Skriv ditt meddelande här"),
    submit: tr(lang, "送信する", "Send Message", "发送", "전송하기", "Enviar mensaje", "Envoyer le message", "Nachricht senden", "Invia il messaggio", "Enviar mensagem", "Bericht versturen", "إرسال الرسالة", "Отправить", "Mesaj Gönder", "Wyślij wiadomość", "Skicka meddelande"),
    submitting: tr(lang, "送信中...", "Sending...", "发送中...", "전송 중...", "Enviando...", "Envoi en cours...", "Wird gesendet...", "Invio in corso...", "Enviando...", "Versturen...", "جارٍ الإرسال...", "Отправка...", "Gönderiliyor...", "Wysyłanie...", "Skickar..."),
    success: tr(lang, "お問い合わせを送信しました。内容を確認次第、ご連絡いたします。", "Your inquiry has been sent. We will get back to you shortly.", "咨询已发送。我们确认后会尽快与您联系。", "문의를 전송했습니다. 내용을 확인한 뒤 연락드리겠습니다.", "Tu consulta se ha enviado. Te responderemos en breve.", "Votre demande a été envoyée. Nous vous répondrons sous peu.", "Ihre Anfrage wurde gesendet. Wir antworten in Kürze.", "La tua richiesta è stata inviata. Risponderemo a breve.", "A sua dúvida foi enviada. Responderemos em breve.", "Je vraag is verstuurd. We nemen binnenkort contact met je op.", "تم إرسال استفسارك. سنعود إليك قريبًا.", "Ваше обращение отправлено. Мы свяжемся с вами в ближайшее время.", "Başvurunuz gönderildi. En kısa sürede size dönüş yapacağız.", "Twoje zapytanie zostało wysłane. Wkrótce się z Tobą skontaktujemy.", "Din förfrågan har skickats. Vi återkommer inom kort."),
    error: tr(lang, "エラーが発生しました。時間をおいて再度お試しください。", "An error occurred. Please try again later.", "发生错误，请稍后再试。", "오류가 발생했습니다. 잠시 후 다시 시도해 주세요.", "Se ha producido un error. Inténtalo de nuevo más tarde.", "Une erreur s'est produite. Veuillez réessayer plus tard.", "Ein Fehler ist aufgetreten. Bitte versuchen Sie es später erneut.", "Si è verificato un errore. Riprova più tardi.", "Ocorreu um erro. Tente novamente mais tarde.", "Er is een fout opgetreden. Probeer het later opnieuw.", "حدث خطأ. يرجى المحاولة مرة أخرى لاحقًا.", "Произошла ошибка. Повторите попытку позже.", "Bir hata oluştu. Lütfen daha sonra tekrar deneyin.", "Wystąpił błąd. Spróbuj ponownie później.", "Ett fel uppstod. Försök igen senare."),
    backToShop: tr(lang, "ショップに戻る", "Back to Shop", "返回商店", "숍으로 돌아가기", "Volver a la tienda", "Retour à la boutique", "Zurück zum Shop", "Torna allo shop", "Voltar à loja", "Terug naar winkel", "العودة إلى المتجر", "Назад в магазин", "Mağazaya Dön", "Powrót do sklepu", "Tillbaka till butiken"),
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    try {
      const res = await fetch("/api/shop/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to send message");
      }

      setStatus("success");
      setFormData({ name: "", email: "", orderId: "", subject: "", message: "" });
    } catch (err: any) {
      console.error("Submit error:", err);
      setStatus("error");
      setErrorMessage(err.message || t.error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50/50 py-12 md:py-20">
      <div className="max-w-3xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8 md:mb-12 text-center">
          <Link href={localize("/shop")} className="inline-flex items-center text-sm font-bold text-gray-500 hover:text-black transition-colors mb-6">
            ← {t.backToShop}
          </Link>
          <h1 className="text-3xl md:text-5xl font-black tracking-tighter mb-4">{t.title}</h1>
          <p className="text-gray-500 text-sm md:text-base">{t.desc}</p>
        </div>

        {/* Form Container */}
        <div className="bg-white border border-black/10 rounded-3xl p-6 md:p-10 shadow-xl">
          {status === "success" ? (
            <div className="text-center py-12 animate-in fade-in zoom-in duration-300">
              <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-4xl mx-auto mb-6">
                ✓
              </div>
              <h2 className="text-2xl font-black mb-4">{t.success}</h2>
              <button 
                onClick={() => setStatus("idle")}
                className="mt-8 px-8 py-3 bg-black text-white font-black uppercase tracking-widest text-sm rounded-full hover:bg-gray-800 transition-all"
              >
                {tr(lang, "新しく問い合わせる", "Send another inquiry", "再次咨询", "새로 문의하기", "Enviar otra consulta", "Envoyer une autre demande", "Weitere Anfrage senden", "Invia un'altra richiesta", "Enviar outra dúvida", "Nog een vraag versturen", "إرسال استفسار آخر", "Отправить ещё одно обращение", "Yeni başvuru gönder", "Wyślij kolejne zapytanie", "Skicka en ny förfrågan")}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Name */}
                <div className="space-y-2">
                  <label htmlFor="name" className="block text-sm font-bold text-gray-700">
                    {t.name} <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder={t.namePlaceholder}
                    className="w-full px-4 py-3 bg-gray-50 border border-black/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all"
                  />
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label htmlFor="email" className="block text-sm font-bold text-gray-700">
                    {t.email} <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder={t.emailPlaceholder}
                    className="w-full px-4 py-3 bg-gray-50 border border-black/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Order ID */}
                <div className="space-y-2">
                  <label htmlFor="orderId" className="block text-sm font-bold text-gray-700">
                    {t.orderId}
                  </label>
                  <input
                    type="text"
                    id="orderId"
                    name="orderId"
                    value={formData.orderId}
                    onChange={handleChange}
                    placeholder={t.orderIdPlaceholder}
                    className="w-full px-4 py-3 bg-gray-50 border border-black/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all"
                  />
                </div>

                {/* Subject */}
                <div className="space-y-2">
                  <label htmlFor="subject" className="block text-sm font-bold text-gray-700">
                    {t.subject}
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange as any}
                    className="w-full px-4 py-3 bg-gray-50 border border-black/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all appearance-none"
                  >
                    <option value="">{tr(lang, "選択してください", "Select a topic", "请选择", "선택해 주세요", "Selecciona un tema", "Sélectionnez un sujet", "Wählen Sie ein Thema", "Seleziona un argomento", "Selecione um tema", "Selecteer een onderwerp", "اختر موضوعًا", "Выберите тему", "Bir konu seçin", "Wybierz temat", "Välj ett ämne")}</option>
                    <option value="Order inquiry">{tr(lang, "ご注文について", "Order inquiry", "关于订单", "주문에 관하여", "Consulta sobre un pedido", "Question sur une commande", "Frage zu einer Bestellung", "Domanda su un ordine", "Dúvida sobre um pedido", "Vraag over een bestelling", "استفسار عن طلب", "Вопрос о заказе", "Sipariş hakkında", "Zapytanie o zamówienie", "Förfrågan om beställning")}</option>
                    <option value="Shipping inquiry">{tr(lang, "発送・配送について", "Shipping inquiry", "关于发货与配送", "발송·배송에 관하여", "Consulta sobre envíos", "Question sur la livraison", "Frage zur Lieferung", "Domanda sulla consegna", "Dúvida sobre a entrega", "Vraag over verzending", "استفسار عن الشحن", "Вопрос о доставке", "Kargo / teslimat hakkında", "Zapytanie o wysyłkę / dostawę", "Förfrågan om frakt / leverans")}</option>
                    <option value="Product question">{tr(lang, "商品について", "Product question", "关于商品", "상품에 관하여", "Pregunta sobre un producto", "Question sur un produit", "Frage zu einem Produkt", "Domanda su un prodotto", "Pergunta sobre um produto", "Productvraag", "سؤال عن منتج", "Вопрос о товаре", "Ürün hakkında", "Pytanie o produkt", "Produktfråga")}</option>
                    <option value="Commission request">{tr(lang, "コミッションについて", "Commission request", "关于委托", "커미션에 관하여", "Solicitud de encargo", "Demande de commande", "Auftragsanfrage", "Richiesta di commissione", "Pedido de encomenda", "Opdrachtverzoek", "طلب رسم خاص", "Запрос на индивидуальный заказ", "Özel sipariş talebi", "Zamówienie indywidualne", "Beställning av illustration")}</option>
                    <option value="Payment issue">{tr(lang, "お支払いについて", "Payment issue", "关于付款", "결제에 관하여", "Problema con el pago", "Problème de paiement", "Zahlungsproblem", "Problema di pagamento", "Problema de pagamento", "Betalingsprobleem", "مشكلة في الدفع", "Вопрос об оплате", "Ödeme hakkında", "Problem z płatnością", "Betalningsproblem")}</option>
                    <option value="Other">{tr(lang, "その他", "Other", "其他", "기타", "Otro", "Autre", "Sonstiges", "Altro", "Outro", "Overig", "أخرى", "Другое", "Diğer", "Inne", "Övrigt")}</option>
                  </select>
                </div>
              </div>

              {/* Message */}
              <div className="space-y-2">
                <label htmlFor="message" className="block text-sm font-bold text-gray-700">
                  {t.message} <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder={t.messagePlaceholder}
                  className="w-full px-4 py-3 bg-gray-50 border border-black/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all resize-y"
                />
              </div>

              {/* Error Message */}
              {status === "error" && (
                <div className="p-4 bg-red-50 text-red-600 rounded-xl text-sm font-bold border border-red-100">
                  {errorMessage}
                </div>
              )}

              {/* Submit Button */}
              <div className="pt-4">
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className={`w-full py-4 text-white font-black uppercase tracking-widest text-sm rounded-xl transition-all shadow-xl ${
                    status === "loading" 
                      ? "bg-gray-400 cursor-not-allowed" 
                      : "bg-black hover:bg-gray-800 hover:shadow-2xl hover:-translate-y-0.5"
                  }`}
                >
                  {status === "loading" ? t.submitting : t.submit}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
