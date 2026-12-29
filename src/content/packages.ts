import { l, type L } from "@/lib/i18n";

/** Set `price` to e.g. l("499 $ CA", "CA$499", "499 دولار كندي") once the business confirms it. */
export type Package = { id: "essential" | "complete" | "premium"; name: L; forWho: L; price: L | null; highlights: L[]; featured?: boolean };

export const packages: Package[] = [
  { id: "essential", price: null, name: l("Arrivée essentielle", "Essential Arrival", "الوصول الأساسي"),
    forWho: l("Vous êtes autonome et voulez partir avec les bons repères.", "You are independent and want the right bearings before you go.", "أنت مستقل وتريد الانطلاق بمعالم واضحة."),
    highlights: [l("Votre plan d’arrivée relu avec l’équipe", "Your arrival plan reviewed with the team", "مراجعة خطة وصولك مع الفريق"), l("Liste de documents et de démarches", "Document and task checklist", "قائمة الوثائق والإجراءات"), l("Réponses à vos questions avant le départ", "Answers to your questions before you leave", "إجابات عن أسئلتك قبل السفر")] },
  { id: "complete", price: null, featured: true, name: l("Installation complète", "Complete Settlement", "الاستقرار الكامل"),
    forWho: l("Vous voulez être suivi jusqu’à la fin du premier mois.", "You want support through the end of your first month.", "تريد المتابعة حتى نهاية الشهر الأول."),
    highlights: [l("Tout ce que contient l’Arrivée essentielle", "Everything in Essential Arrival", "كل ما في باقة الوصول الأساسي"), l("Repères pour la recherche de logement et la banque", "Guidance for housing search and banking", "توجيه للبحث عن سكن وللبنك"), l("Points réguliers pendant le premier mois", "Regular check-ins during the first month", "متابعة منتظمة خلال الشهر الأول")] },
  { id: "premium", price: null, name: l("Accompagnement premium personnalisé", "Premium Personalized Support", "مرافقة مميزة شخصية"),
    forWho: l("Votre situation est particulière, ou vous arrivez en famille.", "Your situation is particular, or you are arriving as a family.", "وضعك خاص، أو تصل مع عائلتك."),
    highlights: [l("Tout ce que contient l’Installation complète", "Everything in Complete Settlement", "كل ما في باقة الاستقرار الكامل"), l("Une personne-ressource attitrée", "A dedicated contact person", "شخص مخصص للتواصل"), l("Un contenu et une durée établis avec vous", "Scope and duration set with you", "محتوى ومدة يُحددان معك")] },
];

type Cell = "yes" | "no" | "request";
export const comparison: { label: L; cells: [Cell, Cell, Cell] }[] = [
  { label: l("Plan d’arrivée relu avec l’équipe", "Arrival plan reviewed with the team", "مراجعة خطة الوصول مع الفريق"), cells: ["yes", "yes", "yes"] },
  { label: l("Liste de documents et de démarches", "Document and task checklist", "قائمة الوثائق والإجراءات"), cells: ["yes", "yes", "yes"] },
  { label: l("Repères pour le logement", "Housing guidance", "توجيه للسكن"), cells: ["request", "yes", "yes"] },
  { label: l("Repères bancaires et téléphoniques", "Banking and phone guidance", "توجيه للبنك والهاتف"), cells: ["request", "yes", "yes"] },
  { label: l("Suivi pendant le premier mois", "Follow-up during the first month", "متابعة خلال الشهر الأول"), cells: ["no", "yes", "yes"] },
  { label: l("École et démarches familiales", "School and family procedures", "المدرسة وإجراءات العائلة"), cells: ["no", "request", "yes"] },
  { label: l("Accueil à l’aéroport", "Airport pickup", "الاستقبال في المطار"), cells: ["request", "request", "request"] },
  { label: l("Personne-ressource attitrée", "Dedicated contact person", "شخص مخصص للتواصل"), cells: ["no", "no", "yes"] },
  { label: l("Conseil ou représentation en immigration", "Immigration advice or representation", "استشارة أو تمثيل في الهجرة"), cells: ["no", "no", "no"] },
];
