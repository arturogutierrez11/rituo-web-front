import { BANK_TRANSFER_DISCOUNT_RATE } from "@/lib/payment";

/**
 * Precio y condiciones comerciales que muestra la web (home y combos).
 * El checkout siempre cobra el precio que devuelve checkout.api: si cambia
 * allá, hay que actualizarlo también acá.
 */
export const PRODUCT_SLUG = "tag-one";
/** SKU de tag-one en checkout.api; el mismo que usan ViewContent e InitiateCheckout. */
export const PRODUCT_SKU = "NFC0001";
export const PRODUCT_NAME = "Rituo Tag One";
export const CURRENCY = "ARS";

export const UNIT_PRICE = 49990;
export const LIST_PRICE = 69990;
export const TRANSFER_PRICE = Math.round(
  UNIT_PRICE * (1 - BANK_TRANSFER_DISCOUNT_RATE),
);
export const TRANSFER_DISCOUNT_PERCENT = Math.round(
  BANK_TRANSFER_DISCOUNT_RATE * 100,
);

/** Confirmado por el dueño (6/12/2026): Mercado Pago ofrece 3 cuotas sin interés. */
export const INSTALLMENTS = 3;

export const SHIPPING_TIME = "3 a 5 días hábiles";
export const RETURNS_POLICY = "30 días para cambios";
export const COMPATIBILITY = "Para iPhone · Android llega en diciembre";
export const ONE_TIME_PAYMENT = "Pago único de por vida";
export const ONE_TIME_PAYMENT_DETAIL = "Pagás una vez y listo: sin renovaciones, sin membresías, sin abonos.";
