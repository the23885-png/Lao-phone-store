import { HERO_BANNER_IMAGE } from '../data/products';
import { ProductImage } from './ProductImage';

export function HeroSection() {
  return (
    <section className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg pt-gutter-lg pb-gutter-md">
      <div className="relative rounded-xl overflow-hidden bg-light-surface-container-lowest border border-light-outline-variant/60 shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 p-gutter-lg lg:p-12 flex flex-col justify-center gap-gutter-md z-10">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-md">
                <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                  bolt
                </span>
                ໂປຣໂມຊັນພິເສດ 2026
              </span>
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-success-container text-on-success-container font-label text-label-md">
                ເຄື່ອງໃໝ່ 100% ແກະກ່ອງ
              </span>
            </div>

            <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
              ສະມາດໂຟນລຸ້ນໃໝ່ລ່າສຸດ ຮັບປະກັນສູນ 100%
            </h1>

            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
              ຄົບທຸກຍີ່ຫໍ້ຊັ້ນນຳ Apple, Samsung, Xiaomi, OPPO, vivo ແລະ HONOR. ລາຄາໂປ່ງໃສເປັນເງິນກີບ (Demo Data) ພ້ອມບໍລິການຈັດສົ່ງທົ່ວປະເທດລາວ ແລະ ຊຳລະເງິນປາຍທາງ.
            </p>

            <div className="flex flex-wrap items-center gap-gutter-sm pt-gutter-xs">
              <a
                href="#featured-section"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors"
              >
                <span className="font-label text-label-lg">ຊື້ເລີຍ (Shop Now)</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_forward
                </span>
              </a>
              <a
                href="#promotions-section"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-light-surface-container-low text-light-on-surface border border-light-outline-variant hover:bg-light-secondary-container transition-colors"
              >
                <span className="font-label text-label-lg">ເບິ່ງໂປຣໂມຊັນ</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 h-64 sm:h-80 lg:h-[420px] relative bg-light-surface-container-low overflow-hidden">
            <ProductImage
              src={HERO_BANNER_IMAGE}
              alt="ໂທລະສັບສະມາດໂຟນ Flagship ລຸ້ນໃໝ່ 100%"
              className="w-full h-full object-cover"
              loading="eager"
              fallbackLabel="Flagship Smartphones 2026"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
