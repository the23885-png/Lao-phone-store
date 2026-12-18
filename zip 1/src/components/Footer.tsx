interface FooterProps {
  onOpenPolicy: (policyKey: 'warranty' | 'return' | 'shipping' | 'support') => void;
}

export function Footer({ onOpenPolicy }: FooterProps) {
  return (
    <footer
      id="footer-contact"
      className="bg-light-inverse-surface text-light-inverse-on-surface pt-12 pb-24"
    >
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-xl pb-8 border-b border-light-outline/30">
          {/* About Store */}
          <div className="flex flex-col gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm">
              <div className="w-9 h-9 rounded-md bg-light-primary text-light-on-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  smartphone
                </span>
              </div>
              <span className="font-headline text-title-lg text-light-inverse-on-surface">
                LAO PHONE STORE
              </span>
            </div>
            <p className="font-body text-body-md text-light-inverse-on-surface/80 text-pretty">
              ຮ້ານຈຳໜ່າຍໂທລະສັບສະມາດໂຟນໃໝ່ 100% ຄົບວົງຈອນສຳລັບລູກຄ້າໃນປະເທດລາວ ພ້ອມການຮັບປະກັນສູນມາດຕະຖານ.
            </p>
            <div className="flex items-center gap-gutter-sm pt-2">
              <span className="px-2.5 py-1 rounded bg-light-surface-container-highest text-light-on-surface font-label text-label-md">
                Facebook
              </span>
              <span className="px-2.5 py-1 rounded bg-light-surface-container-highest text-light-on-surface font-label text-label-md">
                WhatsApp
              </span>
              <span className="px-2.5 py-1 rounded bg-light-surface-container-highest text-light-on-surface font-label text-label-md">
                TikTok
              </span>
            </div>
          </div>

          {/* Customer Service & Policies */}
          <div className="flex flex-col gap-gutter-sm">
            <h3 className="font-title text-title-md text-light-inverse-on-surface">
              ບໍລິການລູກຄ້າ &amp; ນະໂຍບາຍ
            </h3>
            <ul className="flex flex-col gap-2 font-body text-body-md text-light-inverse-on-surface/80">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenPolicy('warranty')}
                  className="hover:text-light-inverse-primary text-left cursor-pointer"
                >
                  ນະໂຍບາຍການຮັບປະກັນ 1 ປີ
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenPolicy('return')}
                  className="hover:text-light-inverse-primary text-left cursor-pointer"
                >
                  ນະໂຍບາຍການປ່ຽນ-ຄືນສິນຄ້າ 7 ວັນ
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenPolicy('shipping')}
                  className="hover:text-light-inverse-primary text-left cursor-pointer"
                >
                  ເງື່ອນໄຂການຈັດສົ່ງທົ່ວປະເທດ
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenPolicy('support')}
                  className="hover:text-light-inverse-primary text-left cursor-pointer"
                >
                  ຕິດຕໍ່ຝ່າຍບໍລິການລູກຄ້າ
                </button>
              </li>
            </ul>
          </div>

          {/* Payment & Shipping */}
          <div className="flex flex-col gap-gutter-sm">
            <h3 className="font-title text-title-md text-light-inverse-on-surface">
              ການຊຳລະເງິນ &amp; ຈັດສົ່ງ
            </h3>
            <ul className="flex flex-col gap-2 font-body text-body-md text-light-inverse-on-surface/80">
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  check_circle
                </span>
                <span>ເກັບເງິນປາຍທາງ (COD)</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  check_circle
                </span>
                <span>ໂອນຜ່ານທະນາຄານ (BCEL / LDB / JDB)</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  check_circle
                </span>
                <span>LAO QR Payment (Demo)</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  local_shipping
                </span>
                <span>ຂົນສົ່ງຮຸ່ງອາລຸນ / ອານຸສິດ / ມີໄຊ</span>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div className="flex flex-col gap-gutter-sm">
            <h3 className="font-title text-title-md text-light-inverse-on-surface">
              ຂໍ້ມູນຕິດຕໍ່ຮ້ານ
            </h3>
            <ul className="flex flex-col gap-2 font-body text-body-md text-light-inverse-on-surface/80">
              <li className="flex items-start gap-2">
                <span className="material-symbols-outlined text-[18px] mt-0.5 shrink-0" aria-hidden="true">
                  location_on
                </span>
                <span>
                  ຖະໜົນລ້ານຊ້າງ, ບ້ານຫັດສະດີ, ເມືອງຈັນທະບູລີ, ນະຄອນຫຼວງວຽງຈັນ
                </span>
              </li>
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px] shrink-0" aria-hidden="true">
                  call
                </span>
                <span className="tabular-nums">020 5555 8899</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px] shrink-0" aria-hidden="true">
                  schedule
                </span>
                <span>ເປີດບໍລິການ: 09:00 - 20:30 ທຸກວັນ</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-gutter-sm font-body text-body-sm text-light-inverse-on-surface/70">
          <p>© 2026 LAO PHONE STORE. ສະຫງວນລິຂະສິດ. (ລາຄາ ແລະ ຂໍ້ມູນສິນຄ້າເປັນ Demo Data)</p>
          <p>ສ້າງສັນສຳລັບຕະຫຼາດສະມາດໂຟນປະເທດລາວ</p>
        </div>
      </div>
    </footer>
  );
}
