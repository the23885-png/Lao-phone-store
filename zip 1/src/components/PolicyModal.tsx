interface PolicyModalProps {
  policyKey: 'warranty' | 'return' | 'shipping' | 'support' | null;
  onClose: () => void;
}

const POLICY_DETAILS = {
  warranty: {
    title: 'ນະໂຍບາຍການຮັບປະກັນ 1 ປີ',
    icon: 'shield',
    points: [
      'ສິນຄ້າທຸກເຄື່ອງເປັນເຄື່ອງໃໝ່ 100% ແກະກ່ອງ ບໍ່ມີເຄື່ອງມືສອງ ຫຼື Refurbished.',
      'ຮັບປະກັນສູນບໍລິການຢ່າງເປັນທາງການ 12 ເດືອນເຕັມ ສຳລັບອາໄຫຼ່ ແລະ ລະບົບຊອບແວ.',
      'ກວດເຊັກເລກ IMEI ກ່ອນຮັບເຄື່ອງໄດ້ທຸກລຸ້ນ.',
    ],
  },
  return: {
    title: 'ນະໂຍບາຍການປ່ຽນ-ຄືນສິນຄ້າ 7 ວັນ',
    icon: 'autorenew',
    points: [
      'ປ່ຽນເຄື່ອງໃໝ່ໃຫ້ທັນທີພາຍໃນ 7 ວັນ ຫາກພົບບັນຫາຈາກໂຮງງານຜູ້ຜະລິດ.',
      'ເຄື່ອງຕ້ອງຢູ່ໃນສະພາບສົມບູນ ບໍ່ມີຮອຍແຕກ, ບໍ່ຖືກນ້ຳ ແລະ ມີກ່ອງພ້ອມອຸປະກອນຄົບຊຸດ.',
      'ບໍ່ມີຄ່າໃຊ້ຈ່າຍເພີ່ມເຕີມໃນການກວດສອບ ແລະ ປ່ຽນເຄື່ອງໃໝ່.',
    ],
  },
  shipping: {
    title: 'ເງື່ອນໄຂການຈັດສົ່ງທົ່ວປະເທດ',
    icon: 'local_shipping',
    points: [
      'ສົ່ງຟຣີທົ່ວປະເທດລາວ ເມື່ອສັ່ງຊື້ຄົບ 5,000,000 ₭ ຂຶ້ນໄປ.',
      'ນະຄອນຫຼວງວຽງຈັນ: ສົ່ງດ່ວນພາຍໃນ 2 ຊົ່ວໂມງ ຮອງຮັບເກັບເງິນປາຍທາງ (COD).',
      'ຕ່າງແຂວງ: ຝາກຜ່ານຂົນສົ່ງ ຮຸ່ງອາລຸນ, ອານຸສິດ ແລະ ມີໄຊ ຮອດພາຍໃນ 1-2 ວັນ.',
    ],
  },
  support: {
    title: 'ຕິດຕໍ່ຝ່າຍບໍລິການລູກຄ້າ',
    icon: 'support_agent',
    points: [
      'ສາຍດ່ວນ / WhatsApp: 020 5555 8899 (ເປີດບໍລິການ 09:00 - 20:30 ທຸກວັນ).',
      'ສາຂາຫຼັກ: ຖະໜົນລ້ານຊ້າງ, ບ້ານຫັດສະດີ, ເມືອງຈັນທະບູລີ, ນະຄອນຫຼວງວຽງຈັນ.',
      'ໃຫ້ຄຳປຶກສາການເລືອກລຸ້ນ ແລະ ການໂອນຍ້າຍຂໍ້ມູນຟຣີ.',
    ],
  },
};

export function PolicyModal({ policyKey, onClose }: PolicyModalProps) {
  if (!policyKey) return null;
  const info = POLICY_DETAILS[policyKey];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="policy-modal-title"
    >
      <div
        onClick={onClose}
        className="fixed inset-0 bg-light-on-surface/50"
        aria-hidden="true"
      />
      <div className="relative w-full max-w-lg bg-light-surface-container-lowest rounded-xl border border-light-outline-variant shadow-2xl z-10 overflow-hidden">
        <div className="p-gutter-md border-b border-light-outline-variant/60 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-light-primary text-[22px]">
              {info.icon}
            </span>
            <h2
              id="policy-modal-title"
              className="font-headline text-title-lg text-light-on-surface"
            >
              {info.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="ປິດໜ້າຕ່າງ"
            className="w-9 h-9 rounded-full bg-light-surface-container-low flex items-center justify-center hover:bg-light-surface-container cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <div className="p-gutter-lg flex flex-col gap-3">
          {info.points.map((point, idx) => (
            <div key={idx} className="flex items-start gap-2.5">
              <span className="material-symbols-outlined text-success text-[18px] mt-0.5 shrink-0">
                check_circle
              </span>
              <p className="font-body text-body-md text-light-on-surface text-pretty">
                {point}
              </p>
            </div>
          ))}
          <button
            type="button"
            onClick={onClose}
            className="mt-3 w-full py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors cursor-pointer"
          >
            ເຂົ້າໃຈແລ້ວ
          </button>
        </div>
      </div>
    </div>
  );
}
