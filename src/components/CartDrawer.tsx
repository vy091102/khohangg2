import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, Minus, Plus, Trash2, X } from 'lucide-react';
import { formatVND } from '../data/pizzas';
import { CartItem, OrderReceipt } from '../types/pizza';
import { ResilientImage } from './ResilientImage';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  lastReceipt: OrderReceipt | null;
  onClose: () => void;
  onUpdateQuantity: (cartId: string, delta: number) => void;
  onRemoveItem: (cartId: string) => void;
  onPlaceOrder: (receipt: OrderReceipt) => void;
  onClearReceipt: () => void;
}

const FREE_DELIVERY_THRESHOLD = 160;
const STANDARD_DELIVERY_FEE = 10;

export function CartDrawer({
  isOpen,
  items,
  lastReceipt,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onPlaceOrder,
  onClearReceipt,
}: CartDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [note, setNote] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'vietqr'>('cod');
  const [formError, setFormError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );
  const deliveryFee =
    items.length === 0 || subtotal >= FREE_DELIVERY_THRESHOLD
      ? 0
      : STANDARD_DELIVERY_FEE;
  const total = subtotal + deliveryFee;
  const amountRemainingForFree = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);

  const handleCheckout = (e: FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || !address.trim()) {
      setFormError('请完整填写收货人姓名、联系电话与配送地址。');
      return;
    }
    setFormError('');
    const orderCode = `FR-${Math.floor(1000 + Math.random() * 9000)}`;
    const receipt: OrderReceipt = {
      orderCode,
      customerName: customerName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      note: note.trim(),
      paymentMethod,
      items: [...items],
      subtotal,
      deliveryFee,
      total,
      createdAt: new Date().toLocaleTimeString('zh-CN', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };
    onPlaceOrder(receipt);
    setNote('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="购物车与结算"
      onClick={onClose}
    >
      <div
        className="bg-white w-full max-w-md h-full flex flex-col border-l border-[#E2E2DE] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-6 py-4 border-b border-[#E2E2DE] flex items-center justify-between">
          <div>
            <h2 className="font-serif text-xl font-bold text-[#18181B]">
              {lastReceipt && items.length === 0 ? '订单确认凭证' : '您的购物车'}
            </h2>
            {items.length > 0 && (
              <p className="text-xs text-[#52525B] mt-0.5 tabular-nums">
                共 {items.reduce((s, i) => s + i.quantity, 0)} 件商品 · 约 30 分钟热送达
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="关闭购物车"
            className="w-10 h-10 rounded-lg flex items-center justify-center text-[#52525B] hover:text-[#18181B] hover:bg-[#F1F1EE] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          {items.length === 0 && lastReceipt ? (
            <div className="space-y-5">
              <div className="p-5 bg-[#F8F8F6] border border-[#E2E2DE] rounded-xl">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-6 h-6 text-[#16A34A] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-medium text-[#52525B]">
                      下单时间 {lastReceipt.createdAt}
                    </p>
                    <h3 className="font-serif text-lg font-bold text-[#18181B] tabular-nums">
                      订单 #{lastReceipt.orderCode} 已确认
                    </h3>
                    <p className="text-xs text-[#52525B] mt-1">
                      后厨已开始揉面并起炉烘烤，预计 25–35 分钟内为您热腾送达。
                    </p>
                  </div>
                </div>

                <dl className="mt-4 pt-4 border-t border-[#E2E2DE] space-y-2 text-xs">
                  <div className="flex justify-between gap-3">
                    <dt className="text-[#52525B]">收货人：</dt>
                    <dd className="font-medium text-[#18181B] text-right">
                      {lastReceipt.customerName} · {lastReceipt.phone}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-[#52525B]">配送地址：</dt>
                    <dd className="font-medium text-[#18181B] text-right">
                      {lastReceipt.address}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-[#52525B]">支付方式：</dt>
                    <dd className="font-medium text-[#18181B] text-right">
                      {lastReceipt.paymentMethod === 'cod'
                        ? '货到付款（现金）'
                        : '微信 / 支付宝扫码'}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="border border-[#E2E2DE] rounded-xl p-5 space-y-3">
                <h4 className="text-xs font-semibold text-[#18181B]">
                  订单明细
                </h4>
                <ul className="divide-y divide-[#EFEFED] text-xs">
                  {lastReceipt.items.map((item) => (
                    <li
                      key={item.cartId}
                      className="py-2.5 flex justify-between gap-3"
                    >
                      <div>
                        <span className="font-medium text-[#18181B]">
                          {item.quantity}x {item.name} ({item.size})
                        </span>
                        <p className="text-[#52525B] mt-0.5">
                          {item.crustLabel}
                          {item.extras.length > 0
                            ? ` · ${item.extras.join('、')}`
                            : ''}
                        </p>
                      </div>
                      <span className="font-semibold text-[#18181B] tabular-nums shrink-0">
                        {formatVND(item.unitPrice * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="pt-3 border-t border-[#E2E2DE] space-y-1.5 text-xs">
                  <div className="flex justify-between text-[#52525B]">
                    <span>商品小计</span>
                    <span className="tabular-nums">
                      {formatVND(lastReceipt.subtotal)}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#52525B]">
                    <span>配送费</span>
                    <span className="tabular-nums">
                      {lastReceipt.deliveryFee === 0
                        ? '免配送费'
                        : formatVND(lastReceipt.deliveryFee)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm font-bold text-[#18181B] pt-1">
                    <span>实付总额</span>
                    <span className="tabular-nums">
                      {formatVND(lastReceipt.total)}
                    </span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  onClearReceipt();
                  onClose();
                }}
                className="w-full py-3 px-4 text-sm font-semibold text-white bg-[#18181B] hover:bg-[#B91C1C] rounded-lg transition-colors cursor-pointer min-h-[44px]"
              >
                继续浏览菜单
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center">
              <p className="font-serif text-lg font-semibold text-[#18181B]">
                购物车还是空的
              </p>
              <p className="text-sm text-[#52525B] mt-1.5 mb-6">
                快从窑烤菜单挑选心仪披萨，或前往工坊自由定制专属口味。
              </p>
              <a
                href="#thuc-don"
                onClick={onClose}
                className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#B91C1C] hover:bg-[#991B1B] rounded-lg transition-colors"
              >
                立即选购披萨
              </a>
            </div>
          ) : (
            <>
              {/* Free Delivery Notice */}
              <div className="p-3.5 bg-[#F8F8F6] border border-[#E2E2DE] rounded-lg text-xs text-[#52525B]">
                {amountRemainingForFree === 0 ? (
                  <span className="font-medium text-[#18181B]">
                    您的订单已满足免配送费条件。
                  </span>
                ) : (
                  <span>
                    再加购{' '}
                    <strong className="text-[#18181B] tabular-nums">
                      {formatVND(amountRemainingForFree)}
                    </strong>{' '}
                    即可免配送费（满{' '}
                    <span className="tabular-nums">¥160</span> 起免）。
                  </span>
                )}
              </div>

              {/* Cart Items List */}
              <ul className="divide-y divide-[#EFEFED]">
                {items.map((item) => (
                  <li key={item.cartId} className="py-4 first:pt-0">
                    <div className="flex justify-between gap-3">
                      <div className="flex items-start gap-3 min-w-0">
                        <div className="w-16 aspect-[4/3] rounded-md overflow-hidden border border-[#E2E2DE] shrink-0">
                          <ResilientImage
                            src={item.image}
                            alt={item.name}
                            title={item.name}
                            containerClassName="w-full h-full"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <h3 className="text-sm font-semibold text-[#18181B]">
                            {item.name} ·{' '}
                            <span className="tabular-nums">{item.size}</span>
                          </h3>
                          <p className="text-xs text-[#52525B] mt-0.5">
                            {item.crustLabel}
                          </p>
                          {item.sauceLabel && item.cheeseLabel && (
                            <p className="text-xs text-[#52525B] mt-0.5">
                              {item.sauceLabel} · {item.cheeseLabel}
                            </p>
                          )}
                          {item.extras.length > 0 && (
                            <p className="text-xs text-[#52525B] mt-0.5">
                              加料：{item.extras.join('、')}
                            </p>
                          )}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.cartId)}
                        aria-label={`从购物车移除 ${item.name}`}
                        className="text-[#71717A] hover:text-[#B91C1C] p-1 self-start cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center border border-[#E2E2DE] rounded-md">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.cartId, -1)}
                          aria-label="减少数量"
                          className="w-8 h-8 flex items-center justify-center text-[#18181B] hover:bg-[#F1F1EE] cursor-pointer"
                        >
                          <Minus className="w-3 h-3" aria-hidden="true" />
                        </button>
                        <span className="w-7 text-center text-xs font-semibold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.cartId, 1)}
                          aria-label="增加数量"
                          className="w-8 h-8 flex items-center justify-center text-[#18181B] hover:bg-[#F1F1EE] cursor-pointer"
                        >
                          <Plus className="w-3 h-3" aria-hidden="true" />
                        </button>
                      </div>

                      <span className="text-sm font-semibold text-[#18181B] tabular-nums">
                        {formatVND(item.unitPrice * item.quantity)}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Delivery Verification Form */}
              <form
                id="checkout-form"
                onSubmit={handleCheckout}
                className="pt-5 border-t border-[#E2E2DE] space-y-3.5"
              >
                <h3 className="text-sm font-semibold text-[#18181B]">
                  配送信息
                </h3>

                <div>
                  <label
                    htmlFor="checkout-name"
                    className="block text-xs font-medium text-[#52525B] mb-1"
                  >
                    收货人姓名 *
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="张明远"
                    className="w-full px-3 py-2 text-sm bg-[#F8F8F6] border border-[#E2E2DE] rounded-lg focus:outline-none focus:border-[#B91C1C] min-h-[40px]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="checkout-phone"
                    className="block text-xs font-medium text-[#52525B] mb-1"
                  >
                    联系电话 *
                  </label>
                  <input
                    id="checkout-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="138 0013 8000"
                    className="w-full px-3 py-2 text-sm bg-[#F8F8F6] border border-[#E2E2DE] rounded-lg tabular-nums focus:outline-none focus:border-[#B91C1C] min-h-[40px]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="checkout-address"
                    className="block text-xs font-medium text-[#52525B] mb-1"
                  >
                    配送地址 *
                  </label>
                  <input
                    id="checkout-address"
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="区/街道、小区名称及门牌号"
                    className="w-full px-3 py-2 text-sm bg-[#F8F8F6] border border-[#E2E2DE] rounded-lg focus:outline-none focus:border-[#B91C1C] min-h-[40px]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="checkout-note"
                    className="block text-xs font-medium text-[#52525B] mb-1"
                  >
                    订单备注（选填）
                  </label>
                  <input
                    id="checkout-note"
                    type="text"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="例：切 8 块，附带辣椒油包"
                    className="w-full px-3 py-2 text-sm bg-[#F8F8F6] border border-[#E2E2DE] rounded-lg focus:outline-none focus:border-[#B91C1C] min-h-[40px]"
                  />
                </div>

                <div>
                  <span className="block text-xs font-medium text-[#52525B] mb-1.5">
                    支付方式
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('cod')}
                      className={`py-2 px-3 text-xs font-medium rounded-lg border text-center transition-colors cursor-pointer ${
                        paymentMethod === 'cod'
                          ? 'border-[#B91C1C] bg-[#B91C1C]/[0.04] text-[#18181B]'
                          : 'border-[#E2E2DE] text-[#52525B]'
                      }`}
                    >
                      货到付款 (现金)
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('vietqr')}
                      className={`py-2 px-3 text-xs font-medium rounded-lg border text-center transition-colors cursor-pointer ${
                        paymentMethod === 'vietqr'
                          ? 'border-[#B91C1C] bg-[#B91C1C]/[0.04] text-[#18181B]'
                          : 'border-[#E2E2DE] text-[#52525B]'
                      }`}
                    >
                      微信 / 支付宝
                    </button>
                  </div>
                </div>

                {formError && (
                  <p role="alert" className="text-xs font-medium text-[#B91C1C]">
                    {formError}
                  </p>
                )}
              </form>
            </>
          )}
        </div>

        {/* Drawer Footer Summary & Checkout Button */}
        {items.length > 0 && (
          <div className="px-6 py-4 bg-[#F8F8F6] border-t border-[#E2E2DE] space-y-3">
            <div className="space-y-1 text-xs text-[#52525B]">
              <div className="flex justify-between">
                <span>商品小计</span>
                <span className="tabular-nums text-[#18181B]">
                  {formatVND(subtotal)}
                </span>
              </div>
              <div className="flex justify-between">
                <span>配送费</span>
                <span className="tabular-nums text-[#18181B]">
                  {deliveryFee === 0 ? '免配送费' : formatVND(deliveryFee)}
                </span>
              </div>
              <div className="flex justify-between text-base font-bold text-[#18181B] pt-1">
                <span>合计</span>
                <span className="tabular-nums">{formatVND(total)}</span>
              </div>
            </div>

            <button
              type="submit"
              form="checkout-form"
              className="w-full py-3 px-4 text-sm font-semibold text-white bg-[#B91C1C] hover:bg-[#991B1B] rounded-lg transition-colors duration-150 cursor-pointer min-h-[44px]"
            >
              立即提交订单 · {formatVND(total)}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
