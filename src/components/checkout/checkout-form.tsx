"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";

import { formatCurrency } from "@/lib/format-currency";
import { CopyButton } from "@/components/ui/copy-button";
import {
  comboDiscountFor,
  comboDiscountRate,
  transferDiscountFor,
} from "@/lib/payment";
import { shippingPrices } from "@/lib/shipping";
import {
  INSTALLMENTS,
  RETURNS_POLICY,
  SHIPPING_TIME,
  TRANSFER_DISCOUNT_PERCENT,
} from "@/data/pricing";
import type { PaymentMethod, ShippingMethod } from "@/types/checkout";
import type { BankTransferDetails } from "@/types/order";
import type { Product } from "@/types/product";

interface CheckoutFormProps {
  product: Product;
  initialQuantity?: number;
}

function readCookie(name: string): string | null {
  const match = document.cookie.match(
    new RegExp(`(?:^|; )${name}=([^;]*)`),
  );
  return match ? decodeURIComponent(match[1]) : null;
}

/** Si Meta no seteó _fbc pero la URL trae fbclid (llegada desde un anuncio), lo armamos a mano. */
function readOrBuildFbc(): string | null {
  const existing = readCookie("_fbc");
  if (existing) return existing;

  const fbclid = new URLSearchParams(window.location.search).get("fbclid");
  return fbclid ? `fb.1.${Date.now()}.${fbclid}` : null;
}

