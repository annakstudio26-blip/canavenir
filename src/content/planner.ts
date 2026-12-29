import { l, type L } from "@/lib/i18n";
import type { LinkId } from "./links";
import type { ServiceSlug } from "./services";

/* ------------------------------- Stages ------------------------------- */
export type StageId = "before" | "hours48" | "week" | "month" | "life";

export const stages: { id: StageId; title: L; text: L; image: string; alt: L; from: number | null; to: number | null }[] = [
  { id: "before", from: null, to: 0, image: "/images/wing.jpg",
    title: l("Avant votre arrivée", "Before You Arrive", "قبل وصولك"),
    text: l("On réserve un premier toit, on rassemble les originaux, on prépare un budget. Chaque chose réglée ici est une inquiétude de moins à l’atterrissage.", "Book a first roof, gather your originals, prepare a budget. Everything settled here is one less worry on landing.", "نحجز سقفاً أول، ونجمع الوثائق الأصلية، ونحضّر الميزانية. كل ما يُنجز هنا هو قلق أقل عند الهبوط."),
    alt: l("L’aile d’un avion au-dessus des nuages au soleil couchant", "A plane wing above the clouds at sunset", "جناح طائرة فوق الغيوم عند الغروب") },
  { id: "hours48", from: 0, to: 2, image: "/images/arrivals.jpg",
    title: l("Vos premières 48 heures", "Your First 48 Hours", "أول 48 ساعة"),
    text: l("Dormir, prévenir la famille, avoir un téléphone qui marche. Rien d’autre n’est urgent, et c’est très bien ainsi.", "Sleep, let family know, have a phone that works. Nothing else is urgent, and that is fine.", "النوم وطمأنة العائلة وهاتف يعمل. لا شيء آخر عاجل، وهذا جيد."),
    alt: l("Un couple sort de l’aéroport sous la neige", "A couple leaves the airport in the snow", "زوجان يخرجان من المطار تحت الثلج") },
  { id: "week", from: 2, to: 7, image: "/images/toronto-flatiron.jpg",
    title: l("Votre première semaine", "Your First Week", "أسبوعك الأول"),
    text: l("NAS, compte bancaire, assurance maladie : trois démarches qui ouvrent la porte à toutes les autres.", "SIN, bank account, health insurance: three steps that open the door to all the others.", "رقم التأمين والحساب البنكي والتأمين الصحي: ثلاث خطوات تفتح الباب لكل ما بعدها."),
    alt: l("Une rue du centre-ville de Toronto et l’édifice Flatiron", "A downtown Toronto street and the Flatiron building", "شارع في وسط تورونتو ومبنى فلاتايرون") },
  { id: "month", from: 7, to: 30, image: "/images/first-home.jpg",
    title: l("Votre premier mois", "Your First Month", "شهرك الأول"),
    text: l("Un bail à votre nom, une école, un trajet que vous faites sans regarder la carte. La ville commence à vous ressembler.", "A lease in your name, a school, a route you travel without checking the map. The city starts to feel like yours.", "عقد باسمك ومدرسة وطريق تسلكه دون النظر إلى الخريطة. تبدأ المدينة تشبهك."),
    alt: l("Un homme tient les clés de son appartement", "A man holds the keys to his apartment", "رجل يحمل مفاتيح شقته") },
  { id: "life", from: 30, to: null, image: "/images/plateau.jpg",
    title: l("Construire votre nouvelle vie", "Building Your New Life", "بناء حياتك الجديدة"),
    text: l("Un métier, des amis, un premier printemps. On ne parle plus d’arriver, mais d’habiter ici.", "A career, friends, a first spring. It is no longer about arriving, but about living here.", "مهنة وأصدقاء وربيع أول. لم يعد الحديث عن الوصول، بل عن العيش هنا."),
    alt: l("Une femme souriante dans une rue enneigée du Plateau", "A smiling woman on a snowy Plateau street", "امرأة مبتسمة في شارع مثلج بحي البلاتو") },
];

