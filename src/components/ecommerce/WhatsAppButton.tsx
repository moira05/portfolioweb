"use client";

import clarity from "@microsoft/clarity";
import { WHATSAPP_URL } from "@/data/ecommerce";

interface Props {
  children: React.ReactNode;
  /** Dónde está el botón, para medir clics en Clarity. */
  from: string;
  variant?: "dark" | "light";
}

export default function WhatsAppButton({ children, from, variant = "dark" }: Props) {
  const colors =
    variant === "dark"
      ? "bg-[#14142b] text-white shadow-[3px_3px_0_#8a7de0]"
      : "bg-white text-[#14142b] shadow-[3px_3px_0_#8a7de0]";

  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => {
        try { clarity.event(`whatsapp_${from}`); } catch {}
      }}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 font-manrope text-[1rem] font-bold transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-[#8a7de0] motion-reduce:transition-none motion-reduce:hover:translate-y-0 md:text-[1.1rem] ${colors}`}
    >
      {children}
      <span aria-hidden="true">→</span>
      <span className="sr-only">(abre WhatsApp)</span>
    </a>
  );
}
