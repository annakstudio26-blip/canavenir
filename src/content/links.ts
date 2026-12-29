import { l, type L } from "@/lib/i18n";

/** Official sources, reused across services, guide, planner and articles. `en: true` = page only linked in English. */
export type OfficialLink = { label: L; href: string | L; en?: boolean };

const ca = "https://www.canada.ca/en/";
export const links = {
  settle: { label: l("S’établir au Canada, IRCC", "Settling in Canada, IRCC", "الاستقرار في كندا، IRCC"), href: ca + "immigration-refugees-citizenship/services/settle-canada.html", en: true },
  freeServices: { label: l("Services gratuits aux nouveaux arrivants (hors Québec)", "Free newcomer services (outside Québec)", "خدمات مجانية للوافدين الجدد (خارج كيبيك)"), href: "https://ircc.canada.ca/english/newcomers/services/index.asp", en: true },
  quebecSettle: { label: l("S’installer et s’intégrer au Québec", "Settle and integrate in Québec", "الاستقرار والاندماج في كيبيك"), href: "https://www.quebec.ca/en/immigration/settle-and-integrate-in-quebec", en: true },
  sin: { label: l("Numéro d’assurance sociale (NAS)", "Social Insurance Number (SIN)", "رقم التأمين الاجتماعي (NAS)"), href: l("https://www.canada.ca/fr/emploi-developpement-social/services/numero-assurance-sociale.html", ca + "employment-social-development/services/sin.html", ca + "employment-social-development/services/sin.html") },
  bank: { label: l("Ouvrir un compte bancaire, ACFC", "Opening a bank account, FCAC", "فتح حساب بنكي، ACFC"), href: ca + "financial-consumer-agency/services/banking/opening-bank-account.html", en: true },
  healthCards: { label: l("Cartes d’assurance maladie par province", "Health cards by province", "بطاقات التأمين الصحي حسب المقاطعة"), href: ca + "health-canada/services/health-cards.html", en: true },
  ramq: { label: l("RAMQ : conditions d’admissibilité", "RAMQ: eligibility conditions", "RAMQ: شروط الأهلية"), href: "https://www.ramq.gouv.qc.ca/en/citizens/health-insurance/know-eligibility-conditions", en: true },
  jobBank: { label: l("Guichet-Emplois pour nouveaux arrivants", "Job Bank for newcomers", "بنك الوظائف للوافدين الجدد"), href: "https://www.jobbank.gc.ca/findajob/newcomers", en: true },
  preArrival: { label: l("Services avant l’arrivée : se préparer à travailler", "Pre-arrival services: prepare to work", "خدمات ما قبل الوصول: الاستعداد للعمل"), href: ca + "immigration-refugees-citizenship/services/settle-canada/pre-arrival-services/prepare-work.html", en: true },
  phonePlans: { label: l("Comparer les forfaits mobiles et Internet", "Compare mobile and Internet plans", "قارن باقات الهاتف والإنترنت"), href: "https://ised-isde.canada.ca/site/ised/en/programs-and-initiatives/more-affordable-telecom-services/compare-mobile-phone-and-internet-plans", en: true },
  phoneRights: { label: l("Vos droits en téléphonie mobile, CRTC", "Your cell phone rights, CRTC", "حقوقك في خدمات الهاتف، CRTC"), href: "https://crtc.gc.ca/eng/phone/mobile/clients.htm", en: true },
  driving: { label: l("Conduire au Canada", "Driving in Canada", "القيادة في كندا"), href: ca + "immigration-refugees-citizenship/services/settle-canada/driving.html", en: true },
  taxes: { label: l("Nouveaux arrivants et l’ARC", "Newcomers and the CRA", "الوافدون الجدد ووكالة الضرائب"), href: ca + "revenue-agency/services/tax/international-non-residents/individuals-leaving-entering-canada-non-residents/newcomers-canada-immigrants.html", en: true },
  language: { label: l("Cours de langue financés par le gouvernement", "Language classes funded by the government", "دروس لغة ممولة من الحكومة"), href: ca + "immigration-refugees-citizenship/services/settle-canada/language-skills/classes.html", en: true },
  youth: { label: l("Services aux jeunes nouveaux arrivants", "Services for newcomer youth", "خدمات للشباب الوافدين"), href: ca + "immigration-refugees-citizenship/services/settle-canada/youth-services.html", en: true },
  community: { label: l("Créer des liens avec votre collectivité", "Newcomer services campaign", "التواصل مع مجتمعك المحلي"), href: l("https://www.canada.ca/fr/immigration-refugies-citoyennete/services/setablir-canada/liens-communautaires.html", ca + "immigration-refugees-citizenship/campaigns/newcomers.html", ca + "immigration-refugees-citizenship/campaigns/newcomers.html") },
  consultant: { label: l("Trouver un consultant autorisé, CCIC", "Find a licensed consultant, CICC", "ابحث عن مستشار مرخّص، CICC"), href: "https://college-ic.ca/protecting-the-public/find-an-immigration-consultant", en: true },
  unauthorized: { label: l("Reconnaître une pratique non autorisée", "Recognize unauthorized practice", "التعرّف على الممارسة غير المرخّصة"), href: "https://college-ic.ca/protecting-the-public/unauthorized-practice", en: true },
} satisfies Record<string, OfficialLink>;
export type LinkId = keyof typeof links;
