"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
export default function DocumentLocale(){const path=usePathname();useEffect(()=>{document.documentElement.lang=path.startsWith("/fr")?"fr-CA":"en";},[path]);return null;}