/* ------------------------------- Places ------------------------------- */
export const provinces = [
  { id: "qc", label: l("Québec", "Québec", "كيبيك"), cities: ["montreal", "quebec", "gatineau", "sherbrooke"] },
  { id: "on", label: l("Ontario", "Ontario", "أونتاريو"), cities: ["toronto", "ottawa", "hamilton"] },
  { id: "bc", label: l("Colombie-Britannique", "British Columbia", "كولومبيا البريطانية"), cities: ["vancouver", "victoria"] },
  { id: "ab", label: l("Alberta", "Alberta", "ألبرتا"), cities: ["calgary", "edmonton"] },
  { id: "mb", label: l("Manitoba", "Manitoba", "مانيتوبا"), cities: ["winnipeg"] },
  { id: "sk", label: l("Saskatchewan", "Saskatchewan", "ساسكاتشوان"), cities: ["regina", "saskatoon"] },
  { id: "nb", label: l("Nouveau-Brunswick", "New Brunswick", "نيو برونزويك"), cities: ["moncton", "fredericton"] },
  { id: "ns", label: l("Nouvelle-Écosse", "Nova Scotia", "نوفا سكوشا"), cities: ["halifax"] },
  { id: "nl", label: l("Terre-Neuve-et-Labrador", "Newfoundland and Labrador", "نيوفاوندلاند ولابرادور"), cities: ["stjohns"] },
  { id: "pe", label: l("Île-du-Prince-Édouard", "Prince Edward Island", "جزيرة الأمير إدوارد"), cities: ["charlottetown"] },
  { id: "north", label: l("Yukon, T.N.-O., Nunavut", "Yukon, N.W.T., Nunavut", "يوكون والأقاليم الشمالية ونونافوت"), cities: [] },
  { id: "unsure", label: l("Pas encore décidé", "Not decided yet", "لم أقرّر بعد"), cities: [] },
];

export const cities: Record<string, L> = {
  montreal: l("Montréal", "Montréal", "مونتريال"), quebec: l("Québec", "Québec City", "مدينة كيبيك"), gatineau: l("Gatineau", "Gatineau", "غاتينو"), sherbrooke: l("Sherbrooke", "Sherbrooke", "شيربروك"),
  toronto: l("Toronto", "Toronto", "تورونتو"), ottawa: l("Ottawa", "Ottawa", "أوتاوا"), hamilton: l("Hamilton", "Hamilton", "هاميلتون"),
  vancouver: l("Vancouver", "Vancouver", "فانكوفر"), victoria: l("Victoria", "Victoria", "فيكتوريا"), calgary: l("Calgary", "Calgary", "كالغاري"), edmonton: l("Edmonton", "Edmonton", "إدمونتون"),
  winnipeg: l("Winnipeg", "Winnipeg", "وينيبيغ"), regina: l("Regina", "Regina", "ريجاينا"), saskatoon: l("Saskatoon", "Saskatoon", "ساسكاتون"),
  moncton: l("Moncton", "Moncton", "مونكتون"), fredericton: l("Fredericton", "Fredericton", "فريدريكتون"), halifax: l("Halifax", "Halifax", "هاليفاكس"), stjohns: l("Saint-Jean", "St. John’s", "سانت جونز"), charlottetown: l("Charlottetown", "Charlottetown", "شارلوت تاون"),
};

/** Shown on the homepage as entry points to the planner. */
export const featuredCities = [
  { id: "montreal", image: "/images/montreal-night.jpg", text: l("Francophone, créative, habitée jusque dans ses ruelles.", "French-speaking, creative, alive down to its back lanes.", "ناطقة بالفرنسية، مبدعة، نابضة حتى في أزقتها."), alt: l("Montréal vue de haut à la tombée du jour", "Montréal from above at nightfall", "مونتريال من الأعلى عند حلول الليل") },
  { id: "toronto", image: "/images/toronto-lake.jpg", text: l("La plus grande ville du pays, tournée vers le lac et le monde.", "The country’s largest city, facing the lake and the world.", "أكبر مدن البلاد، تطلّ على البحيرة وعلى العالم."), alt: l("La silhouette de Toronto au-dessus du lac Ontario", "Toronto’s skyline over Lake Ontario", "أفق تورونتو فوق بحيرة أونتاريو") },
  { id: "vancouver", image: "/images/vancouver-harbour.jpg", text: l("L’océan d’un côté, les montagnes de l’autre, la pluie en prime.", "Ocean on one side, mountains on the other, rain included.", "المحيط من جهة والجبال من الأخرى، والمطر هدية."), alt: l("Le port de Vancouver et ses tours reflétées dans l’eau", "Vancouver harbour with towers reflected in the water", "ميناء فانكوفر وأبراجه منعكسة على الماء") },
];

