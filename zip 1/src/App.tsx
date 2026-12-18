import { useEffect, useMemo, useRef, useState } from 'react';
import { AccountModal } from './components/AccountModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MobileDrawer } from './components/MobileDrawer';
import { PolicyModal } from './components/PolicyModal';
import { ProductCard } from './components/ProductCard';
import { ProductModal } from './components/ProductModal';
import { BRANDS, PRODUCTS, REVIEWS } from './data/products';
import { CartItem, Order, Product, SortOption, UserProfile } from './types/store';
import {
  loadCart,
  loadOrders,
  loadUser,
  saveCart,
  saveOrders,
  saveUser,
} from './utils/format';

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(() => loadCart());
  const [orders, setOrders] = useState<Order[]>(() => loadOrders());
  const [user, setUser] = useState<UserProfile | null>(() => loadUser());

  const [selectedBrand, setSelectedBrand] = useState<string>('all');
  const [sortBy, setSortBy] = useState<SortOption>('recommended');

  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [activePolicy, setActivePolicy] = useState<
    'warranty' | 'return' | 'shipping' | 'support' | null
  >(null);

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const recommendedSectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    saveCart(cart);
  }, [cart]);

  useEffect(() => {
    saveOrders(orders);
  }, [orders]);

  useEffect(() => {
    saveUser(user);
  }, [user]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2600);
  };

  const totalCartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart]
  );

  const featuredProducts = useMemo(
    () => PRODUCTS.filter((p) => p.isFeatured).slice(0, 5),
    []
  );
  const promoProducts = useMemo(
    () => PRODUCTS.filter((p) => p.isPromo).slice(0, 5),
    []
  );
  const newArrivals = useMemo(
    () => PRODUCTS.filter((p) => p.isNew).slice(0, 5),
    []
  );
  const bestSellers = useMemo(
    () => PRODUCTS.filter((p) => p.isBestSeller).slice(0, 5),
    []
  );

  const filteredCatalog = useMemo(() => {
    let list = PRODUCTS.slice();
    if (selectedBrand !== 'all') {
      list = list.filter(
        (p) => p.brand.toLowerCase() === selectedBrand.toLowerCase()
      );
    }
    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.promoPrice - b.promoPrice);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.promoPrice - a.promoPrice);
    } else if (sortBy === 'bestseller') {
      list.sort((a, b) => b.views - a.views);
    }
    return list;
  }, [selectedBrand, sortBy]);

  const handleSelectBrandAndScroll = (brand: string) => {
    setSelectedBrand(brand);
    recommendedSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const addToCart = (product: Product, openDrawerAfter: boolean) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { id: product.id, qty: 1 }];
    });

    if (openDrawerAfter) {
      setIsCartOpen(true);
    } else {
      showToast(`ເພີ່ມ ${product.model} ໃສ່ກະຕ່າແລ້ວ`);
    }
  };

  const updateCartQty = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === productId ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const removeCartItem = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== productId));
  };

  const handleProceedToCheckout = () => {
    if (cart.length === 0) {
      showToast('ກະລຸນາເລືອກສິນຄ້າກ່ອນສັ່ງຊື້');
      return;
    }
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleConfirmOrder = (newOrder: Order) => {
    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    showToast(`ສັ່ງຊື້ສຳເລັດ! ລະຫັດ #${newOrder.orderNumber}`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <Header
        products={PRODUCTS}
        cartCount={totalCartCount}
        activeBrand={selectedBrand}
        user={user}
        onSelectBrand={handleSelectBrandAndScroll}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenLogin={() => setIsAccountOpen(true)}
        onOpenMobileMenu={() => setIsMobileDrawerOpen(true)}
        onOpenProductDetail={(p) => setActiveProduct(p)}
      />

      <main id="top" className="flex-1">
        {/* 1. HERO BANNER */}
        <HeroSection />

        {/* 2. POPULAR BRANDS (ຍີ່ຫໍ້ຍອດນິຍົມ - 9 Brands) */}
        <section className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg py-gutter-md">
          <div className="flex items-center justify-between gap-gutter-md mb-gutter-md">
            <h2 className="font-headline text-headline-md text-light-on-surface">
              ຍີ່ຫໍ້ຍອດນິຍົມ
            </h2>
            <button
              type="button"
              onClick={() => handleSelectBrandAndScroll('all')}
              className="inline-flex items-center gap-1 font-label text-label-lg text-light-primary hover:underline cursor-pointer"
            >
              <span>ເບິ່ງທັງໝົດ</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-gutter-sm">
            {BRANDS.map((brand) => {
              const isActive =
                selectedBrand.toLowerCase() === brand.name.toLowerCase();
              return (
                <button
                  key={brand.name}
                  type="button"
                  onClick={() => handleSelectBrandAndScroll(brand.name)}
                  className={`rounded-md border p-3 flex flex-col items-center text-center gap-1.5 transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-light-secondary-container/50 border-light-primary'
                      : 'bg-light-surface-container-lowest border-light-outline-variant/70 hover:border-light-primary hover:bg-light-secondary-container/30'
                  }`}
                >
                  <span
                    className="material-symbols-outlined text-[24px] text-light-primary"
                    aria-hidden="true"
                  >
                    {brand.icon}
                  </span>
                  <span className="font-label text-label-md text-light-on-surface whitespace-nowrap">
                    {brand.label}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* 3. FEATURED SMARTPHONES */}
        <section
          id="featured-section"
          className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg py-gutter-lg"
        >
          <div className="flex items-center justify-between gap-gutter-md mb-gutter-md">
            <div>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                ໂທລະສັບເດັ່ນປະຈຳເດືອນ (Featured)
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                ລຸ້ນຍອດນິຍົມ ເຄື່ອງໃໝ່ແກະກ່ອງ 100% ພ້ອມສົ່ງທັນທີ
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleSelectBrandAndScroll('all')}
              className="hidden sm:inline-flex items-center gap-1 font-label text-label-lg text-light-primary hover:underline cursor-pointer"
            >
              <span>ທັງໝົດ</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-gutter-md items-stretch">
            {featuredProducts.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                onOpenDetail={(prod) => setActiveProduct(prod)}
                onAddToCart={(prod) => addToCart(prod, false)}
                onBuyNow={(prod) => addToCart(prod, true)}
              />
            ))}
          </div>
        </section>

        {/* 4. SPECIAL PROMOTIONS */}
        <section
          id="promotions-section"
          className="bg-light-secondary-container/40 border-y border-light-outline-variant/50 py-gutter-xl my-gutter-md"
        >
          <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg">
            <div className="flex flex-wrap items-center justify-between gap-gutter-md mb-gutter-md">
              <div className="flex items-center gap-gutter-sm">
                <div className="w-10 h-10 rounded-md bg-light-error text-light-on-error flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                    local_fire_department
                  </span>
                </div>
                <div>
                  <h2 className="font-headline text-headline-md text-light-on-surface">
                    ໂປຣໂມຊັນພິເສດ (Special Promotions)
                  </h2>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    ສ່ວນຫຼຸດພິເສດຈາກລາຄາປົກກະຕິ (Demo Data LAK)
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-light-error text-light-on-error font-label text-label-md">
                ຫຼຸດສູງສຸດ 15%
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-gutter-md items-stretch">
              {promoProducts.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  onOpenDetail={(prod) => setActiveProduct(prod)}
                  onAddToCart={(prod) => addToCart(prod, false)}
                  onBuyNow={(prod) => addToCart(prod, true)}
                />
              ))}
            </div>
          </div>
        </section>

        {/* 5. NEW ARRIVALS */}
        <section
          id="new-arrivals-section"
          className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg py-gutter-lg"
        >
          <div className="flex items-center justify-between gap-gutter-md mb-gutter-md">
            <div>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                ສິນຄ້າໃໝ່ລ່າສຸດ (New Arrivals)
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                ສະມາດໂຟນລຸ້ນໃໝ່ທີ່ຫາກໍ່ເຂົ້າສາງ ພ້ອມຮັບປະກັນສູນ
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-gutter-md items-stretch">
            {newArrivals.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                onOpenDetail={(prod) => setActiveProduct(prod)}
                onAddToCart={(prod) => addToCart(prod, false)}
                onBuyNow={(prod) => addToCart(prod, true)}
              />
            ))}
          </div>
        </section>

        {/* 6. BEST SELLERS */}
        <section
          id="best-sellers-section"
          className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg py-gutter-lg"
        >
          <div className="flex items-center justify-between gap-gutter-md mb-gutter-md">
            <div>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                ສິນຄ້າຂາຍດີ (Best Sellers)
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                ລຸ້ນທີ່ລູກຄ້າໃນປະເທດລາວເລືອກຊື້ຫຼາຍທີ່ສຸດ
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-gutter-md items-stretch">
            {bestSellers.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                onOpenDetail={(prod) => setActiveProduct(prod)}
                onAddToCart={(prod) => addToCart(prod, false)}
                onBuyNow={(prod) => addToCart(prod, true)}
              />
            ))}
          </div>
        </section>

        {/* 7. RECOMMENDED PRODUCTS + QUICK FILTER */}
        <section
          id="recommended-section"
          ref={recommendedSectionRef}
          className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg py-gutter-lg"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-md">
            <div>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                ລາຍການໂທລະສັບທັງໝົດ &amp; ແນະນຳ
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                ເລືອກກັ່ນຕອງຕາມຍີ່ຫໍ້ ຫຼື ຈັດລຽງຕາມລາຄາ
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-gutter-sm">
              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                aria-label="ກັ່ນຕອງຕາມຍີ່ຫໍ້"
                className="rounded bg-light-surface-container-lowest border border-light-outline-variant px-3 py-2 font-body text-body-md text-light-on-surface focus:border-light-primary focus-visible:ring-2 focus-visible:ring-light-primary focus:outline-none"
              >
                <option value="all">ທຸກຍີ່ຫໍ້ (9 ຍີ່ຫໍ້)</option>
                <option value="Apple">Apple iPhone</option>
                <option value="Samsung">Samsung Galaxy</option>
                <option value="Xiaomi">Xiaomi</option>
                <option value="Redmi">Redmi</option>
                <option value="POCO">POCO</option>
                <option value="OPPO">OPPO</option>
                <option value="vivo">vivo</option>
                <option value="HONOR">HONOR</option>
                <option value="Realme">Realme</option>
              </select>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="ຈັດລຽງສິນຄ້າ"
                className="rounded bg-light-surface-container-lowest border border-light-outline-variant px-3 py-2 font-body text-body-md text-light-on-surface focus:border-light-primary focus-visible:ring-2 focus-visible:ring-light-primary focus:outline-none"
              >
                <option value="recommended">ແນະນຳ</option>
                <option value="price-asc">ລາຄາ: ຕ່ຳ ຫາ ສູງ</option>
                <option value="price-desc">ລາຄາ: ສູງ ຫາ ຕ່ຳ</option>
                <option value="bestseller">ຂາຍດີທີ່ສຸດ</option>
              </select>
            </div>
          </div>

          {filteredCatalog.length === 0 ? (
            <div className="bg-light-surface-container-lowest rounded-lg border border-light-outline-variant p-12 text-center flex flex-col items-center gap-gutter-sm">
              <span
                className="material-symbols-outlined text-[48px] text-light-on-surface-variant"
                aria-hidden="true"
              >
                search_off
              </span>
              <h3 className="font-headline text-headline-sm text-light-on-surface">
                ບໍ່ພົບສິນຄ້າທີ່ທ່ານຄົ້ນຫາ
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                ກະລຸນາລອງປ່ຽນຄຳຄົ້ນຫາ ຫຼື ລ້າງຕົວກອງຍີ່ຫໍ້
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedBrand('all');
                  setSortBy('recommended');
                }}
                className="mt-2 px-gutter-md py-2 rounded bg-light-primary text-light-on-primary font-label text-label-lg cursor-pointer"
              >
                ສະແດງສິນຄ້າທັງໝົດ
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-gutter-md items-stretch">
              {filteredCatalog.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  onOpenDetail={(prod) => setActiveProduct(prod)}
                  onAddToCart={(prod) => addToCart(prod, false)}
                  onBuyNow={(prod) => addToCart(prod, true)}
                />
              ))}
            </div>
          )}
        </section>

        {/* 8. STORE BENEFITS */}
        <section className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg py-gutter-lg">
          <div className="mb-gutter-md">
            <h2 className="font-headline text-headline-md text-light-on-surface">
              ເປັນຫຍັງຕ້ອງເລືອກ LAO PHONE STORE?
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
            <article className="h-full bg-light-surface-container-lowest rounded-lg border border-light-outline-variant/60 p-gutter-lg shadow-sm flex flex-col gap-gutter-sm">
              <div className="w-11 h-11 rounded-md bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center">
                <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                  verified
                </span>
              </div>
              <h3 className="font-title text-title-md text-light-on-surface">
                ເຄື່ອງໃໝ່ແທ້ 100%
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                ຈຳໜ່າຍສະເພາະເຄື່ອງໃໝ່ແກະກ່ອງ ບໍ່ມີເຄື່ອງມືສອງ ຫຼື Refurbished ຢ່າງເດັດຂາດ.
              </p>
            </article>

            <article className="h-full bg-light-surface-container-lowest rounded-lg border border-light-outline-variant/60 p-gutter-lg shadow-sm flex flex-col gap-gutter-sm">
              <div className="w-11 h-11 rounded-md bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center">
                <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                  shield
                </span>
              </div>
              <h3 className="font-title text-title-md text-light-on-surface">
                ຮັບປະກັນສູນ 1 ປີ
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                ທຸກລຸ້ນມີໃບຮັບປະກັນສູນບໍລິການຢ່າງເປັນທາງການ ແລະ ປ່ຽນເຄື່ອງໃໝ່ພາຍໃນ 7 ວັນ.
              </p>
            </article>

            <article className="h-full bg-light-surface-container-lowest rounded-lg border border-light-outline-variant/60 p-gutter-lg shadow-sm flex flex-col gap-gutter-sm">
              <div className="w-11 h-11 rounded-md bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center">
                <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                  local_shipping
                </span>
              </div>
              <h3 className="font-title text-title-md text-light-on-surface">
                ຈັດສົ່ງທົ່ວປະເທດລາວ
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                ສົ່ງດ່ວນໃນນະຄອນຫຼວງວຽງຈັນພາຍໃນ 2 ຊົ່ວໂມງ ແລະ ຝາກຂົນສົ່ງທົ່ວທຸກແຂວງ.
              </p>
            </article>

            <article className="h-full bg-light-surface-container-lowest rounded-lg border border-light-outline-variant/60 p-gutter-lg shadow-sm flex flex-col gap-gutter-sm">
              <div className="w-11 h-11 rounded-md bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center">
                <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                  payments
                </span>
              </div>
              <h3 className="font-title text-title-md text-light-on-surface">
                ຊຳລະປາຍທາງ COD / QR
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                ຮອງຮັບເກັບເງິນປາຍທາງ (COD), ໂອນຜ່ານທະນາຄານ ແລະ QR Payment ສະດວກປອດໄພ.
              </p>
            </article>
          </div>
        </section>

        {/* 9. CUSTOMER REVIEWS */}
        <section className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg py-gutter-lg pb-section">
          <div className="mb-gutter-md">
            <h2 className="font-headline text-headline-md text-light-on-surface">
              ຄວາມຄິດເຫັນຈາກລູກຄ້າ
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              ສຽງຕອບຮັບຈາກລູກຄ້າທີ່ສັ່ງຊື້ຈິງ (Demo Data)
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch">
            {REVIEWS.map((review) => (
              <article
                key={review.id}
                className="h-full bg-light-surface-container-lowest rounded-lg border border-light-outline-variant/60 p-gutter-lg flex flex-col justify-between gap-gutter-md"
              >
                <div className="flex flex-col gap-gutter-sm">
                  <div className="flex items-center gap-0.5 text-light-tertiary">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <span
                        key={star}
                        className="material-symbols-outlined material-symbols-filled text-[18px]"
                        aria-hidden="true"
                      >
                        star
                      </span>
                    ))}
                  </div>
                  <p className="font-body text-body-md text-light-on-surface text-pretty">
                    {review.quote}
                  </p>
                </div>
                <div className="flex items-center justify-between pt-gutter-sm border-t border-light-outline-variant/40 gap-2">
                  <div>
                    <p className="font-title text-title-md text-light-on-surface">
                      {review.author}
                    </p>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      {review.location}
                    </p>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-md whitespace-nowrap">
                    {review.model}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <Footer onOpenPolicy={(key) => setActivePolicy(key)} />

      {/* Drawers & Modals */}
      <MobileDrawer
        isOpen={isMobileDrawerOpen}
        onClose={() => setIsMobileDrawerOpen(false)}
        onSelectBrand={handleSelectBrandAndScroll}
      />

      <CartDrawer
        isOpen={isCartOpen}
        cart={cart}
        products={PRODUCTS}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={updateCartQty}
        onRemoveItem={removeCartItem}
        onProceedToCheckout={handleProceedToCheckout}
      />

      <ProductModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onAddToCart={(prod) => addToCart(prod, false)}
        onBuyNow={(prod) => addToCart(prod, true)}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        cart={cart}
        products={PRODUCTS}
        user={user}
        onClose={() => setIsCheckoutOpen(false)}
        onConfirmOrder={handleConfirmOrder}
      />

      <AccountModal
        isOpen={isAccountOpen}
        user={user}
        orders={orders}
        onClose={() => setIsAccountOpen(false)}
        onLogin={(profile) => {
          setUser(profile);
          showToast(`ຍິນດີຕ້ອນຮັບ, ${profile.name}`);
        }}
        onLogout={() => {
          setUser(null);
          showToast('ອອກຈາກລະບົບແລ້ວ');
        }}
      />

      <PolicyModal
        policyKey={activePolicy}
        onClose={() => setActivePolicy(null)}
      />

      {/* Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-6 right-6 z-50 bg-light-inverse-surface text-light-inverse-on-surface px-gutter-md py-3 rounded-lg shadow-lg flex items-center gap-gutter-sm"
        >
          <span
            className="material-symbols-outlined text-light-inverse-primary text-[20px]"
            aria-hidden="true"
          >
            check_circle
          </span>
          <span className="font-label text-label-lg">{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
