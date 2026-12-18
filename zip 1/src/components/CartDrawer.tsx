import { CartItem, Product } from '../types/store';
import {
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_FEE,
  formatLAK,
} from '../utils/format';
import { ProductImage } from './ProductImage';

interface CartDrawerProps {
  isOpen: boolean;
  cart: CartItem[];
  products: Product[];
  onClose: () => void;
  onUpdateQty: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onProceedToCheckout: () => void;
}

export function CartDrawer({
  isOpen,
  cart,
  products,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onProceedToCheckout,
}: CartDrawerProps) {
  if (!isOpen) return null;

  const detailedItems = cart
    .map((item) => {
      const product = products.find((p) => p.id === item.id);
      return product ? { product, qty: item.qty } : null;
    })
    .filter((entry): entry is { product: Product; qty: number } => entry !== null);

  const subtotal = detailedItems.reduce(
    (sum, entry) => sum + entry.product.promoPrice * entry.qty,
    0
  );
  const shipping =
    detailedItems.length === 0
      ? 0
      : subtotal >= FREE_SHIPPING_THRESHOLD
        ? 0
        : STANDARD_SHIPPING_FEE;
  const total = subtotal + shipping;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="ກະຕ່າສິນຄ້າຂອງທ່ານ"
    >
      <div
        onClick={onClose}
        className="fixed inset-0 bg-light-on-surface/40"
        aria-hidden="true"
      />
      <aside className="relative w-full max-w-md bg-light-surface-container-lowest min-h-screen flex flex-col justify-between z-10 shadow-2xl">
        <div className="p-gutter-lg border-b border-light-outline-variant/60 flex items-center justify-between">
          <div className="flex items-center gap-gutter-sm">
            <span
              className="material-symbols-outlined text-light-primary text-[22px]"
              aria-hidden="true"
            >
              shopping_cart
            </span>
            <h2 className="font-headline text-title-lg text-light-on-surface">
              ກະຕ່າສິນຄ້າຂອງທ່ານ
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="ປິດກະຕ່າ"
            className="w-9 h-9 rounded-full bg-light-surface-container-low flex items-center justify-center hover:bg-light-surface-container cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-gutter-lg flex flex-col gap-gutter-md">
          {detailedItems.length === 0 ? (
            <div className="py-12 text-center flex flex-col items-center gap-gutter-sm">
              <span
                className="material-symbols-outlined text-[48px] text-light-on-surface-variant"
                aria-hidden="true"
              >
                shopping_cart
              </span>
              <p className="font-title text-title-md text-light-on-surface">
                ກະຕ່າສິນຄ້າຍັງວ່າງເປົ່າ
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant">
                ເລືອກຊື້ໂທລະສັບໃໝ່ 100% ໄດ້ເລີຍ
              </p>
            </div>
          ) : (
            detailedItems.map(({ product, qty }) => (
              <div
                key={product.id}
                className="flex items-center gap-gutter-sm p-3 rounded-md bg-light-surface-container-low border border-light-outline-variant/50"
              >
                <div className="w-16 h-16 rounded bg-light-surface-container-lowest p-1 shrink-0 overflow-hidden">
                  <ProductImage src={product.image} alt={product.model} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-title text-title-md text-light-on-surface truncate">
                    {product.model}
                  </p>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {product.ram} / {product.storage}
                  </p>
                  <p className="font-label text-label-lg text-light-primary tabular-nums">
                    {formatLAK(product.promoPrice)}
                  </p>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <div className="flex items-center gap-1 bg-light-surface-container-lowest rounded border border-light-outline-variant">
                    <button
                      type="button"
                      onClick={() => onUpdateQty(product.id, -1)}
                      aria-label="ຫຼຸດຈຳນວນ"
                      className="w-7 h-7 flex items-center justify-center hover:bg-light-surface-container-low cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[16px]">remove</span>
                    </button>
                    <span className="w-6 text-center font-label text-label-md tabular-nums">
                      {qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => onUpdateQty(product.id, 1)}
                      aria-label="ເພີ່ມຈຳນວນ"
                      className="w-7 h-7 flex items-center justify-center hover:bg-light-surface-container-low cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[16px]">add</span>
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemoveItem(product.id)}
                    className="font-body text-body-sm text-light-error hover:underline cursor-pointer"
                  >
                    ລົບອອກ
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="p-gutter-lg bg-light-surface-container-low border-t border-light-outline-variant/60 flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between font-body text-body-md text-light-on-surface-variant">
            <span>ລວມມູນຄ່າສິນຄ້າ</span>
            <span className="tabular-nums font-semibold text-light-on-surface">
              {formatLAK(subtotal)}
            </span>
          </div>
          <div className="flex items-center justify-between font-body text-body-md text-light-on-surface-variant">
            <span>ຄ່າຈັດສົ່ງ (ຟຣີເມື່ອຊື້ 5,000,000 ₭+)</span>
            <span className="tabular-nums font-semibold text-light-on-surface">
              {detailedItems.length === 0
                ? '0 ₭'
                : shipping === 0
                  ? 'ຟຣີ (0 ₭)'
                  : formatLAK(shipping)}
            </span>
          </div>
          <div className="flex items-center justify-between pt-2 border-t border-light-outline-variant/60 font-headline text-title-lg text-light-primary">
            <span>ຍອດລວມທັງໝົດ</span>
            <span className="tabular-nums">{formatLAK(total)}</span>
          </div>
          <button
            type="button"
            onClick={onProceedToCheckout}
            className="mt-2 w-full py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors cursor-pointer"
          >
            ດຳເນີນການສັ່ງຊື້ (Demo)
          </button>
        </div>
      </aside>
    </div>
  );
}
