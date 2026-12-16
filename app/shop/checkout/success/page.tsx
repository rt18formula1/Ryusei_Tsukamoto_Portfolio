"use client";
import { useEffect, useRef, useState } from "react";
import { useCart } from "@/components/shop/cart-context";
import Link from "next/link";
import { useLanguage } from "@/components/providers/language-provider";

export default function SuccessPage() {
  const { language: lang, localize } = useLanguage();
  const { clearCart, items, totalPrice } = useCart();
  const cleared = useRef(false);
  const [purchasedItems, setPurchasedItems] = useState<typeof items>([]);
  const [purchasedTotal, setPurchasedTotal] = useState(0);

  useEffect(() => {
    if (!cleared.current) {
      cleared.current = true;
      // Capture before clearing
      setPurchasedItems([...items]);
      setPurchasedTotal(totalPrice);
      clearCart();
      // Belt-and-suspenders: directly nuke localStorage in case state update races
      try { localStorage.removeItem("rt18_cart"); } catch {}
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="max-w-2xl mx-auto px-4 py-24">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="text-6xl mb-6">🏆</div>
        <h1 className="text-4xl font-black tracking-tighter mb-4">{lang === "zh" ? "支付成功！" : lang === "ko" ? "결제가 완료되었습니다!" : lang === "es" ? "¡Pago completado!" : lang === "fr" ? "Paiement terminé !" : lang === "de" ? "Zahlung abgeschlossen!" : lang === "it" ? "Pagamento completato!" : lang === "pt" ? "Pagamento concluído!" : lang === "nl" ? "Betaling voltooid!" : lang === "ar" ? "اكتمل الدفع!" : lang === "ru" ? "Оплата завершена!"  : lang === "tr" ? "Ödeme tamamlandı!" : lang === "pl" ? "Płatność zakończona!" : lang === "sv" ? "Betalningen är klar!": "Payment Successful!"}</h1>
        <p className="text-gray-500 max-w-sm mx-auto text-sm leading-relaxed">
          {lang === "zh" ? "感谢您的购买。我们已收到订单并正在处理，确认邮件已发送至您的邮箱。" : lang === "ko" ? "구매해 주셔서 감사합니다. 주문을 접수해 처리 중이며, 확인 메일을 이메일로 보냈습니다." : lang === "es" ? "Gracias por tu compra. Hemos recibido tu pedido y lo estamos procesando. Se ha enviado un correo de confirmación a tu bandeja de entrada." : lang === "fr" ? "Merci pour votre achat. Nous avons reçu votre commande et la traitons. Un e-mail de confirmation a été envoyé dans votre boîte de réception." : lang === "de" ? "Vielen Dank für Ihren Kauf. Wir haben Ihre Bestellung erhalten und bearbeiten sie. Eine Bestätigungs-E-Mail wurde an Ihr Postfach gesendet." : lang === "it" ? "Grazie per l'acquisto. Abbiamo ricevuto il tuo ordine e lo stiamo elaborando. Un'e-mail di conferma è stata inviata alla tua casella di posta." : lang === "pt" ? "Obrigado pela sua compra. Recebemos o seu pedido e estamos a processá-lo. Um e-mail de confirmação foi enviado para a sua caixa de entrada." : lang === "nl" ? "Bedankt voor je aankoop. We hebben je bestelling ontvangen en verwerken deze. Er is een bevestigingsmail naar je inbox gestuurd." : lang === "ar" ? "شكرًا لشرائك. لقد استلمنا طلبك ونقوم بمعالجته. وقد أُرسل بريد تأكيد إلى صندوق الوارد لديك." : lang === "ru" ? "Спасибо за покупку. Мы получили ваш заказ и обрабатываем его. Письмо с подтверждением отправлено на вашу почту."  : lang === "tr" ? "Satın aldığınız için teşekkürler. Siparişinizi aldık ve işleme koyduk. Onay e-postası adresinize gönderildi." : lang === "pl" ? "Dziękujemy za zakup. Otrzymaliśmy Twoje zamówienie i je realizujemy. E-mail z potwierdzeniem został wysłany na Twoją skrzynkę." : lang === "sv" ? "Tack för ditt köp. Vi har mottagit din beställning och behandlar den. Ett bekräftelsemejl har skickats till din inkorg.": <>Thank you for your purchase. We&apos;ve received your order and are processing it. A confirmation email has been sent to your inbox.</>}
        </p>
      </div>

      {/* Purchased items summary */}
      {purchasedItems.length > 0 && (
        <div className="bg-gray-50 rounded-3xl p-6 mb-10 border border-black/5">
          <h2 className="text-xs font-black uppercase tracking-widest text-gray-400 mb-5">{lang === "zh" ? "订单摘要" : lang === "ko" ? "주문 요약" : lang === "es" ? "Resumen del pedido" : lang === "fr" ? "Récapitulatif de la commande" : lang === "de" ? "Bestellübersicht" : lang === "it" ? "Riepilogo dell'ordine" : lang === "pt" ? "Resumo do pedido" : lang === "nl" ? "Besteloverzicht" : lang === "ar" ? "ملخص الطلب" : lang === "ru" ? "Сводка заказа"  : lang === "tr" ? "Sipariş Özeti" : lang === "pl" ? "Podsumowanie zamówienia" : lang === "sv" ? "Beställningssammanfattning": "Order Summary"}</h2>
          <div className="space-y-4">
            {purchasedItems.map(item => (
              <div key={item.id} className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl overflow-hidden bg-white border border-black/5 shrink-0">
                  {item.image_url ? (
                    <img src={item.image_url} alt={lang === "en" ? item.name_en : item.name_ja || item.name_en} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-[8px] font-black text-gray-300">
                      {(item.type || "").toUpperCase()}
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-sm truncate">{lang === "en" ? item.name_en : item.name_ja || item.name_en}</p>
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-0.5">
                    {item.type} · {lang === "zh" ? "数量" : lang === "ko" ? "수량" : lang === "es" ? "Cantidad" : lang === "fr" ? "Quantité" : lang === "de" ? "Menge" : lang === "it" ? "Quantità" : lang === "pt" ? "Quantidade" : lang === "nl" ? "Aantal" : lang === "ar" ? "الكمية" : lang === "ru" ? "Кол-во"  : lang === "tr" ? "Adet" : lang === "pl" ? "Ilość" : lang === "sv" ? "Antal": "Qty"} {item.quantity}
                  </p>
                </div>
                <p className="font-black text-sm shrink-0">&yen;{(item.price * item.quantity).toLocaleString()}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 pt-5 border-t border-black/8 flex justify-between items-center">
            <span className="text-xs font-black uppercase tracking-widest text-gray-500">{lang === "zh" ? "已付总额" : lang === "ko" ? "결제 총액" : lang === "es" ? "Total pagado" : lang === "fr" ? "Total payé" : lang === "de" ? "Gesamt bezahlt" : lang === "it" ? "Totale pagato" : lang === "pt" ? "Total pago" : lang === "nl" ? "Totaal betaald" : lang === "ar" ? "إجمالي المبلغ المدفوع" : lang === "ru" ? "Итого оплачено"  : lang === "tr" ? "Ödenen Toplam" : lang === "pl" ? "Razem zapłacono" : lang === "sv" ? "Totalt betalt": "Total Paid"}</span>
            <span className="font-black text-xl">&yen;{purchasedTotal.toLocaleString()}</span>
          </div>
        </div>
      )}

      {/* Next steps */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
        <div className="text-center p-4 bg-gray-50 rounded-2xl">
          <div className="text-2xl mb-2">📧</div>
          <p className="text-xs font-bold text-gray-600">{lang === "zh" ? "请查看邮箱中的订单确认邮件" : lang === "ko" ? "이메일에서 주문 확인 메일을 확인해 주세요" : lang === "es" ? "Revisa tu correo para ver la confirmación del pedido" : lang === "fr" ? "Consultez votre e-mail pour la confirmation de commande" : lang === "de" ? "Prüfen Sie Ihre E-Mails auf die Bestellbestätigung" : lang === "it" ? "Controlla la tua e-mail per la conferma dell'ordine" : lang === "pt" ? "Verifique o seu e-mail para a confirmação do pedido" : lang === "nl" ? "Controleer je e-mail voor de bestelbevestiging" : lang === "ar" ? "تحقق من بريدك الإلكتروني للاطلاع على تأكيد الطلب" : lang === "ru" ? "Проверьте почту: там подтверждение заказа"  : lang === "tr" ? "Sipariş onay e-postası için gelen kutunuzu kontrol edin" : lang === "pl" ? "Sprawdź skrzynkę e-mail, aby znaleźć potwierdzenie zamówienia" : lang === "sv" ? "Kontrollera din inkorg för orderbekräftelsen": "Check your email for the order confirmation"}</p>
        </div>
        <div className="text-center p-4 bg-gray-50 rounded-2xl">
          <div className="text-2xl mb-2">📦</div>
          <p className="text-xs font-bold text-gray-600">{lang === "zh" ? "在“我的页面”查看订单状态" : lang === "ko" ? "마이페이지에서 주문 상태를 확인하세요" : lang === "es" ? "Consulta el estado de tu pedido en Mi página" : lang === "fr" ? "Suivez l'état de votre commande dans Mon compte" : lang === "de" ? "Verfolgen Sie den Status Ihrer Bestellung unter Mein Konto" : lang === "it" ? "Segui lo stato del tuo ordine in Il mio account" : lang === "pt" ? "Acompanhe o estado do seu pedido em Minha página" : lang === "nl" ? "Volg de status van je bestelling op Mijn pagina" : lang === "ar" ? "تتبّع حالة طلبك في صفحتي" : lang === "ru" ? "Отслеживайте статус заказа в личном кабинете"  : lang === "tr" ? "Sipariş durumunu Hesabım sayfasından takip edin" : lang === "pl" ? "Śledź status zamówienia na stronie Mojego konta" : lang === "sv" ? "Följ beställningens status på sidan Mitt konto": "Track your order status in My Page"}</p>
        </div>
        <div className="text-center p-4 bg-gray-50 rounded-2xl">
          <div className="text-2xl mb-2">🏎️</div>
          <p className="text-xs font-bold text-gray-600">{lang === "zh" ? "在 Instagram 关注 F1 动态" : lang === "ko" ? "Instagram에서 F1 소식을 확인하세요" : lang === "es" ? "Sigue la F1 en nuestro Instagram" : lang === "fr" ? "Suivez la F1 sur notre Instagram" : lang === "de" ? "Folgen Sie der F1 auf unserem Instagram" : lang === "it" ? "Segui la F1 sul nostro Instagram" : lang === "pt" ? "Acompanhe a F1 no nosso Instagram" : lang === "nl" ? "Volg F1 op onze Instagram" : lang === "ar" ? "تابع أخبار F1 على حسابنا في Instagram" : lang === "ru" ? "Следите за F1 в нашем Instagram"  : lang === "tr" ? "Instagram'da F1 gelişmelerini takip edin" : lang === "pl" ? "Śledź F1 na naszym Instagramie" : lang === "sv" ? "Följ F1 på vår Instagram": "Keep up with F1 on our Instagram"}</p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row justify-center gap-4">
        <Link href={localize("/shop/mypage")}
          className="px-8 py-4 bg-black text-white rounded-2xl font-black text-sm hover:bg-gray-900 transition-colors shadow-lg text-center active:scale-[0.98]">
          {lang === "zh" ? "查看我的订单" : lang === "ko" ? "내 주문 보기" : lang === "es" ? "Ver mis pedidos" : lang === "fr" ? "Voir mes commandes" : lang === "de" ? "Meine Bestellungen ansehen" : lang === "it" ? "Vedi i miei ordini" : lang === "pt" ? "Ver os meus pedidos" : lang === "nl" ? "Bekijk mijn bestellingen" : lang === "ar" ? "عرض طلباتي" : lang === "ru" ? "Мои заказы"  : lang === "tr" ? "Siparişlerim" : lang === "pl" ? "Zobacz moje zamówienia" : lang === "sv" ? "Visa mina beställningar": "View My Orders"}
        </Link>
        <Link href={localize("/shop")}
          className="px-8 py-4 border border-black/10 rounded-2xl font-black text-sm hover:bg-gray-50 transition-colors text-center">
          {lang === "zh" ? "继续购物" : lang === "ko" ? "쇼핑 계속하기" : lang === "es" ? "Seguir comprando" : lang === "fr" ? "Continuer vos achats" : lang === "de" ? "Weiter einkaufen" : lang === "it" ? "Continua lo shopping" : lang === "pt" ? "Continuar a comprar" : lang === "nl" ? "Verder winkelen" : lang === "ar" ? "متابعة التسوق" : lang === "ru" ? "Продолжить покупки"  : lang === "tr" ? "Alışverişe devam et" : lang === "pl" ? "Kontynuuj zakupy" : lang === "sv" ? "Fortsätt handla": "Continue Shopping"}
        </Link>
      </div>
    </div>
  );
}