export function CheckoutForm({
  product,
  initialQuantity = 1,
}: CheckoutFormProps) {
  const [quantity, setQuantity] = useState(initialQuantity);
  // Hay un solo método (estándar, gratis): no se le pregunta a la persona.
  const shipping: ShippingMethod = "standard";
  const [showNotes, setShowNotes] = useState(false);
  const [paymentMethod, setPaymentMethod] =
    useState<PaymentMethod>("mercadopago");
  const [useShippingAsBilling, setUseShippingAsBilling] = useState(true);
  const [isBusinessPurchase, setIsBusinessPurchase] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  // Non-null while showing the "transfer now" step; the order doesn't exist
  // yet — it's created when the customer says they already transferred.
  const [transferDetails, setTransferDetails] =
    useState<BankTransferDetails | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [idempotencyKey, setIdempotencyKey] = useState(() =>
    crypto.randomUUID(),
  );

  const subtotal = product.price * quantity;
  const shippingPrice = shippingPrices[shipping];
  const comboDiscount = comboDiscountFor(subtotal, quantity);
  const transferDiscount = transferDiscountFor(paymentMethod, subtotal);
  const total = useMemo(
    () => subtotal - comboDiscount - transferDiscount + shippingPrice,
    [comboDiscount, shippingPrice, subtotal, transferDiscount],
  );
  // Precio de cada medio de pago, para mostrarlo en la opción antes de elegirla.
  const mercadoPagoTotal = subtotal - comboDiscount + shippingPrice;
  const transferTotal =
    mercadoPagoTotal - transferDiscountFor("bank_transfer", subtotal);

  useEffect(() => {
    window.fbq?.("track", "ViewContent", {
      content_ids: [product.sku],
      content_type: "product",
      content_name: product.name,
      value: product.price,
      currency: product.currency,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);

    if (paymentMethod === "bank_transfer") {
      await showTransferInstructions();
      return;
    }

    await submitOrder(event.currentTarget);
  }

  async function showTransferInstructions() {
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/checkout/bank-transfer-details", {
        cache: "no-store",
      });
      const data = (await response.json().catch(() => ({}))) as
        | BankTransferDetails
        | { message?: string };

      if (!response.ok) {
        setErrorMessage(
          "message" in data && data.message
            ? data.message
            : "El pago por transferencia no está disponible por el momento.",
        );
        return;
      }

      setTransferDetails(data as BankTransferDetails);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setErrorMessage(
        "No pudimos conectar con el servidor. Probá de nuevo en unos segundos.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  async function submitOrder(form: HTMLFormElement) {
    setErrorMessage(null);
    const formData = new FormData(form);

    setIsSubmitting(true);

    const payload = {
      productSlug: product.slug,
      quantity,
      shippingMethod: shipping,
      paymentMethod,
      customer: {
        firstName: formData.get("firstName"),
        lastName: formData.get("lastName"),
        email: formData.get("email"),
        phone: formData.get("phone"),
      },
      shippingAddress: {
        address: formData.get("address"),
        city: formData.get("city"),
        province: formData.get("province"),
        postalCode: formData.get("postalCode"),
        floor: formData.get("floor"),
        apartment: formData.get("apartment"),
        notes: formData.get("notes"),
      },
      billing: {
        dni: formData.get("dni"),
        useShippingAddress: useShippingAsBilling,
        ...(useShippingAsBilling
          ? {}
          : {
              address: formData.get("billingAddress"),
              city: formData.get("billingCity"),
              province: formData.get("billingProvince"),
              postalCode: formData.get("billingPostalCode"),
            }),
        isBusinessPurchase,
        ...(isBusinessPurchase
          ? {
              cuit: formData.get("cuit"),
              businessName: formData.get("businessName"),
            }
          : {}),
      },
      tracking: {
        fbp: readCookie("_fbp"),
        fbc: readOrBuildFbc(),
      },
    };

    let response: Response;

    try {
      response = await fetch("/api/checkout/create-preference", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Idempotency-Key": idempotencyKey,
        },
        body: JSON.stringify(payload),
      });
    } catch {
      setErrorMessage(
        "No pudimos conectar con el servidor. Probá de nuevo en unos segundos.",
      );
      setIsSubmitting(false);
      return;
    }

    const data = (await response.json().catch(() => ({}))) as {
      orderId?: string;
      initPoint?: string;
      message?: string;
    };

    const redirectsToMercadoPago = paymentMethod === "mercadopago";

    if (
      !response.ok ||
      !data.orderId ||
      (redirectsToMercadoPago && !data.initPoint)
    ) {
      // Respuesta definitiva (validación/negocio): el próximo intento es un
      // pedido lógicamente distinto, así que renovamos la idempotency key.
      setIdempotencyKey(crypto.randomUUID());
      setErrorMessage(data.message ?? "No pudimos iniciar el pago.");
      setIsSubmitting(false);
      return;
    }

    window.fbq?.(
      "track",
      "InitiateCheckout",
      {
        content_ids: [product.sku],
        content_type: "product",
        value: total,
        currency: product.currency,
      },
      { eventID: data.orderId },
    );

    window.location.href = redirectsToMercadoPago
      ? (data.initPoint as string)
      : `/checkout/transfer?order=${data.orderId}`;
  }

  return (
    <main className="rt-page co-page">
      <div className="co-topbar">
        <Link className="co-logo" href="/">
          rituo
        </Link>
        <div className="co-secure">
          <LockIcon />
          Compra protegida
        </div>
      </div>

      <div className="co-grid">
        <section className="co-panel co-panel--form">
          {transferDetails ? (
            <div className="co-transfer">
              <button
                className="co-back"
                onClick={() => {
                  setErrorMessage(null);
                  setTransferDetails(null);
                }}
                type="button"
              >
                ← Editar mis datos
              </button>

              <p className="co-eyebrow">Transferencia bancaria</p>
              <h1 className="co-title">
                Transferí {formatCurrency(total, product.currency)}
              </h1>
              <p className="co-subtitle">
                Ya incluye tus descuentos. Hacé la transferencia a la
                cuenta de abajo y, cuando termines, tocá el botón para generar
                tu pedido.
              </p>

              <dl className="co-bank">
                {[
                  ["Titular", transferDetails.holder],
                  ["CUIT/CUIL", transferDetails.cuit],
                  ["Banco", transferDetails.bank],
                  ["CBU", transferDetails.cbu],
                  ["Alias", transferDetails.alias],
                ]
                  .filter(([, value]) => value)
                  .map(([label, value]) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>
                        {value}
                        {(label === "Alias" || label === "CBU") && (
                          <CopyButton label={label as string} value={value as string} />
                        )}
                      </dd>
                    </div>
                  ))}
              </dl>

              <p className="co-payment-note">
                Si tu banco te deja, poné tu nombre o DNI en el concepto. Después
                del pedido te mandamos un email: respondelo con el comprobante
                para acelerar la confirmación.
              </p>

              <button
                className="rt-btn rt-btn--primary co-submit"
                disabled={isSubmitting}
                onClick={() => {
                  if (formRef.current) void submitOrder(formRef.current);
                }}
                type="button"
              >
                {isSubmitting ? "Generando tu pedido…" : "Ya realicé la transferencia"}
              </button>

              {errorMessage && (
                <p className="co-notice co-notice--error" role="alert">
                  {errorMessage}
                </p>
              )}
            </div>
          ) : (
            <>
              <Link className="co-back" href="/#producto">
                ← Volver
              </Link>

              <p className="co-eyebrow">Finalizá tu compra</p>
              <h1 className="co-title">Tu rituo está más cerca.</h1>
              <p className="co-subtitle">
                Tres pasos y listo. Envío gratis a todo el país.
              </p>
            </>
          )}

          <form
            className="co-form"
            data-clarity-mask="True"
            onSubmit={handleSubmit}
            ref={formRef}
            style={transferDetails ? { display: "none" } : undefined}
          >
            <div className="co-mini" aria-live="polite">
              <span>
                {product.checkoutName ?? product.name} × {quantity}
              </span>
              <strong>{formatCurrency(total, product.currency)}</strong>
            </div>

            <fieldset className="co-section">
              <div className="co-section__head">
                <span className="co-step">01</span>
                <h2>Tus datos</h2>
              </div>
              <div className="co-row-2 co-row-2--keep">
                <div className="co-field">
                  <label className="co-label">Nombre</label>
                  <input
                    className="co-input"
                    autoComplete="given-name"
                    enterKeyHint="next"
                    name="firstName"
                    placeholder="Tu nombre"
                    required
                  />
                </div>
                <div className="co-field">
                  <label className="co-label">Apellido</label>
                  <input
                    className="co-input"
                    autoComplete="family-name"
                    enterKeyHint="next"
                    name="lastName"
                    placeholder="Tu apellido"
                    required
                  />
                </div>
              </div>
              <div className="co-row-2">
                <div className="co-field">
                  <label className="co-label">Email</label>
                  <input
                    className="co-input"
                    autoComplete="email"
                    enterKeyHint="next"
                    inputMode="email"
                    name="email"
                    placeholder="nombre@email.com"
                    required
                    type="email"
                  />
                </div>
                <div className="co-field">
                  <label className="co-label">Teléfono</label>
                  <input
                    className="co-input"
                    autoComplete="tel"
                    enterKeyHint="next"
                    name="phone"
                    placeholder="+54 9 11 0000 0000"
                    required
                    type="tel"
                  />
                </div>
              </div>
            </fieldset>

            <fieldset className="co-section">
              <div className="co-section__head">
                <span className="co-step">02</span>
                <h2>¿Dónde te lo mandamos?</h2>
              </div>
              <p className="co-section__note">
                Envío gratis · llega en {SHIPPING_TIME}
              </p>
              <div className="co-field">
                <label className="co-label">Calle y número</label>
                <input
                  className="co-input"
                  autoComplete="street-address"
                  enterKeyHint="next"
                  name="address"
                  placeholder="Av. ejemplo 1234"
                  required
                />
              </div>
              <div className="co-row-2 co-row-2--keep">
                <div className="co-field">
                  <label className="co-label">Piso (opcional)</label>
                  <input
                    className="co-input"
                    enterKeyHint="next"
                    maxLength={20}
                    name="floor"
                    placeholder="6"
                  />
                </div>
                <div className="co-field">
                  <label className="co-label">Depto (opcional)</label>
                  <input
                    className="co-input"
                    enterKeyHint="next"
                    maxLength={20}
                    name="apartment"
                    placeholder="A"
                  />
                </div>
              </div>
              <div className="co-row-3">
                <div className="co-field">
                  <label className="co-label">Ciudad</label>
                  <input
                    className="co-input"
                    autoComplete="address-level2"
                    enterKeyHint="next"
                    name="city"
                    placeholder="Buenos Aires"
                    required
                  />
                </div>
                <div className="co-field">
                  <label className="co-label">Provincia</label>
                  <input
                    className="co-input"
                    autoComplete="address-level1"
                    enterKeyHint="next"
                    name="province"
                    placeholder="Buenos Aires"
                    required
                  />
                </div>
                <div className="co-field">
                  <label className="co-label">Código postal</label>
                  <input
                    className="co-input"
                    autoComplete="postal-code"
                    enterKeyHint="next"
                    name="postalCode"
                    placeholder="C1000"
                    required
                  />
                </div>
              </div>
              {showNotes ? (
                <div className="co-field">
                  <label className="co-label">Indicaciones para la entrega (opcional)</label>
                  <textarea
                    className="co-input"
                    maxLength={300}
                    name="notes"
                    placeholder="Entre calles, timbre, horario para recibir, etc."
                    rows={2}
                  />
                </div>
              ) : (
                <button
                  className="co-link"
                  onClick={() => setShowNotes(true)}
                  type="button"
                >
                  + Agregar indicaciones para la entrega
                </button>
              )}
            </fieldset>

            <fieldset className="co-section">
              <div className="co-section__head">
                <span className="co-step">03</span>
                <h2>Pago</h2>
              </div>
              <div className="co-shipping">
                <label
                  className={`co-shipping-row${paymentMethod === "mercadopago" ? " is-selected" : ""}`}
                >
                  <input
                    checked={paymentMethod === "mercadopago"}
                    name="paymentMethod"
                    onChange={() => setPaymentMethod("mercadopago")}
                    type="radio"
                    value="mercadopago"
                  />
                  <span className="co-shipping-row__text">
                    <strong>Mercado Pago</strong>
                    <small>
                      Tarjeta, efectivo o dinero en cuenta. Hasta {INSTALLMENTS} cuotas
                      sin interés.
                    </small>
                  </span>
                  <span className="co-shipping-row__price">
                    {formatCurrency(mercadoPagoTotal, product.currency)}
                  </span>
                </label>
                <label
                  className={`co-shipping-row${paymentMethod === "bank_transfer" ? " is-selected" : ""}`}
                >
                  <input
                    checked={paymentMethod === "bank_transfer"}
                    name="paymentMethod"
                    onChange={() => setPaymentMethod("bank_transfer")}
                    type="radio"
                    value="bank_transfer"
                  />
                  <span className="co-shipping-row__text">
                    <strong>
                      Transferencia bancaria{" "}
                      <em className="co-pill">{TRANSFER_DISCOUNT_PERCENT}% OFF</em>
                    </strong>
                    <small>Te pasamos los datos y confirmamos cuando se acredita.</small>
                  </span>
                  <span className="co-shipping-row__price">
                    {formatCurrency(transferTotal, product.currency)}
                  </span>
                </label>
              </div>

              <div className="co-field" style={{ maxWidth: 320 }}>
                <label className="co-label">DNI</label>
                <input
                  className="co-input"
                  enterKeyHint="done"
                  inputMode="numeric"
                  name="dni"
                  pattern="\d{7,8}"
                  placeholder="30123456"
                  required
                  title="DNI sin puntos, 7 u 8 dígitos"
                />
                <small className="co-hint">Lo usamos solo para emitir tu factura.</small>
              </div>

              <details className="co-more">
                <summary>¿Necesitás factura A o facturar a otra dirección?</summary>
                <label className="co-checkbox">
                  <input
                    checked={!useShippingAsBilling}
                    onChange={(event) =>
                      setUseShippingAsBilling(!event.target.checked)
                    }
                    type="checkbox"
                  />
                  Facturar a otra dirección
                </label>
                {!useShippingAsBilling && (
                  <>
                    <div className="co-field">
                      <label className="co-label">Calle y número</label>
                      <input
                        className="co-input"
                        name="billingAddress"
                        placeholder="Av. ejemplo 1234"
                        required
                      />
                    </div>
                    <div className="co-row-3">
                      <div className="co-field">
                        <label className="co-label">Ciudad</label>
                        <input className="co-input" name="billingCity" placeholder="Buenos Aires" required />
                      </div>
                      <div className="co-field">
                        <label className="co-label">Provincia</label>
                        <input
                          className="co-input"
                          name="billingProvince"
                          placeholder="Buenos Aires"
                          required
                        />
                      </div>
                      <div className="co-field">
                        <label className="co-label">Código postal</label>
                        <input className="co-input" name="billingPostalCode" placeholder="C1000" required />
                      </div>
                    </div>
                  </>
                )}
                <label className="co-checkbox">
                  <input
                    checked={isBusinessPurchase}
                    onChange={(event) =>
                      setIsBusinessPurchase(event.target.checked)
                    }
                    type="checkbox"
                  />
                  Comprar como empresa (factura A con CUIT)
                </label>
                {isBusinessPurchase && (
                  <div className="co-row-2">
                    <div className="co-field">
                      <label className="co-label">CUIT</label>
                      <input
                        className="co-input"
                        inputMode="numeric"
                        name="cuit"
                        placeholder="30-12345678-9"
                        required
                      />
                    </div>
                    <div className="co-field">
                      <label className="co-label">Razón social</label>
                      <input
                        className="co-input"
                        name="businessName"
                        placeholder="Tu empresa S.A."
                        required
                      />
                    </div>
                  </div>
                )}
              </details>

              <p className="co-payment-note">
                {paymentMethod === "mercadopago"
                  ? "En el siguiente paso elegís cómo pagar, de forma segura, en Mercado Pago."
                  : "Al continuar te mostramos los datos para transferir. El pedido se genera cuando nos avisás que ya hiciste la transferencia."}
              </p>
            </fieldset>

            <button className="rt-btn rt-btn--primary co-submit" disabled={isSubmitting} type="submit">
              {isSubmitting
                ? paymentMethod === "mercadopago"
                  ? "Redirigiendo a Mercado Pago…"
                  : "Cargando datos…"
                : paymentMethod === "mercadopago"
                  ? `Pagar ${formatCurrency(total, product.currency)} con Mercado Pago →`
                  : `Ver datos para transferir ${formatCurrency(total, product.currency)} →`}
            </button>

            {errorMessage && (
              <p className="co-notice co-notice--error" role="alert">
                {errorMessage}
              </p>
            )}
          </form>
        </section>

        <aside className="co-summary">
          <p className="co-eyebrow">Resumen</p>
          <h2 className="co-summary__title">Tu pedido</h2>

          <div className="co-summary__image">
            <Image alt={product.imageAlt} fill sizes="(max-width: 980px) 100vw, 38vw" src={product.image} />
          </div>

          <h3 className="co-summary__product">{product.checkoutName ?? product.name}</h3>
          {product.features && (
            <ul className="co-summary__features">
              {product.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          )}

          <div className="co-summary__price-row">
            <span className="co-summary__price">{formatCurrency(product.price, product.currency)}</span>
            <div className="co-qty" aria-label="Cantidad">
              <button
                aria-label="Quitar una unidad"
                disabled={quantity === 1}
                onClick={() => setQuantity((current) => Math.max(1, current - 1))}
                type="button"
              >
                –
              </button>
              <span>{quantity}</span>
              <button
                aria-label="Agregar una unidad"
                onClick={() => setQuantity((current) => current + 1)}
                type="button"
              >
                +
              </button>
            </div>
          </div>

          <dl className="co-totals">
            <div>
              <dt>Subtotal</dt>
              <dd>{formatCurrency(subtotal, product.currency)}</dd>
            </div>
            {comboDiscount > 0 && (
              <div>
                <dt>
                  Descuento por combo ({Math.round(comboDiscountRate(quantity) * 100)}%)
                </dt>
                <dd>−{formatCurrency(comboDiscount, product.currency)}</dd>
              </div>
            )}
            {transferDiscount > 0 && (
              <div>
                <dt>Descuento por transferencia ({TRANSFER_DISCOUNT_PERCENT}%)</dt>
                <dd>−{formatCurrency(transferDiscount, product.currency)}</dd>
              </div>
            )}
            <div>
              <dt>Envío</dt>
              <dd>{shippingPrice === 0 ? "Gratis" : formatCurrency(shippingPrice, product.currency)}</dd>
            </div>
          </dl>
          <div className="co-total-row">
            <span>Total</span>
            <strong>{formatCurrency(total, product.currency)}</strong>
          </div>

          <div className="co-benefits">
            <div>Envío gratis · llega en {SHIPPING_TIME}</div>
            <div>Pago seguro y datos protegidos</div>
            <div>{RETURNS_POLICY}</div>
            <div>Soporte directo de Rituo</div>
          </div>
        </aside>
      </div>
    </main>
  );
}

function LockIcon() {
  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none">
      <path
        d="M7 10V7a5 5 0 0 1 10 0v3m-9 0h8a2 2 0 0 1 2 2v7H6v-7a2 2 0 0 1 2-2Z"
        stroke="currentColor"
        strokeWidth="1.6"
      />
    </svg>
  );
}
