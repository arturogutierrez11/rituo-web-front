"use client";

import type { MouseEvent, PropsWithChildren } from "react";

import {
  CURRENCY,
  PRODUCT_NAME,
  PRODUCT_SKU,
  PRODUCT_SLUG,
  UNIT_PRICE,
} from "@/data/pricing";
import { comboDiscountFor } from "@/lib/payment";

/** Parámetros de la llegada que el checkout tiene que conservar (atribución de Meta). */
const CARRIED_PARAMS = /^(utm_[a-z]+|fbclid)$/;

interface BuyButtonProps extends PropsWithChildren {
  quantity?: number;
  variant?: "primary" | "ghost" | "on-dark";
  className?: string;
}

/**
 * Botón que lleva al checkout. Al tocarlo manda AddToCart al píxel y le pasa
 * al checkout los UTM y el fbclid con los que llegó la persona.
 */
export function BuyButton({
  children,
  className = "",
  quantity = 1,
  variant = "primary",
}: BuyButtonProps) {
  const baseHref =
    quantity > 1
      ? `/checkout?product=${PRODUCT_SLUG}&quantity=${quantity}`
      : `/checkout?product=${PRODUCT_SLUG}`;

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    const url = new URL(baseHref, window.location.origin);

    new URLSearchParams(window.location.search).forEach((value, key) => {
      if (CARRIED_PARAMS.test(key) && !url.searchParams.has(key)) {
        url.searchParams.set(key, value);
      }
    });

    event.currentTarget.href = `${url.pathname}${url.search}`;

    const subtotal = UNIT_PRICE * quantity;
    window.fbq?.("track", "AddToCart", {
      content_ids: [PRODUCT_SKU],
      content_type: "product",
      content_name: PRODUCT_NAME,
      num_items: quantity,
      value: subtotal - comboDiscountFor(subtotal, quantity),
      currency: CURRENCY,
    });
  }

  return (
    <a
      className={`rt-btn rt-btn--${variant} ${className}`.trim()}
      href={baseHref}
      onClick={handleClick}
    >
      {children}
    </a>
  );
}
