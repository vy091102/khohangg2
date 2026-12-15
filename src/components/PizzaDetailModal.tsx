import { useEffect, useMemo, useState } from 'react';
import { Minus, Plus, X } from 'lucide-react';
import { CRUST_OPTIONS, EXTRA_TOPPINGS, formatVND } from '../data/pizzas';
import { CartItem, CrustOption, PizzaItem, PizzaSize } from '../types/pizza';
import { ResilientImage } from './ResilientImage';

interface PizzaDetailModalProps {
  pizza: PizzaItem | null;
  onClose: () => void;
  onAddToCart: (item: CartItem) => void;
}

export function PizzaDetailModal({
  pizza,
  onClose,
  onAddToCart,
}: PizzaDetailModalProps) {
  const [size, setSize] = useState<PizzaSize>('30cm');
  const [crust, setCrust] = useState<CrustOption>('classic');
  const [selectedExtras, setSelectedExtras] = useState<string[]>([]);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (!pizza) return;
    setSize('30cm');
    setCrust('classic');
    setSelectedExtras([]);
    setQuantity(1);

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [pizza, onClose]);

  const unitPrice = useMemo(() => {
    if (!pizza) return 0;
    const base = size === '24cm' ? pizza.price24 : pizza.price30;
    const crustCost = CRUST_OPTIONS.find((c) => c.id === crust)?.extraPrice ?? 0;
    const extrasCost = EXTRA_TOPPINGS.filter((t) =>
      selectedExtras.includes(t.id)
    ).reduce((sum, t) => sum + t.price, 0);
    return base + crustCost + extrasCost;
  }, [pizza, size, crust, selectedExtras]);

  if (!pizza) return null;

  const toggleExtra = (id: string) => {
    setSelectedExtras((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleConfirmAdd = () => {
    const selectedCrust = CRUST_OPTIONS.find((c) => c.id === crust)!;
    const extrasNames = EXTRA_TOPPINGS.filter((t) =>
      selectedExtras.includes(t.id)
    ).map((t) => t.name);

    onAddToCart({
      cartId: `${pizza.id}-${size}-${crust}-${selectedExtras.sort().join(',')}`,
      pizzaId: pizza.id,
      name: pizza.name,
      size,
      crust,
      crustLabel: selectedCrust.label,
      extras: extrasNames,
      unitPrice,
      quantity,
      image: pizza.image,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      onClick={onClose}
    >
      <div
        className="bg-white border border-[#E2E2DE] rounded-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Left Visual / Tasting Note Column */}
          <div className="md:col-span-5 bg-[#F8F8F6] border-b md:border-b-0 md:border-r border-[#E2E2DE] p-6 flex flex-col justify-between gap-5">
            {pizza.image ? (
              <div className="aspect-[4/3] rounded-lg overflow-hidden border border-[#E2E2DE]">
                <ResilientImage
                  src={pizza.image}
                  alt={pizza.name}
                  title={pizza.name}
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover"
                />
              </div>
            ) : (
              <div className="p-5 rounded-lg border border-[#E2E2DE] bg-white">
                <p className="text-xs font-medium text-[#B91C1C] mb-1">
                  {pizza.categoryLabel}
                </p>
                <p className="font-serif text-xl font-bold text-[#18181B]">
                  {pizza.name}
                </p>
                <p className="mt-2 text-xs text-[#52525B] leading-relaxed">
                  下单后即刻于 485°C 砖石窑炉现烤 90 秒。
                </p>
              </div>
            )}

            <div className="space-y-3 text-xs text-[#52525B]">
              <div>
                <span className="block font-semibold text-[#18181B] mb-1">
                  主要食材
                </span>
                <p className="leading-relaxed">
                  {pizza.ingredients.join(' · ')}
                </p>
              </div>
              <div>
                <span className="block font-semibold text-[#18181B] mb-1">
                  口感风味
                </span>
                <p className="leading-relaxed">{pizza.tastingNote}</p>
              </div>
              <div className="pt-2 border-t border-[#E2E2DE]">
                <span className="text-[#71717A]">{pizza.allergens}</span>
              </div>
            </div>
          </div>

          {/* Right Contiguous Purchase Module */}
          <div className="md:col-span-7 p-6 flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs text-[#52525B] mb-1">
                    {pizza.subtitle}
                  </p>
                  <h2
                    id="pdp-title"
                    className="font-serif text-2xl font-bold text-[#18181B]"
                  >
                    {pizza.name}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="关闭披萨详情"
                  className="w-10 h-10 rounded-lg flex items-center justify-center text-[#52525B] hover:text-[#18181B] hover:bg-[#F1F1EE] transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <p className="mt-2 text-sm text-[#52525B] leading-relaxed">
                {pizza.description}
              </p>

              {/* Size Selector */}
              <div className="mt-5">
                <span className="block text-xs font-semibold text-[#18181B] mb-2">
                  披萨尺寸
                </span>
                <div className="grid grid-cols-2 gap-2.5">
                  {(
                    [
                      { id: '24cm', label: '24cm（1人份）', price: pizza.price24 },
                      { id: '30cm', label: '30cm（2–3人份）', price: pizza.price30 },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSize(opt.id)}
                      className={`px-3 py-2.5 rounded-lg border text-left transition-colors cursor-pointer ${
                        size === opt.id
                          ? 'border-[#B91C1C] bg-[#B91C1C]/[0.04]'
                          : 'border-[#E2E2DE] hover:border-[#18181B]/40'
                      }`}
                    >
                      <div className="text-xs font-semibold text-[#18181B]">
                        {opt.label}
                      </div>
                      <div className="text-xs text-[#52525B] tabular-nums mt-0.5">
                        {formatVND(opt.price)}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Crust Selector */}
              <div className="mt-4">
                <span className="block text-xs font-semibold text-[#18181B] mb-2">
                  饼底类型
                </span>
                <div className="space-y-2">
                  {CRUST_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setCrust(opt.id)}
                      className={`w-full px-3.5 py-2 rounded-lg border flex items-center justify-between text-xs transition-colors cursor-pointer ${
                        crust === opt.id
                          ? 'border-[#B91C1C] bg-[#B91C1C]/[0.04]'
                          : 'border-[#E2E2DE] hover:border-[#18181B]/40'
                      }`}
                    >
                      <span className="font-medium text-[#18181B]">
                        {opt.label}
                      </span>
                      <span className="text-[#52525B] tabular-nums">
                        {opt.extraPrice === 0
                          ? '标准包含'
                          : `+${formatVND(opt.extraPrice)}`}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Extra Toppings */}
              <div className="mt-4">
                <span className="block text-xs font-semibold text-[#18181B] mb-2">
                  加选配料（可选）
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {EXTRA_TOPPINGS.map((t) => {
                    const active = selectedExtras.includes(t.id);
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => toggleExtra(t.id)}
                        className={`px-3 py-2 rounded-lg border text-left flex items-center justify-between gap-2 text-xs transition-colors cursor-pointer ${
                          active
                            ? 'border-[#B91C1C] bg-[#B91C1C]/[0.04]'
                            : 'border-[#E2E2DE] hover:border-[#18181B]/40'
                        }`}
                      >
                        <span className="font-medium text-[#18181B] truncate">
                          {t.name}
                        </span>
                        <span className="text-[#52525B] tabular-nums shrink-0">
                          +{formatVND(t.price)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Bottom Action Bar */}
            <div className="pt-4 border-t border-[#E2E2DE] flex items-center justify-between gap-4">
              <div className="inline-flex items-center border border-[#E2E2DE] rounded-lg">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="减少数量"
                  className="w-10 h-10 flex items-center justify-center text-[#18181B] hover:bg-[#F1F1EE] cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <span className="w-8 text-center text-sm font-semibold tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="增加数量"
                  className="w-10 h-10 flex items-center justify-center text-[#18181B] hover:bg-[#F1F1EE] cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleConfirmAdd}
                className="flex-1 py-3 px-5 text-sm font-semibold text-white bg-[#B91C1C] hover:bg-[#991B1B] rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer tabular-nums min-h-[44px]"
              >
                加入购物车 · {formatVND(unitPrice * quantity)}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
