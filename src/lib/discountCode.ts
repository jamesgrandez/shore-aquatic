/**
 * Remembered discount code (e.g. SA10 from the printed card: /care → /shop?discount=SA10).
 * Stored in localStorage and passed to Shopify when the checkout cart is created.
 * Every access is wrapped in try/catch (private mode, blocked storage).
 */
const KEY = "shore_discount_code";
const VALID = /^[A-Za-z0-9_-]{2,32}$/;

export function getDiscountCode(): string | null {
  try {
    const v = localStorage.getItem(KEY);
    return v && VALID.test(v) ? v : null;
  } catch {
    return null;
  }
}

export function setDiscountCode(code: string): boolean {
  if (!VALID.test(code)) return false;
  try {
    localStorage.setItem(KEY, code.toUpperCase());
    window.dispatchEvent(new Event("discount-updated"));
    return true;
  } catch {
    return false;
  }
}

export function clearDiscountCode(): void {
  try {
    localStorage.removeItem(KEY);
    window.dispatchEvent(new Event("discount-updated"));
  } catch {}
}
