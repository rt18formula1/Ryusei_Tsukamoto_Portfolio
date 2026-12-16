"use client";
import { useState, useEffect } from "react";
import { useCart } from "./cart-context";
import Link from "next/link";
import { useLanguage } from "@/components/providers/language-provider";
import { LanguageSwitcher } from "@/components/language-switcher";

type Product = {
  id: string;
  name_ja: string;
  name_en: string;
  description_ja: string;
  description_en: string;
  type: "digital" | "physical" | "skill";
  price: number;
  stock: number | null;
  status: "on_sale" | "sold_out" | "draft";
  image_url: string | null;
};

const TYPE_LABELS: Record<string, string> = {
  digital: "Digital Content",
  physical: "Physical Good",
  skill: "Skill / Commission",
};

export function ProductDetail({ product }: { product: Product }) {
  const { addItem, items } = useCart();
  const [added, setAdded] = useState(false);
  const { language: lang, localize } = useLanguage();

  useEffect(() => {
  }, []);

  const inCart = items.some(i => i.id === product.id);

  const handleAddToCart = () => {
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const name = lang === "en" ? product.name_en : product.name_ja || product.name_en;
  const description = lang === "en" ? product.description_en : product.description_ja || product.description_en;

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      {/* Breadcrumb */}
      <div className="mb-8 flex items-center gap-2 text-sm text-gray-400">
        <Link href={localize("/shop")} className="hover:text-black transition-colors">{lang === "zh" ? "商店" : lang === "ko" ? "숍" : lang === "es" ? "Tienda" : lang === "fr" ? "Boutique" : lang === "de" ? "Shop" : lang === "it" ? "Shop" : lang === "pt" ? "Loja" : lang === "nl" ? "Winkel" : lang === "ar" ? "المتجر" : lang === "ru" ? "Магазин"  : lang === "tr" ? "Mağaza" : lang === "pl" ? "Sklep" : lang === "sv" ? "Butik": "Shop"}</Link>
        <span>/</span>
        <span className="text-black font-medium truncate max-w-[200px]">{name}</span>
      </div>

      <div className="flex flex-col md:flex-row gap-12">
        {/* Left: Image */}
        <div className="flex-1">
          <div className="aspect-square bg-gray-50 rounded-3xl overflow-hidden border border-black/5 shadow-sm">
            {product.image_url ? (
              <img
                src={product.image_url}
                alt={name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-300 font-black text-4xl">
                {(product.type || "item").toUpperCase()}
              </div>
            )}
          </div>
        </div>

        {/* Right: Info */}
        <div className="w-full md:w-[400px] flex flex-col">
          {/* Type badge + lang toggle */}
          <div className="flex items-center justify-between mb-4">
            <span className="inline-block px-3 py-1 bg-black/5 rounded-full text-[10px] font-black uppercase tracking-widest text-gray-500">
              {lang === "zh" ? ({ digital: "数字内容", physical: "实体商品", skill: "技能 / 委托" } as Record<string,string>)[product.type || "digital"] : lang === "ko" ? ({ digital: "디지털 콘텐츠", physical: "실물 상품", skill: "스킬 / 커미션" } as Record<string,string>)[product.type || "digital"] : lang === "es" ? ({ digital: "Contenido digital", physical: "Producto físico", skill: "Habilidad / Encargo" } as Record<string,string>)[product.type || "digital"] : lang === "fr" ? ({ digital: "Contenu numérique", physical: "Produit physique", skill: "Compétence / Commande" } as Record<string,string>)[product.type || "digital"] : lang === "de" ? ({ digital: "Digitaler Inhalt", physical: "Physisches Produkt", skill: "Fähigkeit / Auftrag" } as Record<string,string>)[product.type || "digital"] : lang === "it" ? ({ digital: "Contenuto digitale", physical: "Prodotto fisico", skill: "Abilità / commissione" } as Record<string,string>)[product.type || "digital"] : lang === "pt" ? ({ digital: "Conteúdo digital", physical: "Produto físico", skill: "Habilidade / encomenda" } as Record<string,string>)[product.type || "digital"] : lang === "nl" ? ({ digital: "Digitale inhoud", physical: "Fysiek product", skill: "Vaardigheid / opdracht" } as Record<string,string>)[product.type || "digital"] : lang === "ar" ? ({ digital: "محتوى رقمي", physical: "منتج مادي", skill: "مهارة / طلب خاص" } as Record<string,string>)[product.type || "digital"] : lang === "ru" ? ({ digital: "Цифровой контент", physical: "Физический товар", skill: "Услуга / индивидуальный заказ" } as Record<string,string>)[product.type || "digital"]  : lang === "tr" ? ({ digital: "Dijital içerik", physical: "Fiziksel ürün", skill: "Hizmet / özel sipariş" } as Record<string,string>)[product.type || "digital"] : lang === "pl" ? ({ digital: "Treść cyfrowa", physical: "Produkt fizyczny", skill: "Usługa / zamówienie indywidualne" } as Record<string,string>)[product.type || "digital"] : lang === "sv" ? ({ digital: "Digitalt innehåll", physical: "Fysisk produkt", skill: "Tjänst / specialbeställning" } as Record<string,string>)[product.type || "digital"]: TYPE_LABELS[product.type || "digital"]}
            </span>
            <LanguageSwitcher />
          </div>

          <div className="mb-6">
            <h1 className="text-3xl font-black tracking-tighter leading-tight mb-3">
              {name}
            </h1>
            <p className="text-2xl font-black">
              &yen;{product.price.toLocaleString()}
            </p>
            {product.stock !== null && product.stock <= 5 && product.stock > 0 && (
              <p className="text-xs font-bold text-orange-500 mt-2">
                {lang === "zh" ? `仅剩 ${product.stock} 件` : lang === "ko" ? `재고 ${product.stock}개 남음` : lang === "es" ? `Quedan ${product.stock}` : lang === "fr" ? `Plus que ${product.stock}` : lang === "de" ? `Nur noch ${product.stock} übrig` : lang === "it" ? `Solo ${product.stock} rimasti` : lang === "pt" ? `Restam apenas ${product.stock}` : lang === "nl" ? `Nog maar ${product.stock} over` : lang === "ar" ? `تبقّى ${product.stock} فقط` : lang === "ru" ? `Осталось всего ${product.stock}`  : lang === "tr" ? `Yalnızca ${product.stock} adet kaldı` : lang === "pl" ? `Zostało tylko ${product.stock} szt.` : lang === "sv" ? `Endast ${product.stock} kvar`: `残り${product.stock}点`}
              </p>
            )}
          </div>

          {(lang === "zh" || lang === "ko" || lang === "es" || lang === "fr" || lang === "de" || lang === "it" || lang === "pt" || lang === "nl" || lang === "ar" || lang === "ru" || lang === "tr" || lang === "pl" || lang === "sv") && description && <p className="mb-3 text-xs text-gray-400">{lang === "es" ? "Nota: la descripción del producto aún no tiene versión en español, por lo que a continuación se muestra el texto original en japonés." : lang === "fr" ? "Note : la description du produit n'a pas encore de version française ; le texte original en japonais est donc affiché ci-dessous." : lang === "de" ? "Hinweis: Die Produktbeschreibung hat noch keine deutsche Version; daher wird unten der japanische Originaltext angezeigt." : lang === "it" ? "Nota: la descrizione del prodotto non ha ancora una versione italiana, quindi di seguito viene mostrato il testo originale giapponese." : lang === "pt" ? "Nota: a descrição do produto ainda não tem uma versão em português, por isso o texto original em japonês é exibido abaixo." : lang === "nl" ? "Opmerking: de productbeschrijving heeft nog geen Nederlandse versie, daarom wordt hieronder de Japanse originele tekst weergegeven." : lang === "ar" ? "ملاحظة: لا توجد بعد نسخة عربية لوصف المنتج، لذا يُعرض أدناه النص الياباني الأصلي." : lang === "ru" ? "Примечание: у описания товара пока нет русской версии, поэтому ниже показан оригинальный текст на японском."  : lang === "tr" ? "Not: Ürün açıklamasının henüz Türkçe sürümü olmadığı için aşağıda Japonca özgün metin gösterilmektedir." : lang === "pl" ? "Uwaga: opis produktu nie ma jeszcze wersji polskiej, dlatego poniżej pokazano oryginalny tekst japoński." : lang === "sv" ? "Obs: Produktbeskrivningen har ännu ingen svensk version, så den japanska originaltexten visas nedan.": lang === "ko" ? "참고: 상품 설명은 아직 한국어 버전이 없어 아래에 일본어 원문을 표시합니다." : "注：商品说明尚无中文版本，以下显示日文原文。"}</p>}
          <div className="prose prose-sm mb-10 text-gray-600 leading-relaxed">
            {description ? (
              <p className="whitespace-pre-wrap">{description}</p>
            ) : (
              <p className="italic text-gray-400">{lang === "zh" ? "暂无说明。" : lang === "ko" ? "아직 설명이 없습니다." : lang === "es" ? "No hay descripción disponible." : lang === "fr" ? "Aucune description disponible." : lang === "de" ? "Keine Beschreibung verfügbar." : lang === "it" ? "Nessuna descrizione disponibile." : lang === "pt" ? "Nenhuma descrição disponível." : lang === "nl" ? "Geen beschrijving beschikbaar." : lang === "ar" ? "لا يوجد وصف متاح." : lang === "ru" ? "Описание недоступно."  : lang === "tr" ? "Açıklama mevcut değil." : lang === "pl" ? "Brak dostępnego opisu." : lang === "sv" ? "Ingen beskrivning tillgänglig.": "No description available."}</p>
            )}
          </div>

          <div className="mt-auto space-y-3">
            {product.status === "on_sale" ? (
              <>
                <button
                  onClick={handleAddToCart}
                  disabled={added}
                  className={`w-full py-4 rounded-2xl font-black text-sm transition-all shadow-lg active:scale-95 ${
                    added
                      ? "bg-green-500 text-white"
                      : "bg-black text-white hover:bg-gray-900"
                  }`}
                >
                  {added ? (lang === "zh" ? "✓ 已加入购物车" : lang === "ko" ? "✓ 장바구니에 담았습니다" : lang === "es" ? "✓ Añadido al carrito" : lang === "fr" ? "✓ Ajouté au panier" : lang === "de" ? "✓ Zum Warenkorb hinzugefügt" : lang === "it" ? "✓ Aggiunto al carrello" : lang === "pt" ? "✓ Adicionado ao carrinho" : lang === "nl" ? "✓ Toegevoegd aan winkelwagen" : lang === "ar" ? "✓ تمت الإضافة إلى سلة التسوق" : lang === "ru" ? "✓ Добавлено в корзину"  : lang === "tr" ? "✓ Sepete eklendi" : lang === "pl" ? "✓ Dodano do koszyka" : lang === "sv" ? "✓ Tillagd i varukorgen": "✓ Added to Cart") : inCart ? (lang === "zh" ? "再加入一件" : lang === "ko" ? "하나 더 담기" : lang === "es" ? "Añadir otro al carrito" : lang === "fr" ? "En ajouter un autre au panier" : lang === "de" ? "Weiteren Artikel in den Warenkorb legen" : lang === "it" ? "Aggiungi un altro articolo al carrello" : lang === "pt" ? "Adicionar outro ao carrinho" : lang === "nl" ? "Nog een toevoegen aan winkelwagen" : lang === "ar" ? "إضافة المزيد إلى سلة التسوق" : lang === "ru" ? "Добавить ещё в корзину"  : lang === "tr" ? "Sepete bir tane daha ekle" : lang === "pl" ? "Dodaj kolejną sztukę do koszyka" : lang === "sv" ? "Lägg till en till i varukorgen": "Add More to Cart") : (lang === "zh" ? "加入购物车" : lang === "ko" ? "장바구니에 담기" : lang === "es" ? "Añadir al carrito" : lang === "fr" ? "Ajouter au panier" : lang === "de" ? "In den Warenkorb" : lang === "it" ? "Aggiungi al carrello" : lang === "pt" ? "Adicionar ao carrinho" : lang === "nl" ? "Toevoegen aan winkelwagen" : lang === "ar" ? "الإضافة إلى سلة التسوق" : lang === "ru" ? "В корзину"  : lang === "tr" ? "Sepete ekle" : lang === "pl" ? "Dodaj do koszyka" : lang === "sv" ? "Lägg till i varukorgen": "Add to Cart")}
                </button>
                {inCart && (
                  <Link
                    href={localize("/shop/cart")}
                    className="w-full flex items-center justify-center gap-2 py-4 border border-black rounded-2xl font-black text-sm hover:bg-black hover:text-white transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    Go to Cart
                  </Link>
                )}
              </>
            ) : (
              <button
                disabled
                className="w-full py-4 bg-gray-100 text-gray-400 rounded-2xl font-black text-sm cursor-not-allowed"
              >
                {product.status === "sold_out" ? (lang === "zh" ? "已售罄" : lang === "ko" ? "품절" : lang === "es" ? "Agotado" : lang === "fr" ? "Épuisé" : lang === "de" ? "Ausverkauft" : lang === "it" ? "Esaurito" : lang === "pt" ? "Esgotado" : lang === "nl" ? "Uitverkocht" : lang === "ar" ? "نفدت الكمية" : lang === "ru" ? "Распродано"  : lang === "tr" ? "Tükendi" : lang === "pl" ? "Wyprzedane" : lang === "sv" ? "Utsåld": "Sold Out") : (lang === "zh" ? "即将上架" : lang === "ko" ? "곧 출시" : lang === "es" ? "Próximamente" : lang === "fr" ? "Bientôt disponible" : lang === "de" ? "Demnächst verfügbar" : lang === "it" ? "Prossimamente" : lang === "pt" ? "Em breve" : lang === "nl" ? "Binnenkort" : lang === "ar" ? "قريبًا" : lang === "ru" ? "Скоро в продаже"  : lang === "tr" ? "Yakında satışta" : lang === "pl" ? "Wkrótce w sprzedaży" : lang === "sv" ? "Kommer snart": "Coming Soon")}
              </button>
            )}
            <p className="text-[10px] text-center text-gray-400 uppercase tracking-widest font-bold">
              {lang === "zh" ? "通过 Stripe 安全结账" : lang === "ko" ? "Stripe로 안전하게 결제" : lang === "es" ? "Pago seguro con Stripe" : lang === "fr" ? "Paiement sécurisé avec Stripe" : lang === "de" ? "Sichere Zahlung mit Stripe" : lang === "it" ? "Pagamento sicuro con Stripe" : lang === "pt" ? "Pagamento seguro com Stripe" : lang === "nl" ? "Veilig afrekenen met Stripe" : lang === "ar" ? "إتمام شراء آمن عبر Stripe" : lang === "ru" ? "Безопасное оформление через Stripe"  : lang === "tr" ? "Stripe ile güvenli ödeme" : lang === "pl" ? "Bezpieczna finalizacja zakupu przez Stripe" : lang === "sv" ? "Säker kassa via Stripe": "Secure Checkout with Stripe"}
            </p>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 pt-12 border-t border-black/5">
        <div className="p-6 bg-gray-50 rounded-2xl">
          <div className="text-2xl mb-3">🚚</div>
          <h3 className="font-bold text-sm mb-2 uppercase tracking-tight">{lang === "zh" ? "全球配送" : lang === "ko" ? "전 세계 배송" : lang === "es" ? "Envío a todo el mundo" : lang === "fr" ? "Livraison dans le monde entier" : lang === "de" ? "Weltweite Lieferung" : lang === "it" ? "Consegna in tutto il mondo" : lang === "pt" ? "Envio para todo o mundo" : lang === "nl" ? "Wereldwijde verzending" : lang === "ar" ? "شحن إلى جميع أنحاء العالم" : lang === "ru" ? "Доставка по всему миру"  : lang === "tr" ? "Dünya çapında kargo" : lang === "pl" ? "Wysyłka na cały świat" : lang === "sv" ? "Frakt till hela världen": "Worldwide Shipping"}</h3>
          <p className="text-xs text-gray-500 leading-relaxed">
            {lang === "zh" ? "所有实体商品均可快速配送并提供物流追踪。" : lang === "ko" ? "모든 실물 상품은 빠른 배송과 배송 추적을 제공합니다." : lang === "es" ? "Envío rápido con seguimiento disponible para todos los productos físicos." : lang === "fr" ? "Livraison rapide avec suivi disponible pour tous les produits physiques." : lang === "de" ? "Schnelle Lieferung mit Sendungsverfolgung für alle physischen Produkte verfügbar." : lang === "it" ? "Consegna rapida con tracciamento disponibile per tutti i prodotti fisici." : lang === "pt" ? "Envio rápido com rastreamento disponível para todos os produtos físicos." : lang === "nl" ? "Snelle verzending met tracking beschikbaar voor alle fysieke producten." : lang === "ar" ? "يتوفر شحن سريع مع التتبع لجميع المنتجات المادية." : lang === "ru" ? "Быстрая доставка с отслеживанием для всех физических товаров."  : lang === "tr" ? "Tüm fiziksel ürünler için takipli hızlı kargo." : lang === "pl" ? "Szybka wysyłka z śledzeniem dostępna dla wszystkich towarów fizycznych." : lang === "sv" ? "Snabb frakt med spårning finns för alla fysiska varor.": "Fast and tracked shipping available for all physical goods."}
          </p>
        </div>
        <div className="p-6 bg-gray-50 rounded-2xl">
          <div className="text-2xl mb-3">⚡</div>
          <h3 className="font-bold text-sm mb-2 uppercase tracking-tight">{lang === "zh" ? "数字内容即时交付" : lang === "ko" ? "디지털 콘텐츠 즉시 배송" : lang === "es" ? "Acceso digital instantáneo" : lang === "fr" ? "Accès numérique instantané" : lang === "de" ? "Sofortiger digitaler Zugriff" : lang === "it" ? "Accesso digitale immediato" : lang === "pt" ? "Acesso digital imediato" : lang === "nl" ? "Directe digitale toegang" : lang === "ar" ? "وصول رقمي فوري" : lang === "ru" ? "Мгновенный цифровой доступ"  : lang === "tr" ? "Anında dijital erişim" : lang === "pl" ? "Natychmiastowy dostęp cyfrowy" : lang === "sv" ? "Omedelbar digital åtkomst": "Instant Digital Access"}</h3>
          <p className="text-xs text-gray-500 leading-relaxed">
            {lang === "zh" ? "数字内容将在结账后立即交付。" : lang === "ko" ? "디지털 콘텐츠는 결제 후 즉시 배송됩니다." : lang === "es" ? "El contenido digital se entrega inmediatamente después del pago." : lang === "fr" ? "Le contenu numérique est livré immédiatement après le paiement." : lang === "de" ? "Digitale Inhalte werden unmittelbar nach der Zahlung geliefert." : lang === "it" ? "I contenuti digitali vengono consegnati immediatamente dopo il pagamento." : lang === "pt" ? "Os conteúdos digitais são entregues imediatamente após o pagamento." : lang === "nl" ? "Digitale inhoud wordt direct na het afrekenen geleverd." : lang === "ar" ? "يُسلَّم المحتوى الرقمي فورًا بعد إتمام الشراء." : lang === "ru" ? "Цифровой контент доставляется сразу после оформления."  : lang === "tr" ? "Dijital içerik, ödemeden hemen sonra teslim edilir." : lang === "pl" ? "Treść cyfrowa jest dostarczana natychmiast po finalizacji zakupu." : lang === "sv" ? "Digitalt innehåll levereras omedelbart efter kassan.": "Digital content is delivered immediately after checkout."}
          </p>
        </div>
        <div className="p-6 bg-gray-50 rounded-2xl">
          <div className="text-2xl mb-3">🛡️</div>
          <h3 className="font-bold text-sm mb-2 uppercase tracking-tight">{lang === "zh" ? "安全支付" : lang === "ko" ? "안전한 결제" : lang === "es" ? "Pago seguro" : lang === "fr" ? "Paiement sécurisé" : lang === "de" ? "Sichere Zahlung" : lang === "it" ? "Pagamento sicuro" : lang === "pt" ? "Pagamento seguro" : lang === "nl" ? "Veilige betaling" : lang === "ar" ? "دفع آمن" : lang === "ru" ? "Безопасная оплата"  : lang === "tr" ? "Güvenli ödeme" : lang === "pl" ? "Bezpieczna płatność" : lang === "sv" ? "Säker betalning": "Secure Payment"}</h3>
          <p className="text-xs text-gray-500 leading-relaxed">
            {lang === "zh" ? "所有交易均由 Stripe 安全处理。" : lang === "ko" ? "모든 거래는 Stripe가 안전하게 처리합니다." : lang === "es" ? "Todas las transacciones se procesan de forma segura con Stripe." : lang === "fr" ? "Toutes les transactions sont traitées en toute sécurité avec Stripe." : lang === "de" ? "Alle Transaktionen werden sicher mit Stripe verarbeitet." : lang === "it" ? "Tutte le transazioni sono elaborate in modo sicuro con Stripe." : lang === "pt" ? "Todas as transações são processadas de forma segura pela Stripe." : lang === "nl" ? "Alle transacties worden veilig verwerkt door Stripe." : lang === "ar" ? "تُعالج جميع المعاملات بأمان عبر Stripe." : lang === "ru" ? "Все операции безопасно обрабатываются Stripe."  : lang === "tr" ? "Tüm işlemler Stripe tarafından güvenle işlenir." : lang === "pl" ? "Wszystkie transakcje są bezpiecznie obsługiwane przez Stripe." : lang === "sv" ? "Alla transaktioner hanteras säkert av Stripe.": "All transactions are handled securely by Stripe."}
          </p>
        </div>
      </div>
    </div>
  );
}
