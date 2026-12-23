import Container from "../Container";
import PixelIcons from "../PixelIcons";
import WhatsAppButton from "./WhatsAppButton";
import { ECOMMERCE_CIERRE_ICON } from "@/data/iconPhrases";
import { CONTACTO } from "@/data/ecommerce";

export default function ContactoEcommerce() {
  return (
    <section id="contacto-ecommerce" className="bg-white pb-24 pt-8 md:pb-32 md:pt-12">
      <Container>
        <div className="flex flex-col-reverse items-start gap-8 md:flex-row md:items-center md:gap-16 lg:gap-28">
          <div className="flex min-w-0 flex-col items-start gap-7">
            <h2 className="-ml-[2px] font-vollkorn text-[3rem] font-normal leading-[0.95] tracking-tight text-black md:text-[3.6rem] lg:text-[4.4rem]">
              {CONTACTO.title}{" "}
              <span className="italic text-[#7246D8] md:block">{CONTACTO.titleAccent}</span>
            </h2>
            <p className="max-w-[520px] font-manrope text-[1rem] leading-relaxed text-[#2d2d2d] md:text-[1.25rem]">
              {CONTACTO.text}
            </p>
            <WhatsAppButton from="cierre">{CONTACTO.cta}</WhatsAppButton>
          </div>
          <PixelIcons items={ECOMMERCE_CIERRE_ICON} />
        </div>
      </Container>
    </section>
  );
}
