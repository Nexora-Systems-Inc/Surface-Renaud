import ServicesPage from "../../services/page";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
export async function generateMetadata({params}:{params:Promise<{locale:string}>}):Promise<Metadata>{
 const {locale}=await params;
 return {title:locale==="fr"?"Services | Surface Renaud Inc":"Services | Surface Renaud Inc",description:locale==="fr"?"Douches sur mesure, planchers chauffants et revêtements architecturaux au Québec.":"Custom showers, heated floors and architectural coatings in Quebec.",alternates:{canonical:`/${locale}/services`,languages:{"en":"/en/services","fr-CA":"/fr/services"}}};
}
export default async function Page({params}:{params:Promise<{locale:string}>}) { const {locale}=await params; if(!["en","fr"].includes(locale)) notFound(); return <ServicesPage locale={locale as "en"|"fr"}/>; }
