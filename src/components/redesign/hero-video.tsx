import {
  COMPATIBILITY,
  CURRENCY,
  INSTALLMENTS,
  ONE_TIME_PAYMENT,
  TRANSFER_PRICE,
  UNIT_PRICE,
} from "@/data/pricing";
import { formatCurrency } from "@/lib/format-currency";

export function HeroVideo() {
  return (
    <section
      style={{
        position: "relative",
        width: "100%",
        height: "100vh",
        minHeight: 640,
        overflow: "hidden",
        background: "#0d1327",
      }}
    >
      <div className="rt-noise" />
      <div className="rt-fullbleed" style={{ position: "absolute", inset: 0 }}>
        <video
          src="/videos/hero-intro-v2.mp4"
          poster="/images/redesign/hero-intro-poster.jpg"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </div>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(18,22,45,0.35) 0%, rgba(18,22,45,0.15) 40%, rgba(18,22,45,0.6) 100%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 2,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          padding: "0 24px",
        }}
      >
        <h1
          style={{
            fontFamily: "var(--font-sans)",
            fontWeight: 700,
            letterSpacing: "-0.02em",
            color: "#fff",
            fontSize: "clamp(32px,5.2vw,68px)",
            lineHeight: 1.08,
            margin: "0 0 20px",
            maxWidth: 920,
            textWrap: "balance",
            animation: "rt-fadeUp 1.1s var(--ease-calm, ease-out) both",
          }}
        >
          Que tu atención vuelva a ser tuya.
        </h1>
        <p
          style={{
            fontFamily: "var(--font-sans)",
            fontWeight: 400,
            color: "rgba(255,255,255,0.86)",
            fontSize: "clamp(15px,1.6vw,20px)",
            lineHeight: 1.6,
            margin: "0 0 32px",
            maxWidth: 520,
            animation: "rt-fadeUp 1.1s var(--ease-calm, ease-out) 0.15s both",
          }}
        >
          Rituo pone una decisión entre vos y las apps que te distraen.
        </p>
        <div
          className="rt-hero-offer"
          style={{ animation: "rt-fadeUp 1.1s var(--ease-calm, ease-out) 0.3s both" }}
        >
          {/* El anuncio promete el precio por transferencia: va grande. */}
          <p className="rt-hero-offer__price">
            <strong>{formatCurrency(TRANSFER_PRICE, CURRENCY)}</strong>
            <span>por transferencia</span>
          </p>
          <p className="rt-hero-offer__alt">
            {formatCurrency(UNIT_PRICE, CURRENCY)} con Mercado Pago · {INSTALLMENTS} cuotas sin
            interés
          </p>
          <ul className="rt-hero-offer__chips">
            <li>Envío gratis</li>
            <li>{ONE_TIME_PAYMENT}</li>
          </ul>
          <div className="rt-hero-offer__actions">
            <a href="#producto" className="rt-btn rt-btn--on-dark">
              Comprar Rituo <span aria-hidden="true">→</span>
            </a>
            <a href="#como-funciona" className="rt-hero-offer__link">
              Cómo funciona
            </a>
          </div>
          <p className="rt-hero-offer__note">{COMPATIBILITY}</p>
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 28,
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 2,
          width: 1,
          height: 44,
          background: "rgba(255,255,255,0.4)",
        }}
      />
    </section>
  );
}
