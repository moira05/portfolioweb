import Container from "../Container";
import SectionTitle from "../SectionTitle";
import { METODOLOGIA } from "@/data/ecommerce";

export default function Metodologia() {
  return (
    <section id="metodologia" className="bg-[#eeedf5] py-20 md:py-24">
      <Container>
        <SectionTitle eyebrow={METODOLOGIA.eyebrow} accent={METODOLOGIA.accent}>
          {METODOLOGIA.title}
        </SectionTitle>

        <p className="mb-10 max-w-[680px] font-manrope text-[1rem] leading-relaxed text-[#2d2d2d] md:text-[1.25rem]">
          {METODOLOGIA.intro}
        </p>

        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {METODOLOGIA.steps.map((s, i) => (
            <li key={s.name} className="flex flex-col gap-3 rounded-[20px] border border-[#DBDDE0] bg-white px-7 py-7">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-[#14142b] font-space-mono text-[14px] font-bold text-white">
                {i + 1}
              </span>
              <h3 className="font-manrope text-[1.35rem] font-bold text-[#14142b]">{s.name}</h3>
              <p className="font-manrope text-[0.95rem] leading-relaxed text-[#2d2d2d]">{s.text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
