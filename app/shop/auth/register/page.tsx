"use client";
import { useState, useEffect } from "react";
import { LanguageSwitcher } from "@/components/language-switcher";
import { tr } from "@/lib/i18n";
import Link from "next/link";
import { useLanguage } from "@/components/providers/language-provider";
import { supabase } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";

type Step = "account" | "profile" | "address" | "agree" | "done";

const t = {
  ja: {
    alreadyHave: "アカウントはこちらからログイン",
    title: "アカウント作成",
    steps: {
      account: "アカウント情報",
      profile: "プロフィール",
      address: "住所",
      agree: "利用規約",
    },
    email: "メールアドレス",
    password: "パスワード",
    passwordNote: "8文字以上",
    passwordConfirm: "パスワード（確認）",
    passwordConfirmNote: "確認入力",
    next: "次へ",
    back: "戻る",
    lastName: "姓",
    firstName: "名",
    userId: "ユーザヾID",
    userIdNote: "任意。未入力の場合は自動発行。後から変更可能。",
    postalCode: "郵便番号",
    prefecture: "都道府県",
    city: "市区町村",
    address1: "住所（1）",
    address2: "住所（2）",
    address2Note: "任意",
    country: "国",
    search: "検索",
    skip: "スキップ（デジタルonly）",
    privacyTitle: "プライバシーポリシー / 利用規約",
    privacyBody: [
      "当サイトは注文処理・商品配送の目的で、お名前・メールアドレス・住所などの個人情報を取扱います。",
      "個人情報は注文履行に必要な範囲を除き、第三者に提供しません。",
      "データは安全に保管され、お問い合わせにより削除を請求できます。",
      "アカウント作成で、注文確認・発送通知メールの受信に同意したことになります。",
      "返品・返金は商品の缕疵・説明郸異の場合に限り対応します。",
      "デジタル商品はコンテンツ配信後の返金はできません。",
      "物理商品は到着後7日以内に問題があればご連絡ください。",
    ],
    agreeCheck: "プライバシーポリシー・利用規約を読み、同意します。",
    createAccount: "アカウント作成",
    creating: "作成中...",
    doneTitle: "メールをご確認ください",
    doneBody1: "に確認リンクを送信しました。リンクをクリックしてアカウントを有効化してください。",
    backToShop: "ショップに戻る",
    errMismatch: "パスワードが一致しません",
    errShort: "パスワードは8文字以上です",
    errDuplicate: "このメールアドレスは登録済みです。ログインしてください。",
    prefixAt: "@",
  },
  en: {
    alreadyHave: "Already have an account? Sign in",
    title: "Create Account",
    steps: {
      account: "Account Info",
      profile: "Profile",
      address: "Address",
      agree: "Privacy Policy",
    },
    email: "Email",
    password: "Password",
    passwordNote: "8+ characters",
    passwordConfirm: "Confirm Password",
    passwordConfirmNote: "confirm password",
    next: "Next",
    back: "Back",
    lastName: "Last Name",
    firstName: "First Name",
    userId: "User ID",
    userIdNote: "Optional. An anonymous ID will be assigned if left blank. Can be changed later.",
    postalCode: "Postal Code",
    prefecture: "Prefecture",
    city: "City / Town",
    address1: "Address Line 1",
    address2: "Address Line 2",
    address2Note: "optional",
    country: "Country",
    search: "Search",
    skip: "Skip (Digital only)",
    privacyTitle: "Privacy Policy / Terms of Service",
    privacyBody: [
      "This shop collects your personal information (name, email, address) for the purpose of processing orders and delivering products.",
      "Your information will not be shared with third parties except as necessary to fulfill your order.",
      "Your data is stored securely and you may request deletion at any time by contacting us.",
      "By creating an account, you agree to receive order confirmation and shipping notification emails.",
      "All purchases are final unless the product is defective or not as described.",
      "For digital products, refunds are not available after the content has been delivered.",
      "For physical products, please contact us within 7 days of receipt if there is an issue.",
    ],
    agreeCheck: "I have read and agree to the Privacy Policy and Terms of Service.",
    createAccount: "Create Account",
    creating: "Creating account...",
    doneTitle: "Check your email",
    doneBody1: "We sent a confirmation link to",
    backToShop: "Back to Shop",
    errMismatch: "Passwords do not match",
    errShort: "Password must be at least 8 characters",
    errDuplicate: "This email is already registered. Please sign in instead.",
    prefixAt: "@",
  },
  zh: {
    alreadyHave: "已有账户？点此登录",
    title: "创建账户",
    steps: {
      account: "账户信息",
      profile: "个人资料",
      address: "地址",
      agree: "隐私政策",
    },
    email: "电子邮箱",
    password: "密码",
    passwordNote: "至少 8 个字符",
    passwordConfirm: "确认密码",
    passwordConfirmNote: "再次输入密码",
    next: "下一步",
    back: "返回",
    lastName: "姓",
    firstName: "名",
    userId: "用户 ID",
    userIdNote: "可选。留空将自动分配匿名 ID，之后可更改。",
    postalCode: "邮政编码",
    prefecture: "都道府县",
    city: "市区町村",
    address1: "地址（1）",
    address2: "地址（2）",
    address2Note: "可选",
    country: "国家",
    search: "搜索",
    skip: "跳过（仅数字商品）",
    privacyTitle: "隐私政策 / 服务条款",
    privacyBody: [
      "本商店为处理订单与配送商品，会收集您的个人信息（姓名、邮箱、地址）。",
      "除履行订单所必需外，不会向第三方提供您的信息。",
      "数据将被安全保管，您可随时联系我们要求删除。",
      "创建账户即表示同意接收订单确认与发货通知邮件。",
      "除商品存在缺陷或与描述不符外，所有购买均为最终交易。",
      "数字商品在内容交付后不可退款。",
      "实体商品如有问题，请在收货后 7 天内联系我们。",
    ],
    agreeCheck: "我已阅读并同意隐私政策与服务条款。",
    createAccount: "创建账户",
    creating: "创建中...",
    doneTitle: "请查看您的邮箱",
    doneBody1: "我们已向以下邮箱发送确认链接：",
    backToShop: "返回商店",
    errMismatch: "两次输入的密码不一致",
    errShort: "密码至少需要 8 个字符",
    errDuplicate: "该邮箱已注册，请直接登录。",
    prefixAt: "@",
  },
  ko: {
    alreadyHave: "이미 계정이 있으신가요? 로그인",
    title: "계정 만들기",
    steps: {
      account: "계정 정보",
      profile: "프로필",
      address: "주소",
      agree: "개인정보처리방침",
    },
    email: "이메일 주소",
    password: "비밀번호",
    passwordNote: "8자 이상",
    passwordConfirm: "비밀번호(확인)",
    passwordConfirmNote: "비밀번호 재입력",
    next: "다음",
    back: "돌아가기",
    lastName: "성",
    firstName: "이름",
    userId: "사용자 ID",
    userIdNote: "선택. 비워 두면 익명 ID가 자동 발급됩니다. 나중에 변경할 수 있습니다.",
    postalCode: "우편번호",
    prefecture: "도도부현",
    city: "시구정촌",
    address1: "주소(1)",
    address2: "주소(2)",
    address2Note: "선택",
    country: "국가",
    search: "검색",
    skip: "건너뛰기(디지털 전용)",
    privacyTitle: "개인정보처리방침 / 이용약관",
    privacyBody: [
      "이 숍은 주문 처리와 상품 배송을 위해 이름, 이메일 주소, 주소 등의 개인정보를 취급합니다.",
      "개인정보는 주문 이행에 필요한 범위를 제외하고 제3자에게 제공하지 않습니다.",
      "데이터는 안전하게 보관되며, 문의를 통해 삭제를 요청할 수 있습니다.",
      "계정을 만들면 주문 확인 및 발송 알림 메일 수신에 동의한 것으로 간주합니다.",
      "반품·환불은 상품의 하자나 설명과의 차이가 있는 경우에 한해 대응합니다.",
      "디지털 상품은 콘텐츠 배송 후 환불할 수 없습니다.",
      "실물 상품에 문제가 있으면 도착 후 7일 이내에 연락해 주세요.",
    ],
    agreeCheck: "개인정보처리방침과 이용약관을 읽고 동의합니다.",
    createAccount: "계정 만들기",
    creating: "만드는 중...",
    doneTitle: "이메일을 확인해 주세요",
    doneBody1: "다음 이메일로 확인 링크를 보냈습니다:",
    backToShop: "숍으로 돌아가기",
    errMismatch: "비밀번호가 일치하지 않습니다",
    errShort: "비밀번호는 8자 이상이어야 합니다",
    errDuplicate: "이 이메일은 이미 등록되어 있습니다. 로그인해 주세요.",
    prefixAt: "@",
  },
  es: {
    alreadyHave: "¿Ya tienes una cuenta? Inicia sesión",
    title: "Crear cuenta",
    steps: {
      account: "Datos de la cuenta",
      profile: "Perfil",
      address: "Dirección",
      agree: "Política de privacidad",
    },
    email: "Correo electrónico",
    password: "Contraseña",
    passwordNote: "8 caracteres o más",
    passwordConfirm: "Confirmar contraseña",
    passwordConfirmNote: "repite la contraseña",
    next: "Siguiente",
    back: "Volver",
    lastName: "Apellidos",
    firstName: "Nombre",
    userId: "ID de usuario",
    userIdNote: "Opcional. Si se deja en blanco, se asignará un ID anónimo. Podrá cambiarse más adelante.",
    postalCode: "Código postal",
    prefecture: "Prefectura",
    city: "Ciudad / Municipio",
    address1: "Dirección (línea 1)",
    address2: "Dirección (línea 2)",
    address2Note: "opcional",
    country: "País",
    search: "Buscar",
    skip: "Omitir (solo digital)",
    privacyTitle: "Política de privacidad / Condiciones del servicio",
    privacyBody: [
      "Esta tienda recopila tu información personal (nombre, correo electrónico y dirección) para procesar pedidos y entregar productos.",
      "Tu información no se compartirá con terceros salvo en la medida necesaria para completar tu pedido.",
      "Tus datos se almacenan de forma segura y puedes solicitar su eliminación en cualquier momento contactándonos.",
      "Al crear una cuenta, aceptas recibir correos de confirmación de pedido y de notificación de envío.",
      "Todas las compras son definitivas salvo que el producto sea defectuoso o no coincida con la descripción.",
      "En productos digitales, no se admiten reembolsos una vez entregado el contenido.",
      "En productos físicos, contáctanos en un plazo de 7 días desde la recepción si hay algún problema.",
    ],
    agreeCheck: "He leído y acepto la Política de privacidad y las Condiciones del servicio.",
    createAccount: "Crear cuenta",
    creating: "Creando cuenta...",
    doneTitle: "Revisa tu correo",
    doneBody1: "Hemos enviado un enlace de confirmación a",
    backToShop: "Volver a la tienda",
    errMismatch: "Las contraseñas no coinciden",
    errShort: "La contraseña debe tener al menos 8 caracteres",
    errDuplicate: "Este correo ya está registrado. Inicia sesión.",
    prefixAt: "@",
  },
  fr: {
    alreadyHave: "Vous avez déjà un compte ? Se connecter",
    title: "Créer un compte",
    steps: {
      account: "Informations du compte",
      profile: "Profil",
      address: "Adresse",
      agree: "Politique de confidentialité",
    },
    email: "Adresse e-mail",
    password: "Mot de passe",
    passwordNote: "8 caractères ou plus",
    passwordConfirm: "Confirmer le mot de passe",
    passwordConfirmNote: "répétez le mot de passe",
    next: "Suivant",
    back: "Retour",
    lastName: "Nom de famille",
    firstName: "Prénom",
    userId: "ID utilisateur",
    userIdNote: "Facultatif. Si laissé vide, un ID anonyme sera attribué. Il pourra être modifié plus tard.",
    postalCode: "Code postal",
    prefecture: "Préfecture",
    city: "Ville / Municipalité",
    address1: "Adresse (ligne 1)",
    address2: "Adresse (ligne 2)",
    address2Note: "facultatif",
    country: "Pays",
    search: "Rechercher",
    skip: "Passer (numérique uniquement)",
    privacyTitle: "Politique de confidentialité / Conditions d'utilisation",
    privacyBody: [
      "Cette boutique collecte vos informations personnelles (nom, adresse e-mail et adresse) pour traiter les commandes et livrer les produits.",
      "Vos informations ne seront pas partagées avec des tiers, sauf dans la mesure nécessaire pour exécuter votre commande.",
      "Vos données sont conservées en toute sécurité et vous pouvez demander leur suppression à tout moment en nous contactant.",
      "En créant un compte, vous acceptez de recevoir des e-mails de confirmation de commande et de notification d'expédition.",
      "Tous les achats sont définitifs, sauf si le produit est défectueux ou ne correspond pas à la description.",
      "Pour les produits numériques, aucun remboursement n'est possible une fois le contenu livré.",
      "Pour les produits physiques, contactez-nous dans les 7 jours suivant la réception en cas de problème.",
    ],
    agreeCheck: "J'ai lu et j'accepte la Politique de confidentialité et les Conditions d'utilisation.",
    createAccount: "Créer un compte",
    creating: "Création du compte...",
    doneTitle: "Consultez votre e-mail",
    doneBody1: "Nous avons envoyé un lien de confirmation à",
    backToShop: "Retour à la boutique",
    errMismatch: "Les mots de passe ne correspondent pas",
    errShort: "Le mot de passe doit comporter au moins 8 caractères",
    errDuplicate: "Cette adresse e-mail est déjà enregistrée. Veuillez vous connecter.",
    prefixAt: "@",
  },
  de: {
    alreadyHave: "Sie haben bereits ein Konto? Anmelden",
    title: "Konto erstellen",
    steps: {
      account: "Kontoinformationen",
      profile: "Profil",
      address: "Adresse",
      agree: "Datenschutzerklärung",
    },
    email: "E-Mail-Adresse",
    password: "Passwort",
    passwordNote: "Mindestens 8 Zeichen",
    passwordConfirm: "Passwort bestätigen",
    passwordConfirmNote: "Passwort wiederholen",
    next: "Weiter",
    back: "Zurück",
    lastName: "Nachname",
    firstName: "Vorname",
    userId: "Benutzer-ID",
    userIdNote: "Optional. Wenn leer gelassen, wird eine anonyme ID zugewiesen. Sie kann später geändert werden.",
    postalCode: "Postleitzahl",
    prefecture: "Präfektur",
    city: "Stadt / Gemeinde",
    address1: "Adresse (Zeile 1)",
    address2: "Adresse (Zeile 2)",
    address2Note: "optional",
    country: "Land",
    search: "Suchen",
    skip: "Überspringen (nur digital)",
    privacyTitle: "Datenschutzerklärung / Nutzungsbedingungen",
    privacyBody: [
      "Dieser Shop erhebt Ihre personenbezogenen Daten (Name, E-Mail-Adresse und Adresse), um Bestellungen zu bearbeiten und Produkte zu liefern.",
      "Ihre Informationen werden nicht an Dritte weitergegeben, außer soweit dies zur Ausführung Ihrer Bestellung erforderlich ist.",
      "Ihre Daten werden sicher aufbewahrt, und Sie können jederzeit deren Löschung beantragen, indem Sie uns kontaktieren.",
      "Mit der Erstellung eines Kontos stimmen Sie zu, E-Mails zur Bestellbestätigung und Versandbenachrichtigung zu erhalten.",
      "Alle Käufe sind endgültig, es sei denn, das Produkt ist defekt oder entspricht nicht der Beschreibung.",
      "Bei digitalen Produkten ist nach Lieferung des Inhalts keine Rückerstattung möglich.",
      "Bei physischen Produkten kontaktieren Sie uns bei Problemen innerhalb von 7 Tagen nach Erhalt.",
    ],
    agreeCheck: "Ich habe die Datenschutzerklärung und die Nutzungsbedingungen gelesen und akzeptiere sie.",
    createAccount: "Konto erstellen",
    creating: "Konto wird erstellt...",
    doneTitle: "Prüfen Sie Ihre E-Mails",
    doneBody1: "Wir haben einen Bestätigungslink gesendet an",
    backToShop: "Zurück zum Shop",
    errMismatch: "Die Passwörter stimmen nicht überein",
    errShort: "Das Passwort muss mindestens 8 Zeichen lang sein",
    errDuplicate: "Diese E-Mail-Adresse ist bereits registriert. Bitte melden Sie sich an.",
    prefixAt: "@",
  }, it: {
    alreadyHave: "Hai già un account? Accedi",
    title: "Crea un account",
    steps: {
      account: "Informazioni sull'account",
      profile: "Profilo",
      address: "Indirizzo",
      agree: "Informativa sulla privacy",
    },
    email: "Indirizzo e-mail",
    password: "Password",
    passwordNote: "Almeno 8 caratteri",
    passwordConfirm: "Conferma la password",
    passwordConfirmNote: "Ripeti la password",
    next: "Avanti",
    back: "Indietro",
    lastName: "Cognome",
    firstName: "Nome",
    userId: "ID utente",
    userIdNote: "Facoltativo. Se lasciato vuoto, verrà assegnato un ID anonimo. Può essere modificato in seguito.",
    postalCode: "Codice postale",
    prefecture: "Prefettura",
    city: "Città / comune",
    address1: "Indirizzo (riga 1)",
    address2: "Indirizzo (riga 2)",
    address2Note: "facoltativo",
    country: "Paese",
    search: "Cerca",
    skip: "Salta (solo digitale)",
    privacyTitle: "Informativa sulla privacy / Termini di servizio",
    privacyBody: [
      "Questo shop raccoglie i tuoi dati personali (nome, indirizzo e-mail e indirizzo) per elaborare gli ordini e consegnare i prodotti.",
      "Le tue informazioni non vengono condivise con terzi, salvo quanto necessario per l'esecuzione del tuo ordine.",
      "I tuoi dati sono conservati in modo sicuro e puoi richiederne la cancellazione in qualsiasi momento contattandoci.",
      "Creando un account accetti di ricevere e-mail di conferma dell'ordine e di notifica della spedizione.",
      "Tutti gli acquisti sono definitivi, a meno che il prodotto non sia difettoso o non corrisponda alla descrizione.",
      "Per i prodotti digitali non è possibile alcun rimborso dopo la consegna del contenuto.",
      "Per i prodotti fisici, in caso di problemi contattaci entro 7 giorni dal ricevimento.",
    ],
    agreeCheck: "Ho letto e accetto l'informativa sulla privacy e i termini di servizio.",
    createAccount: "Crea un account",
    creating: "Creazione dell'account...",
    doneTitle: "Controlla la tua e-mail",
    doneBody1: "Abbiamo inviato un link di conferma a",
    backToShop: "Torna allo shop",
    errMismatch: "Le password non coincidono",
    errShort: "La password deve contenere almeno 8 caratteri",
    errDuplicate: "Questo indirizzo e-mail è già registrato. Accedi.",
    prefixAt: "@",
  }, pt: {
    alreadyHave: "Já tem uma conta? Entre",
    title: "Criar uma conta",
    steps: {
      account: "Informações da conta",
      profile: "Perfil",
      address: "Endereço",
      agree: "Política de privacidade",
    },
    email: "E-mail",
    password: "Senha",
    passwordNote: "Pelo menos 8 caracteres",
    passwordConfirm: "Confirmar a senha",
    passwordConfirmNote: "Repita a senha",
    next: "Avançar",
    back: "Voltar",
    lastName: "Sobrenome",
    firstName: "Nome",
    userId: "ID de usuário",
    userIdNote: "Opcional. Se ficar em branco, será atribuído um ID anônimo. Pode ser alterado depois.",
    postalCode: "Código postal",
    prefecture: "Província",
    city: "Cidade / município",
    address1: "Endereço (linha 1)",
    address2: "Endereço (linha 2)",
    address2Note: "opcional",
    country: "País",
    search: "Buscar",
    skip: "Pular (somente digital)",
    privacyTitle: "Política de privacidade / Termos de serviço",
    privacyBody: [
      "Esta loja coleta os seus dados pessoais (nome, e-mail e endereço) para processar pedidos e entregar produtos.",
      "As suas informações não são compartilhadas com terceiros, exceto quando necessário para concluir o seu pedido.",
      "Os seus dados são armazenados com segurança e você pode solicitar a exclusão a qualquer momento entrando em contato conosco.",
      "Ao criar uma conta, você concorda em receber e-mails de confirmação de pedido e de notificação de envio.",
      "Todas as compras são definitivas, a menos que o produto esteja com defeito ou não corresponda à descrição.",
      "Para produtos digitais, não há reembolso após a entrega do conteúdo.",
      "Para produtos físicos, em caso de problemas, entre em contato conosco em até 7 dias após o recebimento.",
    ],
    agreeCheck: "Li e concordo com a política de privacidade e os termos de serviço.",
    createAccount: "Criar uma conta",
    creating: "Criando a conta...",
    doneTitle: "Verifique o seu e-mail",
    doneBody1: "Enviamos um link de confirmação para",
    backToShop: "Voltar à loja",
    errMismatch: "As senhas não coincidem",
    errShort: "A senha deve ter pelo menos 8 caracteres",
    errDuplicate: "Este e-mail já está registrado. Entre.",
    prefixAt: "@",
  }
, nl: {
    alreadyHave: "Heb je al een account? Log in",
    title: "Account aanmaken",
    steps: {
      account: "Accountgegevens",
      profile: "Profiel",
      address: "Adres",
      agree: "Privacybeleid",
    },
    email: "E-mailadres",
    password: "Wachtwoord",
    passwordNote: "Minimaal 8 tekens",
    passwordConfirm: "Wachtwoord bevestigen",
    passwordConfirmNote: "Herhaal het wachtwoord",
    next: "Volgende",
    back: "Terug",
    lastName: "Achternaam",
    firstName: "Voornaam",
    userId: "Gebruikers-ID",
    userIdNote: "Optioneel. Als je dit leeg laat, wordt een anonieme ID toegewezen. Dit kan later worden gewijzigd.",
    postalCode: "Postcode",
    prefecture: "Prefectuur",
    city: "Stad / gemeente",
    address1: "Adres (regel 1)",
    address2: "Adres (regel 2)",
    address2Note: "optioneel",
    country: "Land",
    search: "Zoeken",
    skip: "Overslaan (alleen digitaal)",
    privacyTitle: "Privacybeleid / Servicevoorwaarden",
    privacyBody: [
      "Deze winkel verzamelt je persoonsgegevens (naam, e-mailadres en adres) om bestellingen te verwerken en producten te leveren.",
      "Je gegevens worden niet gedeeld met derden, behalve wanneer dat nodig is om je bestelling af te ronden.",
      "Je gegevens worden veilig opgeslagen en je kunt op elk moment om verwijdering vragen door contact met ons op te nemen.",
      "Door een account aan te maken, ga je ermee akkoord bestelbevestigingen en verzendmeldingen per e-mail te ontvangen.",
      "Alle aankopen zijn definitief, tenzij het product defect is of niet overeenkomt met de beschrijving.",
      "Voor digitale producten is er geen terugbetaling na levering van de inhoud.",
      "Neem voor fysieke producten bij problemen binnen 7 dagen na ontvangst contact met ons op.",
    ],
    agreeCheck: "Ik heb het privacybeleid en de servicevoorwaarden gelezen en ga ermee akkoord.",
    createAccount: "Account aanmaken",
    creating: "Account aanmaken...",
    doneTitle: "Controleer je e-mail",
    doneBody1: "We hebben een bevestigingslink gestuurd naar",
    backToShop: "Terug naar winkel",
    errMismatch: "De wachtwoorden komen niet overeen",
    errShort: "Het wachtwoord moet minimaal 8 tekens bevatten",
    errDuplicate: "Dit e-mailadres is al geregistreerd. Log in.",
    prefixAt: "@",
  }, ar: {
    alreadyHave: "هل لديك حساب بالفعل؟ سجّل الدخول",
    title: "إنشاء حساب",
    steps: {
      account: "بيانات الحساب",
      profile: "الملف الشخصي",
      address: "العنوان",
      agree: "سياسة الخصوصية",
    },
    email: "البريد الإلكتروني",
    password: "كلمة المرور",
    passwordNote: "8 أحرف على الأقل",
    passwordConfirm: "تأكيد كلمة المرور",
    passwordConfirmNote: "أعد إدخال كلمة المرور",
    next: "التالي",
    back: "رجوع",
    lastName: "اسم العائلة",
    firstName: "الاسم الأول",
    userId: "معرّف المستخدم",
    userIdNote: "اختياري. إذا تركته فارغًا سيُخصَّص معرّف مجهول. ويمكن تغييره لاحقًا.",
    postalCode: "الرمز البريدي",
    prefecture: "المحافظة",
    city: "المدينة / البلدية",
    address1: "العنوان (السطر 1)",
    address2: "العنوان (السطر 2)",
    address2Note: "اختياري",
    country: "الدولة",
    search: "بحث",
    skip: "تخطي (للمنتجات الرقمية فقط)",
    privacyTitle: "سياسة الخصوصية / شروط الخدمة",
    privacyBody: [
      "يجمع هذا المتجر بياناتك الشخصية (الاسم والبريد الإلكتروني والعنوان) لمعالجة الطلبات وتسليم المنتجات.",
      "لن تُشارك بياناتك مع أطراف ثالثة إلا عند الحاجة لإتمام طلبك.",
      "تُحفظ بياناتك بأمان ويمكنك طلب حذفها في أي وقت بالتواصل معنا.",
      "بإنشاء حساب، توافق على تلقي تأكيدات الطلب وإشعارات الشحن عبر البريد الإلكتروني.",
      "جميع عمليات الشراء نهائية ما لم يكن المنتج معيبًا أو مخالفًا للوصف.",
      "لا يوجد استرداد للمنتجات الرقمية بعد تسليم المحتوى.",
      "بالنسبة للمنتجات المادية، تواصل معنا خلال 7 أيام من الاستلام عند وجود أي مشكلة.",
    ],
    agreeCheck: "لقد قرأت سياسة الخصوصية وشروط الخدمة وأوافق عليهما.",
    createAccount: "إنشاء الحساب",
    creating: "جارٍ إنشاء الحساب...",
    doneTitle: "تحقق من بريدك الإلكتروني",
    doneBody1: "أرسلنا رابط تأكيد إلى",
    backToShop: "العودة إلى المتجر",
    errMismatch: "كلمتا المرور غير متطابقتين",
    errShort: "يجب أن تكون كلمة المرور 8 أحرف على الأقل",
    errDuplicate: "هذا البريد الإلكتروني مسجل بالفعل. يرجى تسجيل الدخول.",
    prefixAt: "@",
  }, ru: {
    alreadyHave: "Уже есть аккаунт? Войти",
    title: "Создать аккаунт",
    steps: {
      account: "Данные аккаунта",
      profile: "Профиль",
      address: "Адрес",
      agree: "Политика конфиденциальности",
    },
    email: "Электронная почта",
    password: "Пароль",
    passwordNote: "8 и более символов",
    passwordConfirm: "Подтверждение пароля",
    passwordConfirmNote: "подтвердите пароль",
    next: "Далее",
    back: "Назад",
    lastName: "Фамилия",
    firstName: "Имя",
    userId: "ID пользователя",
    userIdNote: "Необязательно. Если оставить пустым, будет назначен анонимный ID. Можно изменить позже.",
    postalCode: "Почтовый индекс",
    prefecture: "Префектура",
    city: "Город",
    address1: "Адрес, строка 1",
    address2: "Адрес, строка 2",
    address2Note: "необязательно",
    country: "Страна",
    search: "Найти",
    skip: "Пропустить (только цифровые товары)",
    privacyTitle: "Политика конфиденциальности / Условия использования",
    privacyBody: [
      "Этот магазин собирает ваши персональные данные (имя, адрес электронной почты, адрес) для обработки заказов и доставки товаров.",
      "Ваши данные не будут передаваться третьим лицам, за исключением случаев, необходимых для выполнения заказа.",
      "Ваши данные хранятся в безопасности, и вы можете в любое время запросить их удаление, связавшись с нами.",
      "Создавая аккаунт, вы соглашаетесь получать письма с подтверждением заказа и уведомлениями об отправке.",
      "Все покупки являются окончательными, за исключением случаев брака или несоответствия описанию.",
      "Для цифровых товаров возврат средств после доставки контента невозможен.",
      "По физическим товарам при возникновении проблемы свяжитесь с нами в течение 7 дней с момента получения.",
    ],
    agreeCheck: "Я прочитал(а) и принимаю Политику конфиденциальности и Условия использования.",
    createAccount: "Создать аккаунт",
    creating: "Создание аккаунта...",
    doneTitle: "Проверьте почту",
    doneBody1: "Мы отправили ссылку для подтверждения на",
    backToShop: "Назад в магазин",
    errMismatch: "Пароли не совпадают",
    errShort: "Пароль должен содержать не менее 8 символов",
    errDuplicate: "Этот адрес электронной почты уже зарегистрирован. Войдите в аккаунт.",
    prefixAt: "@",
  }, tr: {
    alreadyHave: "Zaten hesabınız var mı? Giriş yapın",
    title: "Hesap Oluştur",
    steps: {
      account: "Hesap bilgileri",
      profile: "Profil",
      address: "Adres",
      agree: "Gizlilik Politikası",
    },
    email: "E-posta",
    password: "Şifre",
    passwordNote: "8 veya daha fazla karakter",
    passwordConfirm: "Şifre onayı",
    passwordConfirmNote: "şifrenizi onaylayın",
    next: "İleri",
    back: "Geri",
    lastName: "Soyad",
    firstName: "Ad",
    userId: "Kullanıcı ID'si",
    userIdNote: "İsteğe bağlı. Boş bırakılırsa anonim bir ID atanır. Daha sonra değiştirilebilir.",
    postalCode: "Posta kodu",
    prefecture: "İl (Prefektörlük)",
    city: "Şehir",
    address1: "Adres, 1. satır",
    address2: "Adres, 2. satır",
    address2Note: "isteğe bağlı",
    country: "Ülke",
    search: "Ara",
    skip: "Atla (yalnızca dijital ürünler)",
    privacyTitle: "Gizlilik Politikası / Kullanım Koşulları",
    privacyBody: [
      "Bu mağaza, siparişleri işlemek ve ürünleri teslim etmek için kişisel bilgilerinizi (ad, e-posta adresi, adres) toplar.",
      "Bilgileriniz, siparişin yerine getirilmesi için gerekli durumlar dışında üçüncü kişilerle paylaşılmaz.",
      "Bilgileriniz güvenle saklanır; bizimle iletişime geçerek her zaman silinmesini isteyebilirsiniz.",
      "Hesap oluşturarak sipariş onay ve kargo bildirim e-postaları almayı kabul edersiniz.",
      "Kusurlu veya açıklamaya uymayan ürünler dışında tüm satın almalar kesindir.",
      "Dijital ürünlerde içerik teslim edildikten sonra iade yapılamaz.",
      "Fiziksel ürünlerde bir sorun çıkarsa teslim aldıktan sonra 7 gün içinde bizimle iletişime geçin.",
    ],
    agreeCheck: "Gizlilik Politikasını ve Kullanım Koşullarını okudum ve kabul ediyorum.",
    createAccount: "Hesap Oluştur",
    creating: "Hesap oluşturuluyor...",
    doneTitle: "Gelen kutunuzu kontrol edin",
    doneBody1: "Onay bağlantısını şu adrese gönderdik:",
    backToShop: "Mağazaya dön",
    errMismatch: "Şifreler eşleşmiyor",
    errShort: "Şifre en az 8 karakter olmalıdır",
    errDuplicate: "Bu e-posta adresi zaten kayıtlı. Lütfen giriş yapın.",
    prefixAt: "@",
  }, pl: {
    alreadyHave: "Masz już konto? Zaloguj się",
    title: "Utwórz konto",
    steps: {
      account: "Informacje o koncie",
      profile: "Profil",
      address: "Adres",
      agree: "Polityka prywatności",
    },
    email: "Adres e-mail",
    password: "Hasło",
    passwordNote: "Co najmniej 8 znaków",
    passwordConfirm: "Potwierdź hasło",
    passwordConfirmNote: "potwierdź hasło",
    next: "Dalej",
    back: "Wstecz",
    lastName: "Nazwisko",
    firstName: "Imię",
    userId: "ID użytkownika",
    userIdNote: "Opcjonalnie. Jeśli pole pozostanie puste, zostanie przypisane anonimowe ID. Można je później zmienić.",
    postalCode: "Kod pocztowy",
    prefecture: "Prefektura",
    city: "Miasto / miejscowość",
    address1: "Adres, linia 1",
    address2: "Adres, linia 2",
    address2Note: "opcjonalnie",
    country: "Kraj",
    search: "Szukaj",
    skip: "Pomiń (tylko produkty cyfrowe)",
    privacyTitle: "Polityka prywatności / Regulamin",
    privacyBody: [
      "Ten sklep zbiera Twoje dane osobowe (imię i nazwisko, adres e-mail, adres) w celu realizacji zamówień i dostawy produktów.",
      "Twoje informacje nie będą udostępniane osobom trzecim, z wyjątkiem sytuacji niezbędnych do realizacji zamówienia.",
      "Twoje dane są przechowywane bezpiecznie i w każdej chwili możesz poprosić o ich usunięcie, kontaktując się z nami.",
      "Tworząc konto, zgadzasz się na otrzymywanie e-maili z potwierdzeniem zamówienia i powiadomieniami o wysyłce.",
      "Wszystkie zakupy są ostateczne, chyba że produkt jest wadliwy lub niezgodny z opisem.",
      "W przypadku produktów cyfrowych zwrot nie jest możliwy po dostarczeniu treści.",
      "W przypadku produktów fizycznych skontaktuj się z nami w ciągu 7 dni od otrzymania, jeśli wystąpi problem.",
    ],
    agreeCheck: "Przeczytałem(-am) i akceptuję Politykę prywatności oraz Regulamin.",
    createAccount: "Utwórz konto",
    creating: "Tworzenie konta...",
    doneTitle: "Sprawdź swoją skrzynkę e-mail",
    doneBody1: "Wysłaliśmy link potwierdzający na adres",
    backToShop: "Powrót do sklepu",
    errMismatch: "Hasła nie są zgodne",
    errShort: "Hasło musi mieć co najmniej 8 znaków",
    errDuplicate: "Ten adres e-mail jest już zarejestrowany. Zaloguj się zamiast tego.",
    prefixAt: "@",
  }, sv: {
    alreadyHave: "Har du redan ett konto? Logga in",
    title: "Skapa konto",
    steps: {
      account: "Kontoinformation",
      profile: "Profil",
      address: "Adress",
      agree: "Integritetspolicy",
    },
    email: "E-postadress",
    password: "Lösenord",
    passwordNote: "Minst 8 tecken",
    passwordConfirm: "Bekräfta lösenord",
    passwordConfirmNote: "bekräfta lösenordet",
    next: "Nästa",
    back: "Tillbaka",
    lastName: "Efternamn",
    firstName: "Förnamn",
    userId: "Användar-ID",
    userIdNote: "Valfritt. Om fältet lämnas tomt tilldelas ett anonymt ID. Det kan ändras senare.",
    postalCode: "Postnummer",
    prefecture: "Prefektur",
    city: "Stad / ort",
    address1: "Adressrad 1",
    address2: "Adressrad 2",
    address2Note: "valfritt",
    country: "Land",
    search: "Sök",
    skip: "Hoppa över (endast digitala produkter)",
    privacyTitle: "Integritetspolicy / Villkor",
    privacyBody: [
      "Den här butiken samlar in dina personuppgifter (namn, e-postadress, adress) för att behandla beställningar och leverera produkter.",
      "Dina uppgifter delas inte med tredje part, utom när det är nödvändigt för att fullfölja beställningen.",
      "Dina uppgifter lagras säkert och du kan när som helst begära att de raderas genom att kontakta oss.",
      "Genom att skapa ett konto godkänner du att få e-post med orderbekräftelser och fraktaviseringar.",
      "Alla köp är slutgiltiga, såvida inte produkten är defekt eller inte stämmer med beskrivningen.",
      "För digitala produkter är återbetalning inte möjlig efter att innehållet har levererats.",
      "För fysiska produkter, kontakta oss inom 7 dagar efter mottagandet om det uppstår ett problem.",
    ],
    agreeCheck: "Jag har läst och godkänner integritetspolicyn och villkoren.",
    createAccount: "Skapa konto",
    creating: "Skapar konto...",
    doneTitle: "Kontrollera din e-postinkorg",
    doneBody1: "Vi har skickat en bekräftelselänk till",
    backToShop: "Tillbaka till butiken",
    errMismatch: "Lösenorden stämmer inte överens",
    errShort: "Lösenordet måste vara minst 8 tecken",
    errDuplicate: "Den här e-postadressen är redan registrerad. Logga in i stället.",
    prefixAt: "@",
  }};

