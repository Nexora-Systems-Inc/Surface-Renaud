"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
export default function LanguageSwitcher() {
  const pathname = usePathname();
  const locale = pathname.startsWith("/fr") ? "fr" : "en";
  const rest = pathname.replace(/^\/(en|fr)(?=\/|$)/, "") || "";
  return (
    <div className="flex items-center gap-2 text-xs font-sans-body tracking-widest" aria-label="Language / Langue">
      <Link href={`/en${rest}`} hrefLang="en" aria-current={locale === "en" ? "page" : undefined} className={locale === "en" ? "text-[#B8975A] font-semibold" : "text-white/70 hover:text-white"}>EN</Link>
      <span className="text-white/30">|</span>
      <Link href={`/fr${rest}`} hrefLang="fr-CA" aria-current={locale === "fr" ? "page" : undefined} className={locale === "fr" ? "text-[#B8975A] font-semibold" : "text-white/70 hover:text-white"}>FR</Link>
    </div>
  );
}
