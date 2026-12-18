import { Product } from '../types/store';
import { formatLAK } from '../utils/format';
import { ProductImage } from './ProductImage';

interface ProductCardProps {
  product: Product;
  onOpenDetail: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onBuyNow: (product: Product) => void;
}

export function ProductCard({
  product,
  onOpenDetail,
  onAddToCart,
  onBuyNow,
}: ProductCardProps) {
  const hasDiscount = product.promoPrice < product.regularPrice;
  const discountPct = hasDiscount
    ? Math.round(((product.regularPrice - product.promoPrice) / product.regularPrice) * 100)
    : 0;

  return (
    <article className="h-full bg-light-surface-container-lowest rounded-lg border border-light-outline-variant/70 p-gutter-md flex flex-col justify-between gap-gutter-sm hover:border-light-primary hover:-translate-y-0.5 hover:shadow-md transition-all duration-150">
      <div className="flex flex-col gap-gutter-sm">
        <div className="flex items-center justify-between gap-gutter-xs min-h-[24px]">
          {hasDiscount ? (
            <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-light-error text-light-on-error font-label text-label-md whitespace-nowrap">
              ຫຼຸດ {discountPct}%
            </span>
          ) : product.isNew ? (
            <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-md whitespace-nowrap">
              ສິນຄ້າໃໝ່
            </span>
          ) : (
            <span />
          )}

          {product.stock > 0 ? (
            <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-md whitespace-nowrap">
              ພ້ອມສົ່ງ
            </span>
          ) : (
            <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-light-surface-container-high text-light-on-surface-variant font-label text-label-md whitespace-nowrap">
              ໝົດຊົ່ວຄາວ
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => onOpenDetail(product)}
          aria-label={`ເບິ່ງລາຍລະອຽດ ${product.name}`}
          className="aspect-square w-full rounded-md bg-light-surface-container-low overflow-hidden p-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
        >
          <ProductImage
            src={product.image}
            alt={product.name}
            fallbackLabel={product.model}
            className="w-full h-full object-contain"
          />
        </button>

        <header className="flex flex-col gap-1">
          <div className="flex items-center justify-between gap-1">
            <span className="font-label text-label-md text-light-primary uppercase">
              {product.brand}
            </span>
            <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
              ເບິ່ງ {product.views}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onOpenDetail(product)}
            className="text-left cursor-pointer focus-visible:outline-none focus-visible:underline"
          >
            <h3 className="font-title text-title-md text-light-on-surface line-clamp-2 hover:text-light-primary transition-colors">
              {product.name}
            </h3>
          </button>

          <p className="font-body text-body-sm text-light-on-surface-variant line-clamp-1">
            {product.ram} / {product.storage} · {product.color}
          </p>
        </header>
      </div>

      <footer className="flex flex-col gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant/40">
        <div className="flex flex-wrap items-baseline justify-between gap-1">
          <span className="font-headline text-title-lg text-light-primary tabular-nums">
            {formatLAK(product.promoPrice)}
          </span>
          {hasDiscount && (
            <span className="font-body text-body-sm text-light-on-surface-variant line-through tabular-nums">
              {formatLAK(product.regularPrice)}
            </span>
          )}
        </div>

        <div className="grid grid-cols-2 gap-gutter-xs">
          <button
            type="button"
            onClick={() => onBuyNow(product)}
            className="inline-flex items-center justify-center px-2 py-2 min-h-[38px] rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors cursor-pointer whitespace-nowrap"
          >
            <span className="font-label text-label-md">ຊື້ເລີຍ</span>
          </button>
          <button
            type="button"
            onClick={() => onAddToCart(product)}
            className="inline-flex items-center justify-center gap-1 px-2 py-2 min-h-[38px] rounded bg-light-secondary-container text-light-on-secondary-container hover:bg-light-surface-variant transition-colors cursor-pointer whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              add_shopping_cart
            </span>
            <span className="font-label text-label-md">ໃສ່ກະຕ່າ</span>
          </button>
        </div>
      </footer>
    </article>
  );
}
