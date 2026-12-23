import type { GridKey } from "./pixelGrids";

export interface IconPhrase {
  key: GridKey;
  label: string;   // accessible name
  phrase: string;  // bubble text
}

export const ICON_PHRASES: IconPhrase[] = [
  { key: "robot",     label: "Robot",               phrase: "¡Hola! Que tengas un lindo día" },
  { key: "jerarquia", label: "Árbol de jerarquía",  phrase: "Todo se ordena, de a un paso" },
  { key: "conejo",    label: "Conejo en galera",    phrase: "Hoy puede pasar algo lindo" },
  { key: "estrella",  label: "Estrella",            phrase: "Hoy brillás vos" },
  { key: "helado",    label: "Helado con cara",     phrase: "Te merecés un heladito" },
  { key: "meta",      label: "Montaña con bandera", phrase: "Un paso más y llegás" },
];

// Landing /ecommerce
export const ECOMMERCE_ICON_PHRASES: IconPhrase[] = [
  { key: "carrito", label: "Carrito de compras",  phrase: "¿Lo llevás?" },
  { key: "bolsa",   label: "Bolsa de compras",    phrase: "Esto ya es tuyo" },
  { key: "caja",    label: "Caja de envío",       phrase: "Sale hoy, llega pronto" },
  { key: "tarjeta", label: "Tarjeta de pago",     phrase: "Pagar tiene que ser fácil" },
  { key: "local",   label: "Local",               phrase: "Abierto las 24 horas" },
  { key: "corazon", label: "Corazón",             phrase: "Guardado en favoritos" },
];

// Cierre de /ecommerce
export const ECOMMERCE_CIERRE_ICON: IconPhrase[] = [
  { key: "chat", label: "Globo de chat", phrase: "Contame, te leo" },
];
