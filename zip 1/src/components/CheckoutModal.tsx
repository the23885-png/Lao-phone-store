import React, { useEffect, useState } from 'react';
import { LAO_PROVINCES, SHIPPING_CARRIERS } from '../data/products';
import { CartItem, Order, PaymentMethod, Product, UserProfile } from '../types/store';
import {
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_FEE,
  formatLAK,
} from '../utils/format';

interface CheckoutModalProps {
  isOpen: boolean;
  cart: CartItem[];
  products: Product[];
  user: UserProfile | null;
  onClose: () => void;
  onConfirmOrder: (order: Order) => void;
}

export function CheckoutModal({
  isOpen,
  cart,
  products,
  user,
  onClose,
  onConfirmOrder,
}: CheckoutModalProps) {
  const [customerName, setCustomerName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [province, setProvince] = useState(user?.province || LAO_PROVINCES[0]);
  const [address, setAddress] = useState('');
  const [shippingCarrier, setShippingCarrier] = useState(SHIPPING_CARRIERS[0]);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod');
  const [errorMessage, setErrorMessage] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  useEffect(() => {
    if (isOpen && user && !confirmedOrder) {
      setCustomerName((prev) => prev || user.name);
      setPhone((prev) => prev || user.phone);
      setProvince(user.province || LAO_PROVINCES[0]);
    }
  }, [isOpen, user, confirmedOrder]);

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
  const shippingFee =
    subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
  const total = subtotal + shippingFee;

  const handleClose = () => {
    setConfirmedOrder(null);
    setErrorMessage('');
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || !address.trim()) {
      setErrorMessage('ກະລຸນາປ້ອນຊື່ຜູ້ຮັບ, ເບີໂທ ແລະ ທີ່ຢູ່ຈັດສົ່ງໃຫ້ຄົບຖ້ວນ');
      return;
    }

    const orderNumber = `LPS-${Math.floor(100000 + Math.random() * 900000)}`;
    const newOrder: Order = {
      orderNumber,
      createdAt: new Date().toLocaleString('en-GB'),
      customerName: customerName.trim(),
      phone: phone.trim(),
      province,
      address: address.trim(),
      shippingCarrier,
      paymentMethod,
      subtotal,
      shippingFee,
      total,
      items: detailedItems.map(({ product, qty }) => ({
        productId: product.id,
        model: product.model,
        name: product.name,
        unitPrice: product.promoPrice,
        qty,
        image: product.image,
      })),
    };

    setErrorMessage('');
    setConfirmedOrder(newOrder);
    onConfirmOrder(newOrder);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-modal-title"
    >
      <div
        onClick={handleClose}
        className="fixed inset-0 bg-light-on-surface/50"
        aria-hidden="true"
      />
      <div className="relative w-full max-w-2xl bg-light-surface-container-lowest rounded-xl border border-light-outline-variant shadow-2xl z-10 overflow-hidden max-h-[90vh] flex flex-col">
        <div className="p-gutter-md border-b border-light-outline-variant/60 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-light-primary text-[22px]">
              {confirmedOrder ? 'task_alt' : 'shopping_bag'}
            </span>
            <h2
              id="checkout-modal-title"
              className="font-headline text-title-lg text-light-on-surface"
            >
              {confirmedOrder
                ? 'ຢືນຢັນຄຳສັ່ງຊື້ສຳເລັດ'
                : 'ຢືນຢັນການສັ່ງຊື້ (Checkout Demo)'}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="ປິດໜ້າຕ່າງ"
            className="w-9 h-9 rounded-full bg-light-surface-container-low flex items-center justify-center hover:bg-light-surface-container cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <div className="p-gutter-lg overflow-y-auto">
          {confirmedOrder ? (
            <div className="flex flex-col gap-gutter-md">
              <div className="rounded-lg bg-success-container text-on-success-container p-gutter-md flex items-start gap-3">
                <span className="material-symbols-outlined text-[26px] shrink-0">
                  verified
                </span>
                <div>
                  <p className="font-headline text-title-md">
                    Order #{confirmedOrder.orderNumber} ໄດ້ຮັບການຢືນຢັນແລ້ວ
                  </p>
                  <p className="font-body text-body-sm mt-1">
                    ທີມງານ LAO PHONE STORE ກຳລັງກຽມຈັດສົ່ງເຄື່ອງໃໝ່ແກະກ່ອງໃຫ້ທ່ານ (Demo Order)
                  </p>
                </div>
              </div>

              <div className="bg-light-surface-container-low rounded-lg p-gutter-md grid grid-cols-1 sm:grid-cols-2 gap-3 font-body text-body-sm">
                <div>
                  <span className="text-light-on-surface-variant">ຜູ້ຮັບສິນຄ້າ:</span>{' '}
                  <strong className="text-light-on-surface">{confirmedOrder.customerName}</strong>
                </div>
                <div>
                  <span className="text-light-on-surface-variant">ເບີໂທຕິດຕໍ່:</span>{' '}
                  <strong className="text-light-on-surface tabular-nums">
                    {confirmedOrder.phone}
                  </strong>
                </div>
                <div className="sm:col-span-2">
                  <span className="text-light-on-surface-variant">ທີ່ຢູ່ຈັດສົ່ງ:</span>{' '}
                  <strong className="text-light-on-surface">
                    {confirmedOrder.address}, {confirmedOrder.province}
                  </strong>
                </div>
                <div>
                  <span className="text-light-on-surface-variant">ການຂົນສົ່ງ:</span>{' '}
                  <strong className="text-light-on-surface">
                    {confirmedOrder.shippingCarrier}
                  </strong>
                </div>
                <div>
                  <span className="text-light-on-surface-variant">ການຊຳລະ:</span>{' '}
                  <strong className="text-light-on-surface">
                    {confirmedOrder.paymentMethod === 'cod'
                      ? 'ເກັບເງິນປາຍທາງ (COD)'
                      : confirmedOrder.paymentMethod === 'bank_transfer'
                        ? 'ໂອນຜ່ານທະນາຄານ (BCEL / LDB / JDB)'
                        : 'LAO QR Payment'}
                  </strong>
                </div>
              </div>

              <div className="border border-light-outline-variant/60 rounded-lg divide-y divide-light-outline-variant/40">
                {confirmedOrder.items.map((item) => (
                  <div
                    key={item.productId}
                    className="p-3 flex items-center justify-between gap-3 font-body text-body-md"
                  >
                    <span className="text-light-on-surface">
                      {item.model} × {item.qty}
                    </span>
                    <span className="font-semibold text-light-on-surface tabular-nums">
                      {formatLAK(item.unitPrice * item.qty)}
                    </span>
                  </div>
                ))}
                <div className="p-3 flex items-center justify-between font-headline text-title-md text-light-primary bg-light-surface-container-low">
                  <span>ຍອດຊຳລະລວມ</span>
                  <span className="tabular-nums">{formatLAK(confirmedOrder.total)}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleClose}
                className="w-full py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors cursor-pointer"
              >
                ກັບຄືນສູ່ໜ້າຮ້ານ
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
              {errorMessage && (
                <div className="p-3 rounded bg-light-error-container text-light-on-error-container font-body text-body-sm">
                  {errorMessage}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-light-on-surface">
                    ຊື່ ແລະ ນາມສະກຸນຜູ້ຮັບ *
                  </span>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="ເຊັ່ນ: ທ້າວ ສົມຊາຍ ພ."
                    className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-light-on-surface">
                    ເບີໂທລະສັບ (WhatsApp) *
                  </span>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="020 XXXX XXXX"
                    className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none tabular-nums"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-light-on-surface">
                    ແຂວງ / ນະຄອນຫຼວງ
                  </span>
                  <select
                    value={province}
                    onChange={(e) => setProvince(e.target.value)}
                    className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                  >
                    {LAO_PROVINCES.map((prov) => (
                      <option key={prov} value={prov}>
                        {prov}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-light-on-surface">
                    ບໍລິສັດຂົນສົ່ງ
                  </span>
                  <select
                    value={shippingCarrier}
                    onChange={(e) => setShippingCarrier(e.target.value)}
                    className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                  >
                    {SHIPPING_CARRIERS.map((carrier) => (
                      <option key={carrier} value={carrier}>
                        {carrier}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-light-on-surface">
                  ບ້ານ, ເມືອງ, ຈຸດສັງເກດ ຫຼື ສາຂາຂົນສົ່ງ *
                </span>
                <textarea
                  rows={2}
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="ເຊັ່ນ: ບ້ານຫັດສະດີ, ເມືອງຈັນທະບູລີ (ຫຼື ຝາກສາຂາຮຸ່ງອາລຸນ...)"
                  className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                />
              </label>

              <div className="flex flex-col gap-2">
                <span className="font-label text-label-md text-light-on-surface">
                  ວິທີການຊຳລະເງິນ
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {[
                    { id: 'cod' as PaymentMethod, label: 'ເກັບເງິນປາຍທາງ (COD)', icon: 'payments' },
                    { id: 'bank_transfer' as PaymentMethod, label: 'ໂອນຜ່ານທະນາຄານ', icon: 'account_balance' },
                    { id: 'lao_qr' as PaymentMethod, label: 'LAO QR Payment', icon: 'qr_code_2' },
                  ].map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setPaymentMethod(option.id)}
                      className={`p-3 rounded-md border text-left flex items-center gap-2 transition-colors cursor-pointer ${
                        paymentMethod === option.id
                          ? 'border-light-primary bg-light-secondary-container/40 text-light-on-surface'
                          : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant hover:bg-light-surface-container-low'
                      }`}
                    >
                      <span className="material-symbols-outlined text-[20px] text-light-primary">
                        {option.icon}
                      </span>
                      <span className="font-label text-label-md">{option.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-light-surface-container-low rounded-lg p-gutter-md flex flex-col gap-2 border border-light-outline-variant/50">
                <div className="flex items-center justify-between font-body text-body-sm text-light-on-surface-variant">
                  <span>ຈຳນວນສິນຄ້າ ({detailedItems.reduce((s, i) => s + i.qty, 0)} ເຄື່ອງ)</span>
                  <span className="tabular-nums">{formatLAK(subtotal)}</span>
                </div>
                <div className="flex items-center justify-between font-body text-body-sm text-light-on-surface-variant">
                  <span>ຄ່າຈັດສົ່ງ</span>
                  <span className="tabular-nums">
                    {shippingFee === 0 ? 'ຟຣີ (0 ₭)' : formatLAK(shippingFee)}
                  </span>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-light-outline-variant/60 font-headline text-title-lg text-light-primary">
                  <span>ຍອດລວມທັງໝົດ</span>
                  <span className="tabular-nums">{formatLAK(total)}</span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors cursor-pointer"
              >
                ຢືນຢັນການສັ່ງຊື້
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
