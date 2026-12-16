"use client";
import { useCart } from "./cart-context";
import Link from "next/link";
import { useLanguage } from "@/components/providers/language-provider";
import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabaseClient";

export function CartClient() {
  const { items, removeItem, updateQuantity, totalPrice, totalCount } = useCart();
  const { language: lang, localize } = useLanguage();
  const [mounted, setMounted] = useState(false);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    setMounted(true);
    const checkUser = async () => {
      if (!supabase) return;
      const { data } = await supabase.auth.getUser();
      setUser(data.user);
    };
    checkUser();
  }, []);

  if (!mounted) return null;

  if (items.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-24 text-center">
        <div className="text-6xl mb-8">🛒</div>
        <h1 className="text-3xl font-black tracking-tighter mb-4">{lang === "zh" ? "购物车是空的" : lang === "ko" ? "장바구니가 비어 있습니다" : lang === "es" ? "Tu carrito está vacío" : lang === "fr" ? "Votre panier est vide" : lang === "de" ? "Ihr Warenkorb ist leer" : lang === "it" ? "Il tuo carrello è vuoto" : lang === "pt" ? "O seu carrinho está vazio" : lang === "nl" ? "Je winkelwagen is leeg" : lang === "ar" ? "سلة التسوق فارغة" : lang === "ru" ? "Ваша корзина пуста"  : lang === "tr" ? "Sepetiniz boş" : lang === "pl" ? "Twój koszyk jest pusty" : lang === "sv" ? "Din varukorg är tom": "Your cart is empty"}</h1>
        <p className="text-gray-500 mb-10">{lang === "zh" ? "为您的收藏添一份 F1 热情。" : lang === "ko" ? "컬렉션에 F1의 열정을 더해 보세요." : lang === "es" ? "Añade pasión por la F1 a tu colección." : lang === "fr" ? "Ajoutez une touche de passion F1 à votre collection." : lang === "de" ? "Bringen Sie einen Hauch F1-Leidenschaft in Ihre Sammlung." : lang === "it" ? "Aggiungi un tocco di passione per la F1 alla tua collezione." : lang === "pt" ? "Adicione um toque de paixão pela F1 à sua coleção." : lang === "nl" ? "Voeg een vleugje F1-passie toe aan je collectie." : lang === "ar" ? "أضف لمسة من شغف F1 إلى مجموعتك." : lang === "ru" ? "Добавьте в свою коллекцию немного страсти к F1."  : lang === "tr" ? "Koleksiyonunuza biraz F1 tutkusu katın." : lang === "pl" ? "Dodaj trochę pasji do F1 do swojej kolekcji." : lang === "sv" ? "Lägg till lite F1-passion i din samling.": "Add some F1 passion to your collection."}</p>
        <Link
          href={localize("/shop")}
          className="inline-block px-8 py-4 bg-black text-white rounded-2xl font-black text-sm hover:bg-gray-900 transition-colors shadow-lg"
        >
          {lang === "zh" ? "浏览商店" : lang === "ko" ? "숍 둘러보기" : lang === "es" ? "Explorar la tienda" : lang === "fr" ? "Explorer la boutique" : lang === "de" ? "Shop entdecken" : lang === "it" ? "Scopri lo shop" : lang === "pt" ? "Explorar a loja" : lang === "nl" ? "Ontdek de winkel" : lang === "ar" ? "استكشاف المتجر" : lang === "ru" ? "Перейти в магазин"  : lang === "tr" ? "Mağazayı keşfet" : lang === "pl" ? "Przeglądaj sklep" : lang === "sv" ? "Bläddra i butiken": "Explore Shop"}
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      {/* Header */}
      <div className="flex items-center justify-between mb-10">
        <h1 className="text-4xl font-black tracking-tighter">{lang === "zh" ? "购物车" : lang === "ko" ? "장바구니" : lang === "es" ? "Carrito" : lang === "fr" ? "Panier" : lang === "de" ? "Warenkorb" : lang === "it" ? "Carrello" : lang === "pt" ? "Carrinho" : lang === "nl" ? "Winkelwagen" : lang === "ar" ? "سلة التسوق" : lang === "ru" ? "Корзина"  : lang === "tr" ? "Sepet" : lang === "pl" ? "Koszyk" : lang === "sv" ? "Varukorg": "Cart"}</h1>
        <p className="text-sm text-gray-400">{totalCount} item{totalCount !== 1 ? "s" : ""}</p>
      </div>

      <div className="flex flex-col gap-8">
        {/* Item List */}
        <div className="space-y-4">
          {items.map((item) => {
            const isDigital = item.type === "digital" || item.type === "skill";
            return (
              <div key={item.id} className="flex gap-5 items-center border border-black/8 rounded-2xl p-5 hover:border-black/20 transition-colors">
                <div className="w-20 h-20 bg-gray-50 rounded-xl overflow-hidden shrink-0 border border-black/5">
                  {item.image_url ? (
                    <img src={item.image_url} alt={lang === "en" ? item.name_en : item.name_ja || item.name_en} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-[10px] font-black text-gray-300">
                      {(item.type || "item").toUpperCase()}
                    </div>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-sm leading-tight mb-0.5 truncate">
                    {lang === "en" ? item.name_en : item.name_ja || item.name_en}
                  </h3>
                  <p className="text-xs text-gray-400 uppercase tracking-widest font-bold mb-3">
                    {item.type}
                  </p>

                  <div className="flex items-center gap-4">
                    {isDigital ? (
                      <span className="text-[10px] font-black text-gray-400 border border-black/10 rounded-full px-3 py-1 uppercase tracking-widest">
                        {lang === "zh" ? "数量：1（数字商品）" : lang === "ko" ? "수량: 1(디지털 상품)" : lang === "es" ? "Cantidad: 1 (digital)" : lang === "fr" ? "Quantité : 1 (numérique)" : lang === "de" ? "Menge: 1 (digital)" : lang === "it" ? "Quantità: 1 (digitale)" : lang === "pt" ? "Quantidade: 1 (digital)" : lang === "nl" ? "Aantal: 1 (digitaal)" : lang === "ar" ? "الكمية: 1 (رقمي)" : lang === "ru" ? "Количество: 1 (цифровой товар)"  : lang === "tr" ? "Adet: 1 (dijital ürün)" : lang === "pl" ? "Ilość: 1 (produkt cyfrowy)" : lang === "sv" ? "Antal: 1 (digital produkt)": "Qty: 1 (Digital)"}
                      </span>
                    ) : (
                      <div className="flex items-center border border-black/10 rounded-full px-1 py-0.5">
                        <button
                          onClick={() => updateQuantity(item.id, -1)}
                          className="w-7 h-7 flex items-center justify-center hover:bg-black/5 rounded-full transition-colors text-gray-600 font-bold"
                        >
                          −
                        </button>
                        <span className="w-8 text-center text-sm font-bold">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, 1)}
                          className="w-7 h-7 flex items-center justify-center hover:bg-black/5 rounded-full transition-colors text-gray-600 font-bold"
                        >
                          +
                        </button>
                      </div>
                    )}
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-[10px] font-black text-red-400 hover:text-red-600 transition-colors uppercase tracking-tighter"
                    >
                      Remove
                    </button>
                  </div>
                </div>

                <div className="text-end shrink-0">
                  <p className="font-black text-sm">&yen;{(item.price * item.quantity).toLocaleString()}</p>
                  {!isDigital && item.quantity > 1 && (
                    <p className="text-[10px] text-gray-400 mt-0.5">&yen;{item.price.toLocaleString()} each</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Summary */}
        <div className="bg-gray-50 rounded-3xl p-8 border border-black/5">
          <div className="space-y-3 mb-8">
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-500">Subtotal ({totalCount} item{totalCount !== 1 ? "s" : ""})</span>
              <span className="font-bold">&yen;{totalPrice.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-500">{lang === "zh" ? "配送" : lang === "ko" ? "배송" : lang === "es" ? "Envío" : lang === "fr" ? "Livraison" : lang === "de" ? "Lieferung" : lang === "it" ? "Consegna" : lang === "pt" ? "Envio" : lang === "nl" ? "Verzending" : lang === "ar" ? "الشحن" : lang === "ru" ? "Доставка"  : lang === "tr" ? "Kargo" : lang === "pl" ? "Wysyłka" : lang === "sv" ? "Frakt": "Shipping"}</span>
              <span className="text-gray-400">{lang === "zh" ? "结账时计算" : lang === "ko" ? "결제 시 계산" : lang === "es" ? "Calculado al pagar" : lang === "fr" ? "Calculé au paiement" : lang === "de" ? "Wird an der Kasse berechnet" : lang === "it" ? "Calcolato alla cassa" : lang === "pt" ? "Calculado no pagamento" : lang === "nl" ? "Berekend bij het afrekenen" : lang === "ar" ? "يُحسب عند إتمام الشراء" : lang === "ru" ? "Рассчитывается при оформлении"  : lang === "tr" ? "Ödeme sırasında hesaplanır" : lang === "pl" ? "Obliczana przy finalizacji zakupu" : lang === "sv" ? "Beräknas i kassan": "Calculated at checkout"}</span>
            </div>
            <div className="pt-4 border-t border-black/10 flex justify-between items-center">
              <span className="font-black text-lg">{lang === "zh" ? "合计" : lang === "ko" ? "합계" : lang === "es" ? "Total" : lang === "fr" ? "Total" : lang === "de" ? "Gesamt" : lang === "it" ? "Totale" : lang === "pt" ? "Total" : lang === "nl" ? "Totaal" : lang === "ar" ? "الإجمالي" : lang === "ru" ? "Итого"  : lang === "tr" ? "Toplam" : lang === "pl" ? "Razem" : lang === "sv" ? "Totalt": "Total"}</span>
              <span className="font-black text-2xl">&yen;{totalPrice.toLocaleString()}</span>
            </div>
          </div>

          {user ? (
            <Link
              href={localize("/shop/checkout")}
              className="w-full block py-4 bg-black text-white text-center rounded-2xl font-black text-sm hover:bg-gray-900 transition-colors shadow-lg active:scale-[0.98]"
            >
              {lang === "zh" ? "前往结账 →" : lang === "ko" ? "결제로 이동 →" : lang === "es" ? "Ir a pagar →" : lang === "fr" ? "Passer au paiement →" : lang === "de" ? "Zur Kasse →" : lang === "it" ? "Vai alla cassa →" : lang === "pt" ? "Ir para o pagamento →" : lang === "nl" ? "Ga naar afrekenen →" : lang === "ar" ? "الانتقال إلى إتمام الشراء ←" : lang === "ru" ? "Перейти к оформлению →"  : lang === "tr" ? "Ödemeye geç →" : lang === "pl" ? "Przejdź do finalizacji zakupu →" : lang === "sv" ? "Gå till kassan →": "Proceed to Checkout \u2192"}
            </Link>
          ) : (
            <div className="space-y-3">
              <Link
                href={localize("/shop/auth/login")}
                className="w-full block py-4 bg-black text-white text-center rounded-2xl font-black text-sm hover:bg-gray-900 transition-colors shadow-lg active:scale-[0.98]"
              >
                Login to Purchase
              </Link>
              <p className="text-[10px] text-center text-gray-400">{lang === "zh" ? "登录或创建账户以完成购买" : lang === "ko" ? "구매를 완료하려면 로그인하거나 계정을 만드세요" : lang === "es" ? "Inicia sesión o crea una cuenta para completar tu compra" : lang === "fr" ? "Connectez-vous ou créez un compte pour finaliser votre achat" : lang === "de" ? "Melden Sie sich an oder erstellen Sie ein Konto, um Ihren Kauf abzuschließen" : lang === "it" ? "Accedi o crea un account per completare l'acquisto" : lang === "pt" ? "Entre ou crie uma conta para concluir a compra" : lang === "nl" ? "Log in of maak een account aan om je aankoop af te ronden" : lang === "ar" ? "سجّل الدخول أو أنشئ حسابًا لإتمام عملية الشراء" : lang === "ru" ? "Войдите или создайте аккаунт, чтобы завершить покупку"  : lang === "tr" ? "Satın almayı tamamlamak için giriş yapın veya hesap oluşturun" : lang === "pl" ? "Zaloguj się lub utwórz konto, aby dokończyć zakup" : lang === "sv" ? "Logga in eller skapa ett konto för att slutföra köpet": "Login or create an account to complete your purchase"}</p>
            </div>
          )}

          <p className="text-[10px] text-center text-gray-400 uppercase tracking-widest font-bold mt-4">
            {lang === "zh" ? "通过 Stripe 安全支付" : lang === "ko" ? "Stripe로 안전하게 결제" : lang === "es" ? "Pagos seguros con Stripe" : lang === "fr" ? "Paiements sécurisés avec Stripe" : lang === "de" ? "Sichere Zahlungen mit Stripe" : lang === "it" ? "Pagamenti sicuri con Stripe" : lang === "pt" ? "Pagamentos seguros via Stripe" : lang === "nl" ? "Veilige betalingen via Stripe" : lang === "ar" ? "مدفوعات آمنة عبر Stripe" : lang === "ru" ? "Безопасная оплата через Stripe"  : lang === "tr" ? "Stripe ile güvenli ödeme" : lang === "pl" ? "Bezpieczne płatności przez Stripe" : lang === "sv" ? "Säkra betalningar via Stripe": "Secure Payments via Stripe"}
          </p>
        </div>

        <div className="text-center">
          <Link href={localize("/shop")} className="text-sm text-gray-400 hover:text-black transition-colors font-bold">
            {lang === "zh" ? "← 继续购物" : lang === "ko" ? "← 쇼핑 계속하기" : lang === "es" ? "← Seguir comprando" : lang === "fr" ? "← Continuer vos achats" : lang === "de" ? "← Weiter einkaufen" : lang === "it" ? "← Continua lo shopping" : lang === "pt" ? "← Continuar a comprar" : lang === "nl" ? "← Verder winkelen" : lang === "ar" ? "متابعة التسوق →" : lang === "ru" ? "← Продолжить покупки"  : lang === "tr" ? "← Alışverişe devam et" : lang === "pl" ? "← Kontynuuj zakupy" : lang === "sv" ? "← Fortsätt handla": "\u2190 Continue Shopping"}
          </Link>
        </div>
      </div>
    </div>
  );
}
