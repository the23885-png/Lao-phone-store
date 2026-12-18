interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectBrand: (brand: string) => void;
}

const MOBILE_BRANDS = [
  { brand: 'all', label: 'ໂທລະສັບທັງໝົດ' },
  { brand: 'Apple', label: 'Apple iPhone' },
  { brand: 'Samsung', label: 'Samsung Galaxy' },
  { brand: 'Xiaomi', label: 'Xiaomi' },
  { brand: 'OPPO', label: 'OPPO' },
  { brand: 'vivo', label: 'vivo' },
  { brand: 'HONOR', label: 'HONOR' },
];

export function MobileDrawer({ isOpen, onClose, onSelectBrand }: MobileDrawerProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex">
      <div
        onClick={onClose}
        className="fixed inset-0 bg-light-on-surface/40"
        aria-hidden="true"
      />
      <aside
        aria-label="ເມນູນຳທາງມືຖື"
        className="relative w-72 max-w-[85vw] bg-light-surface-container-lowest min-h-screen p-gutter-lg flex flex-col gap-gutter-md z-10 shadow-xl"
      >
        <div className="flex items-center justify-between pb-3 border-b border-light-outline-variant/60">
          <span className="font-headline text-title-lg text-light-primary">
            LAO PHONE STORE
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="ປິດເມນູ"
            className="w-9 h-9 rounded-full bg-light-surface-container-low flex items-center justify-center hover:bg-light-surface-container cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <nav className="flex flex-col gap-1">
          <a
            href="#top"
            onClick={onClose}
            className="px-3 py-2.5 rounded font-label text-label-lg bg-light-secondary-container text-light-on-secondary-container"
          >
            ໜ້າຫຼັກ
          </a>

          {MOBILE_BRANDS.map((item) => (
            <button
              key={item.brand}
              type="button"
              onClick={() => {
                onSelectBrand(item.brand);
                onClose();
              }}
              className="text-left px-3 py-2.5 rounded font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
            >
              {item.label}
            </button>
          ))}

          <a
            href="#promotions-section"
            onClick={onClose}
            className="px-3 py-2.5 rounded font-label text-label-lg text-light-tertiary hover:bg-light-tertiary-container"
          >
            ໂປຣໂມຊັນ
          </a>
          <a
            href="#footer-contact"
            onClick={onClose}
            className="px-3 py-2.5 rounded font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-low"
          >
            ຕິດຕໍ່ຮ້ານ
          </a>
        </nav>
      </aside>
    </div>
  );
}
