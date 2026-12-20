import Container from "../Container";
import SectionTitle from "../SectionTitle";
import { PROBLEMAS } from "@/data/ecommerce";

export default function Problemas() {
  return (
    <section id="problemas" className="bg-[#eeedf5] py-20 md:py-24">
      <Container>
        <SectionTitle eyebrow={PROBLEMAS.eyebrow} accent={PROBLEMAS.accent}>
          {PROBLEMAS.title}
        </SectionTitle>

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 md:gap-5">
          {PROBLEMAS.items.map((item) => (
            <li
              key={item}
              className="rounded-[20px] border border-[#DBDDE0] bg-white px-7 py-6 font-manrope text-[1.05rem] font-semibold leading-snug text-[#14142b] md:text-[1.15rem]"
            >
              <span aria-hidden="true" className="mb-2 block font-vollkorn text-[2rem] leading-none text-[#b0aaf2]">“</span>
              {item}
            </li>
          ))}
          <li className="rounded-[20px] bg-[#14142b] px-7 py-6 font-manrope text-[1.05rem] font-semibold leading-snug text-white sm:col-span-2 lg:col-span-3 md:text-[1.25rem]">
            <span aria-hidden="true" className="mb-2 block font-vollkorn text-[2rem] leading-none text-[#8a7de0]">“</span>
            {PROBLEMAS.highlight}
            <span className="mt-2 block font-normal text-white/70">También es un buen punto de partida.</span>
          </li>
        </ul>
      </Container>
    </section>
  );
}
