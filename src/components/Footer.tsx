import Container from "./Container";

export default function Footer() {
  return (
    <footer id="contacto" className="bg-white pb-10">
      <Container className="border-t border-[#4b5563]/20 pt-6">
        <div className="flex items-center justify-between">
          <p className="font-manrope text-[0.85rem] text-[#4b5563]">
            Hecho con ♥ y con AI
          </p>
          <p className="font-manrope text-[0.85rem] text-[#4b5563]">
            © 2026
          </p>
        </div>
        <p className="mt-3 font-manrope text-[0.75rem] text-[#4b5563]">
          Uso Microsoft Clarity y cookies para entender cómo se navega este sitio. Más info en la{" "}
          <a
            href="https://privacy.microsoft.com/es-es/privacystatement"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:text-[#14142b]"
          >
            declaración de privacidad de Microsoft
          </a>
          .
        </p>
      </Container>
    </footer>
  );
}
