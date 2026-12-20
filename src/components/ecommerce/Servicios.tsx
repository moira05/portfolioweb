import Container from "../Container";
import SectionTitle from "../SectionTitle";
import { SERVICIOS } from "@/data/ecommerce";

export default function Servicios() {
  return (
    <section id="servicios" className="bg-white py-20 md:py-24">
      <Container>
        <SectionTitle eyebrow={SERVICIOS.eyebrow} accent={SERVICIOS.accent}>
          {SERVICIOS.title}
        </SectionTitle>

        <div className="grid gap-5 md:grid-cols-3">
          {SERVICIOS.items.map((s, i) => (
            <article
              key={s.name}
              className="flex flex-col gap-4 rounded-[20px] border border-[#DBDDE0] bg-white px-7 py-8 md:px-8"
            >
              <span className="font-space-mono text-[13px] text-[#5f5c85]">0{i + 1}</span>
              <h3 className="font-manrope text-[clamp(22px,2.3vw,28px)] font-bold leading-[1.15] tracking-[-0.01em] text-[#14142b]">
                {s.name}
              </h3>
              <p className="font-vollkorn text-[1.2rem] italic text-[#7246D8]">{s.tagline}</p>
              <ul className="mt-1 flex flex-col gap-2">
                {s.bullets.map((b) => (
                  <li
                    key={b}
                    className="relative pl-5 font-manrope text-[0.95rem] leading-relaxed text-[#2d2d2d] before:absolute before:left-0 before:top-[0.65em] before:h-2 before:w-2 before:rounded-full before:bg-[#b0aaf2] before:content-['']"
                  >
                    {b}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
