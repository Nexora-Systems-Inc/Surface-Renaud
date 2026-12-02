import type { MetadataRoute } from "next";
export default function sitemap():MetadataRoute.Sitemap {
 const base="https://surfacerenaud.ca";
 return ["","/services","/gallery"].flatMap(path=>(["en","fr"] as const).map(locale=>({url:`${base}/${locale}${path}`,alternates:{languages:{"en":`${base}/en${path}`,"fr-CA":`${base}/fr${path}`}}})));
}