export default function RegisterPage() {
  const router = useRouter();
  const { language: lang, localize } = useLanguage();
  const [step, setStep] = useState<Step>("account");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const [lastName, setLastName] = useState("");
  const [firstName, setFirstName] = useState("");
  const [displayId, setDisplayId] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [prefecture, setPrefecture] = useState("");
  const [city, setCity] = useState("");
  const [addressLine1, setAddressLine1] = useState("");
  const [addressLine2, setAddressLine2] = useState("");
  const [postalLoading, setPostalLoading] = useState(false);
  const [country, setCountry] = useState("Japan");
  const [agreed, setAgreed] = useState(false);

  const c = t[lang];

  const fetchAddress = async () => {
    if (postalCode.length < 7) return;
    setPostalLoading(true);
    try {
      const res = await fetch(`https://zipcloud.ibsnet.co.jp/api/search?zipcode=${postalCode}`);
      const data = await res.json();
      if (data.results?.[0]) {
        setPrefecture(data.results[0].address1);
        setCity(data.results[0].address2 + data.results[0].address3);
      }
    } catch {}
    setPostalLoading(false);
  };

  const handleRegister = async () => {
    if (!supabase || !agreed) return;
    setLoading(true);
    setError("");
    const { data, error: signUpError } = await supabase.auth.signUp({
      email, password,
      options: { emailRedirectTo: `${window.location.origin}/shop/auth/callback` },
    });
    if (signUpError) {
      const msg = signUpError.message;
      setError(msg.includes("already registered") || msg.includes("already been registered") || msg.includes("User already registered")
        ? c.errDuplicate : msg);
      setLoading(false); return;
    }
    if (data.user) {
      const finalDisplayId = displayId || `anon_${Math.random().toString(36).slice(2, 8)}`;
      await supabase.from("user_profiles").insert({
        id: data.user.id, display_id: finalDisplayId,
        last_name: lastName, first_name: firstName,
        postal_code: postalCode, prefecture, city,
        address_line1: addressLine1, address_line2: addressLine2, country,
        agreed_at: new Date().toISOString(),
      });
    }
    setStep("done");
    setLoading(false);
  };

  const LangToggle = () => (
    <LanguageSwitcher />
  );

  if (step === "done") return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="text-5xl mb-6">&#10003;</div>
        <h1 className="text-2xl font-black mb-4">{c.doneTitle}</h1>
        <p className="text-gray-500 text-sm mb-8">
          {lang === "ja" ? <><strong>{email}</strong> {c.doneBody1}</> : <>{c.doneBody1} <strong>{email}</strong>{lang === "zh" ? "。请点击链接验证您的账户。" : lang === "ko" ? ". 링크를 클릭해 계정을 활성화해 주세요." : lang === "es" ? ". Haz clic en el enlace para verificar tu cuenta." : lang === "fr" ? ". Cliquez sur le lien pour vérifier votre compte." : lang === "de" ? ". Klicken Sie auf den Link, um Ihr Konto zu bestätigen." : lang === "it" ? ". Fai clic sul link per verificare il tuo account." : lang === "pt" ? ". Clique no link para verificar a sua conta." : lang === "nl" ? ". Klik op de link om je account te verifiëren." : lang === "ar" ? ". انقر على الرابط للتحقق من حسابك." : lang === "ru" ? ". Перейдите по ссылке, чтобы подтвердить аккаунт."  : lang === "tr" ? ". Hesabınızı doğrulamak için bağlantıya tıklayın." : lang === "pl" ? ". Kliknij link, aby potwierdzić konto." : lang === "sv" ? ". Klicka på länken för att bekräfta ditt konto.": ". Please click the link to verify your account."}</>}
        </p>
        <Link href={localize("/shop")} className="inline-block px-6 py-3 bg-black text-white rounded-xl text-sm font-bold hover:bg-gray-900 transition-colors">{c.backToShop}</Link>
      </div>
    </div>
  );

  const stepList: Step[] = ["account", "profile", "address", "agree"];
  const countries = ["Japan","United States","United Kingdom","Australia","Canada","France","Germany","Italy","Spain","Netherlands","Belgium","Singapore","China","South Korea","Taiwan","Hong Kong","Other"];

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mb-10 text-center">
          <div className="flex items-center justify-between mb-6">
            <Link href={localize("/shop/auth/login")} className="text-sm text-gray-400 hover:text-black transition-colors">{c.alreadyHave}</Link>
            <LangToggle />
          </div>
          <h1 className="text-3xl font-black tracking-tighter">{c.title}</h1>
          <div className="flex items-center justify-center gap-2 mt-6">
            {stepList.map((s, i) => (
              <div key={s} className={`h-1.5 rounded-full transition-all ${step === s ? "w-8 bg-black" : stepList.indexOf(step) > i ? "w-4 bg-black/30" : "w-4 bg-black/10"}`} />
            ))}
          </div>
        </div>

        {step === "account" && (
          <div className="space-y-4">
            <h2 className="font-bold text-sm uppercase tracking-widest text-gray-500">{c.steps.account}</h2>
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">{c.email} *</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-black/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-black" placeholder="your@email.com" />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">{c.password} *</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-black/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-black" placeholder={c.passwordNote} />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">{c.passwordConfirm} *</label>
              <input type="password" value={passwordConfirm} onChange={(e) => setPasswordConfirm(e.target.value)}
                className="w-full border border-black/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-black" placeholder={c.passwordConfirmNote} />
            </div>
            {error && <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm text-red-600">{error}</div>}
            <button onClick={() => {
              if (password !== passwordConfirm) { setError(c.errMismatch); return; }
              if (password.length < 8) { setError(c.errShort); return; }
              setError(""); setStep("profile");
            }} disabled={!email || !password || !passwordConfirm}
              className="w-full bg-black text-white rounded-xl py-3 text-sm font-bold hover:bg-gray-900 transition-colors disabled:opacity-50">{c.next}</button>
          </div>
        )}

        {step === "profile" && (
          <div className="space-y-4">
            <h2 className="font-bold text-sm uppercase tracking-widest text-gray-500">{c.steps.profile}</h2>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">{c.lastName} *</label>
                <input type="text" value={lastName} onChange={(e) => setLastName(e.target.value)}
                  className="w-full border border-black/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-black" placeholder={tr(lang, "山田", "Yamada", "山田", "야마다", "Yamada", "Yamada", "Yamada", "Yamada", "Yamada", "Yamada", "Yamada", "Иванов", "Yılmaz", "Kowalski", "Svensson")} />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">{c.firstName} *</label>
                <input type="text" value={firstName} onChange={(e) => setFirstName(e.target.value)}
                  className="w-full border border-black/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-black" placeholder={tr(lang, "太郎", "Taro", "太郎", "다로", "Taro", "Taro", "Taro", "Taro", "Taro", "Taro", "Taro", "Иван", "Ahmet", "Jan", "Erik")} />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">{c.userId} <span className="normal-case font-normal text-gray-400">({tr(lang, "任意", "optional", "可选", "선택", "opcional", "facultatif", "optional", "facoltativo", "opcional", "optioneel", "اختياري", "необязательно", "isteğe bağlı", "opcjonalnie", "valfritt")})</span></label>
              <div className="flex items-center border border-black/20 rounded-xl overflow-hidden focus-within:border-black">
                <span className="px-3 text-gray-400 text-sm">{c.prefixAt}</span>
                <input type="text" value={displayId} onChange={(e) => setDisplayId(e.target.value.replace(/[^a-zA-Z0-9_]/g, ""))}
                  className="flex-1 px-2 py-3 text-sm focus:outline-none" placeholder="rt18fan" />
              </div>
              <p className="text-xs text-gray-400 mt-1">{c.userIdNote}</p>
            </div>
            <div className="flex gap-3 pt-2">
              <button onClick={() => setStep("account")} className="flex-1 border border-black/20 rounded-xl py-3 text-sm font-bold hover:border-black transition-colors">{c.back}</button>
              <button onClick={() => setStep("address")} disabled={!lastName || !firstName}
                className="flex-1 bg-black text-white rounded-xl py-3 text-sm font-bold hover:bg-gray-900 transition-colors disabled:opacity-50">{c.next}</button>
            </div>
          </div>
        )}

        {step === "address" && (
          <div className="space-y-4">
            <h2 className="font-bold text-sm uppercase tracking-widest text-gray-500">{c.steps.address}</h2>
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">{c.postalCode} *</label>
              <div className="flex gap-2">
                <input type="text" value={postalCode} onChange={(e) => setPostalCode(e.target.value.replace(/[^0-9]/g, "").slice(0, 7))}
                  className="flex-1 border border-black/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-black" placeholder="1234567" maxLength={7} />
                <button onClick={fetchAddress} disabled={postalCode.length < 7 || postalLoading}
                  className="px-4 py-3 bg-black text-white rounded-xl text-xs font-bold hover:bg-gray-900 transition-colors disabled:opacity-50">
                  {postalLoading ? "..." : c.search}
                </button>
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">{c.prefecture} *</label>
              <input type="text" value={prefecture} onChange={(e) => setPrefecture(e.target.value)}
                className="w-full border border-black/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-black" placeholder="Tokyo" />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">{c.city} *</label>
              <input type="text" value={city} onChange={(e) => setCity(e.target.value)}
                className="w-full border border-black/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-black" placeholder="Shibuya-ku" />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">{c.address1} *</label>
              <input type="text" value={addressLine1} onChange={(e) => setAddressLine1(e.target.value)}
                className="w-full border border-black/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-black" placeholder="1-2-3 Shinjuku" />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">{c.address2} <span className="normal-case font-normal text-gray-400">({c.address2Note})</span></label>
              <input type="text" value={addressLine2} onChange={(e) => setAddressLine2(e.target.value)}
                className="w-full border border-black/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-black" placeholder="Room 101" />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">{c.country} *</label>
              <select value={country} onChange={(e) => setCountry(e.target.value)}
                className="w-full border border-black/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-black bg-white">
                {countries.map((co) => <option key={co} value={co}>{co}</option>)}
              </select>
            </div>
            <div className="flex gap-3 pt-2">
              <button onClick={() => setStep("profile")} className="flex-1 border border-black/20 rounded-xl py-3 text-sm font-bold hover:border-black transition-colors">{c.back}</button>
              <button onClick={() => setStep("agree")}
                className="flex-1 border border-black/20 rounded-xl py-3 text-sm font-bold text-gray-400 hover:border-black hover:text-black transition-colors">
                {c.skip}
              </button>
              <button onClick={() => setStep("agree")} disabled={!postalCode || !prefecture || !city || !addressLine1}
                className="flex-1 bg-black text-white rounded-xl py-3 text-sm font-bold hover:bg-gray-900 transition-colors disabled:opacity-50">{c.next}</button>
            </div>
          </div>
        )}

        {step === "agree" && (
          <div className="space-y-6">
            <h2 className="font-bold text-sm uppercase tracking-widest text-gray-500">{c.steps.agree}</h2>
            <div className="border border-black/10 rounded-2xl p-5 h-48 overflow-y-auto text-xs text-gray-600 leading-relaxed space-y-3">
              <p className="font-bold text-black">{c.privacyTitle}</p>
              {c.privacyBody.map((line, i) => <p key={i}>{line}</p>)}
            </div>
            <label className="flex items-start gap-3 cursor-pointer">
              <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="mt-0.5 w-4 h-4 accent-black" />
              <span className="text-sm text-gray-700">{c.agreeCheck}</span>
            </label>
            {error && <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm text-red-600">{error}</div>}
            <div className="flex gap-3">
              <button onClick={() => setStep("address")} className="flex-1 border border-black/20 rounded-xl py-3 text-sm font-bold hover:border-black transition-colors">{c.back}</button>
              <button onClick={handleRegister} disabled={!agreed || loading}
                className="flex-1 bg-black text-white rounded-xl py-3 text-sm font-bold hover:bg-gray-900 transition-colors disabled:opacity-50">
                {loading ? c.creating : c.createAccount}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
