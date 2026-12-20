import Container from "../Container";
import WhatsAppButton from "./WhatsAppButton";
import { IA } from "@/data/ecommerce";

export default function IABanda() {
  return (
    <section id="ia" className="bg-white pb-20 md:pb-24">
      <Container>
        <div className="grid gap-10 rounded-[20px] bg-[#14142b] px-8 py-12 md:grid-cols-[1.1fr_1fr] md:items-center md:gap-14 md:px-14 md:py-16">
          <div className="flex flex-col items-start gap-5">
            <p className="font-manrope text-[18px] text-[#b0aaf2]">{IA.eyebrow}</p>
            <h2 className="max-w-[18ch] font-manrope text-[clamp(28px,3.6vw,44px)] font-bold leading-[1.05] tracking-[-0.03em] text-white">
              {IA.title}
            </h2>
            <p className="max-w-[520px] font-manrope text-[1rem] leading-relaxed text-white/80 md:text-[1.15rem]">
              {IA.text}
            </p>
            <WhatsAppButton from="ia" variant="light">{IA.cta}</WhatsAppButton>
          </div>

          <ul className="flex flex-col gap-3">
            {IA.items.map((it) => (
              <li
                key={it.antes}
                className="flex flex-col gap-1 rounded-[16px] border border-white/15 bg-white/5 px-6 py-5 font-manrope"
              >
                <span className="text-[0.95rem] text-white/60">
                  <span className="sr-only">Hoy: </span>{it.antes}
                </span>
                <span className="text-[1rem] font-semibold leading-snug text-white md:text-[1.1rem]">
                  <span aria-hidden="true" className="text-[#b0aaf2]">→ </span>
                  <span className="sr-only">Con IA: </span>{it.despues}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
