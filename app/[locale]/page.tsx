import Home from "../page";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
export function generateStaticParams() { return [{locale:"en"},{locale:"fr"}]; }
export async function generateMetadata({params}:{params:Promise<{locale:string}>}):Promise<Metadata> {
 const {locale}=await params;
 if(!["en","fr"].includes(locale)) return {};
 return {
 title:locale==="fr"?"Surface Renaud Inc | Installation de céramique et revêtements":"Surface Renaud Inc | Premium Tile Installation & Architectural Surfaces",
 description:locale==="fr"?"Installation de céramique, douches sur mesure, planchers chauffants et revêtements architecturaux à Brownsburg-Chatham, Québec.":"Premium tile installation, custom showers, heated floors and architectural coatings in Brownsburg-Chatham, Quebec.",
 alternates:{canonical:`/${locale}`,languages:{"en":"/en","fr-CA":"/fr"}}
 };
}
export default async function LocalizedHome({params}:{params:Promise<{locale:string}>}) {
 const {locale}=await params; if(!["en","fr"].includes(locale)) notFound();
 return <Home />;
}