/* ------------------------------ Questions ------------------------------ */
export type Answers = {
  province: string; city: string; date: string;
  party: string; housing: string; work: string; transport: string; banking: string; needs: string[];
};
export const emptyAnswers: Answers = { province: "", city: "", date: "", party: "", housing: "", work: "", transport: "", banking: "", needs: [] };

export const questions = {
  party: { label: l("Avec qui arrivez-vous ?", "Who are you arriving with?", "مع من ستصل؟"), options: [
    { id: "alone", label: l("Seul(e)", "Alone", "بمفردي") }, { id: "couple", label: l("En couple", "As a couple", "مع شريكي") }, { id: "family", label: l("Avec des enfants", "With children", "مع أطفال") } ] },
  housing: { label: l("Où dormirez-vous en arrivant ?", "Where will you sleep on arrival?", "أين ستنام عند الوصول؟"), options: [
    { id: "none", label: l("Rien de prévu", "Nothing planned", "لا شيء بعد") }, { id: "temporary", label: l("Un logement temporaire", "Temporary accommodation", "سكن مؤقت") }, { id: "hosted", label: l("Chez des proches", "With relatives or friends", "عند أقارب أو أصدقاء") }, { id: "lease", label: l("J’ai déjà un bail", "I already have a lease", "لدي عقد إيجار") } ] },
  work: { label: l("Côté travail, où en êtes-vous ?", "Where do you stand with work?", "ما وضعك من ناحية العمل؟"), options: [
    { id: "offer", label: l("J’ai un emploi", "I have a job", "لدي عمل") }, { id: "searching", label: l("Je vais chercher", "I will be looking", "سأبحث عن عمل") }, { id: "studies", label: l("Je viens étudier", "I am coming to study", "قادم للدراسة") }, { id: "notyet", label: l("Pas dans l’immédiat", "Not right away", "ليس في الوقت الحالي") } ] },
  transport: { label: l("Comment quitterez-vous l’aéroport ?", "How will you leave the airport?", "كيف ستغادر المطار؟"), options: [
    { id: "pickup", label: l("Je cherche un accueil", "I need a pickup", "أحتاج من يستقبلني") }, { id: "someone", label: l("Un proche vient me chercher", "Someone is meeting me", "سيستقبلني شخص أعرفه") }, { id: "self", label: l("Taxi ou transport public", "Taxi or public transit", "سيارة أجرة أو نقل عام") } ] },
  banking: { label: l("Et pour la banque ?", "And banking?", "وماذا عن البنك؟"), options: [
    { id: "help", label: l("J’ai besoin de repères", "I need guidance", "أحتاج إلى توجيه") }, { id: "own", label: l("Je m’en occupe", "I’ll handle it", "سأتولى الأمر") }, { id: "done", label: l("C’est déjà fait", "Already done", "تم ذلك") } ] },
  needs: { label: l("Qu’est-ce qui vous préoccupe aussi ?", "What else is on your mind?", "ما الذي يشغلك أيضاً؟"), options: [
    { id: "health", label: l("La santé", "Health care", "الصحة") }, { id: "language", label: l("Le français ou l’anglais", "French or English", "الفرنسية أو الإنجليزية") }, { id: "credentials", label: l("Mes diplômes", "My credentials", "شهاداتي") }, { id: "driving", label: l("Conduire", "Driving", "القيادة") }, { id: "winter", label: l("L’hiver", "Winter", "الشتاء") }, { id: "community", label: l("Rencontrer du monde", "Meeting people", "التعرّف على الناس") }, { id: "pets", label: l("Un animal", "A pet", "حيوان أليف") } ] },
};

/* -------------------------------- Tasks -------------------------------- */
/** A task without `when` is for everyone. Every key in `when` must match one listed value. */
export type Task = {
  id: string; stage: StageId; title: L; text: L;
  when?: Partial<Record<keyof Omit<Answers, "date" | "city">, string[]>>;
  service?: ServiceSlug; link?: LinkId;
};

