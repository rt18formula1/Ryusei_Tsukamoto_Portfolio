"use client";

import Link from "next/link";
import { useLanguage } from "@/components/providers/language-provider";

export function SiteFooter() {
  const { language, localize } = useLanguage();
  const copy = {
    ja: {
      description: "F1、写真、音楽、イラスト、Web開発を横断するPortfolio。",
      contact: "お問い合わせ：",
      explore: "Explore", activities: "Activities", more: "More", privacy: "Privacy",
    },
    en: {
      description:
        "A portfolio spanning Formula 1, photography, music, illustration, and web development.",
      contact: "Contact: ",
      explore: "Explore", activities: "Activities", more: "More", privacy: "Privacy",
    },
    zh: {
      description: "横跨 F1、摄影、音乐、插画与 Web 开发的作品集。",
      contact: "联系：",
      explore: "探索", activities: "活动领域", more: "更多", privacy: "隐私政策",
    },
    ko: {
      description: "F1, 사진, 음악, 일러스트, 웹 개발을 아우르는 포트폴리오입니다.",
      contact: "문의: ",
      explore: "탐색", activities: "활동 분야", more: "더 보기", privacy: "개인정보처리방침",
    },
    es: {
      description: "Un portafolio que abarca Formula 1, fotografía, música, ilustración y desarrollo web.",
      contact: "Contacto: ",
      explore: "Explorar", activities: "Actividades", more: "Más", privacy: "Privacidad",
    },
    fr: {
      description: "Un portfolio couvrant la Formula 1, la photographie, la musique, l'illustration et le développement web.",
      contact: "Contact : ",
      explore: "Explorer", activities: "Activités", more: "Plus", privacy: "Confidentialité",
    },
    de: {
      description: "Ein Portfolio, das Formula 1, Fotografie, Musik, Illustration und Webentwicklung umfasst.",
      contact: "Kontakt: ",
      explore: "Entdecken", activities: "Aktivitäten", more: "Mehr", privacy: "Datenschutz",
    }, it: {
      description: "Un portfolio che abbraccia Formula 1, fotografia, musica, illustrazione e sviluppo web.",
      contact: "Contatto: ",
      explore: "Esplora", activities: "Attività", more: "Altro", privacy: "Privacy",
    }, pt: {
      description: "Um portfólio que abrange Formula 1, fotografia, música, ilustração e desenvolvimento web.",
      contact: "Contato: ",
      explore: "Explorar", activities: "Atividades", more: "Mais", privacy: "Privacidade",
    }
  , nl: {
      description: "Een portfolio dat Formula 1, fotografie, muziek, illustratie en webontwikkeling omvat.",
      contact: "Contact: ",
      explore: "Verkennen", activities: "Activiteiten", more: "Meer", privacy: "Privacy",
    }, ar: {
      description: "معرض أعمال يشمل Formula 1 والتصوير الفوتوغرافي والموسيقى والرسم وتطوير الويب.",
      contact: "للتواصل: ",
      explore: "استكشاف", activities: "الأنشطة", more: "المزيد", privacy: "الخصوصية",
    }, ru: {
      description:
        "Портфолио, охватывающее Formula 1, фотографию, музыку, иллюстрацию и веб-разработку.",
      contact: "Контакт: ",
      explore: "Обзор", activities: "Направления", more: "Ещё", privacy: "Конфиденциальность",
    }, tr: {
      description:
        "Formula 1, fotoğraf, müzik, illüstrasyon ve web geliştirmeyi kapsayan bir portföy.",
      contact: "İletişim: ",
      explore: "Keşfet", activities: "Alanlar", more: "Daha fazla", privacy: "Gizlilik",
    }, pl: {
      description:
        "Portfolio obejmujące Formula 1, fotografię, muzykę, ilustrację i tworzenie stron internetowych.",
      contact: "Kontakt: ",
      explore: "Odkrywaj", activities: "Aktywności", more: "Więcej", privacy: "Prywatność",
    }, sv: {
      description:
        "En portfolio som omfattar Formula 1, fotografi, musik, illustration och webbutveckling.",
      contact: "Kontakt: ",
      explore: "Utforska", activities: "Aktiviteter", more: "Mer", privacy: "Integritet",
    }}[language];
  return (
    <footer className="border-t border-black/10 bg-white px-5 py-12 sm:px-8 sm:py-16">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-sm font-black tracking-tight">Ryusei Tsukamoto</p>
            <p className="mt-3 max-w-xs text-xs leading-6 text-black/50">{copy.description}</p>
            <p className="mt-3 text-xs leading-6 text-black/50">{copy.contact}<a href="mailto:contact@meteora-cs.com" className="font-medium text-black/65 underline-offset-4 hover:text-blue-600 hover:underline">contact@meteora-cs.com</a></p>
          </div>
          <FooterColumn title={copy.explore} links={[
            ["Portfolio Map", "/"], ["Profile", "/profile"], ["Links", "/links"], ["Portfolio", "/portfolio"],
          ]} />
          <FooterColumn title={copy.activities} links={[
            ["Developer", "/portfolio/developer"], ["Illustrator", "/disciplines/illustrator"], ["Photographer", "/disciplines/photographer"], ["Musician", "/disciplines/musician"], ["Blogger", "/disciplines/blogger"], ["Investor", "/disciplines/investor"],
          ]} />
          <FooterColumn title={copy.more} links={[
            ["News", "/news"], ["Calendar", "/calendar"], ["F1 Database", "/f1-database"], ["Shop", "/shop"], ["QR Card", "/wallet"],
          ]} />
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-black/10 pt-5 text-[10px] font-medium uppercase tracking-[0.16em] text-black/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Ryusei Tsukamoto. All rights reserved.</p>
          <div className="flex gap-5"><Link href={localize("/cookie-privacy-policy")} className="hover:text-black transition-colors">{copy.privacy}</Link><Link href="/admin" className="hover:text-black transition-colors">Admin</Link></div>
        </div>
      </div>
    </footer>
  );
}

