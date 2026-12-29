import { l, type L } from "@/lib/i18n";
import type { LinkId } from "./links";

export type ServiceSlug = "housing" | "banking" | "mobile" | "transport" | "employment" | "administration" | "healthcare" | "education" | "daily-life" | "personal-support";

export type Service = {
  slug: ServiceSlug;
  /**
   * "support" = delivered by the Canavenir team. "guide" = general information.
   * Only the general "service d'accompagnement" is confirmed publicly, so every other
   * topic stays a guide until the business confirms it. Change the word to switch the label.
   */
  kind: "support" | "guide";
  icon: "House" | "Landmark" | "Smartphone" | "Plane" | "BriefcaseBusiness" | "FileText" | "HeartPulse" | "GraduationCap" | "Trees" | "HandHeart";
  image: string;
  title: L; short: L; intro: L; alt: L;
  steps: { title: L; text: L }[];
  faq: { q: L; a: L }[];
  links: LinkId[];
  related: ServiceSlug[];
};

export const services: Service[] = [
  {
    slug: "housing", kind: "guide", icon: "House", image: "/images/first-home.jpg",
    title: l("Logement et hébergement", "Housing & Accommodation", "السكن والإقامة"),
    short: l("Un premier toit pour atterrir, puis un bail que vous comprenez.", "A first roof to land under, then a lease you understand.", "سقف أول عند الوصول، ثم عقد إيجار تفهمه."),
    intro: l("Le logement est souvent la première inquiétude, et la plus coûteuse à régler dans l’urgence. L’approche la plus sûre tient en deux temps : un hébergement temporaire réservé avant le départ, puis une recherche sur place, avec des visites et un bail lu attentivement.", "Housing is often the first worry, and the most expensive one to solve in a hurry. The safest approach has two parts: temporary accommodation booked before you leave, then a search on the ground, with visits and a lease you have read carefully.", "السكن غالباً أول ما يقلق، وأكثر ما يكلّف حين يُحلّ على عجل. الطريقة الأكثر أماناً من مرحلتين: إقامة مؤقتة محجوزة قبل السفر، ثم بحث في المكان مع زيارات وقراءة دقيقة للعقد."),
    alt: l("Un homme sourit en regardant les clés de son nouvel appartement", "A man smiles at the keys to his new apartment", "رجل يبتسم وهو ينظر إلى مفاتيح شقته الجديدة"),
    steps: [
      { title: l("Réserver deux à quatre semaines", "Book two to four weeks", "احجز من أسبوعين إلى أربعة"), text: l("Hôtel, location meublée, proche : choisissez un lieu près des transports et gardez la preuve de réservation pour l’arrivée.", "Hotel, furnished rental, a relative: choose somewhere near transit and keep proof of the booking for your arrival.", "فندق أو شقة مفروشة أو عند قريب: اختر مكاناً قرب النقل العام واحتفظ بإثبات الحجز عند الوصول.") },
      { title: l("Fixer un budget complet", "Set a full budget", "حدّد ميزانية كاملة"), text: l("Ajoutez au loyer le chauffage, l’électricité, Internet, l’assurance habitation et le transport vers le travail ou l’école.", "On top of rent, count heating, electricity, Internet, home insurance and the trip to work or school.", "أضف إلى الإيجار التدفئة والكهرباء والإنترنت وتأمين السكن والتنقل إلى العمل أو المدرسة.") },
      { title: l("Visiter avant de payer", "Visit before you pay", "زُر قبل أن تدفع"), text: l("Ne versez rien pour un logement que ni vous ni une personne de confiance n’avez vu. Vérifiez l’eau chaude, le chauffage, les fenêtres et le voisinage le soir.", "Pay nothing for a home that neither you nor someone you trust has seen. Check hot water, heating, windows and the street in the evening.", "لا تدفع شيئاً مقابل سكن لم تره أنت أو شخص تثق به. تحقّق من الماء الساخن والتدفئة والنوافذ والحي مساءً.") },
      { title: l("Lire le bail, puis signer", "Read the lease, then sign", "اقرأ العقد ثم وقّع"), text: l("Durée, montant, ce qui est inclus, conditions de départ : demandez une copie et faites noter toute promesse par écrit.", "Length, amount, what is included, conditions for leaving: ask for a copy and get every promise in writing.", "المدة والمبلغ وما هو مشمول وشروط المغادرة: اطلب نسخة ودوّن كل وعد كتابةً.") },
    ],
    faq: [
      { q: l("Peut-on louer sans historique de crédit canadien ?", "Can I rent without a Canadian credit history?", "هل يمكن الاستئجار دون سجل ائتماني كندي؟"), a: l("Oui, c’est courant. Certains propriétaires acceptent une lettre d’emploi, des relevés bancaires, des références ou un garant. Préparez ces documents avant les visites.", "Yes, it is common. Some landlords accept a job letter, bank statements, references or a guarantor. Prepare these before visiting.", "نعم، هذا شائع. يقبل بعض الملاك رسالة عمل أو كشوفاً بنكية أو مراجع أو ضامناً. حضّر هذه الوثائق قبل الزيارات.") },
      { q: l("Quel dépôt peut-on me demander ?", "What deposit can I be asked for?", "ما هي الضمانة التي قد تُطلب مني؟"), a: l("Les règles dépendent de la province. Au Québec, par exemple, un propriétaire ne peut pas exiger de dépôt de garantie. Renseignez-vous avant de verser une somme.", "Rules depend on the province. In Québec, for example, a landlord cannot require a security deposit. Check before paying anything.", "تختلف القواعد حسب المقاطعة. في كيبيك مثلاً لا يحق للمالك فرض مبلغ ضمان. استفسر قبل دفع أي مبلغ.") },
      { q: l("Canavenir garantit-il un logement ?", "Does Canavenir guarantee a home?", "هل تضمن Canavenir سكناً؟"), a: l("Non. Personne ne peut le garantir honnêtement. Nous vous aidons à comprendre le marché, vos documents et les signaux d’alerte.", "No. Nobody can honestly guarantee that. We help you understand the market, your documents and the warning signs.", "لا. لا أحد يستطيع ضمان ذلك بصدق. نساعدك على فهم السوق ووثائقك وعلامات التحذير.") },
    ],
    links: ["settle", "quebecSettle"], related: ["banking", "administration", "daily-life"],
  },
  {
    slug: "banking", kind: "guide", icon: "Landmark", image: "/images/payment.jpg",
    title: l("Banque et repères financiers", "Banking & Financial Orientation", "البنك والتوجيه المالي"),
    short: l("Un compte, un budget, et les bases du crédit au Canada.", "An account, a budget and the basics of credit in Canada.", "حساب وميزانية وأساسيات الائتمان في كندا."),
    intro: l("Un compte bancaire sert à recevoir un salaire, payer un loyer et bâtir un historique de crédit. L’ouvrir est généralement simple si vous arrivez avec des pièces d’identité originales. L’important est de comparer les frais et de comprendre ce que vous signez.", "A bank account lets you receive a salary, pay rent and build a credit history. Opening one is usually simple if you arrive with original identification. What matters is comparing fees and understanding what you sign.", "الحساب البنكي ضروري لاستلام الراتب ودفع الإيجار وبناء سجل ائتماني. فتحه بسيط عادةً إذا أحضرت وثائق هوية أصلية. المهم هو مقارنة الرسوم وفهم ما توقّعه."),
    alt: l("Une cliente paie sur un terminal dans un commerce", "A customer pays on a terminal in a shop", "زبونة تدفع عبر جهاز في متجر"),
    steps: [
      { title: l("Comparer les comptes", "Compare accounts", "قارن الحسابات"), text: l("Regardez les frais mensuels, le nombre d’opérations, les virements internationaux et la durée des offres pour nouveaux arrivants.", "Look at monthly fees, number of transactions, international transfers and how long newcomer offers last.", "انظر إلى الرسوم الشهرية وعدد العمليات والتحويلات الدولية ومدة عروض الوافدين الجدد.") },
      { title: l("Préparer vos pièces", "Prepare your ID", "حضّر وثائقك"), text: l("Apportez des originaux valides : passeport, document d’immigration et, si possible, une preuve d’adresse.", "Bring valid originals: passport, immigration document and, if possible, proof of address.", "أحضر وثائق أصلية صالحة: جواز السفر ووثيقة الهجرة وإثبات العنوان إن أمكن.") },
      { title: l("Demander les frais par écrit", "Ask for fees in writing", "اطلب الرسوم كتابةً"), text: l("La banque doit vous remettre la convention de compte et la liste des frais. Posez vos questions avant de signer.", "The bank must give you the account agreement and a list of fees. Ask your questions before signing.", "على البنك أن يسلّمك اتفاقية الحساب وقائمة الرسوم. اطرح أسئلتك قبل التوقيع.") },
      { title: l("Bâtir votre crédit doucement", "Build credit slowly", "ابنِ سجلك الائتماني بهدوء"), text: l("Une seule carte, une petite part de la limite et un paiement complet chaque mois valent mieux que plusieurs cartes.", "One card, a small share of the limit and full payment each month work better than several cards.", "بطاقة واحدة واستعمال جزء صغير من الحد وتسديد كامل كل شهر أفضل من عدة بطاقات.") },
    ],
    faq: [
      { q: l("Puis-je ouvrir un compte sans emploi ?", "Can I open an account without a job?", "هل يمكنني فتح حساب دون عمل؟"), a: l("En général oui, si vous présentez des pièces d’identité acceptées. Une banque qui refuse doit vous en informer par écrit.", "Generally yes, if you present accepted identification. A bank that refuses must tell you in writing.", "نعم عموماً، إذا قدّمت وثائق هوية مقبولة. وعلى البنك الذي يرفض أن يبلغك كتابةً.") },
      { q: l("Combien d’argent puis-je apporter ?", "How much money can I bring?", "كم من المال يمكنني إحضاره؟"), a: l("Il n’y a pas de limite, mais une somme de 10 000 $ CA ou plus doit être déclarée à la frontière. Vérifiez aussi les règles de sortie de devises de votre pays.", "There is no limit, but CA$10,000 or more must be declared at the border. Also check your own country’s rules on taking currency out.", "لا يوجد حد، لكن يجب التصريح بمبلغ 10,000 دولار كندي أو أكثر عند الحدود. تحقّق أيضاً من قواعد بلدك لإخراج العملة.") },
      { q: l("Canavenir donne-t-il des conseils financiers ?", "Does Canavenir give financial advice?", "هل تقدّم Canavenir استشارات مالية؟"), a: l("Non. Nous expliquons le fonctionnement général. Pour un placement, un prêt ou une assurance, adressez-vous à un professionnel autorisé.", "No. We explain how things generally work. For investments, loans or insurance, see a licensed professional.", "لا. نشرح كيف تسير الأمور عموماً. بالنسبة للاستثمار أو القروض أو التأمين، توجّه إلى مختص مرخّص.") },
    ],
    links: ["bank", "taxes"], related: ["housing", "administration", "mobile"],
  },
  {
    slug: "mobile", kind: "guide", icon: "Smartphone", image: "/images/phone.jpg",
    title: l("Téléphone et Internet", "Mobile Plans & Connectivity", "الهاتف والإنترنت"),
    short: l("Un numéro canadien dès l’arrivée, sans engagement inutile.", "A Canadian number from day one, without needless commitment.", "رقم كندي منذ اليوم الأول دون التزام غير ضروري."),
    intro: l("Un numéro canadien est demandé presque partout : propriétaire, employeur, clinique, banque. Commencez avec une solution souple, puis choisissez un forfait durable une fois que vous connaissez votre quartier et votre usage.", "A Canadian number is requested almost everywhere: landlords, employers, clinics, banks. Start with something flexible, then choose a lasting plan once you know your neighbourhood and your usage.", "يُطلب الرقم الكندي في كل مكان تقريباً: المالك، صاحب العمل، العيادة، البنك. ابدأ بحل مرن، ثم اختر باقة دائمة بعد أن تعرف حيّك واستعمالك."),
    alt: l("Un téléphone intelligent posé sur une table", "A smartphone on a table", "هاتف ذكي على طاولة"),
    steps: [
      { title: l("Vérifier votre appareil", "Check your phone", "تحقّق من جهازك"), text: l("Assurez-vous qu’il est déverrouillé et compatible eSIM si vous voulez une ligne active dès l’atterrissage.", "Make sure it is unlocked and supports eSIM if you want an active line on landing.", "تأكّد أنه غير مقفل ويدعم eSIM إن أردت خطاً يعمل فور الهبوط.") },
      { title: l("Commencer en prépayé", "Start with prepaid", "ابدأ بالدفع المسبق"), text: l("Le prépayé évite le contrat et la vérification de crédit pendant vos premières semaines.", "Prepaid avoids a contract and a credit check during your first weeks.", "الدفع المسبق يجنّبك العقد والتحقق من الائتمان في أسابيعك الأولى.") },
      { title: l("Comparer selon votre usage", "Compare by usage", "قارن حسب استعمالك"), text: l("Données, appels vers votre pays, couverture à la maison et au travail : la marque compte moins que ces trois points.", "Data, calls to your home country, coverage at home and work: the brand matters less than these three.", "البيانات والمكالمات إلى بلدك والتغطية في البيت والعمل: هذه النقاط أهم من العلامة التجارية.") },
      { title: l("Relire avant de s’engager", "Reread before committing", "أعد القراءة قبل الالتزام"), text: l("Notez le prix après promotion, les taxes et les frais si vous partez plus tôt.", "Note the price after the promotion, the taxes and any cost of leaving early.", "سجّل السعر بعد العرض والضرائب وكلفة الإلغاء المبكر.") },
    ],
    faq: [
      { q: l("Quels documents faut-il pour un forfait ?", "What documents do I need for a plan?", "ما الوثائق المطلوبة للاشتراك؟"), a: l("Souvent deux pièces d’identité et parfois une vérification de crédit. Dites que vous venez d’arriver et demandez les options possibles.", "Often two pieces of identification and sometimes a credit check. Say you have just arrived and ask what options exist.", "غالباً وثيقتا هوية وأحياناً تحقق ائتماني. أخبرهم أنك وصلت حديثاً واسأل عن الخيارات.") },
      { q: l("Puis-je garder mon numéro étranger ?", "Can I keep my foreign number?", "هل يمكنني الاحتفاظ برقمي الأجنبي؟"), a: l("Oui, avec un téléphone à double SIM. Gardez-le actif pour recevoir les codes de vos banques et services d’origine.", "Yes, with a dual-SIM phone. Keep it active to receive codes from your banks and services back home.", "نعم، بهاتف يدعم شريحتين. أبقه مفعّلاً لاستقبال رموز البنوك والخدمات في بلدك.") },
      { q: l("Et pour Internet à la maison ?", "What about home Internet?", "وماذا عن الإنترنت المنزلي؟"), a: l("Attendez d’avoir signé votre bail : les fournisseurs et les vitesses varient d’une adresse à l’autre.", "Wait until you have signed your lease: providers and speeds vary from one address to the next.", "انتظر حتى توقّع عقد الإيجار: يختلف المزوّدون والسرعات من عنوان إلى آخر.") },
    ],
    links: ["phonePlans", "phoneRights"], related: ["transport", "banking", "daily-life"],
  },
  {
    slug: "transport", kind: "guide", icon: "Plane", image: "/images/landing.jpg",
    title: l("Accueil à l’aéroport et transport", "Airport Pickup & Transportation", "الاستقبال في المطار والتنقل"),
    short: l("Savoir comment quitter l’aéroport avant même d’embarquer.", "Know how you will leave the airport before you even board.", "اعرف كيف ستغادر المطار قبل الصعود إلى الطائرة."),
    intro: l("Après un long vol, les formalités et les valises, la dernière chose à improviser est le trajet. Décidez à l’avance qui vous attend, combien cela coûte, et quelle solution de secours vous avez si le vol est en retard.", "After a long flight, formalities and luggage, the last thing to improvise is the ride. Decide in advance who is meeting you, what it costs, and what your backup is if the flight is late.", "بعد رحلة طويلة وإجراءات وحقائب، آخر ما يجب ارتجاله هو الطريق. قرّر مسبقاً من ينتظرك وكم يكلّف وما البديل إن تأخرت الرحلة."),
    alt: l("Un avion en approche finale au-dessus d’une piste éclairée", "A plane on final approach over a lit runway", "طائرة تقترب من مدرج مضاء"),
    steps: [
      { title: l("Prévoir les formalités", "Allow time for formalities", "خصّص وقتاً للإجراءات"), text: l("Le passage à l’immigration et à la douane peut être long. Gardez vos documents originaux en cabine, jamais en soute.", "Immigration and customs can take a while. Keep original documents in your carry-on, never in checked bags.", "قد تطول إجراءات الهجرة والجمارك. أبقِ وثائقك الأصلية في حقيبة اليد، لا في الأمتعة المشحونة.") },
      { title: l("Choisir le trajet", "Choose your ride", "اختر وسيلة النقل"), text: l("Proche, taxi, application, navette, transport public : comparez selon l’heure, le nombre de valises et les enfants.", "Relative, taxi, app, shuttle, public transit: compare by time of day, number of bags and children.", "قريب أو سيارة أجرة أو تطبيق أو حافلة: قارن حسب الساعة وعدد الحقائب والأطفال.") },
      { title: l("Avoir un plan B", "Have a plan B", "جهّز خطة بديلة"), text: l("Notez l’adresse complète en français ou en anglais et un numéro à joindre, sur papier.", "Write the full address in French or English and a phone number to call, on paper.", "اكتب العنوان الكامل بالفرنسية أو الإنجليزية ورقم هاتف على ورقة.") },
      { title: l("Apprendre votre réseau", "Learn your network", "تعرّف على شبكة النقل"), text: l("Dès la première semaine, essayez votre trajet principal et comparez le billet à l’unité avec l’abonnement mensuel.", "In the first week, try your main route and compare single fares with the monthly pass.", "في الأسبوع الأول جرّب مسارك الرئيسي وقارن بين التذكرة الفردية والاشتراك الشهري.") },
    ],
    faq: [
      { q: l("Canavenir vient-il me chercher à l’aéroport ?", "Does Canavenir pick me up at the airport?", "هل تستقبلني Canavenir في المطار؟"), a: l("Demandez-le dans le formulaire avec votre ville, votre vol et votre date. L’équipe vous dira si c’est possible pour votre arrivée.", "Ask in the form with your city, flight and date. The team will tell you whether it is possible for your arrival.", "اطلب ذلك في الاستمارة مع المدينة والرحلة والتاريخ، وسيخبرك الفريق إن كان ممكناً.") },
      { q: l("Puis-je conduire avec mon permis ?", "Can I drive with my licence?", "هل يمكنني القيادة برخصتي؟"), a: l("Souvent pendant une période limitée, qui dépend de la province. Renseignez-vous sur l’échange de permis dès l’arrivée.", "Often for a limited period that depends on the province. Look into exchanging your licence as soon as you arrive.", "غالباً لفترة محدودة تختلف حسب المقاطعة. استعلم عن استبدال الرخصة فور وصولك.") },
      { q: l("Faut-il une voiture ?", "Do I need a car?", "هل أحتاج إلى سيارة؟"), a: l("Dans les grands centres, beaucoup de gens vivent sans. En banlieue ou en région, elle devient vite utile. Attendez de connaître votre adresse.", "In big cities many people live without one. In suburbs or smaller towns it soon becomes useful. Wait until you know your address.", "في المدن الكبرى يعيش كثيرون بدونها. في الضواحي والمناطق تصبح مفيدة بسرعة. انتظر حتى تعرف عنوانك.") },
    ],
    links: ["driving", "settle"], related: ["mobile", "housing", "administration"],
  },
  {
    slug: "employment", kind: "guide", icon: "BriefcaseBusiness", image: "/images/adviser.jpg",
    title: l("Emploi et carrière", "Employment & Career Guidance", "العمل والمسار المهني"),
    short: l("Présenter votre expérience dans les codes d’ici.", "Present your experience the way employers here expect.", "قدّم خبرتك بالطريقة المتعارف عليها هنا."),
    intro: l("Votre expérience a de la valeur ; encore faut-il qu’elle soit lisible pour un recruteur canadien. Un CV adapté, une idée claire de la réglementation de votre métier et quelques contacts font souvent la différence.", "Your experience has value; it also needs to be readable for a Canadian recruiter. An adapted resume, a clear idea of whether your occupation is regulated and a few contacts often make the difference.", "خبرتك لها قيمة، لكن يجب أن تكون مفهومة لمسؤول التوظيف الكندي. سيرة ذاتية ملائمة ومعرفة واضحة بتنظيم مهنتك وبعض العلاقات تصنع الفرق غالباً."),
    alt: l("Deux femmes discutent autour d’un ordinateur portable", "Two women talk over a laptop", "امرأتان تتحدثان أمام حاسوب محمول"),
    steps: [
      { title: l("Vérifier si votre métier est réglementé", "Check if your occupation is regulated", "تحقّق إن كانت مهنتك منظّمة"), text: l("Santé, ingénierie, enseignement, métiers spécialisés : certains titres exigent un permis provincial. Commencez cette démarche tôt.", "Health, engineering, teaching, skilled trades: some titles require a provincial licence. Start this early.", "الصحة والهندسة والتعليم والحرف: بعض المهن تتطلب ترخيصاً من المقاطعة. ابدأ مبكراً.") },
      { title: l("Adapter votre CV", "Adapt your resume", "كيّف سيرتك الذاتية"), text: l("Deux pages, des résultats concrets, pas de photo, d’âge ni de situation familiale.", "Two pages, concrete results, no photo, age or family status.", "صفحتان ونتائج ملموسة، دون صورة أو عمر أو حالة عائلية.") },
      { title: l("Parler à des gens du métier", "Talk to people in your field", "تحدّث إلى أهل المهنة"), text: l("Demandez vingt minutes de conversation, pas un emploi. Beaucoup de postes circulent d’abord par le réseau.", "Ask for a twenty-minute conversation, not a job. Many openings circulate through networks first.", "اطلب محادثة من عشرين دقيقة لا وظيفة. كثير من الفرص تنتقل أولاً عبر العلاقات.") },
      { title: l("Préparer l’entrevue", "Prepare for interviews", "حضّر للمقابلة"), text: l("Racontez une situation, votre action et le résultat. Terminez par vos propres questions.", "Describe a situation, your action and the result. Finish with questions of your own.", "احكِ عن موقف وما قمت به والنتيجة. واختم بأسئلتك أنت.") },
    ],
    faq: [
      { q: l("Canavenir peut-il me trouver un emploi ?", "Can Canavenir find me a job?", "هل تستطيع Canavenir إيجاد عمل لي؟"), a: l("Non. Nous ne sommes pas une agence de placement et ne promettons aucun emploi. Nous vous aidons à comprendre le marché et à vous préparer.", "No. We are not a recruitment agency and never promise a job. We help you understand the market and get ready.", "لا. لسنا وكالة توظيف ولا نعد بأي عمل. نساعدك على فهم السوق والاستعداد.") },
      { q: l("Ai-je le droit de travailler ?", "Am I allowed to work?", "هل يحق لي العمل؟"), a: l("Cela dépend de votre statut et des conditions inscrites sur votre permis. Pour toute interprétation, consultez un représentant autorisé.", "That depends on your status and the conditions on your permit. For any interpretation, consult an authorized representative.", "يعتمد ذلك على وضعك والشروط المدوّنة في تصريحك. لأي تفسير، استشر ممثلاً مرخّصاً.") },
      { q: l("Faut-il faire évaluer mes diplômes ?", "Should I have my credentials assessed?", "هل يجب تقييم شهاداتي؟"), a: l("Pas toujours. Demandez d’abord à l’ordre professionnel, à l’employeur ou à l’école quel type d’évaluation ils acceptent.", "Not always. First ask the regulatory body, employer or school which type of assessment they accept.", "ليس دائماً. اسأل أولاً الهيئة المهنية أو صاحب العمل أو المدرسة عن نوع التقييم المقبول.") },
    ],
    links: ["jobBank", "preArrival"], related: ["education", "administration", "personal-support"],
  },
  {
    slug: "administration", kind: "guide", icon: "FileText", image: "/images/documents.jpg",
    title: l("Démarches essentielles", "Essential Administrative Procedures", "الإجراءات الإدارية الأساسية"),
    short: l("NAS, assurance maladie, permis, impôts : dans le bon ordre.", "SIN, health card, licence, taxes: in the right order.", "رقم التأمين والبطاقة الصحية والرخصة والضرائب: بالترتيب الصحيح."),
    intro: l("Aucune de ces démarches n’est difficile seule. Ce qui complique tout, c’est l’ordre : l’une demande une adresse, l’autre un document que la première délivre. Une liste claire évite les allers-retours.", "None of these steps is difficult on its own. The order is what makes it tricky: one asks for an address, another for a document the first one issues. A clear list saves you repeat trips.", "لا شيء من هذه الإجراءات صعب وحده. ما يعقّدها هو الترتيب: واحد يطلب عنواناً وآخر يطلب وثيقة يصدرها الأول. قائمة واضحة توفّر عليك الذهاب والإياب."),
    alt: l("Deux personnes examinent des documents autour d’un bureau", "Two people review documents at a desk", "شخصان يراجعان وثائق على مكتب"),
    steps: [
      { title: l("Rassembler les originaux", "Gather originals", "اجمع الوثائق الأصلية"), text: l("Actes de naissance et de mariage, diplômes, carnets de vaccination, permis. Faites traduire ce qui n’est ni en français ni en anglais.", "Birth and marriage certificates, diplomas, vaccination records, licences. Have anything not in French or English translated.", "شهادات الميلاد والزواج والدبلومات ودفاتر التلقيح والرخص. ترجم ما ليس بالفرنسية أو الإنجليزية.") },
      { title: l("Demander votre NAS", "Apply for your SIN", "اطلب رقم التأمين الاجتماعي"), text: l("Le numéro d’assurance sociale est nécessaire pour travailler et accéder à certains programmes. La demande est gratuite.", "The Social Insurance Number is needed to work and access some programs. Applying is free.", "رقم التأمين الاجتماعي ضروري للعمل ولبعض البرامج. الطلب مجاني.") },
      { title: l("S’inscrire à l’assurance maladie", "Register for health insurance", "سجّل في التأمين الصحي"), text: l("Faites-le dès que vous avez une adresse : un délai peut s’appliquer avant le début de la couverture.", "Do it as soon as you have an address: a waiting period may apply before coverage begins.", "افعل ذلك فور حصولك على عنوان: قد تكون هناك فترة انتظار قبل بدء التغطية.") },
      { title: l("Ouvrir votre dossier fiscal", "Start your tax file", "افتح ملفك الضريبي"), text: l("Produire une déclaration, même sans revenu, sert à calculer les prestations et crédits auxquels vous pourriez avoir droit.", "Filing a return, even with no income, is how benefits and credits you may be entitled to are calculated.", "تقديم التصريح حتى دون دخل يُستعمل لحساب الإعانات والاعتمادات التي قد تستحقها.") },
    ],
    faq: [
      { q: l("Le NAS est-il payant ?", "Is there a fee for the SIN?", "هل رقم التأمين مدفوع؟"), a: l("Non, la demande est gratuite auprès de Service Canada. Méfiez-vous des sites qui la facturent, et ne partagez ce numéro qu’en cas de nécessité.", "No, applying through Service Canada is free. Beware of sites that charge for it, and share the number only when required.", "لا، الطلب مجاني لدى Service Canada. احذر المواقع التي تطلب مالاً، ولا تشارك الرقم إلا للضرورة.") },
      { q: l("Pouvez-vous remplir ma demande d’immigration ?", "Can you complete my immigration application?", "هل يمكنكم تعبئة طلب الهجرة الخاص بي؟"), a: l("Non. Le conseil et la représentation en immigration contre rémunération sont réservés aux représentants autorisés.", "No. Paid immigration advice and representation are reserved for authorized representatives.", "لا. الاستشارة والتمثيل في الهجرة بمقابل مخصّصان للممثلين المرخّصين.") },
      { q: l("Que faire si je change d’adresse ?", "What if I change address?", "ماذا لو غيّرت عنواني؟"), a: l("Prévenez l’assurance maladie, la banque, l’employeur, l’école et l’administration fiscale. Beaucoup de courrier important arrive encore par la poste.", "Tell the health plan, bank, employer, school and tax authorities. Much important mail still arrives by post.", "أبلغ التأمين الصحي والبنك وصاحب العمل والمدرسة وإدارة الضرائب. كثير من الرسائل المهمة ما زال يصل بالبريد.") },
    ],
    links: ["sin", "healthCards", "taxes"], related: ["healthcare", "banking", "personal-support"],
  },
  {
    slug: "healthcare", kind: "guide", icon: "HeartPulse", image: "/images/clinic.jpg",
    title: l("Comprendre le système de santé", "Healthcare System Orientation", "فهم النظام الصحي"),
    short: l("Qui appeler, où aller, et comment être couvert en attendant.", "Who to call, where to go, and how to be covered meanwhile.", "بمن تتصل وأين تذهب وكيف تكون مغطّى في انتظار ذلك."),
    intro: l("La santé relève des provinces. Le système public couvre beaucoup de soins, mais pas tous, et la couverture ne commence pas toujours le jour de l’arrivée. Mieux vaut comprendre les portes d’entrée avant d’en avoir besoin.", "Health care is run by the provinces. The public system covers a lot, but not everything, and coverage does not always begin the day you arrive. It helps to know the entry points before you need them.", "الصحة من اختصاص المقاطعات. يغطّي النظام العام الكثير لكن ليس كل شيء، ولا تبدأ التغطية دائماً يوم الوصول. من الأفضل معرفة المداخل قبل الحاجة إليها."),
    alt: l("Une personne en blouse blanche consulte un téléphone", "A person in a white coat checks a phone", "شخص بمعطف أبيض ينظر إلى هاتف"),
    steps: [
      { title: l("Vous assurer pour la période d’attente", "Insure the waiting period", "أمّن فترة الانتظار"), text: l("Selon la province, l’attente peut aller jusqu’à trois mois. Souscrivez une assurance privée avant de partir ou dès l’arrivée.", "Depending on the province, the wait can be up to three months. Take out private insurance before leaving or on arrival.", "حسب المقاطعة قد يصل الانتظار إلى ثلاثة أشهر. اشترك في تأمين خاص قبل السفر أو عند الوصول.") },
      { title: l("Demander votre carte", "Apply for your card", "اطلب بطاقتك"), text: l("Chaque membre de la famille a sa propre carte, à présenter à chaque visite.", "Each family member gets their own card, to show at every visit.", "لكل فرد من العائلة بطاقته الخاصة ويقدّمها عند كل زيارة.") },
      { title: l("Choisir la bonne porte", "Choose the right door", "اختر الباب المناسب"), text: l("Composez le 811 pour parler à une infirmière dans la plupart des provinces, voyez une clinique pour un problème courant et appelez le 911 pour une urgence.", "Call 811 to speak to a nurse in most provinces, see a clinic for common problems and call 911 in an emergency.", "اتصل بالرقم 811 للتحدث إلى ممرض في معظم المقاطعات، واقصد العيادة للمشاكل العادية، واتصل بالرقم 911 في الطوارئ.") },
      { title: l("Chercher un médecin de famille", "Look for a family doctor", "ابحث عن طبيب أسرة"), text: l("Inscrivez-vous tôt sur la liste de votre province : l’attente peut être longue.", "Join your province’s list early: the wait can be long.", "سجّل مبكراً في قائمة مقاطعتك: قد يطول الانتظار.") },
    ],
    faq: [
      { q: l("Les médicaments et le dentiste sont-ils couverts ?", "Are medicines and dentists covered?", "هل الأدوية وطبيب الأسنان مغطّاة؟"), a: l("Pas automatiquement. La couverture dépend de la province, de l’âge, du revenu et de l’assurance de votre employeur.", "Not automatically. Coverage depends on the province, age, income and your employer’s insurance.", "ليس تلقائياً. تعتمد التغطية على المقاطعة والعمر والدخل وتأمين صاحب العمل.") },
      { q: l("Les enfants attendent-ils aussi ?", "Do children wait too?", "هل ينتظر الأطفال أيضاً؟"), a: l("Cela varie. Au Québec, les enfants sont généralement exemptés du délai de carence. Confirmez auprès de la RAMQ ou de votre province.", "It varies. In Québec, children are generally exempt from the waiting period. Confirm with RAMQ or your province.", "يختلف الأمر. في كيبيك يُعفى الأطفال عموماً من فترة الانتظار. تأكّد لدى RAMQ أو مقاطعتك.") },
      { q: l("Que faut-il apporter ?", "What should I bring?", "ماذا يجب أن أحضر؟"), a: l("Vos ordonnances avec le nom générique des médicaments, vos carnets de vaccination et un résumé de vos antécédents.", "Prescriptions with generic drug names, vaccination records and a summary of your medical history.", "وصفاتك بالاسم العلمي للأدوية ودفاتر التلقيح وملخصاً لتاريخك الصحي.") },
    ],
    links: ["healthCards", "ramq"], related: ["administration", "education", "daily-life"],
  },
  {
    slug: "education", kind: "guide", icon: "GraduationCap", image: "/images/school.jpg",
    title: l("École et études", "Education & School Registration", "المدرسة والدراسة"),
    short: l("Inscrire les enfants, reprendre ses études, apprendre la langue.", "Enrol the children, return to studies, learn the language.", "تسجيل الأطفال أو استئناف الدراسة أو تعلّم اللغة."),
    intro: l("L’école publique est gratuite pour la plupart des enfants résidents et obligatoire selon l’âge fixé par la province. L’inscription se fait en général selon l’adresse, ce qui en fait un vrai critère dans le choix du logement.", "Public school is free for most resident children and mandatory at ages set by the province. Enrolment usually depends on your address, which makes it a real factor when choosing a home.", "المدرسة العمومية مجانية لمعظم الأطفال المقيمين وإلزامية حسب السن المحددة في المقاطعة. التسجيل مرتبط عادة بالعنوان، ما يجعله معياراً حقيقياً في اختيار السكن."),
    alt: l("Un enfant travaille à son pupitre dans une classe", "A child works at a desk in a classroom", "طفل يعمل على مكتبه في الصف"),
    steps: [
      { title: l("Trouver l’école de votre secteur", "Find your local school", "اعثر على مدرسة منطقتك"), text: l("Contactez le centre de services scolaire ou le conseil scolaire avec votre adresse, même temporaire.", "Contact the school board or service centre with your address, even a temporary one.", "اتصل بمجلس المدارس مع عنوانك حتى لو كان مؤقتاً.") },
      { title: l("Préparer le dossier", "Prepare the file", "حضّر الملف"), text: l("Preuve d’âge, preuve d’adresse, vaccination, bulletins récents et documents de garde si nécessaire.", "Proof of age, proof of address, vaccinations, recent report cards and custody documents if needed.", "إثبات العمر والعنوان والتلقيح وكشوف النقاط الأخيرة ووثائق الحضانة عند الحاجة.") },
      { title: l("Demander du soutien", "Ask for support", "اطلب الدعم"), text: l("Classe d’accueil, francisation, travailleur d’établissement : ces aides existent dans beaucoup d’écoles.", "Welcome classes, language support, settlement workers: many schools offer them.", "صفوف الاستقبال ودعم اللغة ومرشدو الاستقرار: متوفرة في مدارس كثيرة.") },
      { title: l("Penser aussi aux adultes", "Think of the adults too", "فكّر في الكبار أيضاً"), text: l("Des cours de français ou d’anglais gratuits existent selon votre statut. Une courte évaluation détermine votre niveau.", "Free French or English classes exist depending on your status. A short assessment sets your level.", "توجد دروس فرنسية أو إنجليزية مجانية حسب وضعك. يحدد تقييم قصير مستواك.") },
    ],
    faq: [
      { q: l("Peut-on s’inscrire en cours d’année ?", "Can we enrol mid-year?", "هل يمكن التسجيل خلال السنة؟"), a: l("Oui, les écoles accueillent des élèves toute l’année. Prenez contact dès que vous avez une adresse.", "Yes, schools take students throughout the year. Get in touch as soon as you have an address.", "نعم، تستقبل المدارس التلاميذ طوال السنة. تواصل معها فور حصولك على عنوان.") },
      { q: l("Peut-on étudier en anglais au Québec ?", "Can my child study in English in Québec?", "هل يمكن الدراسة بالإنجليزية في كيبيك؟"), a: l("L’école publique et subventionnée y est en français pour la plupart des nouveaux arrivants, avec des exceptions définies par la loi.", "Public and subsidized schooling there is in French for most newcomers, with exceptions set by law.", "التعليم العمومي والمدعوم هناك بالفرنسية لمعظم الوافدين، مع استثناءات يحددها القانون.") },
      { q: l("Et la garderie ?", "What about daycare?", "وماذا عن الحضانة؟"), a: l("Les places sont recherchées. Inscrivez-vous sur les listes d’attente avant l’arrivée si c’est permis dans votre province.", "Spaces are in demand. Join waiting lists before you arrive if your province allows it.", "الأماكن مطلوبة جداً. سجّل في قوائم الانتظار قبل الوصول إن سمحت مقاطعتك بذلك.") },
    ],
    links: ["youth", "language"], related: ["healthcare", "daily-life", "housing"],
  },
  {
    slug: "daily-life", kind: "guide", icon: "Trees", image: "/images/market.jpg",
    title: l("Vie quotidienne et intégration", "Daily Life & Integration", "الحياة اليومية والاندماج"),
    short: l("L’épicerie, l’hiver, les voisins, et tout ce qui fait un chez-soi.", "Groceries, winter, neighbours, and everything that makes a home.", "التسوّق والشتاء والجيران وكل ما يصنع البيت."),
    intro: l("Une fois les papiers réglés, la vie commence vraiment. Apprendre à s’habiller à –20, trouver des produits de chez soi, comprendre l’humour des collègues : c’est là que l’on passe d’arriver à appartenir.", "Once the paperwork is done, life really starts. Learning to dress for –20, finding food from home, getting your colleagues’ humour: that is where arriving turns into belonging.", "بعد إنهاء الأوراق تبدأ الحياة فعلاً. أن تتعلم اللباس في 20 تحت الصفر، وتجد منتجات بلدك، وتفهم مزاح الزملاء: هنا يتحوّل الوصول إلى انتماء."),
    alt: l("Un étal coloré de fruits et légumes dans un marché", "A colourful display of fruit and vegetables in a market", "رفوف ملونة من الخضر والفواكه في سوق"),
    steps: [
      { title: l("S’équiper pour l’hiver", "Get ready for winter", "استعد للشتاء"), text: l("Bottes imperméables, manteau, tuque, gants. Achetez sur place, et regardez les friperies : la qualité y est souvent excellente.", "Waterproof boots, coat, hat, gloves. Buy locally, and check second-hand shops: quality is often excellent.", "حذاء مقاوم للماء ومعطف وقبعة وقفازات. اشترِ من هناك، وجرّب متاجر المستعمل فجودتها غالباً ممتازة.") },
      { title: l("Apprendre à magasiner", "Learn to shop", "تعلّم التسوّق"), text: l("Les prix affichés sont souvent hors taxes. Comparez les circulaires et repérez les épiceries de votre communauté.", "Displayed prices often exclude tax. Compare flyers and find grocery stores from your community.", "الأسعار المعروضة غالباً دون ضرائب. قارن النشرات الأسبوعية وابحث عن متاجر جاليتك.") },
      { title: l("Entrer dans le quartier", "Join the neighbourhood", "اندمج في الحي"), text: l("Bibliothèque, centre communautaire, sport, bénévolat : la plupart des portes sont ouvertes, il suffit de pousser la première.", "Library, community centre, sports, volunteering: most doors are open, you only have to push the first one.", "المكتبة والمركز الاجتماعي والرياضة والتطوع: معظم الأبواب مفتوحة، ويكفي أن تدفع أولها.") },
      { title: l("Prendre soin de votre moral", "Look after your morale", "اعتنِ بمعنوياتك"), text: l("Le mal du pays est normal, surtout en février. Gardez des rituels, sortez à la lumière et demandez de l’aide si cela dure.", "Homesickness is normal, especially in February. Keep rituals, go out in daylight and ask for help if it lasts.", "الحنين إلى الوطن طبيعي، خصوصاً في فبراير. حافظ على عاداتك واخرج إلى الضوء واطلب المساعدة إن طال الأمر.") },
    ],
    faq: [
      { q: l("Existe-t-il de l’aide gratuite ?", "Is there free help?", "هل توجد مساعدة مجانية؟"), a: l("Oui. Des organismes financés par les gouvernements offrent orientation, langue et emploi, selon votre statut. Hors Québec, l’accès est limité dans le temps pour certains résidents permanents depuis avril 2026 : renseignez-vous tôt.", "Yes. Government-funded organizations offer orientation, language and job help, depending on your status. Outside Québec, access has been time-limited for some permanent residents since April 2026, so ask early.", "نعم. تقدّم هيئات ممولة من الحكومة التوجيه واللغة والعمل حسب وضعك. خارج كيبيك أصبح الوصول محدوداً زمنياً لبعض المقيمين الدائمين منذ أبريل 2026، فاستفسر مبكراً.") },
      { q: l("Où trouver des produits halal ?", "Where can I find halal products?", "أين أجد المنتجات الحلال؟"), a: l("Les grandes villes comptent de nombreuses boucheries et épiceries, et plusieurs supermarchés ont un rayon dédié.", "Large cities have many butchers and grocers, and several supermarkets have a dedicated section.", "في المدن الكبرى جزارون ومتاجر كثيرة، ولدى عدة أسواق كبرى قسم مخصص.") },
      { q: l("Comment me faire des amis ?", "How do I make friends?", "كيف أكوّن صداقات؟"), a: l("Choisissez une activité régulière plutôt qu’un événement unique : c’est en revoyant les mêmes personnes que les liens se créent.", "Choose a regular activity rather than a one-off event: seeing the same people again is how bonds form.", "اختر نشاطاً منتظماً بدلاً من حدث واحد: رؤية الأشخاص أنفسهم مراراً هي ما يصنع العلاقات.") },
    ],
    links: ["freeServices", "quebecSettle", "community"], related: ["education", "healthcare", "personal-support"],
  },
  {
    slug: "personal-support", kind: "support", icon: "HandHeart", image: "/images/arrivals.jpg",
    title: l("Accompagnement personnalisé", "Personalized Newcomer Assistance", "مرافقة شخصية"),
    short: l("Une personne qui connaît votre dossier et répond à vos questions.", "Someone who knows your situation and answers your questions.", "شخص يعرف وضعك ويجيب عن أسئلتك."),
    intro: l("C’est le cœur de Canavenir. Vous expliquez votre situation, nous établissons ensemble ce qui compte en premier, puis nous restons joignables pendant que vous avancez. Le contenu et la durée sont définis avec vous.", "This is the heart of Canavenir. You explain your situation, we work out together what matters first, then we stay reachable as you move forward. Scope and duration are agreed with you.", "هذا هو قلب Canavenir. تشرح وضعك، نحدّد معاً ما هو الأهم أولاً، ثم نبقى متاحين وأنت تتقدّم. يُتّفق معك على المحتوى والمدة."),
    alt: l("Un couple de nouveaux arrivants avec leurs valises devant l’aéroport", "A newcomer couple with suitcases outside the airport", "زوجان من الوافدين الجدد مع حقائبهما أمام المطار"),
    steps: [
      { title: l("Vous nous écrivez", "You write to us", "تراسلنا"), text: l("Ville, date, famille, priorités. Joignez votre plan d’arrivée Canavenir si vous l’avez créé.", "City, date, family, priorities. Attach your Canavenir arrival plan if you have made one.", "المدينة والتاريخ والعائلة والأولويات. أرفق خطة وصولك من Canavenir إن أنشأتها.") },
      { title: l("Nous faisons le point", "We take stock", "نقيّم الوضع"), text: l("Une conversation pour séparer l’urgent du reste et repérer ce qui relève d’un professionnel réglementé.", "A conversation to separate the urgent from the rest and spot what belongs with a regulated professional.", "محادثة لفصل العاجل عن غيره ومعرفة ما يعود إلى مختص مرخّص.") },
      { title: l("Vous recevez une proposition", "You receive a proposal", "تستلم اقتراحاً"), text: l("Ce qui est inclus, ce qui ne l’est pas, le tarif et la durée, par écrit, avant de vous engager.", "What is included, what is not, the price and the duration, in writing, before you commit.", "ما هو مشمول وما ليس كذلك والسعر والمدة، كتابةً، قبل أن تلتزم.") },
      { title: l("Nous avançons ensemble", "We move forward together", "نتقدّم معاً"), text: l("Vous cochez les étapes ; nous répondons aux questions qui surgissent en route.", "You tick off the steps; we answer the questions that come up along the way.", "تنجز الخطوات، ونجيب عن الأسئلة التي تظهر في الطريق.") },
    ],
    faq: [
      { q: l("Quand faut-il vous contacter ?", "When should I contact you?", "متى يجب أن أتواصل معكم؟"), a: l("Idéalement un à trois mois avant le départ. Si vous êtes déjà arrivé, écrivez-nous quand même.", "Ideally one to three months before leaving. If you have already arrived, write to us anyway.", "من الأفضل قبل السفر بشهر إلى ثلاثة أشهر. وإن كنت قد وصلت فراسلنا أيضاً.") },
      { q: l("Dans quelles langues ?", "In which languages?", "بأي لغات؟"), a: l("Le site est offert en français, en anglais et en arabe. Indiquez votre langue préférée dans le formulaire.", "The site is available in French, English and Arabic. Tell us your preferred language in the form.", "الموقع متوفر بالفرنسية والإنجليزية والعربية. اذكر لغتك المفضلة في الاستمارة.") },
      { q: l("Pouvez-vous accélérer ma demande de visa ?", "Can you speed up my visa application?", "هل يمكنكم تسريع طلب التأشيرة؟"), a: l("Non, et méfiez-vous de toute personne qui le promet. Nous intervenons sur l’installation, pas sur les décisions d’immigration.", "No, and be wary of anyone who promises that. We help with settling in, not immigration decisions.", "لا، واحذر من أي شخص يعد بذلك. نحن نساعد في الاستقرار لا في قرارات الهجرة.") },
    ],
    links: ["settle", "consultant"], related: ["administration", "housing", "employment"],
  },
];

export const serviceBySlug = new Map(services.map((s) => [s.slug as string, s]));