export const tasks: Task[] = [
  // Before
  { id: "originals", stage: "before", service: "administration", title: l("Rassembler vos documents originaux", "Gather your original documents", "اجمع وثائقك الأصلية"), text: l("Passeports, documents d’immigration, actes de naissance et de mariage, diplômes. En cabine, avec des copies numériques.", "Passports, immigration documents, birth and marriage certificates, diplomas. In your carry-on, with digital copies.", "جوازات السفر ووثائق الهجرة وشهادات الميلاد والزواج والدبلومات. في حقيبة اليد مع نسخ رقمية.") },
  { id: "translate", stage: "before", service: "administration", title: l("Faire traduire les documents en arabe", "Have Arabic documents translated", "ترجمة الوثائق العربية"), text: l("Demandez une traduction certifiée en français ou en anglais selon votre province.", "Ask for a certified translation into French or English depending on your province.", "اطلب ترجمة معتمدة إلى الفرنسية أو الإنجليزية حسب مقاطعتك.") },
  { id: "temp-home", stage: "before", service: "housing", when: { housing: ["none"] }, title: l("Réserver un premier hébergement", "Book a first place to stay", "احجز إقامة أولى"), text: l("Deux à quatre semaines, près des transports, avec une annulation possible.", "Two to four weeks, near transit, with cancellation possible.", "من أسبوعين إلى أربعة، قرب النقل العام، مع إمكانية الإلغاء.") },
  { id: "confirm-home", stage: "before", service: "housing", when: { housing: ["temporary", "hosted"] }, title: l("Confirmer l’adresse et l’heure d’arrivée", "Confirm the address and arrival time", "أكّد العنوان وساعة الوصول"), text: l("Notez l’adresse complète, le code d’entrée et un numéro à joindre.", "Write down the full address, entry code and a phone number.", "سجّل العنوان الكامل ورمز الدخول ورقم هاتف.") },
  { id: "lease-check", stage: "before", service: "housing", when: { housing: ["lease"] }, title: l("Relire votre bail et organiser la remise des clés", "Reread your lease and arrange the keys", "أعد قراءة العقد ورتّب استلام المفاتيح"), text: l("Vérifiez la date, l’état des lieux et l’assurance habitation demandée.", "Check the date, the condition report and any home insurance required.", "تحقّق من التاريخ وحالة السكن وتأمين السكن المطلوب.") },
  { id: "budget", stage: "before", service: "banking", title: l("Prévoir un budget de trois mois", "Plan a three-month budget", "حضّر ميزانية ثلاثة أشهر"), text: l("Logement, nourriture, transport, assurance, vêtements d’hiver, et une réserve.", "Housing, food, transport, insurance, winter clothes, and a reserve.", "السكن والطعام والنقل والتأمين وملابس الشتاء واحتياطي.") },
  { id: "insurance", stage: "before", service: "healthcare", link: "healthCards", title: l("Choisir une assurance santé temporaire", "Choose temporary health insurance", "اختر تأميناً صحياً مؤقتاً"), text: l("La couverture publique peut commencer après un délai. Comparez avant de partir.", "Public coverage may start after a wait. Compare before you leave.", "قد تبدأ التغطية العامة بعد فترة. قارن قبل السفر.") },
  { id: "pickup", stage: "before", service: "transport", when: { transport: ["pickup"] }, title: l("Demander un accueil à l’aéroport", "Ask about an airport pickup", "اطلب الاستقبال في المطار"), text: l("Envoyez votre vol, l’heure et le nombre de valises. Gardez une solution de secours.", "Send your flight, time and number of bags. Keep a backup option.", "أرسل رقم الرحلة والساعة وعدد الحقائب. واحتفظ بحل بديل.") },
  { id: "route", stage: "before", service: "transport", when: { transport: ["self", "someone"] }, title: l("Préparer le trajet depuis l’aéroport", "Prepare the trip from the airport", "حضّر الطريق من المطار"), text: l("Adresse imprimée, prix approximatif, et quoi faire si le vol est en retard.", "Printed address, approximate price, and what to do if the flight is late.", "العنوان مطبوعاً والسعر التقريبي وما العمل إن تأخرت الرحلة.") },
  { id: "school-file", stage: "before", service: "education", when: { party: ["family"] }, title: l("Préparer le dossier scolaire des enfants", "Prepare the children’s school file", "حضّر الملف المدرسي للأطفال"), text: l("Bulletins des deux dernières années, vaccins, actes de naissance.", "Report cards for the last two years, vaccinations, birth certificates.", "كشوف النقاط لآخر سنتين والتلقيحات وشهادات الميلاد.") },
  { id: "consent-letter", stage: "before", service: "administration", when: { party: ["family"] }, title: l("Vérifier les autorisations parentales", "Check parental authorizations", "تحقّق من الموافقات الأبوية"), text: l("Si un parent ne voyage pas, préparez une lettre de consentement signée.", "If one parent is not travelling, prepare a signed consent letter.", "إن لم يسافر أحد الوالدين، حضّر رسالة موافقة موقّعة.") },
  { id: "regulated", stage: "before", service: "employment", link: "jobBank", when: { work: ["searching"] }, title: l("Vérifier si votre métier est réglementé", "Check whether your occupation is regulated", "تحقّق إن كانت مهنتك منظّمة"), text: l("Si oui, commencez la reconnaissance avant de partir : c’est souvent long.", "If so, start recognition before you leave: it often takes a while.", "إن كان كذلك فابدأ إجراءات الاعتراف قبل السفر لأنها طويلة غالباً.") },
  { id: "credentials", stage: "before", service: "employment", when: { needs: ["credentials"] }, title: l("Demander quelle évaluation de diplôme est acceptée", "Ask which credential assessment is accepted", "اسأل عن تقييم الشهادات المقبول"), text: l("Écrivez à l’ordre, à l’école ou à l’employeur avant de payer une évaluation.", "Write to the regulator, school or employer before paying for an assessment.", "راسل الهيئة أو المدرسة أو صاحب العمل قبل دفع ثمن أي تقييم.") },
  { id: "study-admission", stage: "before", service: "education", when: { work: ["studies"] }, title: l("Relire votre lettre d’admission", "Reread your admission letter", "أعد قراءة رسالة القبول"), text: l("Dates de rentrée, accueil des étudiants internationaux, logement sur le campus.", "Start dates, international student welcome, campus housing.", "تواريخ البداية واستقبال الطلبة الدوليين والسكن الجامعي.") },
  { id: "pet", stage: "before", service: "daily-life", when: { needs: ["pets"] }, title: l("Vérifier les règles pour votre animal", "Check the rules for your pet", "تحقّق من قواعد الحيوانات الأليفة"), text: l("Vaccins, certificat, conditions de la compagnie aérienne et du logement.", "Vaccines, certificate, airline conditions and housing rules.", "التلقيح والشهادة وشروط شركة الطيران والسكن.") },
  // 48h
  { id: "border", stage: "hours48", service: "transport", title: l("Vérifier vos documents avant de quitter l’aéroport", "Check your documents before leaving the airport", "راجع وثائقك قبل مغادرة المطار"), text: l("Nom, dates, conditions : une erreur se corrige plus facilement sur place.", "Name, dates, conditions: a mistake is easier to correct on the spot.", "الاسم والتواريخ والشروط: تصحيح الخطأ أسهل في المكان نفسه.") },
  { id: "call-home", stage: "hours48", title: l("Prévenir vos proches", "Let your family know", "طمئن عائلتك"), text: l("Le Wi-Fi de l’aéroport suffit. Ils attendent.", "The airport Wi-Fi is enough. They are waiting.", "واي فاي المطار يكفي. إنهم ينتظرون.") },
  { id: "phone", stage: "hours48", service: "mobile", link: "phonePlans", title: l("Activer une ligne canadienne", "Activate a Canadian line", "فعّل خطاً كندياً"), text: l("Prépayée pour commencer. Le numéro vous servira pour toutes les démarches.", "Prepaid to start. You will need the number for every step.", "بالدفع المسبق في البداية. ستحتاج الرقم في كل الإجراءات.") },
  { id: "winter-basics", stage: "hours48", service: "daily-life", when: { needs: ["winter"] }, title: l("Acheter l’essentiel contre le froid", "Buy the winter essentials", "اشترِ أساسيات البرد"), text: l("Bottes, tuque et gants d’abord. Le reste peut attendre quelques jours.", "Boots, hat and gloves first. The rest can wait a few days.", "الحذاء والقبعة والقفازات أولاً. يمكن للباقي أن ينتظر.") },
  { id: "numbers", stage: "hours48", service: "healthcare", title: l("Enregistrer les numéros utiles", "Save useful numbers", "احفظ الأرقام المفيدة"), text: l("911 pour les urgences, 811 pour la santé, 211 pour les services sociaux. Ces deux derniers varient selon la région.", "911 for emergencies, 811 for health, 211 for social services. The last two vary by region.", "‏911 للطوارئ و811 للصحة و211 للخدمات الاجتماعية. الأخيران يختلفان حسب المنطقة.") },
  // Week
  { id: "sin", stage: "week", service: "administration", link: "sin", title: l("Demander votre NAS", "Apply for your SIN", "اطلب رقم التأمين الاجتماعي"), text: l("Gratuit auprès de Service Canada, si votre statut le permet. Nécessaire pour travailler.", "Free through Service Canada, if your status allows it. Needed to work.", "مجاني لدى Service Canada إن سمح وضعك. ضروري للعمل.") },
  { id: "bank", stage: "week", service: "banking", link: "bank", when: { banking: ["help", "own"] }, title: l("Ouvrir un compte bancaire", "Open a bank account", "افتح حساباً بنكياً"), text: l("Pièces d’identité originales, comparaison des frais, convention remise par écrit.", "Original ID, fee comparison, written agreement.", "وثائق هوية أصلية ومقارنة الرسوم واتفاقية مكتوبة.") },
  { id: "bank-activate", stage: "week", service: "banking", when: { banking: ["done"] }, title: l("Activer votre compte en succursale", "Activate your account at a branch", "فعّل حسابك في الفرع"), text: l("Présentez vos originaux et demandez votre carte.", "Show your originals and ask for your card.", "قدّم الوثائق الأصلية واطلب بطاقتك.") },
  { id: "health-card", stage: "week", service: "healthcare", link: "healthCards", title: l("Demander l’assurance maladie provinciale", "Apply for provincial health insurance", "اطلب التأمين الصحي للمقاطعة"), text: l("Une demande par personne, avec preuve de statut et d’adresse.", "One application per person, with proof of status and address.", "طلب لكل شخص مع إثبات الوضع والعنوان.") },
  { id: "ramq", stage: "week", service: "healthcare", link: "ramq", when: { province: ["qc"] }, title: l("Vérifier le délai de carence de la RAMQ", "Check RAMQ’s waiting period", "تحقّق من فترة انتظار RAMQ"), text: l("Il peut aller jusqu’à trois mois ; certaines personnes en sont exemptées.", "It can be up to three months; some people are exempt.", "قد تصل إلى ثلاثة أشهر، وبعض الأشخاص معفيون.") },
  { id: "transit", stage: "week", service: "transport", title: l("Essayer votre réseau de transport", "Try your transit network", "جرّب شبكة النقل"), text: l("Faites votre trajet principal une fois sans enjeu.", "Make your main trip once with nothing at stake.", "قم بمسارك الرئيسي مرة دون ضغط.") },
  { id: "school", stage: "week", service: "education", link: "youth", when: { party: ["family"] }, title: l("Contacter l’école de votre secteur", "Contact your local school", "اتصل بمدرسة منطقتك"), text: l("Demandez les documents requis et l’aide linguistique offerte.", "Ask which documents are required and what language support exists.", "اسأل عن الوثائق المطلوبة والدعم اللغوي المتوفر.") },
  { id: "campus", stage: "week", service: "education", when: { work: ["studies"] }, title: l("Passer au service des étudiants internationaux", "Visit the international student office", "زر مكتب الطلبة الدوليين"), text: l("Carte étudiante, assurance, inscription aux cours, activités d’accueil.", "Student card, insurance, course registration, welcome activities.", "بطاقة الطالب والتأمين والتسجيل وأنشطة الاستقبال.") },
  { id: "payroll", stage: "week", service: "employment", when: { work: ["offer"] }, title: l("Préparer votre premier jour", "Prepare for your first day", "حضّر ليومك الأول"), text: l("NAS, spécimen de chèque, trajet, tenue. Demandez l’horaire d’accueil.", "SIN, void cheque, route, clothing. Ask for the welcome schedule.", "رقم التأمين ونموذج شيك والطريق واللباس. اسأل عن برنامج الاستقبال.") },
  // Month
  { id: "find-home", stage: "month", service: "housing", when: { housing: ["none", "temporary", "hosted"] }, title: l("Trouver votre logement durable", "Find your long-term home", "اعثر على سكنك الدائم"), text: l("Visitez, comparez les coûts complets, lisez le bail en entier.", "Visit, compare full costs, read the whole lease.", "زُر وقارن التكاليف الكاملة واقرأ العقد كاملاً.") },
  { id: "tenant", stage: "month", service: "housing", title: l("Assurer votre logement", "Insure your home", "أمّن سكنك"), text: l("L’assurance habitation couvre vos biens et votre responsabilité. Certains baux l’exigent.", "Home insurance covers your belongings and liability. Some leases require it.", "تأمين السكن يغطي أغراضك ومسؤوليتك. بعض العقود تشترطه.") },
  { id: "free-services", stage: "month", service: "daily-life", link: "freeServices", when: { province: ["on", "bc", "ab", "mb", "sk", "nb", "ns", "nl", "pe", "north", "unsure"] }, title: l("Rencontrer un organisme d’établissement", "Meet a settlement organization", "التقِ بهيئة لاستقبال الوافدين"), text: l("Services gratuits selon votre statut, parfois limités dans le temps.", "Free services depending on your status, sometimes time-limited.", "خدمات مجانية حسب وضعك، محدودة زمنياً أحياناً.") },
  { id: "quebec-services", stage: "month", service: "daily-life", link: "quebecSettle", when: { province: ["qc"] }, title: l("Utiliser l’accompagnement du gouvernement du Québec", "Use Québec government support", "استفد من مرافقة حكومة كيبيك"), text: l("Le Québec a ses propres services d’intégration, avec un plan personnalisé.", "Québec has its own integration services, with a personalized plan.", "لكيبيك خدمات اندماج خاصة بها مع خطة شخصية.") },
  { id: "language", stage: "month", service: "education", link: "language", when: { needs: ["language"] }, title: l("S’inscrire à un cours de langue", "Sign up for a language class", "سجّل في دورة لغة"), text: l("Une évaluation fixe votre niveau. Des cours gratuits existent selon le statut.", "An assessment sets your level. Free classes exist depending on status.", "يحدد التقييم مستواك. توجد دروس مجانية حسب الوضع.") },
  { id: "resume", stage: "month", service: "employment", link: "jobBank", when: { work: ["searching"] }, title: l("Adapter votre CV et créer vos alertes", "Adapt your resume and set up alerts", "كيّف سيرتك وأنشئ تنبيهات"), text: l("Un CV par type de poste, sans photo ni état civil.", "One resume per type of job, without photo or marital status.", "سيرة لكل نوع وظيفة دون صورة أو حالة مدنية.") },
  { id: "licence", stage: "month", service: "transport", link: "driving", when: { needs: ["driving"] }, title: l("Vous renseigner sur l’échange de permis", "Look into exchanging your licence", "استعلم عن استبدال رخصة القيادة"), text: l("Délais et examens dépendent de la province et du pays d’origine.", "Deadlines and tests depend on the province and country of origin.", "المهل والامتحانات تعتمد على المقاطعة وبلد الأصل.") },
  { id: "benefits", stage: "month", service: "administration", link: "taxes", when: { party: ["family"] }, title: l("Vérifier les prestations pour enfants", "Check child benefits", "تحقّق من إعانات الأطفال"), text: l("Certaines demandes peuvent être faites avant la première déclaration de revenus.", "Some applications can be made before your first tax return.", "يمكن تقديم بعض الطلبات قبل أول تصريح ضريبي.") },
  // Life
  { id: "taxes", stage: "life", service: "administration", link: "taxes", title: l("Produire votre première déclaration de revenus", "File your first tax return", "قدّم أول تصريح ضريبي"), text: l("Même sans revenu : c’est la base du calcul des prestations et crédits.", "Even with no income: it is the basis for benefits and credits.", "حتى دون دخل: على أساسه تُحسب الإعانات والاعتمادات.") },
  { id: "credit", stage: "life", service: "banking", title: l("Bâtir votre historique de crédit", "Build your credit history", "ابنِ سجلك الائتماني"), text: l("Une carte, un petit solde, un paiement complet chaque mois.", "One card, a small balance, full payment every month.", "بطاقة واحدة ورصيد صغير وتسديد كامل كل شهر.") },
  { id: "doctor", stage: "life", service: "healthcare", title: l("Vous inscrire pour un médecin de famille", "Register for a family doctor", "سجّل للحصول على طبيب أسرة"), text: l("Rejoignez la liste de votre province et repérez une clinique en attendant.", "Join your province’s list and find a clinic in the meantime.", "انضم إلى قائمة مقاطعتك وابحث عن عيادة في الانتظار.") },
  { id: "network", stage: "life", service: "employment", when: { work: ["searching", "studies", "offer"] }, title: l("Rencontrer des gens de votre métier", "Meet people in your field", "تعرّف على أهل مهنتك"), text: l("Une conversation par semaine pendant trois mois change beaucoup de choses.", "One conversation a week for three months changes a lot.", "محادثة كل أسبوع لثلاثة أشهر تغيّر الكثير.") },
  { id: "community", stage: "life", service: "daily-life", link: "community", title: l("Choisir une activité régulière", "Choose a regular activity", "اختر نشاطاً منتظماً"), text: l("Sport, bénévolat, bibliothèque : revoir les mêmes visages crée des liens.", "Sports, volunteering, library: seeing the same faces builds ties.", "الرياضة والتطوع والمكتبة: رؤية الوجوه نفسها تصنع الروابط.") },
];