const ZH_LABELS: Record<string, string> = {
  "Portfolio Map": "作品集地图", Profile: "个人简介", Links: "链接", Portfolio: "作品集",
  Developer: "开发者", Illustrator: "插画师", Photographer: "摄影师", Musician: "音乐人",
  Blogger: "博主", Investor: "投资者", News: "新闻", Calendar: "日历",
  "F1 Database": "F1 数据库", Shop: "商店", "QR Card": "QR 卡片",
};

const KO_LABELS: Record<string, string> = {
  "Portfolio Map": "포트폴리오 맵", Profile: "프로필", Links: "링크", Portfolio: "포트폴리오",
  Developer: "개발자", Illustrator: "일러스트레이터", Photographer: "사진작가", Musician: "음악가",
  Blogger: "블로거", Investor: "투자자", News: "뉴스", Calendar: "캘린더",
  "F1 Database": "F1 데이터베이스", Shop: "숍", "QR Card": "QR 카드",
};

const ES_LABELS: Record<string, string> = {
  "Portfolio Map": "Mapa del portafolio", Profile: "Perfil", Links: "Enlaces", Portfolio: "Portafolio",
  Developer: "Desarrollador", Illustrator: "Ilustrador", Photographer: "Fotógrafo", Musician: "Músico",
  Blogger: "Bloguero", Investor: "Inversor", News: "Noticias", Calendar: "Calendario",
  "F1 Database": "Base de datos F1", Shop: "Tienda", "QR Card": "Tarjeta QR",
};

const FR_LABELS: Record<string, string> = {
  "Portfolio Map": "Carte du portfolio", Profile: "Profil", Links: "Liens", Portfolio: "Portfolio",
  Developer: "Développeur", Illustrator: "Illustrateur", Photographer: "Photographe", Musician: "Musicien",
  Blogger: "Blogueur", Investor: "Investisseur", News: "Actualités", Calendar: "Calendrier",
  "F1 Database": "Base de données F1", Shop: "Boutique", "QR Card": "Carte QR",
};

const DE_LABELS: Record<string, string> = {
  "Portfolio Map": "Portfolio Map", Profile: "Profil", Links: "Links", Portfolio: "Portfolio",
  Developer: "Entwickler", Illustrator: "Illustrator", Photographer: "Fotograf", Musician: "Musiker",
  Blogger: "Blogger", Investor: "Investor", News: "Neuigkeiten", Calendar: "Kalender",
  "F1 Database": "F1-Datenbank", Shop: "Shop", "QR Card": "QR-Karte",
};

const IT_LABELS: Record<string, string> = {
  "Portfolio Map": "Portfolio Map", Profile: "Profilo", Links: "Link", Portfolio: "Portfolio",
  Developer: "Sviluppatore", Illustrator: "Illustratore", Photographer: "Fotografo", Musician: "Musicista",
  Blogger: "Blogger", Investor: "Investitore", News: "Notizie", Calendar: "Calendario",
  "F1 Database": "Database F1", Shop: "Shop", "QR Card": "Carta QR",
};

const PT_LABELS: Record<string, string> = {
  "Portfolio Map": "Portfolio Map", Profile: "Perfil", Links: "Links", Portfolio: "Portfólio",
  Developer: "Desenvolvedor", Illustrator: "Ilustrador", Photographer: "Fotógrafo", Musician: "Músico",
  Blogger: "Blogueiro", Investor: "Investidor", News: "Notícias", Calendar: "Calendário",
  "F1 Database": "Banco de dados F1", Shop: "Loja", "QR Card": "Cartão QR",
};

