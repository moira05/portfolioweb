import type { Metadata } from "next";
import EcommerceHero from "@/components/ecommerce/EcommerceHero";
import Problemas from "@/components/ecommerce/Problemas";
import Servicios from "@/components/ecommerce/Servicios";
import IABanda from "@/components/ecommerce/IABanda";
import Metodologia from "@/components/ecommerce/Metodologia";
import SobreMi from "@/components/ecommerce/SobreMi";
import ContactoEcommerce from "@/components/ecommerce/ContactoEcommerce";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Tu tienda online puede vender mejor · Moira Andreoli",
  description:
    "Diagnóstico y mejoras para tiendas online en Tiendanube: dónde se traba la compra y qué cambiar para que comprar sea más fácil.",
};

export default function EcommercePage() {
  return (
    <main>
      <EcommerceHero />
      <Problemas />
      <Servicios />
      <IABanda />
      <Metodologia />
      <SobreMi />
      <ContactoEcommerce />
      <Footer />
    </main>
  );
}