/* --------------------------------- UI --------------------------------- */
export const planUi = {
  title: l("Mon plan d’arrivée Canavenir", "My Canavenir Arrival Plan", "خطة وصولي مع Canavenir"),
  lead: l("Six questions, une liste à votre mesure, avec des dates. Sans compte : vos réponses restent dans ce navigateur.", "Six questions, a list made for you, with dates. No account: your answers stay in this browser.", "ستة أسئلة وقائمة على مقاسك مع تواريخ. دون حساب: تبقى إجاباتك في هذا المتصفح."),
  step: l("Question", "Question", "السؤال"),
  of: l("sur", "of", "من"),
  next: l("Continuer", "Continue", "متابعة"),
  prev: l("Question précédente", "Previous question", "السؤال السابق"),
  create: l("Créer mon plan", "Create my plan", "أنشئ خطتي"),
  where: l("Où allez-vous vous installer ?", "Where are you settling?", "أين ستستقر؟"),
  province: l("Province ou territoire", "Province or territory", "المقاطعة أو الإقليم"),
  city: l("Ville", "City", "المدينة"),
  otherCity: l("Autre ville ou à décider", "Other city or undecided", "مدينة أخرى أو لم تُحدد"),
  when: l("Quand arrivez-vous ?", "When do you arrive?", "متى ستصل؟"),
  whenHint: l("Une date approximative suffit. Vous pourrez la changer.", "An approximate date is enough. You can change it.", "يكفي تاريخ تقريبي. يمكنك تغييره."),
  date: l("Date d’arrivée", "Arrival date", "تاريخ الوصول"),
  noDate: l("Je ne connais pas encore ma date", "I don’t know my date yet", "لا أعرف التاريخ بعد"),
  homeWork: l("Votre point de départ", "Your starting point", "نقطة انطلاقك"),
  moving: l("Les premiers jours", "The first days", "الأيام الأولى"),
  multi: l("Choisissez autant de réponses que vous voulez, ou aucune.", "Choose as many as you like, or none.", "اختر ما تشاء من الإجابات أو لا شيء."),
  required: l("Choisissez une réponse pour continuer.", "Choose an answer to continue.", "اختر إجابة للمتابعة."),
  destination: l("Destination", "Destination", "الوجهة"),
  arrival: l("Arrivée", "Arrival", "الوصول"),
  travellers: l("Voyageurs", "Travellers", "المسافرون"),
  countdown: l("Compte à rebours", "Countdown", "العد التنازلي"),
  days: l("jours", "days", "يوم"),
  here: l("Vous y êtes", "You’re here", "لقد وصلت"),
  toDecide: l("À préciser", "To be decided", "يُحدد لاحقاً"),
  done: l("étapes faites", "steps done", "خطوات منجزة"),
  before: l("D’ici le", "By", "قبل"),
  until: l("Jusqu’au", "Until", "حتى"),
  from: l("À partir du", "From", "ابتداءً من"),
  print: l("Imprimer ou enregistrer en PDF", "Print or save as PDF", "طباعة أو حفظ PDF"),
  share: l("Partager", "Share", "مشاركة"),
  copied: l("Plan copié", "Plan copied", "تم نسخ الخطة"),
  edit: l("Modifier mes réponses", "Edit my answers", "تعديل إجاباتي"),
  restart: l("Tout effacer", "Clear everything", "مسح الكل"),
  restartConfirm: l("Effacer vos réponses et votre progression ?", "Clear your answers and progress?", "مسح إجاباتك وتقدمك؟"),
  read: l("Lire le guide", "Read the guide", "اقرأ الدليل"),
  helpTitle: l("Envie d’avancer accompagné ?", "Want company along the way?", "تريد من يرافقك؟"),
  helpText: l("Envoyez ce plan à l’équipe. Elle vous répondra sur ce qu’elle peut prendre en charge.", "Send this plan to the team. They will tell you what they can take on.", "أرسل هذه الخطة إلى الفريق، وسيخبرك بما يمكنه التكفل به."),
  note: l("Ce plan est un outil d’information générale. Il ne remplace ni les sources officielles ni un conseil en immigration.", "This plan is general information. It does not replace official sources or immigration advice.", "هذه الخطة معلومات عامة ولا تعوّض المصادر الرسمية أو استشارة الهجرة."),
};
