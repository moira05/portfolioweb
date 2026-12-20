import Link from "next/link";
import Container from "../Container";
import SectionTitle from "../SectionTitle";
import { SOBRE_MI } from "@/data/ecommerce";

export default function SobreMi() {
  return (
    <section id="sobre-mi" className="bg-white py-20 md:py-24">
      <Container>
        <SectionTitle eyebrow={SOBRE_MI.eyebrow} accent={SOBRE_MI.accent}>
          {SOBRE_MI.title}
        </SectionTitle>

        <div className="flex max-w-[760px] flex-col gap-5">
          {SOBRE_MI.text.map((t) => (
            <p key={t} className="font-manrope text-[1rem] leading-relaxed text-[#2d2d2d] md:text-[1.25rem]">
              {t}
            </p>
          ))}
          <Link
            href="/#proyectos"
                target="_blank"
                rel="noopener noreferrer"
            className="mt-2 w-fit font-manrope text-[1rem] font-semibold text-[#14142b] underline decoration-[#b0aaf2] decoration-2 underline-offset-4 hover:opacity-70 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-[#8a7de0]"
          >
            {SOBRE_MI.link} <span aria-hidden="true">↗</span><span className="sr-only"> (abre en una pestaña nueva)</span>
          </Link>
        </div>
      </Container>
    </section>
  );
}
