import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import { NotFoundView } from "@/components/NotFoundView";
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" });
export const metadata: Metadata = { title: "Page introuvable | Canavenir", robots: { index: false } };
export default function GlobalNotFound() { return <html lang="fr-CA" className={manrope.variable}><body><NotFoundView /></body></html>; }
