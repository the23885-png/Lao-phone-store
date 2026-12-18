import React, { useEffect, useRef, useState } from 'react';
import { Product, UserProfile } from '../types/store';
import { formatLAK } from '../utils/format';
import { ProductImage } from './ProductImage';

interface HeaderProps {
  products: Product[];
  cartCount: number;
  activeBrand: string;
  user: UserProfile | null;
  onSelectBrand: (brand: string) => void;
  onOpenCart: () => void;
  onOpenLogin: () => void;
  onOpenMobileMenu: () => void;
  onOpenProductDetail: (product: Product) => void;
}

const NAV_BRANDS = ['Apple', 'Samsung', 'Xiaomi', 'OPPO', 'vivo', 'HONOR'];

export function Header({
  products,
  cartCount,
  activeBrand,
  user,
  onSelectBrand,
  onOpenCart,
  onOpenLogin,
  onOpenMobileMenu,
  onOpenProductDetail,
}: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  const trimmedQuery = searchQuery.trim().toLowerCase();
  const searchMatches = trimmedQuery
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(trimmedQuery) ||
          p.brand.toLowerCase().includes(trimmedQuery) ||
          p.model.toLowerCase().includes(trimmedQuery)
      )
    : [];

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(e.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener('click', handleOutsideClick);
    return () => document.removeEventListener('click', handleOutsideClick);
  }, []);

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setIsDropdownOpen(value.trim().length > 0);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setIsDropdownOpen(true);
    }
  };

  return (
    <>
      {/* Top Utility Announcement Bar */}
      <div className="bg-light-primary text-light-on-primary py-2 px-gutter-md lg:px-gutter-lg">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm">
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              verified
            </span>
            <span className="font-label text-label-md">
              ໂທລະສັບໃໝ່ 100% ແກະກ່ອງເທົ່ານັ້ນ · ຮັບປະກັນສູນ 1 ປີ · ຈັດສົ່ງທົ່ວປະເທດລາວ
            </span>
          </div>
          <div className="flex items-center gap-gutter-md">
            <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md">
              Demo Data (LAK)
            </span>
            <a
              href="#footer-contact"
              className="hidden sm:inline-flex items-center gap-1 font-label text-label-md text-light-on-primary hover:underline"
            >
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                call
              </span>
              <span className="tabular-nums">020 5555 8899</span>
            </a>
          </div>
        </div>
      </div>

      {/* Sticky Main Header & Navigation */}
      <header className="sticky top-0 z-40 bg-light-surface-container-lowest border-b border-light-outline-variant/70 shadow-sm">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg py-3 flex items-center justify-between gap-2 sm:gap-gutter-md">
          {/* Mobile Menu Button + Logo */}
          <div className="flex items-center gap-2 sm:gap-gutter-sm min-w-0">
            <button
              type="button"
              onClick={onOpenMobileMenu}
              aria-label="ເປີດເມນູນຳທາງ"
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant/60 hover:bg-light-surface-container transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                menu
              </span>
            </button>

            <a href="#top" className="flex items-center gap-2 sm:gap-gutter-sm group min-w-0">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-md bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                  smartphone
                </span>
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-headline text-title-md sm:text-title-lg text-light-on-surface leading-tight tracking-tight truncate">
                  LAO PHONE STORE
                </span>
                <span className="hidden sm:block font-body text-body-sm text-light-primary leading-tight">
                  ໂທລະສັບມືຖືໃໝ່ 100%
                </span>
              </div>
            </a>
          </div>

          {/* Desktop Searchbar */}
          <div ref={searchContainerRef} className="hidden md:block flex-1 max-w-xl relative">
            <form
              onSubmit={handleSearchSubmit}
              role="search"
              className="relative flex items-center w-full bg-light-surface-container-low rounded-full border border-light-outline-variant focus-within:border-light-primary focus-within:bg-light-surface-container-lowest transition-colors"
            >
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                onFocus={() => {
                  if (searchQuery.trim()) setIsDropdownOpen(true);
                }}
                aria-label="ຄົ້ນຫາໂທລະສັບ"
                placeholder="ຄົ້ນຫາລຸ້ນ, ຍີ່ຫໍ້ (ເຊັ່ນ iPhone 16, Samsung, Xiaomi)..."
                className="w-full bg-transparent border-0 pl-gutter-md pr-12 py-2 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:ring-0 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="ຄົ້ນຫາ"
                className="absolute right-1.5 inline-flex items-center justify-center w-8 h-8 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  search
                </span>
              </button>
            </form>

            {/* Live Search Dropdown */}
            {isDropdownOpen && trimmedQuery && (
              <div className="absolute left-0 right-0 mt-2 bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-lg z-50 max-h-96 overflow-y-auto">
                <div className="divide-y divide-light-outline-variant/40">
                  {searchMatches.length === 0 ? (
                    <div className="p-4 text-center font-body text-body-md text-light-on-surface-variant">
                      ບໍ່ພົບສິນຄ້າ "{searchQuery}"
                    </div>
                  ) : (
                    searchMatches.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => {
                          setIsDropdownOpen(false);
                          onOpenProductDetail(p);
                        }}
                        className="w-full text-left px-4 py-2.5 flex items-center gap-3 hover:bg-light-surface-container-low transition-colors cursor-pointer"
                      >
                        <div className="w-10 h-10 rounded bg-light-surface-container-low p-1 shrink-0 overflow-hidden">
                          <ProductImage src={p.image} alt={p.model} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-title text-title-md text-light-on-surface truncate">
                            {p.name}
                          </p>
                          <p className="font-body text-body-sm text-light-primary tabular-nums">
                            {formatLAK(p.promoPrice)}
                          </p>
                        </div>
                      </button>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Header Actions: Login & Cart */}
          <div className="flex items-center gap-1.5 sm:gap-gutter-sm shrink-0">
            <button
              type="button"
              onClick={onOpenLogin}
              className="inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-gutter-md py-2 min-h-10 rounded bg-light-surface-container-low text-light-on-surface border border-light-outline-variant/80 hover:bg-light-secondary-container hover:text-light-on-secondary-container transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                person
              </span>
              <span className="hidden sm:inline font-label text-label-lg max-w-[140px] truncate">
                {user ? user.name : 'ເຂົ້າສູ່ລະບົບ'}
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label="ເປີດກະຕ່າສິນຄ້າ"
              className="relative inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-gutter-md py-2 min-h-10 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                shopping_cart
              </span>
              <span className="hidden sm:inline font-label text-label-lg">ກະຕ່າ</span>
              <span
                role="status"
                className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-light-surface-container-lowest text-light-primary font-label text-label-md tabular-nums"
              >
                {cartCount}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="md:hidden px-gutter-md pb-3 relative">
          <form
            onSubmit={handleSearchSubmit}
            role="search"
            className="relative flex items-center w-full bg-light-surface-container-low rounded-full border border-light-outline-variant"
          >
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              aria-label="ຄົ້ນຫາໂທລະສັບ"
              placeholder="ຄົ້ນຫາລຸ້ນ ຫຼື ຍີ່ຫໍ້..."
              className="w-full bg-transparent border-0 pl-gutter-md pr-10 py-1.5 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:ring-0 focus:outline-none"
            />
            <button
              type="submit"
              aria-label="ຄົ້ນຫາ"
              className="absolute right-1.5 inline-flex items-center justify-center w-7 h-7 rounded-full bg-light-primary text-light-on-primary"
            >
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                search
              </span>
            </button>
          </form>

          {isDropdownOpen && trimmedQuery && (
            <div className="md:hidden absolute left-4 right-4 mt-2 bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-lg z-50 max-h-80 overflow-y-auto divide-y divide-light-outline-variant/40">
              {searchMatches.length === 0 ? (
                <div className="p-4 text-center font-body text-body-md text-light-on-surface-variant">
                  ບໍ່ພົບສິນຄ້າ "{searchQuery}"
                </div>
              ) : (
                searchMatches.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      setIsDropdownOpen(false);
                      onOpenProductDetail(p);
                    }}
                    className="w-full text-left px-4 py-2.5 flex items-center gap-3 hover:bg-light-surface-container-low"
                  >
                    <div className="w-10 h-10 rounded bg-light-surface-container-low p-1 shrink-0 overflow-hidden">
                      <ProductImage src={p.image} alt={p.model} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-title text-title-md text-light-on-surface truncate">
                        {p.name}
                      </p>
                      <p className="font-body text-body-sm text-light-primary tabular-nums">
                        {formatLAK(p.promoPrice)}
                      </p>
                    </div>
                  </button>
                ))
              )}
            </div>
          )}
        </div>

        {/* Desktop Category Navigation Bar */}
        <nav
          aria-label="ເມນູຫຼັກ"
          className="hidden lg:block bg-light-surface-container-low border-t border-light-outline-variant/50"
        >
          <div className="max-w-7xl mx-auto px-gutter-lg flex items-center justify-between gap-4">
            <ul className="flex items-center gap-1 py-1.5 overflow-x-auto">
              <li>
                <a
                  href="#top"
                  onClick={() => onSelectBrand('all')}
                  className="px-3 py-1.5 rounded font-label text-label-lg bg-light-primary text-light-on-primary transition-colors whitespace-nowrap shrink-0 inline-block"
                >
                  ໜ້າຫຼັກ
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectBrand('all')}
                  className={`px-3 py-1.5 rounded font-label text-label-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeBrand === 'all'
                      ? 'bg-light-secondary-container text-light-on-secondary-container'
                      : 'text-light-on-surface hover:bg-light-secondary-container hover:text-light-on-secondary-container'
                  }`}
                >
                  ໂທລະສັບທັງໝົດ
                </button>
              </li>
              {NAV_BRANDS.map((brand) => (
                <li key={brand}>
                  <button
                    type="button"
                    onClick={() => onSelectBrand(brand)}
                    className={`px-3 py-1.5 rounded font-label text-label-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      activeBrand === brand
                        ? 'bg-light-secondary-container text-light-on-secondary-container'
                        : 'text-light-on-surface hover:bg-light-secondary-container hover:text-light-on-secondary-container'
                    }`}
                  >
                    {brand}
                  </button>
                </li>
              ))}
              <li>
                <a
                  href="#promotions-section"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded font-label text-label-lg text-light-tertiary hover:bg-light-tertiary-container transition-colors whitespace-nowrap shrink-0"
                >
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    local_fire_department
                  </span>
                  <span>ໂປຣໂມຊັນ</span>
                </a>
              </li>
              <li>
                <a
                  href="#footer-contact"
                  className="px-3 py-1.5 rounded font-label text-label-lg text-light-on-surface hover:bg-light-secondary-container hover:text-light-on-secondary-container transition-colors whitespace-nowrap shrink-0 inline-block"
                >
                  ຕິດຕໍ່
                </a>
              </li>
            </ul>
            <span className="font-body text-body-sm text-light-on-surface-variant shrink-0 whitespace-nowrap">
              ສາຂານະຄອນຫຼວງວຽງຈັນ · ສົ່ງທົ່ວລາວ
            </span>
          </div>
        </nav>
      </header>
    </>
  );
}