const NL_LABELS: Record<string, string> = {
  "Portfolio Map": "Portfolio Map", Profile: "Profiel", Links: "Links", Portfolio: "Portfolio",
  Developer: "Ontwikkelaar", Illustrator: "Illustrator", Photographer: "Fotograaf", Musician: "Muzikant",
  Blogger: "Blogger", Investor: "Belegger", News: "Nieuws", Calendar: "Kalender",
  "F1 Database": "F1-database", Shop: "Winkel", "QR Card": "QR-kaart",
};

const AR_LABELS: Record<string, string> = {
  "Portfolio Map": "خريطة معرض الأعمال", Profile: "الملف الشخصي", Links: "الروابط", Portfolio: "معرض الأعمال",
  Developer: "المطوّر", Illustrator: "الرسام", Photographer: "المصور", Musician: "الموسيقي",
  Blogger: "المدوّن", Investor: "المستثمر", News: "الأخبار", Calendar: "التقويم",
  "F1 Database": "قاعدة بيانات F1", Shop: "المتجر", "QR Card": "بطاقة QR",
};

const RU_LABELS: Record<string, string> = {
  "Portfolio Map": "Карта портфолио", Profile: "Профиль", Links: "Ссылки", Portfolio: "Портфолио",
  Developer: "Разработчик", Illustrator: "Иллюстратор", Photographer: "Фотограф", Musician: "Музыкант",
  Blogger: "Блогер", Investor: "Инвестор", News: "Новости", Calendar: "Календарь",
  "F1 Database": "База данных F1", Shop: "Магазин", "QR Card": "QR-карта",
};

const TR_LABELS: Record<string, string> = {
  "Portfolio Map": "Portföy Haritası", Profile: "Profil", Links: "Bağlantılar", Portfolio: "Portföy",
  Developer: "Geliştirici", Illustrator: "İllüstratör", Photographer: "Fotoğrafçı", Musician: "Müzisyen",
  Blogger: "Blog Yazarı", Investor: "Yatırımcı", News: "Haberler", Calendar: "Takvim",
  "F1 Database": "F1 Veritabanı", Shop: "Mağaza", "QR Card": "QR Kartı",
};

const PL_LABELS: Record<string, string> = {
  "Portfolio Map": "Mapa portfolio", Profile: "Profil", Links: "Linki", Portfolio: "Portfolio",
  Developer: "Programista", Illustrator: "Ilustrator", Photographer: "Fotograf", Musician: "Muzyk",
  Blogger: "Bloger", Investor: "Inwestor", News: "Aktualności", Calendar: "Kalendarz",
  "F1 Database": "Baza danych F1", Shop: "Sklep", "QR Card": "Karta QR",
};

const SV_LABELS: Record<string, string> = {
  "Portfolio Map": "Portfolio Map", Profile: "Profil", Links: "Länkar", Portfolio: "Portfolio",
  Developer: "Utvecklare", Illustrator: "Illustratör", Photographer: "Fotograf", Musician: "Musiker",
  Blogger: "Bloggare", Investor: "Investerare", News: "Nyheter", Calendar: "Kalender",
  "F1 Database": "F1-databas", Shop: "Butik", "QR Card": "QR-kort",
};

function FooterColumn({ title, links }: { title: string; links: Array<[string, string]> }) {
  const { language, localize } = useLanguage();
  const label = (text: string) => (language === "zh" ? ZH_LABELS[text] ?? text : language === "ko" ? KO_LABELS[text] ?? text : language === "es" ? ES_LABELS[text] ?? text : language === "fr" ? FR_LABELS[text] ?? text : language === "de" ? DE_LABELS[text] ?? text : language === "it" ? IT_LABELS[text] ?? text : language === "pt" ? PT_LABELS[text] ?? text : language === "nl" ? NL_LABELS[text] ?? text  : language === "ar" ? AR_LABELS[text] ?? text : language === "ru" ? RU_LABELS[text] ?? text  : language === "tr" ? TR_LABELS[text] ?? text : language === "pl" ? PL_LABELS[text] ?? text : language === "sv" ? SV_LABELS[text] ?? text: text);
  return <div><p className="text-[10px] font-black uppercase tracking-[0.22em] text-black/35">{title}</p><nav className="mt-4 flex flex-col items-start gap-2.5" aria-label={title}>{links.map(([labelText, href]) => <Link key={href} href={localize(href)} className="text-xs font-medium text-black/65 transition hover:text-blue-600">{label(labelText)}</Link>)}</nav></div>;
}
