import GalleryPage from "../../gallery/page";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
export async function generateMetadata({params}:{params:Promise<{locale:string}>}):Promise<Metadata>{
 const {locale}=await params;
 return {title:locale==="fr"?"Galerie | Surface Renaud Inc":"Gallery | Surface Renaud Inc",description:locale==="fr"?"Découvrez nos réalisations en céramique, douches sur mesure et revêtements architecturaux.":"Browse our tile installations, custom showers and architectural surface projects.",alternates:{canonical:`/${locale}/gallery`,languages:{"en":"/en/gallery","fr-CA":"/fr/gallery"}}};
}
export default async function Page({params}:{params:Promise<{locale:string}>}) {const {locale}=await params; if(!["en","fr"].includes(locale)) notFound(); return <GalleryPage locale={locale as "en"|"fr"}/>;}
