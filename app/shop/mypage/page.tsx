"use client";
import { useState, useEffect } from "react";
import { LanguageSwitcher } from "@/components/language-switcher";
import { tr } from "@/lib/i18n";
import Link from "next/link";
import { useLanguage } from "@/components/providers/language-provider";
import { supabase } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";

const STATUS_COLORS: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-700",
  awaiting_payment: "bg-orange-100 text-orange-700",
  paid: "bg-green-100 text-green-700",
  processing: "bg-blue-100 text-blue-700",
  shipped: "bg-blue-100 text-blue-700",
  delivered: "bg-gray-100 text-gray-600",
  cancelled: "bg-red-100 text-red-700",
  requested: "bg-yellow-100 text-yellow-700",
  reviewing: "bg-blue-100 text-blue-700",
  quoted: "bg-purple-100 text-purple-700",
  approved: "bg-green-100 text-green-700",
  agreement_sent: "bg-orange-100 text-orange-700",
  agreed: "bg-green-100 text-green-700",
  in_progress: "bg-blue-100 text-blue-700",
  checking: "bg-yellow-100 text-yellow-700",
  completed: "bg-gray-100 text-gray-600",
};

const STATUS_LABELS: Record<string, { ja: string; en: string; zh: string; ko: string; es: string; fr: string; de: string; it: string; pt: string , nl: string, ar: string, ru: string, tr: string, pl: string, sv: string}> = {
  pending: { ja: "未処理", en: "Pending", zh: "未处理", ko: "미처리", es: "Pendiente", fr: "En attente", de: "Ausstehend", it: "In attesa", pt: "Pendente" , nl: "In behandeling", ar: "قيد المعالجة", ru: "В ожидании", tr: "Beklemede", pl: "Oczekujące", sv: "Väntande"},
  awaiting_payment: { ja: "決済待ち", en: "Awaiting Payment", zh: "等待付款", ko: "결제 대기", es: "En espera de pago", fr: "En attente de paiement", de: "Wartet auf Zahlung", it: "In attesa di pagamento", pt: "Aguardando pagamento" , nl: "Wacht op betaling", ar: "بانتظار الدفع", ru: "Ожидает оплаты", tr: "Ödeme bekleniyor", pl: "Oczekiwanie na płatność", sv: "Väntar på betalning"},
  paid: { ja: "決済済", en: "Paid", zh: "已付款", ko: "결제 완료", es: "Pagado", fr: "Payé", de: "Bezahlt", it: "Pagato", pt: "Pago" , nl: "Betaald", ar: "تم الدفع", ru: "Оплачено", tr: "Ödendi", pl: "Opłacone", sv: "Betald"},
  processing: { ja: "処理中", en: "Processing", zh: "处理中", ko: "처리 중", es: "En proceso", fr: "En traitement", de: "In Bearbeitung", it: "In lavorazione", pt: "Em processamento" , nl: "Wordt verwerkt", ar: "قيد المعالجة", ru: "В обработке", tr: "İşleniyor", pl: "W realizacji", sv: "Behandlas"},
  shipped: { ja: "発送済", en: "Shipped", zh: "已发货", ko: "발송 완료", es: "Enviado", fr: "Expédié", de: "Versandt", it: "Spedito", pt: "Enviado" , nl: "Verzonden", ar: "تم الشحن", ru: "Отправлено", tr: "Kargoya verildi", pl: "Wysłane", sv: "Skickad"},
  delivered: { ja: "配送完了", en: "Delivered", zh: "配送完成", ko: "배송 완료", es: "Entregado", fr: "Livré", de: "Geliefert", it: "Consegnato", pt: "Entregue" , nl: "Bezorgd", ar: "تم التسليم", ru: "Доставлено", tr: "Teslim edildi", pl: "Dostarczone", sv: "Levererad"},
  cancelled: { ja: "キャンセル", en: "Cancelled", zh: "已取消", ko: "취소됨", es: "Cancelado", fr: "Annulé", de: "Storniert", it: "Annullato", pt: "Cancelado" , nl: "Geannuleerd", ar: "ملغي", ru: "Отменено", tr: "İptal edildi", pl: "Anulowane", sv: "Avbruten"},
  requested: { ja: "依頼済", en: "Requested", zh: "已委托", ko: "의뢰 완료", es: "Solicitado", fr: "Demandé", de: "Angefragt", it: "Richiesto", pt: "Solicitado" , nl: "Aangevraagd", ar: "تم الطلب", ru: "Заявка подана", tr: "Talep alındı", pl: "Przyjęte zgłoszenie", sv: "Förfrågan mottagen"},
  reviewing: { ja: "審査中", en: "Reviewing", zh: "审核中", ko: "심사 중", es: "En revisión", fr: "En examen", de: "In Prüfung", it: "In revisione", pt: "Em análise" , nl: "In beoordeling", ar: "قيد المراجعة", ru: "На рассмотрении", tr: "İnceleniyor", pl: "W trakcie weryfikacji", sv: "Granskas"},
  quoted: { ja: "見積もり済", en: "Quoted", zh: "已报价", ko: "견적 완료", es: "Presupuestado", fr: "Devis envoyé", de: "Kostenvoranschlag gesendet", it: "Preventivo inviato", pt: "Orçamento enviado" , nl: "Offerte verzonden", ar: "تم إرسال عرض السعر", ru: "Оценка отправлена", tr: "Fiyat teklifi gönderildi", pl: "Wycena wysłana", sv: "Offert skickad"},
  approved: { ja: "承認済", en: "Approved", zh: "已批准", ko: "승인 완료", es: "Aprobado", fr: "Approuvé", de: "Genehmigt", it: "Approvato", pt: "Aprovado" , nl: "Goedgekeurd", ar: "تمت الموافقة", ru: "Одобрено", tr: "Onaylandı", pl: "Zatwierdzone", sv: "Godkänd"},
  agreement_sent: { ja: "契約送付済", en: "Agreement Sent", zh: "已发送合同", ko: "계약서 발송 완료", es: "Acuerdo enviado", fr: "Accord envoyé", de: "Vereinbarung gesendet", it: "Accordo inviato", pt: "Acordo enviado" , nl: "Overeenkomst verzonden", ar: "تم إرسال الاتفاق", ru: "Договор отправлен", tr: "Sözleşme gönderildi", pl: "Umowa wysłana", sv: "Avtal skickat"},
  agreed: { ja: "契約完了", en: "Agreed", zh: "签约完成", ko: "계약 완료", es: "Acordado", fr: "Accord conclu", de: "Vereinbarung abgeschlossen", it: "Accordo completato", pt: "Acordo concluído" , nl: "Overeenkomst afgerond", ar: "اكتمل الاتفاق", ru: "Договор заключён", tr: "Sözleşme tamamlandı", pl: "Umowa zawarta", sv: "Avtal ingånget"},
  in_progress: { ja: "制作中", en: "In Progress", zh: "制作中", ko: "제작 중", es: "En curso", fr: "En cours", de: "In Bearbeitung", it: "In lavorazione", pt: "Em produção" , nl: "In productie", ar: "قيد الإنتاج", ru: "В производстве", tr: "Üretimde", pl: "W trakcie realizacji", sv: "Pågår"},
  checking: { ja: "確認中", en: "Checking", zh: "确认中", ko: "확인 중", es: "En comprobación", fr: "En vérification", de: "In Prüfung", it: "In revisione", pt: "Em verificação" , nl: "Wordt gecontroleerd", ar: "قيد التحقق", ru: "На проверке", tr: "Kontrol ediliyor", pl: "W trakcie sprawdzania", sv: "Kontrolleras"},
  completed: { ja: "完了", en: "Completed", zh: "已完成", ko: "완료", es: "Completado", fr: "Terminé", de: "Abgeschlossen", it: "Completato", pt: "Concluído" , nl: "Voltooid", ar: "مكتمل", ru: "Завершено", tr: "Tamamlandı", pl: "Zakończone", sv: "Slutförd"},
};

