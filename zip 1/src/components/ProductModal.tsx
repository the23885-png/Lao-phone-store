import { Product } from '../types/store';
import { formatLAK } from '../utils/format';
import { ProductImage } from './ProductImage';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
  onBuyNow: (product: Product) => void;
}

export function ProductModal({
  product,
  onClose,
  onAddToCart,
  onBuyNow,
}: ProductModalProps) {
  if (!product) return null;

  const hasDiscount = product.promoPrice < product.regularPrice;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
    >
      <div
        onClick={onClose}
        className="fixed inset-0 bg-light-on-surface/50"
        aria-hidden="true"
      />
      <div className="relative w-full max-w-3xl bg-light-surface-container-lowest rounded-xl border border-light-outline-variant shadow-2xl z-10 overflow-hidden max-h-[90vh] flex flex-col">
        <div className="p-gutter-md border-b border-light-outline-variant/60 flex items-center justify-between">
          <span className="px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-md">
            {product.brand} · {product.id}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="ປິດໜ້າຕ່າງ"
            className="w-9 h-9 rounded-full bg-light-surface-container-low flex items-center justify-center hover:bg-light-surface-container cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <div className="p-gutter-lg overflow-y-auto grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
          <div className="bg-light-surface-container-low rounded-lg p-6 flex items-center justify-center min-h-[260px]">
            <ProductImage
              src={product.image}
              alt={product.name}
              fallbackLabel={product.model}
              className="w-full max-h-72 object-contain"
            />
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <h3
              id="product-modal-title"
              className="font-headline text-headline-sm text-light-on-surface"
            >
              {product.name}
            </h3>

            <div className="flex items-baseline gap-gutter-sm">
              <span className="font-headline text-headline-md text-light-primary tabular-nums">
                {formatLAK(product.promoPrice)}
              </span>
              {hasDiscount && (
                <span className="font-body text-body-md text-light-on-surface-variant line-through tabular-nums">
                  {formatLAK(product.regularPrice)}
                </span>
              )}
            </div>

            <p className="font-body text-body-sm text-light-on-surface-variant">
              ສະຖານະ:{' '}
              <strong className="text-success">
                ມີສິນຄ້າພ້ອມສົ່ງ ({product.stock} ເຄື່ອງ)
              </strong>{' '}
              · {product.warranty}
            </p>

            <div className="bg-light-surface-container-low rounded-md p-3 grid grid-cols-2 gap-2 font-body text-body-sm">
              <div>
                <span className="text-light-on-surface-variant">RAM / ROM:</span>{' '}
                <strong>
                  {product.ram} / {product.storage}
                </strong>
              </div>
              <div>
                <span className="text-light-on-surface-variant">ສີ:</span>{' '}
                <strong>{product.color}</strong>
              </div>
              <div>
                <span className="text-light-on-surface-variant">ໜ້າຈໍ:</span>{' '}
                <strong>{product.display}</strong>
              </div>
              <div>
                <span className="text-light-on-surface-variant">ຊິບ:</span>{' '}
                <strong>{product.processor}</strong>
              </div>
              <div>
                <span className="text-light-on-surface-variant">ກ້ອງ:</span>{' '}
                <strong>{product.camera}</strong>
              </div>
              <div>
                <span className="text-light-on-surface-variant">ແບັດເຕີຣີ:</span>{' '}
                <strong>{product.battery}</strong>
              </div>
              <div className="col-span-2">
                <span className="text-light-on-surface-variant">ລະບົບປະຕິບັດການ:</span>{' '}
                <strong>{product.os}</strong>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-gutter-sm pt-2 mt-auto">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBuyNow(product);
                }}
                className="py-2.5 px-4 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors cursor-pointer"
              >
                ຊື້ເລີຍ
              </button>
              <button
                type="button"
                onClick={() => onAddToCart(product)}
                className="py-2.5 px-4 rounded bg-light-secondary-container text-light-on-secondary-container font-label text-label-lg hover:bg-light-surface-variant transition-colors cursor-pointer"
              >
                ເພີ່ມໃສ່ກະຕ່າ
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
