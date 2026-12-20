"use client";

import { useEffect } from "react";
import clarity from "@microsoft/clarity";

// Clarity solo mide el sitio publicado. Si cambia el dominio, actualizar acá.
const PROD_HOST = "moiraandreoli.vercel.app";
// Abrí el sitio una vez con ?yo=1 en cada navegador tuyo para no contar tus visitas (?yo=0 lo revierte).
const OPT_OUT_KEY = "sin-clarity";

export default function ClarityInit() {
  useEffect(() => {
    if (window.location.hostname !== PROD_HOST) return;

    try {
      const yo = new URLSearchParams(window.location.search).get("yo");
      if (yo === "1") localStorage.setItem(OPT_OUT_KEY, "1");
      if (yo === "0") localStorage.removeItem(OPT_OUT_KEY);
      if (localStorage.getItem(OPT_OUT_KEY) === "1") return;
    } catch {
      // sin localStorage (modo privado estricto): medimos igual
    }

    clarity.init("vz7ul1d4hc");
  }, []);

  return null;
}