const t = {
  ja: {
    title: "マイページ",
    backToShop: "ショップに戻る",
    loading: "読み込み中...",
    tabs: {
      orders: "注文履歴",
      commissions: "コミッション",
      profile: "プロフィール",
    },
    orders: {
      empty: "注文履歴がありません",
      goShop: "ショップで呆品を見る",
      items: "商品",
      total: "合計",
      digital: "デジタル商品",
      code: "コード",
      copy: "コピー",
      copied: "コピーしました",
      url: "URLを開く",
    },
    commissions: {
      empty: "コミッションの依頼がありません",
      request: "イラストを依頼する",
      detail: "依頼内容",
      budget: "予算",
      yen: "円",
      noBudget: "未指定",
      requestedAt: "依頼日",
    },
    profile: {
      email: "メールアドレス",
      displayId: "ユーザーID",
      displayName: "表示名",
      lastName: "姓",
      firstName: "名",
      postalCode: "郵便番号",
      prefecture: "都道府県",
      city: "市区町村",
      address1: "住所（1）",
      address2: "住所（2）",
      country: "国",
      edit: "編集",
      save: "保存",
      saving: "保存中...",
      cancel: "キャンセル",
      search: "検索",
      optional: "任意",
      logout: "ログアウト",
      loggingOut: "ログアウト中...",
      address2Note: "任意",
      userIdNote: "尊称・ハンドル名（@なし）",
    },
  },
  en: {
    title: "My Page",
    backToShop: "Back to Shop",
    loading: "Loading...",
    tabs: {
      orders: "Order History",
      commissions: "Commissions",
      profile: "Profile",
    },
    orders: {
      empty: "No order history",
      goShop: "Browse the Shop",
      items: "Items",
      total: "Total",
      digital: "Digital Product",
      code: "Code",
      copy: "Copy",
      copied: "Copied!",
      url: "Open URL",
    },
    commissions: {
      empty: "No commission requests",
      request: "Request an Illustration",
      detail: "Request Details",
      budget: "Budget",
      yen: "JPY",
      noBudget: "Not specified",
      requestedAt: "Requested",
    },
    profile: {
      email: "Email",
      displayId: "User ID",
      displayName: "Display Name",
      lastName: "Last Name",
      firstName: "First Name",
      postalCode: "Postal Code",
      prefecture: "Prefecture",
      city: "City / Town",
      address1: "Address Line 1",
      address2: "Address Line 2",
      country: "Country",
      edit: "Edit",
      save: "Save",
      saving: "Saving...",
      cancel: "Cancel",
      search: "Search",
      optional: "optional",
      logout: "Log Out",
      loggingOut: "Logging out...",
      address2Note: "optional",
      userIdNote: "Handle / username (without @)",
    },
  },
  zh: {
    title: "我的页面",
    backToShop: "返回商店",
    loading: "加载中...",
    tabs: {
      orders: "订单记录",
      commissions: "委托",
      profile: "个人资料",
    },
    orders: {
      empty: "暂无订单记录",
      goShop: "浏览商店",
      items: "商品",
      total: "合计",
      digital: "数字商品",
      code: "代码",
      copy: "复制",
      copied: "已复制",
      url: "打开链接",
    },
    commissions: {
      empty: "暂无委托记录",
      request: "委托插画",
      detail: "委托内容",
      budget: "预算",
      yen: "日元",
      noBudget: "未指定",
      requestedAt: "委托日期",
    },
    profile: {
      email: "电子邮箱",
      displayId: "用户 ID",
      displayName: "显示名",
      lastName: "姓",
      firstName: "名",
      postalCode: "邮政编码",
      prefecture: "都道府县",
      city: "市区町村",
      address1: "地址（1）",
      address2: "地址（2）",
      country: "国家",
      edit: "编辑",
      save: "保存",
      saving: "保存中...",
      cancel: "取消",
      search: "搜索",
      optional: "可选",
      logout: "退出登录",
      loggingOut: "退出中...",
      address2Note: "可选",
      userIdNote: "昵称 / 用户名（不含 @）",
    },
  },
  ko: {
    title: "마이페이지",
    backToShop: "숍으로 돌아가기",
    loading: "불러오는 중...",
    tabs: {
      orders: "주문 내역",
      commissions: "커미션",
      profile: "프로필",
    },
    orders: {
      empty: "주문 내역이 없습니다",
      goShop: "숍 둘러보기",
      items: "상품",
      total: "합계",
      digital: "디지털 상품",
      code: "코드",
      copy: "복사",
      copied: "복사했습니다",
      url: "URL 열기",
    },
    commissions: {
      empty: "커미션 의뢰가 없습니다",
      request: "일러스트 의뢰하기",
      detail: "의뢰 내용",
      budget: "예산",
      yen: "엔",
      noBudget: "미지정",
      requestedAt: "의뢰일",
    },
    profile: {
      email: "이메일 주소",
      displayId: "사용자 ID",
      displayName: "표시 이름",
      lastName: "성",
      firstName: "이름",
      postalCode: "우편번호",
      prefecture: "도도부현",
      city: "시구정촌",
      address1: "주소(1)",
      address2: "주소(2)",
      country: "국가",
      edit: "편집",
      save: "저장",
      saving: "저장 중...",
      cancel: "취소",
      search: "검색",
      optional: "선택",
      logout: "로그아웃",
      loggingOut: "로그아웃 중...",
      address2Note: "선택",
      userIdNote: "닉네임 / 사용자명(@ 제외)",
    },
  },
  es: {
    title: "Mi página",
    backToShop: "Volver a la tienda",
    loading: "Cargando...",
    tabs: {
      orders: "Historial de pedidos",
      commissions: "Encargos",
      profile: "Perfil",
    },
    orders: {
      empty: "Sin historial de pedidos",
      goShop: "Explorar la tienda",
      items: "Artículos",
      total: "Total",
      digital: "Producto digital",
      code: "Código",
      copy: "Copiar",
      copied: "¡Copiado!",
      url: "Abrir URL",
    },
    commissions: {
      empty: "Sin solicitudes de encargo",
      request: "Encargar una ilustración",
      detail: "Detalles del encargo",
      budget: "Presupuesto",
      yen: "JPY",
      noBudget: "No especificado",
      requestedAt: "Solicitado",
    },
    profile: {
      email: "Correo electrónico",
      displayId: "ID de usuario",
      displayName: "Nombre visible",
      lastName: "Apellidos",
      firstName: "Nombre",
      postalCode: "Código postal",
      prefecture: "Prefectura",
      city: "Ciudad / Municipio",
      address1: "Dirección (línea 1)",
      address2: "Dirección (línea 2)",
      country: "País",
      edit: "Editar",
      save: "Guardar",
      saving: "Guardando...",
      cancel: "Cancelar",
      search: "Buscar",
      optional: "opcional",
      logout: "Cerrar sesión",
      loggingOut: "Cerrando sesión...",
      address2Note: "opcional",
      userIdNote: "Apodo / nombre de usuario (sin @)",
    },
  },
  fr: {
    title: "Mon compte",
    backToShop: "Retour à la boutique",
    loading: "Chargement...",
    tabs: {
      orders: "Historique des commandes",
      commissions: "Commandes",
      profile: "Profil",
    },
    orders: {
      empty: "Aucun historique de commande",
      goShop: "Explorer la boutique",
      items: "Articles",
      total: "Total",
      digital: "Produit numérique",
      code: "Code",
      copy: "Copier",
      copied: "Copié !",
      url: "Ouvrir l'URL",
    },
    commissions: {
      empty: "Aucune demande de commande",
      request: "Commander une illustration",
      detail: "Détails de la commande",
      budget: "Budget",
      yen: "JPY",
      noBudget: "Non précisé",
      requestedAt: "Demandé le",
    },
    profile: {
      email: "Adresse e-mail",
      displayId: "ID utilisateur",
      displayName: "Nom affiché",
      lastName: "Nom de famille",
      firstName: "Prénom",
      postalCode: "Code postal",
      prefecture: "Préfecture",
      city: "Ville / Municipalité",
      address1: "Adresse (ligne 1)",
      address2: "Adresse (ligne 2)",
      country: "Pays",
      edit: "Modifier",
      save: "Enregistrer",
      saving: "Enregistrement...",
      cancel: "Annuler",
      search: "Rechercher",
      optional: "facultatif",
      logout: "Se déconnecter",
      loggingOut: "Déconnexion...",
      address2Note: "facultatif",
      userIdNote: "Pseudo / nom d'utilisateur (sans @)",
    },
  },
  de: {
    title: "Mein Konto",
    backToShop: "Zurück zum Shop",
    loading: "Wird geladen...",
    tabs: {
      orders: "Bestellhistorie",
      commissions: "Aufträge",
      profile: "Profil",
    },
    orders: {
      empty: "Keine Bestellhistorie",
      goShop: "Shop entdecken",
      items: "Artikel",
      total: "Gesamt",
      digital: "Digitales Produkt",
      code: "Code",
      copy: "Kopieren",
      copied: "Kopiert!",
      url: "URL öffnen",
    },
    commissions: {
      empty: "Keine Auftragsanfragen",
      request: "Illustration beauftragen",
      detail: "Auftragsdetails",
      budget: "Budget",
      yen: "JPY",
      noBudget: "Nicht angegeben",
      requestedAt: "Angefragt am",
    },
    profile: {
      email: "E-Mail-Adresse",
      displayId: "Benutzer-ID",
      displayName: "Anzeigename",
      lastName: "Nachname",
      firstName: "Vorname",
      postalCode: "Postleitzahl",
      prefecture: "Präfektur",
      city: "Stadt / Gemeinde",
      address1: "Adresse (Zeile 1)",
      address2: "Adresse (Zeile 2)",
      country: "Land",
      edit: "Bearbeiten",
      save: "Speichern",
      saving: "Wird gespeichert...",
      cancel: "Abbrechen",
      search: "Suchen",
      optional: "optional",
      logout: "Abmelden",
      loggingOut: "Abmeldung läuft...",
      address2Note: "optional",
      userIdNote: "Spitzname / Benutzername (ohne @)",
    },
  }, it: {
    title: "Il mio account",
    backToShop: "Torna allo shop",
    loading: "Caricamento...",
    tabs: {
      orders: "Cronologia degli ordini",
      commissions: "Commissioni",
      profile: "Profilo",
    },
    orders: {
      empty: "Nessuna cronologia degli ordini",
      goShop: "Scopri lo shop",
      items: "Articoli",
      total: "Totale",
      digital: "Prodotto digitale",
      code: "Codice",
      copy: "Copia",
      copied: "Copiato!",
      url: "Apri l'URL",
    },
    commissions: {
      empty: "Nessuna richiesta di commissione",
      request: "Commissiona un'illustrazione",
      detail: "Dettagli della commissione",
      budget: "Budget",
      yen: "JPY",
      noBudget: "Non specificato",
      requestedAt: "Richiesto il",
    },
    profile: {
      email: "Indirizzo e-mail",
      displayId: "ID utente",
      displayName: "Nome visualizzato",
      lastName: "Cognome",
      firstName: "Nome",
      postalCode: "Codice postale",
      prefecture: "Prefettura",
      city: "Città / comune",
      address1: "Indirizzo (riga 1)",
      address2: "Indirizzo (riga 2)",
      country: "Paese",
      edit: "Modifica",
      save: "Salva",
      saving: "Salvataggio...",
      cancel: "Annulla",
      search: "Cerca",
      optional: "facoltativo",
      logout: "Esci",
      loggingOut: "Disconnessione in corso...",
      address2Note: "facoltativo",
      userIdNote: "Nickname / nome utente (senza @)",
    },
  }, pt: {
    title: "Minha página",
    backToShop: "Voltar à loja",
    loading: "Carregando...",
    tabs: {
      orders: "Histórico de pedidos",
      commissions: "Encomendas",
      profile: "Perfil",
    },
    orders: {
      empty: "Nenhum histórico de pedidos",
      goShop: "Explorar a loja",
      items: "Itens",
      total: "Total",
      digital: "Produto digital",
      code: "Código",
      copy: "Copiar",
      copied: "Copiado!",
      url: "Abrir URL",
    },
    commissions: {
      empty: "Nenhum pedido de encomenda",
      request: "Encomendar uma ilustração",
      detail: "Detalhes da encomenda",
      budget: "Orçamento",
      yen: "JPY",
      noBudget: "Não especificado",
      requestedAt: "Solicitado em",
    },
    profile: {
      email: "E-mail",
      displayId: "ID de usuário",
      displayName: "Nome de exibição",
      lastName: "Sobrenome",
      firstName: "Nome",
      postalCode: "Código postal",
      prefecture: "Província",
      city: "Cidade / município",
      address1: "Endereço (linha 1)",
      address2: "Endereço (linha 2)",
      country: "País",
      edit: "Editar",
      save: "Salvar",
      saving: "Salvando...",
      cancel: "Cancelar",
      search: "Buscar",
      optional: "opcional",
      logout: "Sair",
      loggingOut: "Saindo...",
      address2Note: "opcional",
      userIdNote: "Apelido / nome de usuário (sem @)",
    },
  }
, nl: {
    title: "Mijn pagina",
    backToShop: "Terug naar winkel",
    loading: "Laden...",
    tabs: {
      orders: "Bestelgeschiedenis",
      commissions: "Opdrachten",
      profile: "Profiel",
    },
    orders: {
      empty: "Geen bestelgeschiedenis",
      goShop: "Ontdek de winkel",
      items: "Artikelen",
      total: "Totaal",
      digital: "Digitaal product",
      code: "Code",
      copy: "Kopiëren",
      copied: "Gekopieerd!",
      url: "URL openen",
    },
    commissions: {
      empty: "Geen opdrachtverzoeken",
      request: "Illustratie bestellen",
      detail: "Details van de opdracht",
      budget: "Budget",
      yen: "JPY",
      noBudget: "Niet opgegeven",
      requestedAt: "Aangevraagd op",
    },
    profile: {
      email: "E-mailadres",
      displayId: "Gebruikers-ID",
      displayName: "Weergavenaam",
      lastName: "Achternaam",
      firstName: "Voornaam",
      postalCode: "Postcode",
      prefecture: "Prefectuur",
      city: "Stad / gemeente",
      address1: "Adres (regel 1)",
      address2: "Adres (regel 2)",
      country: "Land",
      edit: "Bewerken",
      save: "Opslaan",
      saving: "Opslaan...",
      cancel: "Annuleren",
      search: "Zoeken",
      optional: "optioneel",
      logout: "Uitloggen",
      loggingOut: "Uitloggen...",
      address2Note: "optioneel",
      userIdNote: "Bijnaam / gebruikersnaam (zonder @)",
    },
  }, ar: {
    title: "صفحتي",
    backToShop: "العودة إلى المتجر",
    loading: "جارٍ التحميل...",
    tabs: {
      orders: "سجل الطلبات",
      commissions: "الطلبات الخاصة",
      profile: "الملف الشخصي",
    },
    orders: {
      empty: "لا يوجد سجل طلبات",
      goShop: "تصفح المتجر",
      items: "المنتجات",
      total: "الإجمالي",
      digital: "منتج رقمي",
      code: "الرمز",
      copy: "نسخ",
      copied: "تم النسخ!",
      url: "فتح الرابط",
    },
    commissions: {
      empty: "لا توجد طلبات خاصة",
      request: "طلب رسم",
      detail: "تفاصيل الطلب",
      budget: "الميزانية",
      yen: "JPY",
      noBudget: "غير محددة",
      requestedAt: "تاريخ الطلب",
    },
    profile: {
      email: "البريد الإلكتروني",
      displayId: "معرّف المستخدم",
      displayName: "اسم العرض",
      lastName: "اسم العائلة",
      firstName: "الاسم الأول",
      postalCode: "الرمز البريدي",
      prefecture: "المحافظة",
      city: "المدينة / البلدية",
      address1: "العنوان (السطر 1)",
      address2: "العنوان (السطر 2)",
      country: "الدولة",
      edit: "تعديل",
      save: "حفظ",
      saving: "جارٍ الحفظ...",
      cancel: "إلغاء",
      search: "بحث",
      optional: "اختياري",
      logout: "تسجيل الخروج",
      loggingOut: "جارٍ تسجيل الخروج...",
      address2Note: "اختياري",
      userIdNote: "الاسم المستعار / اسم المستخدم (بدون @)",
    },
  }, ru: {
    title: "Моя страница",
    backToShop: "Назад в магазин",
    loading: "Загрузка...",
    tabs: {
      orders: "История заказов",
      commissions: "Индивидуальные заказы",
      profile: "Профиль",
    },
    orders: {
      empty: "История заказов пуста",
      goShop: "Перейти в магазин",
      items: "Товары",
      total: "Итого",
      digital: "Цифровой товар",
      code: "Код",
      copy: "Копировать",
      copied: "Скопировано!",
      url: "Открыть URL",
    },
    commissions: {
      empty: "Нет заявок на индивидуальные заказы",
      request: "Заказать иллюстрацию",
      detail: "Детали запроса",
      budget: "Бюджет",
      yen: "JPY",
      noBudget: "Не указано",
      requestedAt: "Заявка подана",
    },
    profile: {
      email: "Электронная почта",
      displayId: "ID пользователя",
      displayName: "Отображаемое имя",
      lastName: "Фамилия",
      firstName: "Имя",
      postalCode: "Почтовый индекс",
      prefecture: "Префектура",
      city: "Город",
      address1: "Адрес, строка 1",
      address2: "Адрес, строка 2",
      country: "Страна",
      edit: "Изменить",
      save: "Сохранить",
      saving: "Сохранение...",
      cancel: "Отмена",
      search: "Найти",
      optional: "необязательно",
      logout: "Выйти",
      loggingOut: "Выход...",
      address2Note: "необязательно",
      userIdNote: "Имя пользователя (без @)",
    },
  }, tr: {
    title: "Hesabım",
    backToShop: "Mağazaya dön",
    loading: "Yükleniyor...",
    tabs: {
      orders: "Sipariş geçmişi",
      commissions: "Özel siparişler",
      profile: "Profil",
    },
    orders: {
      empty: "Sipariş geçmişi boş",
      goShop: "Mağazaya git",
      items: "Ürünler",
      total: "Toplam",
      digital: "Dijital ürün",
      code: "Kod",
      copy: "Kopyala",
      copied: "Kopyalandı!",
      url: "URL'yi aç",
    },
    commissions: {
      empty: "Özel sipariş başvurusu yok",
      request: "İllüstrasyon sipariş et",
      detail: "Talep ayrıntıları",
      budget: "Bütçe",
      yen: "JPY",
      noBudget: "Belirtilmemiş",
      requestedAt: "Başvuru tarihi",
    },
    profile: {
      email: "E-posta",
      displayId: "Kullanıcı ID'si",
      displayName: "Görünen ad",
      lastName: "Soyad",
      firstName: "Ad",
      postalCode: "Posta kodu",
      prefecture: "İl (Prefektörlük)",
      city: "Şehir",
      address1: "Adres, 1. satır",
      address2: "Adres, 2. satır",
      country: "Ülke",
      edit: "Düzenle",
      save: "Kaydet",
      saving: "Kaydediliyor...",
      cancel: "İptal",
      search: "Ara",
      optional: "isteğe bağlı",
      logout: "Çıkış Yap",
      loggingOut: "Çıkış yapılıyor...",
      address2Note: "isteğe bağlı",
      userIdNote: "Kullanıcı adı (@ olmadan)",
    },
  }, pl: {
    title: "Moje konto",
    backToShop: "Powrót do sklepu",
    loading: "Ładowanie...",
    tabs: {
      orders: "Historia zamówień",
      commissions: "Zamówienia indywidualne",
      profile: "Profil",
    },
    orders: {
      empty: "Brak historii zamówień",
      goShop: "Przeglądaj sklep",
      items: "Pozycje",
      total: "Razem",
      digital: "Produkt cyfrowy",
      code: "Kod",
      copy: "Kopiuj",
      copied: "Skopiowano!",
      url: "Otwórz URL",
    },
    commissions: {
      empty: "Brak zamówień indywidualnych",
      request: "Zamów ilustrację",
      detail: "Szczegóły zamówienia",
      budget: "Budżet",
      yen: "JPY",
      noBudget: "Nie określono",
      requestedAt: "Data zamówienia",
    },
    profile: {
      email: "Adres e-mail",
      displayId: "ID użytkownika",
      displayName: "Nazwa wyświetlana",
      lastName: "Nazwisko",
      firstName: "Imię",
      postalCode: "Kod pocztowy",
      prefecture: "Prefektura",
      city: "Miasto / miejscowość",
      address1: "Adres, linia 1",
      address2: "Adres, linia 2",
      country: "Kraj",
      edit: "Edytuj",
      save: "Zapisz",
      saving: "Zapisywanie...",
      cancel: "Anuluj",
      search: "Szukaj",
      optional: "opcjonalnie",
      logout: "Wyloguj się",
      loggingOut: "Wylogowywanie...",
      address2Note: "opcjonalnie",
      userIdNote: "Nazwa użytkownika (bez @)",
    },
  }, sv: {
    title: "Mitt konto",
    backToShop: "Tillbaka till butiken",
    loading: "Laddar...",
    tabs: {
      orders: "Orderhistorik",
      commissions: "Specialbeställningar",
      profile: "Profil",
    },
    orders: {
      empty: "Ingen orderhistorik",
      goShop: "Bläddra i butiken",
      items: "Artiklar",
      total: "Totalt",
      digital: "Digital produkt",
      code: "Kod",
      copy: "Kopiera",
      copied: "Kopierat!",
      url: "Öppna URL",
    },
    commissions: {
      empty: "Inga specialbeställningar",
      request: "Beställ en illustration",
      detail: "Beställningsdetaljer",
      budget: "Budget",
      yen: "JPY",
      noBudget: "Ej angiven",
      requestedAt: "Beställningsdatum",
    },
    profile: {
      email: "E-postadress",
      displayId: "Användar-ID",
      displayName: "Visningsnamn",
      lastName: "Efternamn",
      firstName: "Förnamn",
      postalCode: "Postnummer",
      prefecture: "Prefektur",
      city: "Stad / ort",
      address1: "Adressrad 1",
      address2: "Adressrad 2",
      country: "Land",
      edit: "Redigera",
      save: "Spara",
      saving: "Sparar...",
      cancel: "Avbryt",
      search: "Sök",
      optional: "valfritt",
      logout: "Logga ut",
      loggingOut: "Loggar ut...",
      address2Note: "valfritt",
      userIdNote: "Användarnamn (utan @)",
    },
  }};

