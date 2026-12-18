import { CartItem, Order, UserProfile } from '../types/store';

export const FREE_SHIPPING_THRESHOLD = 5000000;
export const STANDARD_SHIPPING_FEE = 50000;

export function formatLAK(amount: number): string {
  return Number(amount).toLocaleString('en-US') + ' ₭';
}

const CART_KEY = 'lao_phone_store_cart';
const ORDERS_KEY = 'lao_phone_store_orders';
const USER_KEY = 'lao_phone_store_user';

export function loadCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_KEY);
    return raw ? (JSON.parse(raw) as CartItem[]) : [];
  } catch {
    return [];
  }
}

export function saveCart(cart: CartItem[]): void {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  } catch {
    // Ignore opaque origin storage restrictions
  }
}

export function loadOrders(): Order[] {
  try {
    const raw = localStorage.getItem(ORDERS_KEY);
    return raw ? (JSON.parse(raw) as Order[]) : [];
  } catch {
    return [];
  }
}

export function saveOrders(orders: Order[]): void {
  try {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  } catch {
    // Ignore opaque origin storage restrictions
  }
}

export function loadUser(): UserProfile | null {
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? (JSON.parse(raw) as UserProfile) : null;
  } catch {
    return null;
  }
}

export function saveUser(user: UserProfile | null): void {
  try {
    if (!user) {
      localStorage.removeItem(USER_KEY);
    } else {
      localStorage.setItem(USER_KEY, JSON.stringify(user));
    }
  } catch {
    // Ignore opaque origin storage restrictions
  }
}
