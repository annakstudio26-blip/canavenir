"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { hasLocale } from "@/lib/i18n";

const copy = {
  fr: ["Cette page n’existe pas", "Le lien est peut-être ancien. Reprenez depuis l’accueil ou ouvrez le guide d’arrivée.", "Retour à l’accueil", "Guide d’arrivée"],
  en: ["This page does not exist", "The link may be old. Start again from the home page or open the arrival guide.", "Back to home", "Arrival guide"],
  ar: ["هذه الصفحة غير موجودة", "قد يكون الرابط قديماً. عد إلى الصفحة الرئيسية أو افتح دليل الوصول.", "العودة إلى الرئيسية", "دليل الوصول"],
};
export function NotFoundView() {
  const seg = usePathname().split("/")[1] ?? "";
  const lang = hasLocale(seg) ? seg : "fr";
  const [title, text, home, guide] = copy[lang];
  return (
    <section className="wrap grid min-h-svh content-center py-32">
      <h1 className="display max-w-[14ch] font-semibold">{title}</h1><p className="lead mt-6 max-w-[48ch] text-soft">{text}</p>
      <div className="mt-9 flex flex-wrap gap-3"><Link href={`/${lang}`} className="btn">{home}</Link><Link href={`/${lang}/guide`} className="btn btn-line">{guide}</Link></div>
    </section>
  );
}