const countries = ["Japan","United States","United Kingdom","Australia","Canada","France","Germany","Italy","Spain","Netherlands","Belgium","Singapore","China","South Korea","Taiwan","Hong Kong","Other"];

export default function MyPage() {
  const router = useRouter();
  const { language: lang, localize } = useLanguage();
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const [orders, setOrders] = useState<any[]>([]);
  const [commissions, setCommissions] = useState<any[]>([]);
  const [activateCodes, setActivateCodes] = useState<Record<string, string[]>>({});
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<"orders" | "commissions" | "profile">("orders");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [editError, setEditError] = useState("");
  const [loggingOut, setLoggingOut] = useState(false);
  const [editForm, setEditForm] = useState({
    display_id: "", display_name: "",
    last_name: "", first_name: "",
    postal_code: "", prefecture: "", city: "",
    address_line1: "", address_line2: "", country: "Japan",
  });
  const [postalLoading, setPostalLoading] = useState(false);

  useEffect(() => {
    const load = async () => {
      if (!supabase) { router.push(localize("/shop/auth/login")); return; }
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { router.push(localize("/shop/auth/login")); return; }
      setUser(user);
      const [{ data: prof }, { data: ords }, { data: comms }, { data: codes }] = await Promise.all([
        supabase.from("user_profiles").select("*").eq("id", user.id).single(),
        supabase.from("orders").select("*, order_items(*, products(name_ja, name_en, type, image_url, digital_contents(delivery_type, content)))").eq("user_id", user.id).order("created_at", { ascending: false }),
        supabase.from("commissions").select("*").eq("user_id", user.id).order("created_at", { ascending: false }),
        supabase.from("activate_codes").select("product_id, code").eq("used_by", user.id).order("used_at", { ascending: false }),
      ]);
      if (prof) {
        setProfile(prof);
        setEditForm({
          display_id: prof.display_id || "",
          display_name: prof.display_name || "",
          last_name: prof.last_name || "",
          first_name: prof.first_name || "",
          postal_code: prof.postal_code || "",
          prefecture: prof.prefecture || "",
          city: prof.city || "",
          address_line1: prof.address_line1 || "",
          address_line2: prof.address_line2 || "",
          country: prof.country || "Japan",
        });
      }
      if (ords) setOrders(ords);
      if (comms) setCommissions(comms);
      if (codes) {
        setActivateCodes(codes.reduce((acc: Record<string, string[]>, code: any) => {
          acc[code.product_id] = [...(acc[code.product_id] || []), code.code];
          return acc;
        }, {}));
      }
      setLoading(false);
    };
    load();
  }, []);

  const c = t[lang];

  const fetchAddress = async () => {
    if (editForm.postal_code.length < 7) return;
    setPostalLoading(true);
    try {
      const res = await fetch(`https://zipcloud.ibsnet.co.jp/api/search?zipcode=${editForm.postal_code}`);
      const data = await res.json();
      if (data.results?.[0]) {
        setEditForm(f => ({ ...f, prefecture: data.results[0].address1, city: data.results[0].address2 + data.results[0].address3 }));
      }
    } catch {}
    setPostalLoading(false);
  };

  const handleSave = async () => {
    if (!supabase || !user) return;
    setSaving(true);
    setEditError("");
    const { error } = await supabase.from("user_profiles").update(editForm).eq("id", user.id);
    if (error) { setEditError(error.message); setSaving(false); }
    else { setProfile({ ...profile, ...editForm }); setEditing(false); setSaving(false); }
  };

  const handleLogout = async () => {
    if (!supabase) return;
    setLoggingOut(true);
    await supabase.auth.signOut();
    router.push(localize("/shop"));
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const LangToggle = () => (
    <LanguageSwitcher />
  );

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-black" />
    </div>
  );

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-8">
        <div>
          <Link href={localize("/shop")} className="text-sm text-gray-400 hover:text-black transition-colors block mb-2">{c.backToShop}</Link>
          <h1 className="text-3xl font-black tracking-tighter">{c.title}</h1>
        </div>
        <LangToggle />
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-8 bg-gray-100 rounded-xl p-1">
        {(["orders", "commissions", "profile"] as const).map((tabKey) => (
          <button key={tabKey} onClick={() => setTab(tabKey)}
            className={`flex-1 py-2 rounded-lg text-xs font-black uppercase tracking-widest transition-all ${tab === tabKey ? "bg-white shadow-sm text-black" : "text-gray-400 hover:text-gray-600"}`}>
            {c.tabs[tabKey]}
          </button>
        ))}
      </div>

      {/* Orders Tab */}
      {tab === "orders" && (
        <div className="space-y-6">
          {orders.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-gray-400 text-sm mb-4">{c.orders.empty}</p>
              <Link href={localize("/shop")} className="inline-block bg-black text-white px-6 py-3 rounded-xl text-sm font-bold hover:bg-gray-900 transition-colors">{c.orders.goShop}</Link>
            </div>
          ) : orders.map((order) => (
            <div key={order.id} className="border border-black/10 rounded-2xl p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-xs text-gray-400 font-bold">{new Date(order.created_at).toLocaleDateString(tr(lang, "ja-JP", "en-US", "zh-CN", "ko-KR", "es-ES", "fr-FR", "de-DE", "it-IT", "pt-BR", "nl-NL", "ar-SA-u-ca-gregory", "ru-RU", "tr-TR", "pl-PL", "sv-SE"))}</p>
                  <p className="text-xs text-gray-300 font-mono mt-0.5">{order.id.slice(0, 8)}...</p>
                </div>
                <span className={`text-xs font-bold px-3 py-1 rounded-full ${STATUS_COLORS[order.status] || "bg-gray-100 text-gray-600"}`}>
                  {STATUS_LABELS[order.status]?.[lang] || order.status}
                </span>
              </div>
              <div className="space-y-3 mb-4">
                {order.order_items?.map((item: any) => {
                  const name = lang === "en" ? (item.products?.name_en || item.products?.name_ja) : (item.products?.name_ja || item.products?.name_en);
                  const isDigital = item.products?.type === "digital";
                  const codes = activateCodes[item.product_id] || [];
                  const dlContent = item.products?.digital_contents?.[0];
                  return (
                    <div key={item.id} className="flex items-start gap-3">
                      {item.products?.image_url && (
                        <img src={item.products.image_url} alt={name} className="w-12 h-12 rounded-lg object-cover bg-gray-100" />
                      )}
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold truncate">{name}</p>
                        <p className="text-xs text-gray-400">x{item.quantity} &nbsp; &yen;{(item.price_at_purchase * item.quantity).toLocaleString()}</p>
                        {isDigital && order.status === "paid" && (
                          <div className="mt-2 space-y-1">
                            {codes.length > 0 && codes.map((code, i) => (
                              <div key={i} className="flex items-center gap-2">
                                <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">{c.orders.code}</span>
                                <code className="text-xs bg-gray-100 px-2 py-0.5 rounded font-mono">{code}</code>
                                <button onClick={() => copyToClipboard(code, `${item.id}-${i}`)}
                                  className="text-[10px] font-bold text-gray-400 hover:text-black transition-colors">
                                  {copiedId === `${item.id}-${i}` ? c.orders.copied : c.orders.copy}
                                </button>
                              </div>
                            ))}
                            {dlContent?.delivery_type === "url" && dlContent.content && (
                              <a href={dlContent.content} target="_blank" rel="noopener noreferrer"
                                className="inline-block text-[10px] font-black uppercase tracking-widest text-blue-600 hover:underline">
                                {c.orders.url} &rarr;
                              </a>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="pt-3 border-t border-black/5 flex justify-end">
                <p className="text-sm font-black">{c.orders.total}: &yen;{order.total_amount?.toLocaleString()}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Commissions Tab */}
      {tab === "commissions" && (
        <div className="space-y-6">
          <Link href={localize("/shop/commission")} className="inline-flex items-center gap-2 text-sm font-bold hover:underline">
            {c.commissions.request} &rarr;
          </Link>
          {commissions.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-400 text-sm">{c.commissions.empty}</p>
            </div>
          ) : commissions.map((comm) => (
            <div key={comm.id} className="border border-black/10 rounded-2xl p-6">
              <div className="flex items-start justify-between mb-3">
                <p className="text-xs text-gray-400 font-bold">{new Date(comm.created_at).toLocaleDateString(tr(lang, "ja-JP", "en-US", "zh-CN", "ko-KR", "es-ES", "fr-FR", "de-DE", "it-IT", "pt-BR", "nl-NL", "ar-SA-u-ca-gregory", "ru-RU", "tr-TR", "pl-PL", "sv-SE"))}</p>
                <span className={`text-xs font-bold px-3 py-1 rounded-full ${STATUS_COLORS[comm.status] || "bg-gray-100 text-gray-600"}`}>
                  {STATUS_LABELS[comm.status]?.[lang] || comm.status}
                </span>
              </div>
              <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-1">{c.commissions.detail}</p>
              <p className="text-sm text-gray-700 mb-3 whitespace-pre-wrap">{comm.detail}</p>
              {comm.budget && (
                <p className="text-xs text-gray-400">
                  {c.commissions.budget}: &yen;{comm.budget.toLocaleString()} {c.commissions.yen}
                </p>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Profile Tab */}
      {tab === "profile" && (
        <div className="space-y-6">
          {/* Email */}
          <div className="border border-black/10 rounded-2xl p-6">
            <p className="text-xs font-black uppercase tracking-widest text-gray-400 mb-2">{c.profile.email}</p>
            <p className="text-sm font-bold">{user?.email}</p>
          </div>

          {/* Profile info */}
          <div className="border border-black/10 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xs font-black uppercase tracking-widest text-gray-400">
                {c.tabs.profile}
              </h2>
              {!editing && (
                <button onClick={() => setEditing(true)}
                  className="text-xs font-black uppercase tracking-widest border border-black/20 rounded-full px-3 py-1 hover:bg-black hover:text-white transition-all">
                  {c.profile.edit}
                </button>
              )}
            </div>

            {editing ? (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">{c.profile.lastName}</label>
                    <input value={editForm.last_name} onChange={e => setEditForm(f => ({ ...f, last_name: e.target.value }))}
                      className="w-full border border-black/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-black" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">{c.profile.firstName}</label>
                    <input value={editForm.first_name} onChange={e => setEditForm(f => ({ ...f, first_name: e.target.value }))}
                      className="w-full border border-black/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-black" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">{c.profile.displayId}</label>
                  <div className="flex items-center border border-black/20 rounded-xl overflow-hidden focus-within:border-black">
                    <span className="px-3 text-gray-400 text-sm">@</span>
                    <input value={editForm.display_id} onChange={e => setEditForm(f => ({ ...f, display_id: e.target.value.replace(/[^a-zA-Z0-9_]/g, "") }))}
                      className="flex-1 px-2 py-3 text-sm focus:outline-none" placeholder="rt18fan" />
                  </div>
                  <p className="text-xs text-gray-400 mt-1">{c.profile.userIdNote}</p>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">{c.profile.displayName} <span className="normal-case font-normal">({c.profile.optional})</span></label>
                  <input value={editForm.display_name} onChange={e => setEditForm(f => ({ ...f, display_name: e.target.value }))}
                    className="w-full border border-black/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-black" />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">{c.profile.postalCode}</label>
                  <div className="flex gap-2">
                    <input value={editForm.postal_code} onChange={e => setEditForm(f => ({ ...f, postal_code: e.target.value.replace(/[^0-9]/g, "").slice(0, 7) }))}
                      className="flex-1 border border-black/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-black" maxLength={7} placeholder="1234567" />
                    <button onClick={fetchAddress} disabled={editForm.postal_code.length < 7 || postalLoading}
                      className="px-4 py-3 bg-black text-white rounded-xl text-xs font-bold hover:bg-gray-900 transition-colors disabled:opacity-50">
                      {postalLoading ? "..." : c.profile.search}
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">{c.profile.prefecture}</label>
                    <input value={editForm.prefecture} onChange={e => setEditForm(f => ({ ...f, prefecture: e.target.value }))}
                      className="w-full border border-black/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-black" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">{c.profile.city}</label>
                    <input value={editForm.city} onChange={e => setEditForm(f => ({ ...f, city: e.target.value }))}
                      className="w-full border border-black/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-black" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">{c.profile.address1}</label>
                  <input value={editForm.address_line1} onChange={e => setEditForm(f => ({ ...f, address_line1: e.target.value }))}
                    className="w-full border border-black/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-black" />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">{c.profile.address2} <span className="normal-case font-normal">({c.profile.address2Note})</span></label>
                  <input value={editForm.address_line2} onChange={e => setEditForm(f => ({ ...f, address_line2: e.target.value }))}
                    className="w-full border border-black/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-black" />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">{c.profile.country}</label>
                  <select value={editForm.country} onChange={e => setEditForm(f => ({ ...f, country: e.target.value }))}
                    className="w-full border border-black/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-black bg-white">
                    {countries.map(co => <option key={co} value={co}>{co}</option>)}
                  </select>
                </div>
                {editError && <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm text-red-600">{editError}</div>}
                <div className="flex gap-3 pt-2">
                  <button onClick={() => { setEditing(false); setEditError(""); }}
                    className="flex-1 border border-black/20 rounded-xl py-3 text-sm font-bold hover:border-black transition-colors">
                    {c.profile.cancel}
                  </button>
                  <button onClick={handleSave} disabled={saving}
                    className="flex-1 bg-black text-white rounded-xl py-3 text-sm font-bold hover:bg-gray-900 transition-colors disabled:opacity-50">
                    {saving ? c.profile.saving : c.profile.save}
                  </button>
                </div>
              </div>
            ) : (
              <dl className="space-y-4">
                {[
                  [c.profile.displayId, profile?.display_id ? `@${profile.display_id}` : "—"],
                  [c.profile.displayName, profile?.display_name || "—"],
                  [c.profile.lastName, profile?.last_name || "—"],
                  [c.profile.firstName, profile?.first_name || "—"],
                  [c.profile.postalCode, profile?.postal_code || "—"],
                  [c.profile.prefecture, profile?.prefecture || "—"],
                  [c.profile.city, profile?.city || "—"],
                  [c.profile.address1, profile?.address_line1 || "—"],
                  [c.profile.address2, profile?.address_line2 || "—"],
                  [c.profile.country, profile?.country || "—"],
                ].map(([label, value]) => (
                  <div key={label} className="flex gap-4">
                    <dt className="text-xs font-bold uppercase tracking-widest text-gray-400 w-28 shrink-0 pt-0.5">{label}</dt>
                    <dd className="text-sm font-medium text-gray-700 break-all">{value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>

          {/* Logout */}
          <div className="pt-2">
            <button onClick={handleLogout} disabled={loggingOut}
              className="w-full border border-red-200 text-red-500 rounded-xl py-3 text-sm font-bold hover:bs-red-50 transition-colors disabled:opacity-50">
              {loggingOut ? c.profile.loggingOut : c.profile.logout}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
