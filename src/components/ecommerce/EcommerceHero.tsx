import Link from "next/link";
import ParticleBackground from "../ParticleBackground";
import PixelIcons from "../PixelIcons";
import Container from "../Container";
import WhatsAppButton from "./WhatsAppButton";
import { ECOMMERCE_ICON_PHRASES } from "@/data/iconPhrases";
import { HERO } from "@/data/ecommerce";

export default function EcommerceHero() {
  return (
    <section className="relative overflow-hidden bg-white pb-20 pt-[104px] md:pt-[125px]">
      <ParticleBackground />
      <Container className="relative z-10">
        <div className="flex flex-col-reverse gap-10 md:grid md:grid-cols-[1fr_auto] md:items-center md:gap-16">
          <div className="flex min-w-0 flex-col gap-8">
            <p className="font-manrope text-[1.2rem] font-normal text-black md:text-[1.56rem]">
              {HERO.eyebrow}
            </p>

            <h1 className="font-vollkorn text-[3.2rem] font-normal leading-[0.9] tracking-tight text-black -ml-[2px] md:text-[3.6rem] lg:text-[4rem] xl:text-[5rem]">
              <span className="block">{HERO.title}</span>
              <span className="block">
                {HERO.titleEnd} <span className="whitespace-nowrap italic text-[#7246D8]">{HERO.titleAccent}</span>
              </span>
            </h1>

            <p className="font-manrope text-[1rem] font-normal leading-snug text-black md:max-w-[560px] md:text-[1.3rem]">
              {HERO.lead} <strong className="font-bold">{HERO.leadStrong}</strong>
            </p>

            <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
              <WhatsAppButton from="hero">{HERO.cta}</WhatsAppButton>
              <Link
                href="/#proyectos"
                target="_blank"
                rel="noopener noreferrer"
                className="font-manrope text-[1rem] font-semibold text-[#5f5c85] underline decoration-[#b0aaf2] decoration-2 underline-offset-4 hover:text-[#14142b] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-[#8a7de0]"
              >
                {HERO.secondary}<span aria-hidden="true"> ↗</span><span className="sr-only"> (abre en una pestaña nueva)</span>
              </Link>
            </div>
          </div>

          <PixelIcons items={ECOMMERCE_ICON_PHRASES} />
        </div>
      </Container>
    </section>
  );
}
