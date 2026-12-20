import Container from "../Container";
import WhatsAppButton from "./WhatsAppButton";
import { CONTACTO } from "@/data/ecommerce";

export default function ContactoEcommerce() {
  return (
    <section id="contacto-ecommerce" className="bg-white pb-20 md:pb-24">
      <Container>
        <div className="flex flex-col items-start gap-6 rounded-[20px] bg-[#14142b] px-8 py-12 md:px-14 md:py-16">
          <h2 className="max-w-[18ch] font-manrope text-[clamp(30px,4.6vw,56px)] font-bold leading-[1.05] tracking-[-0.03em] text-white">
            {CONTACTO.title}
          </h2>
          <p className="max-w-[560px] font-manrope text-[1rem] leading-relaxed text-white/80 md:text-[1.2rem]">
            {CONTACTO.text}
          </p>
          <WhatsAppButton from="cierre" variant="light">{CONTACTO.cta}</WhatsAppButton>
        </div>
      </Container>
    </section>
  );
}
