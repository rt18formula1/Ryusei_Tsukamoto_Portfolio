"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/providers/language-provider";
import { supabase } from "@/lib/supabaseClient";
import { useCart } from "./cart-context";

type Product = {
  id: string;
  name_ja: string;
  name_en: string;
  type: "digital" | "physical" | "skill";
  price: number;
  status: "on_sale" | "sold_out" | "draft";
  image_url: string | null;
  sort_order: number;
};

const TYPE_COLORS: Record<string, string> = {
  digital: "bg-blue-100 text-blue-700",
  physical: "bg-green-100 text-green-700",
  skill: "bg-purple-100 text-purple-700",
};

const TYPE_LABELS: Record<string, string> = {
  digital: "Digital",
  physical: "Goods",
  skill: "Skill",
};

import type { User } from "@supabase/supabase-js";

export function ShopClient() {
  const { totalCount } = useCart();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>("all");
  const { language: lang, localize } = useLanguage();
  const [user, setUser] = useState<User | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (supabase) {
      supabase.auth.getUser().then(({ data }) => setUser(data.user || null));
    }
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      if (!supabase) { setLoading(false); return; }
      try {
        let req = supabase.from("products").select("*").eq("status", "on_sale");
        if (filter !== "all") {
          req = req.eq("type", filter);
        }
        const { data, error } = await req.order("sort_order", { ascending: true });
        if (!error && data) setProducts(data as Product[]);
      } catch (err) {
        console.warn("Failed to fetch shop products:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [filter]);

  const filters = [
    { value: "all", label: "All", icon: "◎" },
    { value: "digital", label: "Digital", icon: "⚡" },
    { value: "physical", label: "Goods", icon: "📦" },
    { value: "skill", label: "Skill", icon: "🎨" },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      {/* Header */}
      <div className="flex items-start justify-between mb-10">
        <div>
          <h1 className="text-4xl font-black tracking-tighter mb-1">{lang === "zh" ? "商店" : lang === "ko" ? "숍" : lang === "es" ? "Tienda" : lang === "fr" ? "Boutique" : lang === "de" ? "Shop" : lang === "it" ? "Shop" : lang === "pt" ? "Loja" : lang === "nl" ? "Winkel" : lang === "ar" ? "المتجر" : lang === "ru" ? "Магазин"  : lang === "tr" ? "Mağaza" : lang === "pl" ? "Sklep" : lang === "sv" ? "Butik": "Shop"}</h1>
          <p className="text-gray-400 text-sm">{lang === "zh" ? "数字内容、周边商品与委托" : lang === "ko" ? "디지털 콘텐츠, 굿즈와 커미션" : lang === "es" ? "Contenido digital, productos y encargos" : lang === "fr" ? "Contenu numérique, produits et commandes" : lang === "de" ? "Digitale Inhalte, Produkte und Aufträge" : lang === "it" ? "Contenuti digitali, prodotti e commissioni" : lang === "pt" ? "Conteúdos digitais, produtos e encomendas" : lang === "nl" ? "Digitale inhoud, producten en opdrachten" : lang === "ar" ? "محتوى رقمي ومنتجات وطلبات خاصة" : lang === "ru" ? "Цифровой контент, товары и индивидуальные заказы"  : lang === "tr" ? "Dijital içerik, ürünler ve özel siparişler" : lang === "pl" ? "Treści cyfrowe, produkty i zamówienia indywidualne" : lang === "sv" ? "Digitalt innehåll, produkter och specialbeställningar": "Digital contents, goods &amp; commissions"}</p>
        </div>
        <div className="flex items-center gap-2">
          {user ? (
            <Link href={localize("/shop/mypage")}
              className="flex items-center gap-1.5 px-3 py-2 border border-black/20 rounded-xl text-sm font-bold hover:border-black hover:bg-black hover:text-white transition-all">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              {lang === "zh" ? "我的页面" : lang === "ko" ? "마이페이지" : lang === "es" ? "Mi página" : lang === "fr" ? "Mon compte" : lang === "de" ? "Mein Konto" : lang === "it" ? "Il mio account" : lang === "pt" ? "Minha página" : lang === "nl" ? "Mijn pagina" : lang === "ar" ? "صفحتي" : lang === "ru" ? "Моя страница"  : lang === "tr" ? "Hesabım" : lang === "pl" ? "Moje konto" : lang === "sv" ? "Mitt konto": "My Page"}
            </Link>
          ) : (
            <Link href={localize("/shop/auth/login")}
              className="px-3 py-2 border border-black/20 rounded-xl text-sm font-bold hover:border-black transition-all">
              {lang === "zh" ? "登录" : lang === "ko" ? "로그인" : lang === "es" ? "Iniciar sesión" : lang === "fr" ? "Se connecter" : lang === "de" ? "Anmelden" : lang === "it" ? "Accedi" : lang === "pt" ? "Entrar" : lang === "nl" ? "Inloggen" : lang === "ar" ? "تسجيل الدخول" : lang === "ru" ? "Войти"  : lang === "tr" ? "Giriş Yap" : lang === "pl" ? "Zaloguj się" : lang === "sv" ? "Logga in": "Login"}
            </Link>
          )}
          <Link href={localize("/shop/cart")}
            className="relative flex items-center gap-1.5 px-3 py-2 bg-black text-white rounded-xl text-sm font-bold hover:bg-gray-900 transition-all">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            {lang === "zh" ? "购物车" : lang === "ko" ? "장바구니" : lang === "es" ? "Carrito" : lang === "fr" ? "Panier" : lang === "de" ? "Warenkorb" : lang === "it" ? "Carrello" : lang === "pt" ? "Carrinho" : lang === "nl" ? "Winkelwagen" : lang === "ar" ? "سلة التسوق" : lang === "ru" ? "Корзина"  : lang === "tr" ? "Sepet" : lang === "pl" ? "Koszyk" : lang === "sv" ? "Varukorg": "Cart"}
            {mounted && totalCount > 0 && (
              <span className="absolute -top-1.5 -end-1.5 w-5 h-5 bg-red-500 text-white text-[10px] font-black rounded-full flex items-center justify-center">
                {totalCount > 9 ? "9+" : totalCount}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* Commission Banner */}
      <Link href={localize("/shop/commission")}
        className="flex items-center justify-between mb-8 bg-black text-white rounded-2xl px-6 py-4 hover:bg-gray-900 transition-colors group">
        <div>
          <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-0.5">{lang === "zh" ? "插画委托" : lang === "ko" ? "일러스트 커미션" : lang === "es" ? "Encargo de ilustración" : lang === "fr" ? "Commande d'illustration" : lang === "de" ? "Illustrationsauftrag" : lang === "it" ? "Commissione di illustrazione" : lang === "pt" ? "Encomenda de ilustração" : lang === "nl" ? "Illustratieopdracht" : lang === "ar" ? "طلب رسم" : lang === "ru" ? "Заказ иллюстрации"  : lang === "tr" ? "İllüstrasyon siparişi" : lang === "pl" ? "Zamówienie ilustracji" : lang === "sv" ? "Illustrationsbeställning": "Illustration Commission"}</p>
          <h2 className="text-base font-black">{lang === "zh" ? "订制原创插画 →" : lang === "ko" ? "오리지널 일러스트 주문하기 →" : lang === "es" ? "Encargar una ilustración original →" : lang === "fr" ? "Commander une illustration originale →" : lang === "de" ? "Originalillustration beauftragen →" : lang === "it" ? "Commissiona un'illustrazione originale →" : lang === "pt" ? "Encomendar uma ilustração original →" : lang === "nl" ? "Bestel een originele illustratie →" : lang === "ar" ? "طلب رسم أصلي ←" : lang === "ru" ? "Заказать оригинальную иллюстрацию →"  : lang === "tr" ? "Özgün bir illüstrasyon sipariş et →" : lang === "pl" ? "Zamów oryginalną ilustrację →" : lang === "sv" ? "Beställ en originalillustration →": "Order Original Illustration \u2192"}</h2>
        </div>
        <span className="text-2xl group-hover:translate-x-1 transition-transform">🏎️</span>
      </Link>

      {/* Filters */}
      <div className="flex gap-2 mb-8 flex-wrap">
        {filters.map((f) => (
          <button key={f.value} onClick={() => setFilter(f.value)}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-bold border transition-all ${
              filter === f.value
                ? "bg-black text-white border-black shadow-md"
                : "bg-white text-black border-black/15 hover:border-black/40"
            }`}>
            <span className="text-base leading-none">{f.icon}</span>
            {lang === "zh" ? ({ all: "全部", digital: "数字", physical: "周边", skill: "技能" } as Record<string,string>)[f.value] ?? f.label : lang === "ko" ? ({ all: "전체", digital: "디지털", physical: "굿즈", skill: "스킬" } as Record<string,string>)[f.value] ?? f.label : lang === "es" ? ({ all: "Todo", digital: "Digital", physical: "Productos", skill: "Habilidad" } as Record<string,string>)[f.value] ?? f.label : lang === "fr" ? ({ all: "Tout", digital: "Numérique", physical: "Produits", skill: "Compétence" } as Record<string,string>)[f.value] ?? f.label : lang === "de" ? ({ all: "Alle", digital: "Digital", physical: "Produkte", skill: "Fähigkeit" } as Record<string,string>)[f.value] ?? f.label : lang === "it" ? ({ all: "Tutti", digital: "Digitale", physical: "Prodotti", skill: "Abilità" } as Record<string,string>)[f.value] ?? f.label : lang === "pt" ? ({ all: "Tudo", digital: "Digital", physical: "Produtos", skill: "Habilidade" } as Record<string,string>)[f.value] ?? f.label : lang === "nl" ? ({ all: "Alles", digital: "Digitaal", physical: "Producten", skill: "Vaardigheid" } as Record<string,string>)[f.value] ?? f.label  : lang === "ar" ? ({ all: "الكل", digital: "رقمي", physical: "منتجات", skill: "مهارة" } as Record<string,string>)[f.value] ?? f.label: lang === "ru" ? ({ all: "Все", digital: "Цифровые", physical: "Товары", skill: "Услуги" } as Record<string,string>)[f.value] ?? f.label  : lang === "tr" ? ({ all: "Tümü", digital: "Dijital", physical: "Ürünler", skill: "Hizmetler" } as Record<string,string>)[f.value] ?? f.label : lang === "pl" ? ({ all: "Wszystkie", digital: "Cyfrowe", physical: "Produkty", skill: "Usługi" } as Record<string,string>)[f.value] ?? f.label : lang === "sv" ? ({ all: "Alla", digital: "Digitalt", physical: "Produkter", skill: "Tjänster" } as Record<string,string>)[f.value] ?? f.label: f.label}
          </button>
        ))}
      </div>

      {/* Products */}
      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="animate-pulse">
              <div className="bg-gray-100 rounded-2xl aspect-square mb-3" />
              <div className="bg-gray-100 h-4 rounded mb-2" />
              <div className="bg-gray-100 h-3 rounded w-1/2" />
            </div>
          ))}
        </div>
      ) : products.length === 0 ? (
        <div className="text-center py-24 text-gray-400">
          <p className="text-4xl mb-4">🏁</p>
          <p className="font-bold text-lg mb-2">{lang === "zh" ? "即将上架" : lang === "ko" ? "곧 출시" : lang === "es" ? "Próximamente" : lang === "fr" ? "Bientôt disponible" : lang === "de" ? "Demnächst verfügbar" : lang === "it" ? "Prossimamente" : lang === "pt" ? "Em breve" : lang === "nl" ? "Binnenkort" : lang === "ar" ? "قريبًا" : lang === "ru" ? "Скоро"  : lang === "tr" ? "Yakında" : lang === "pl" ? "Wkrótce" : lang === "sv" ? "Kommer snart": "Coming soon"}</p>
          <p className="text-sm">{lang === "zh" ? "商品即将上架。" : lang === "ko" ? "상품이 곧 출시됩니다." : lang === "es" ? "Los productos estarán disponibles próximamente." : lang === "fr" ? "Les produits seront bientôt disponibles." : lang === "de" ? "Die Produkte sind bald verfügbar." : lang === "it" ? "I prodotti saranno presto disponibili." : lang === "pt" ? "Os produtos estarão disponíveis em breve." : lang === "nl" ? "De producten zijn binnenkort beschikbaar." : lang === "ar" ? "ستتوفر المنتجات قريبًا." : lang === "ru" ? "Товары скоро появятся."  : lang === "tr" ? "Ürünler yakında geliyor." : lang === "pl" ? "Produkty będą wkrótce dostępne." : lang === "sv" ? "Produkterna blir snart tillgängliga.": "Products will be available soon."}</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {products.map((product) => (
            <Link key={product.id} href={localize(`/shop/${product.id}`)} className="group">
              <div className="relative aspect-square bg-gray-50 rounded-2xl overflow-hidden mb-3 border border-black/5">
                {product.image_url ? (
                  <img src={product.image_url} alt={lang === "en" ? product.name_en : product.name_ja || product.name_en}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-300 text-xs font-black">
                    {(product.type || "item").toUpperCase()}
                  </div>
                )}
                <span className={`absolute top-2 start-2 text-[10px] font-bold px-2 py-0.5 rounded-full ${TYPE_COLORS[product.type] || "bg-gray-100 text-gray-700"}`}>
                  {lang === "zh" ? ({ digital: "数字", physical: "周边", skill: "技能" } as Record<string,string>)[product.type] ?? product.type : lang === "ko" ? ({ digital: "디지털", physical: "굿즈", skill: "스킬" } as Record<string,string>)[product.type] ?? product.type : lang === "es" ? ({ digital: "Digital", physical: "Productos", skill: "Habilidad" } as Record<string,string>)[product.type] ?? product.type : lang === "fr" ? ({ digital: "Numérique", physical: "Produits", skill: "Compétence" } as Record<string,string>)[product.type] ?? product.type : lang === "de" ? ({ digital: "Digital", physical: "Produkte", skill: "Fähigkeit" } as Record<string,string>)[product.type] ?? product.type : lang === "it" ? ({ digital: "Digitale", physical: "Prodotti", skill: "Abilità" } as Record<string,string>)[product.type] ?? product.type : lang === "pt" ? ({ digital: "Digital", physical: "Produtos", skill: "Habilidade" } as Record<string,string>)[product.type] ?? product.type : lang === "nl" ? ({ digital: "Digitaal", physical: "Producten", skill: "Vaardigheid" } as Record<string,string>)[product.type] ?? product.type  : lang === "ar" ? ({ digital: "رقمي", physical: "منتجات", skill: "مهارة" } as Record<string,string>)[product.type] ?? product.type: lang === "ru" ? ({ digital: "Цифровые", physical: "Товары", skill: "Услуги" } as Record<string,string>)[product.type] ?? product.type  : lang === "tr" ? ({ digital: "Dijital", physical: "Ürünler", skill: "Hizmetler" } as Record<string,string>)[product.type] ?? product.type : lang === "pl" ? ({ digital: "Cyfrowe", physical: "Produkty", skill: "Usługi" } as Record<string,string>)[product.type] ?? product.type : lang === "sv" ? ({ digital: "Digitalt", physical: "Produkter", skill: "Tjänster" } as Record<string,string>)[product.type] ?? product.type: TYPE_LABELS[product.type] || product.type}
                </span>
                {product.status === "sold_out" && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                    <span className="text-white font-black text-xs tracking-widest">{lang === "zh" ? "已售罄" : lang === "ko" ? "품절" : lang === "es" ? "AGOTADO" : lang === "fr" ? "ÉPUISÉ" : lang === "de" ? "AUSVERKAUFT" : lang === "it" ? "ESAURITO" : lang === "pt" ? "ESGOTADO" : lang === "nl" ? "UITVERKOCHT" : lang === "ar" ? "نفدت الكمية" : lang === "ru" ? "РАСПРОДАНО"  : lang === "tr" ? "TÜKENDİ" : lang === "pl" ? "WYPRZEDANE" : lang === "sv" ? "UTSÅLD": "SOLD OUT"}</span>
                  </div>
                )}
              </div>
              <h3 className="font-bold text-sm leading-tight mb-1 group-hover:underline line-clamp-2">
                {lang === "en" ? product.name_en : product.name_ja || product.name_en}
              </h3>
              <p className="font-black text-sm">&yen;{product.price.toLocaleString()}</p>
            </Link>
          ))}
        </div>
      )}

      <div className="mt-16 pt-8 border-t border-black/10 text-center">
        <p className="text-sm text-gray-500 mb-3">{lang === "zh" ? "如有任何问题，欢迎联系我们" : lang === "ko" ? "궁금한 점이 있으면 편하게 문의해 주세요" : lang === "es" ? "No dudes en contactarnos si tienes alguna pregunta" : lang === "fr" ? "N'hésitez pas à nous contacter si vous avez des questions" : lang === "de" ? "Zögern Sie nicht, uns bei Fragen zu kontaktieren" : lang === "it" ? "Non esitare a contattarci per qualsiasi domanda" : lang === "pt" ? "Não hesite em falar conosco para qualquer pergunta" : lang === "nl" ? "Neem gerust contact met ons op als je vragen hebt" : lang === "ar" ? "لا تتردد في التواصل معنا إذا كانت لديك أي أسئلة" : lang === "ru" ? "Обращайтесь с любыми вопросами"  : lang === "tr" ? "Sorularınız için bize ulaşın" : lang === "pl" ? "Skontaktuj się z nami w razie pytań" : lang === "sv" ? "Kontakta oss om du har några frågor": "Feel free to contact us with any questions"}</p>
        <Link href={localize("/shop/inquiry")}
          className="inline-block px-6 py-3 border border-black rounded-full text-sm font-bold hover:bg-black hover:text-white transition-colors">
          {lang === "zh" ? "联系我们" : lang === "ko" ? "문의하기" : lang === "es" ? "Contacto" : lang === "fr" ? "Contact" : lang === "de" ? "Kontakt" : lang === "it" ? "Contatti" : lang === "pt" ? "Contacto" : lang === "nl" ? "Contact" : lang === "ar" ? "تواصل" : lang === "ru" ? "Связаться"  : lang === "tr" ? "İletişim" : lang === "pl" ? "Kontakt" : lang === "sv" ? "Kontakt": "Contact"}
        </Link>
      </div>
    </div>
  );
}
