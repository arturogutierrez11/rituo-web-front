import Image from "next/image";

import {
  COMPATIBILITY,
  CURRENCY,
  INSTALLMENTS,
  LIST_PRICE,
  ONE_TIME_PAYMENT,
  ONE_TIME_PAYMENT_DETAIL,
  RETURNS_POLICY,
  SHIPPING_TIME,
  TRANSFER_DISCOUNT_PERCENT,
  TRANSFER_PRICE,
  UNIT_PRICE,
} from "@/data/pricing";
import { formatCurrency } from "@/lib/format-currency";

import { BuyButton } from "./buy-button";

const TILES = [
  { id: "product-card", src: "/images/redesign/product-card.jpg", alt: "Tarjeta Rituo sola" },
  { id: "product-packaging", src: "/images/redesign/product-packaging.jpg", alt: "Packaging Rituo" },
  { id: "product-phone", src: "/images/redesign/product-phone.png", alt: "Teléfono junto a la tarjeta" },
];

const FEATURES = [
  "Tarjeta Rituo NFC + la app para iPhone",
  `Envío gratis · llega en ${SHIPPING_TIME}`,
  RETURNS_POLICY,
  COMPATIBILITY,
];

/** Las preguntas más abiertas en la home (Clarity, 7 días al 6/12/2026), con las respuestas del FAQ. */
const QUICK_ANSWERS = [
  {
    q: "¿Para qué sirve la tarjeta?",
    a: "No la necesitás para bloquear: la acercás solo si querés desbloquear tus apps antes de tiempo.",
  },
  {
    q: "¿Modo o Ritual?",
    a: "Un Modo lo activás en el momento. Un Ritual se repite solo, en los días y horarios que elijas.",
  },
  {
    q: "¿Y si pierdo la tarjeta?",
    a: "Tenés una Salida de emergencia para recuperar tus apps y vincular una tarjeta nueva.",
  },
  {
    q: "¿Con qué teléfonos funciona?",
    a: "Con iPhone. La versión para Android llega en diciembre.",
  },
];

export function Producto() {
  return (
    <section
      id="producto"
      className="rt-section-pad"
      style={{ width: "100%", background: "var(--paper,#fff)", padding: "140px 32px 60px" }}
    >
      <div style={{ maxWidth: 1180, margin: "0 auto" }}>
        <h2
          style={{
            fontFamily: "var(--font-sans)",
            fontWeight: 700,
            letterSpacing: "-0.02em",
            color: "var(--text-strong,#212749)",
            fontSize: "clamp(32px,4vw,52px)",
            lineHeight: 1.12,
            margin: "0 0 64px",
            textAlign: "center",
          }}
        >
          Parece una tarjeta.
          <br />
          Es un ritual.
        </h2>

        <div
          className="rt-grid-3 rt-product-grid"
          style={{ display: "grid", gridTemplateColumns: "repeat(3,minmax(0,1fr))", gap: 24, marginBottom: 72 }}
        >
          {TILES.map((tile) => (
            <div
              key={tile.id}
              className="rt-product-tile"
              style={{ position: "relative", width: "100%", height: 320, borderRadius: 20, overflow: "hidden" }}
            >
              {/* Eager: el anuncio aterriza directo en #producto y las fotos tienen que estar. */}
              <Image
                src={tile.src}
                alt={tile.alt}
                fill
                loading="eager"
                sizes="(max-width: 860px) 100vw, 33vw"
                style={{ objectFit: "cover" }}
              />
            </div>
          ))}
        </div>

        <div className="rt-offer">
          <div className="rt-offer__price">
            <strong>{formatCurrency(UNIT_PRICE, CURRENCY)}</strong>
            <s>{formatCurrency(LIST_PRICE, CURRENCY)}</s>
          </div>
          <p className="rt-offer__tag">EARLY BIRD</p>

          <p className="rt-offer__transfer">
            <strong>{formatCurrency(TRANSFER_PRICE, CURRENCY)}</strong> pagando por
            transferencia ({TRANSFER_DISCOUNT_PERCENT}% OFF)
          </p>
          <p className="rt-offer__installments">
            o {INSTALLMENTS} cuotas sin interés con Mercado Pago
          </p>

          <p className="rt-offer__lifetime">
            <strong>{ONE_TIME_PAYMENT}.</strong> {ONE_TIME_PAYMENT_DETAIL}
          </p>

          <BuyButton>Comprar Rituo</BuyButton>

          <ul className="rt-offer__features">
            {FEATURES.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>

          <dl className="rt-offer__faq">
            {QUICK_ANSWERS.map((item) => (
              <div key={item.q}>
                <dt>{item.q}</dt>
                <dd>{item.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
