import React, { useState } from 'react';
import { LAO_PROVINCES } from '../data/products';
import { Order, UserProfile } from '../types/store';
import { formatLAK } from '../utils/format';

interface AccountModalProps {
  isOpen: boolean;
  user: UserProfile | null;
  orders: Order[];
  onClose: () => void;
  onLogin: (user: UserProfile) => void;
  onLogout: () => void;
}

export function AccountModal({
  isOpen,
  user,
  orders,
  onClose,
  onLogin,
  onLogout,
}: AccountModalProps) {
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [province, setProvince] = useState(user?.province || LAO_PROVINCES[0]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    onLogin({
      name: name.trim(),
      phone: phone.trim(),
      province,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="account-modal-title"
    >
      <div
        onClick={onClose}
        className="fixed inset-0 bg-light-on-surface/50"
        aria-hidden="true"
      />
      <div className="relative w-full max-w-xl bg-light-surface-container-lowest rounded-xl border border-light-outline-variant shadow-2xl z-10 overflow-hidden max-h-[90vh] flex flex-col">
        <div className="p-gutter-md border-b border-light-outline-variant/60 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-light-primary text-[22px]">
              person
            </span>
            <h2
              id="account-modal-title"
              className="font-headline text-title-lg text-light-on-surface"
            >
              {user ? 'ບັນຊີສະມາຊິກ & ປະຫວັດການສັ່ງຊື້' : 'ເຂົ້າສູ່ລະບົບ / ສະໝັກສະມາຊິກ (Demo)'}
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

        <div className="p-gutter-lg overflow-y-auto flex flex-col gap-gutter-lg">
          {user ? (
            <div className="bg-light-surface-container-low rounded-lg p-gutter-md flex items-center justify-between gap-4 border border-light-outline-variant/50">
              <div>
                <p className="font-headline text-title-md text-light-on-surface">
                  {user.name}
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                  {user.phone} · {user.province}
                </p>
              </div>
              <button
                type="button"
                onClick={onLogout}
                className="px-3 py-1.5 rounded bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-md text-light-error hover:bg-light-error-container/40 cursor-pointer"
              >
                ອອກຈາກລະບົບ
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-sm">
              <p className="font-body text-body-sm text-light-on-surface-variant">
                ປ້ອນຊື່ ແລະ ເບີໂທລະສັບຂອງທ່ານເພື່ອບັນທຶກຂໍ້ມູນສຳລັບການສັ່ງຊື້ຄັ້ງຕໍ່ໄປ.
              </p>
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-light-on-surface">
                  ຊື່ສະແດງ *
                </span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="ເຊັ່ນ: ທ້າວ ອານຸສອນ"
                  className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                />
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-light-on-surface">
                    ເບີໂທລະສັບ *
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

                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-light-on-surface">
                    ແຂວງ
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
              </div>

              <button
                type="submit"
                className="mt-1 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors cursor-pointer"
              >
                ເຂົ້າສູ່ລະບົບ
              </button>
            </form>
          )}

          {/* Order History */}
          <div className="flex flex-col gap-gutter-sm">
            <h3 className="font-title text-title-md text-light-on-surface">
              ປະຫວັດການສັ່ງຊື້ ({orders.length})
            </h3>
            {orders.length === 0 ? (
              <p className="font-body text-body-sm text-light-on-surface-variant bg-light-surface-container-low rounded-md p-4 text-center">
                ທ່ານຍັງບໍ່ທັນມີປະຫວັດການສັ່ງຊື້ໃນອຸປະກອນນີ້.
              </p>
            ) : (
              <div className="flex flex-col gap-2">
                {orders.map((order) => (
                  <div
                    key={order.orderNumber}
                    className="rounded-md border border-light-outline-variant/60 p-3 bg-light-surface-container-low flex flex-col gap-1"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-label text-label-md text-light-primary tabular-nums">
                        #{order.orderNumber}
                      </span>
                      <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                        {order.createdAt}
                      </span>
                    </div>
                    <p className="font-body text-body-sm text-light-on-surface">
                      {order.items.map((i) => `${i.model} (×${i.qty})`).join(', ')}
                    </p>
                    <div className="flex items-center justify-between pt-1">
                      <span className="font-body text-body-sm text-success">
                        ຢືນຢັນແລ້ວ · {order.province}
                      </span>
                      <span className="font-label text-label-md text-light-on-surface tabular-nums">
                        {formatLAK(order.total)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
