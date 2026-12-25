import { mainCurrency } from '@/pages/_app';

// The usual courier price in RSD. While it is 0, the price counts as unknown:
// customers see "Standard courier fee" instead of an amount.
export const shippingPrice = 0;

// Orders above this amount ship for free (see lib/legal-pages.js, "shipping").
export const freeShippingOver = 10000;

export function getShipping(subtotal) {
    if (subtotal > freeShippingOver) {
        return { price: 0, isFree: true, isUnknown: false };
    }

    return { price: shippingPrice, isFree: false, isUnknown: shippingPrice === 0 };
}

// `t` needs the messages `summary.shippingFree` and `summary.shippingFallback`.
export function getShippingLabel(shipping, t) {
    if (shipping.isFree) {
        return t('summary.shippingFree');
    }

    return shipping.isUnknown ? t('summary.shippingFallback') : `${shipping.price}${mainCurrency.toLowerCase()}`;
}
