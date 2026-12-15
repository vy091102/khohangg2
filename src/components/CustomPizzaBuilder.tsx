import { useMemo, useState } from 'react';
import { Check, Plus } from 'lucide-react';
import {
  CHEESES,
  CRUST_OPTIONS,
  EXTRA_TOPPINGS,
  formatVND,
  INGREDIENTS_IMAGE,
  SAUCES,
} from '../data/pizzas';
import { CartItem, CrustOption, PizzaSize } from '../types/pizza';
import { ResilientImage } from './ResilientImage';

interface CustomPizzaBuilderProps {
  onAddCustomPizza: (item: CartItem) => void;
}

function LivePizzaPreview({
  size,
  crust,
  sauceId,
  cheeseId,
  selectedToppings,
}: {
  size: PizzaSize;
  crust: CrustOption;
  sauceId: string;
  cheeseId: string;
  selectedToppings: string[];
}) {
  const scaleClass = size === '24cm' ? 'scale-[0.86]' : 'scale-100';

  const crustOuterColor = crust === 'wholewheat' ? '#A47148' : '#D9A76A';
  const crustInnerColor = crust === 'wholewheat' ? '#B98559' : '#E7BC83';

  const sauceFill =
    sauceId === 'san_marzano'
      ? '#B92B27'
      : sauceId === 'garlic_cream'
        ? '#F3E9D2'
        : '#4A7C44';

  const cheeseFill =
    cheeseId === 'fior_di_latte'
      ? '#FFFDF5'
      : cheeseId === 'bufala'
        ? '#FAF6E8'
        : '#F4E8C1';

  return (
    <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden border border-[#E2E2DE] bg-[#EFEFED] flex items-center justify-center p-4">
      <svg
        viewBox="0 0 360 270"
        className={`w-full h-full transition-transform duration-300 ${scaleClass}`}
        role="img"
        aria-label="定制披萨实时效果预览"
      >
        <rect width="360" height="270" fill="#EAEAE5" />
        <path
          d="M180 25 C245 25 292 72 292 135 C292 198 245 245 180 245 C115 245 68 198 68 135 C68 72 115 25 180 25 Z"
          fill="#8C6239"
          opacity="0.16"
        />
        <rect x="166" y="238" width="28" height="32" rx="4" fill="#8C6239" opacity="0.22" />

        <circle cx="180" cy="138" r="106" fill="#000000" opacity="0.12" />
        <circle cx="180" cy="135" r="104" fill={crustOuterColor} />
        <circle cx="180" cy="135" r="96" fill={crustInnerColor} />

        {crust === 'cheese_rim' && (
          <circle
            cx="180"
            cy="135"
            r="96"
            fill="none"
            stroke="#FFF9E2"
            strokeWidth="7"
            strokeDasharray="18 6"
            opacity="0.9"
          />
        )}

        {[
          [110, 62, 4.5],
          [148, 39, 5],
          [214, 41, 4],
          [252, 68, 5.5],
          [276, 122, 4.5],
          [268, 178, 5],
          [228, 218, 4.5],
          [168, 232, 5.5],
          [115, 212, 4.5],
          [86, 165, 5],
          [85, 108, 4],
        ].map(([cx, cy, r], i) => (
          <circle key={i} cx={cx} cy={cy} r={r} fill="#2B1B12" opacity="0.72" />
        ))}

        <circle cx="180" cy="135" r="85" fill={sauceFill} />

        <g fill={cheeseFill} opacity="0.92">
          <ellipse cx="148" cy="100" rx="22" ry="17" />
          <ellipse cx="210" cy="96" rx="24" ry="18" />
          <ellipse cx="182" cy="136" rx="26" ry="20" />
          <ellipse cx="136" cy="156" rx="21" ry="16" />
          <ellipse cx="222" cy="160" rx="22" ry="17" />
          <ellipse cx="176" cy="186" rx="20" ry="15" />
        </g>

        {selectedToppings.includes('salami') && (
          <g>
            {[
              [145, 92],
              [212, 95],
              [178, 134],
              [132, 152],
              [224, 156],
              [175, 186],
              [180, 76],
            ].map(([cx, cy], idx) => (
              <g key={idx}>
                <circle cx={cx} cy={cy} r="12" fill="#9E2A2B" />
                <circle cx={cx} cy={cy} r="9" fill="#B83B3B" />
                <circle cx={cx - 3} cy={cy - 2} r="1.5" fill="#F4D3D3" opacity="0.7" />
                <circle cx={cx + 3} cy={cy + 3} r="1.5" fill="#F4D3D3" opacity="0.7" />
              </g>
            ))}
          </g>
        )}

        {selectedToppings.includes('parma') && (
          <g opacity="0.92">
            {[
              'M128 112 Q145 98 158 116 Q142 128 128 112 Z',
              'M196 108 Q216 95 228 114 Q210 124 196 108 Z',
              'M162 152 Q182 140 198 158 Q178 170 162 152 Z',
              'M126 168 Q144 158 156 176 Q138 184 126 168 Z',
            ].map((d, idx) => (
              <path key={idx} d={d} fill="#D97A7E" stroke="#F4C2C2" strokeWidth="1.2" />
            ))}
          </g>
        )}

        {selectedToppings.includes('truffle') && (
          <g fill="#231F20">
            {[
              [158, 108, 15],
              [198, 122, -20],
              [152, 148, 35],
              [206, 168, -15],
              [178, 174, 10],
            ].map(([x, y, rot], idx) => (
              <ellipse
                key={idx}
                cx={x}
                cy={y}
                rx="8"
                ry="5"
                transform={`rotate(${rot} ${x} ${y})`}
              />
            ))}
          </g>
        )}

        {selectedToppings.includes('burrata') && (
          <g>
            <circle cx="180" cy="135" r="22" fill="#FFFFFF" stroke="#EDE7D3" strokeWidth="2" />
            <ellipse cx="176" cy="131" rx="10" ry="7" fill="#FAF6E8" />
          </g>
        )}

        {selectedToppings.includes('rucola') && (
          <g>
            {[
              [142, 120, 25],
              [205, 114, -30],
              [166, 158, 45],
              [216, 146, -15],
              [146, 174, -40],
              [190, 92, 12],
            ].map(([x, y, rot], idx) => (
              <path
                key={idx}
                d={`M${x} ${y} Q${x + 12} ${y - 8} ${x + 22} ${y} Q${x + 12} ${y + 8} ${x} ${y} Z`}
                fill="#3E7B3B"
                transform={`rotate(${rot} ${x} ${y})`}
              />
            ))}
            {[
              [155, 110],
              [195, 138],
              [162, 168],
              [205, 164],
            ].map(([x, y], idx) => (
              <rect
                key={idx}
                x={x}
                y={y}
                width="9"
                height="5"
                rx="1"
                fill="#F7E8B5"
                transform={`rotate(${idx * 25} ${x} ${y})`}
              />
            ))}
          </g>
        )}

        {selectedToppings.includes('chili_honey') && (
          <g>
            <path
              d="M128 115 Q160 100 185 125 T232 140"
              fill="none"
              stroke="#E09F1F"
              strokeWidth="2.5"
              strokeLinecap="round"
              opacity="0.85"
            />
            <path
              d="M135 162 Q170 148 202 170"
              fill="none"
              stroke="#E09F1F"
              strokeWidth="2"
              strokeLinecap="round"
              opacity="0.85"
            />
            {[
              [152, 108],
              [192, 128],
              [168, 155],
              [210, 152],
            ].map(([cx, cy], idx) => (
              <circle
                key={idx}
                cx={cx}
                cy={cy}
                r="3.5"
                fill="none"
                stroke="#C1121F"
                strokeWidth="1.6"
              />
            ))}
          </g>
        )}
      </svg>

      <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-xs border border-[#E2E2DE] rounded-md px-2.5 py-1 text-xs font-medium text-[#18181B] tabular-nums">
        当前预览 {size}
      </div>
    </div>
  );
}

export function CustomPizzaBuilder({ onAddCustomPizza }: CustomPizzaBuilderProps) {
  const [size, setSize] = useState<PizzaSize>('30cm');
  const [crust, setCrust] = useState<CrustOption>('classic');
  const [sauceId, setSauceId] = useState(SAUCES[0].id);
  const [cheeseId, setCheeseId] = useState(CHEESES[0].id);
  const [selectedToppings, setSelectedToppings] = useState<string[]>([
    'rucola',
  ]);
  const [previewMode, setPreviewMode] = useState<'live' | 'photo'>('live');
  const [justAdded, setJustAdded] = useState(false);

  const basePrice = size === '24cm' ? 58 : 76;
  const selectedCrust = CRUST_OPTIONS.find((c) => c.id === crust)!;
  const selectedSauce = SAUCES.find((s) => s.id === sauceId)!;
  const selectedCheese = CHEESES.find((c) => c.id === cheeseId)!;

  const toppingObjects = useMemo(
    () => EXTRA_TOPPINGS.filter((t) => selectedToppings.includes(t.id)),
    [selectedToppings]
  );

  const totalPrice = useMemo(() => {
    const toppingsCost = toppingObjects.reduce((sum, t) => sum + t.price, 0);
    return (
      basePrice +
      selectedCrust.extraPrice +
      selectedSauce.price +
      selectedCheese.price +
      toppingsCost
    );
  }, [basePrice, selectedCrust, selectedSauce, selectedCheese, toppingObjects]);

  const toggleTopping = (id: string) => {
    setSelectedToppings((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= 4) {
        return prev;
      }
      return [...prev, id];
    });
  };

  const handleAdd = () => {
    const item: CartItem = {
      cartId: `custom-${Date.now()}`,
      pizzaId: 'custom-pizza',
      name: '个人定制披萨',
      size,
      crust,
      crustLabel: selectedCrust.label,
      sauceLabel: selectedSauce.label,
      cheeseLabel: selectedCheese.label,
      extras: toppingObjects.map((t) => t.name),
      unitPrice: totalPrice,
      quantity: 1,
      image: INGREDIENTS_IMAGE,
      isCustom: true,
    };
    onAddCustomPizza(item);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1800);
  };

  return (
    <section id="tu-chon" className="py-12 sm:py-16 border-t border-[#E2E2DE]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left: Live Visual Pizza Preview + Ingredients Photography & Summary */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-5">
            <div>
              <p className="text-xs font-medium text-[#B91C1C] mb-2">
                手工定制工坊
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#18181B] tracking-tight text-balance">
                自由搭配专属风味披萨
              </h2>
              <p className="mt-3 text-sm text-[#52525B] leading-relaxed">
                随心组合面饼底、酱底、奶酪与最多 4 种新鲜加料，左侧效果图将实时响应您的每一次搭配。
              </p>
            </div>

            {/* Visual Switcher: Interactive Preview vs Ingredients Photo */}
            <div className="space-y-2.5">
              <div className="inline-flex p-1 bg-[#EFEFED] rounded-lg">
                <button
                  type="button"
                  onClick={() => setPreviewMode('live')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                    previewMode === 'live'
                      ? 'bg-white text-[#18181B] shadow-xs'
                      : 'text-[#52525B] hover:text-[#18181B]'
                  }`}
                >
                  实时效果预览
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewMode('photo')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                    previewMode === 'photo'
                      ? 'bg-white text-[#18181B] shadow-xs'
                      : 'text-[#52525B] hover:text-[#18181B]'
                  }`}
                >
                  新鲜食材实拍
                </button>
              </div>

              {previewMode === 'live' ? (
                <LivePizzaPreview
                  size={size}
                  crust={crust}
                  sauceId={sauceId}
                  cheeseId={cheeseId}
                  selectedToppings={selectedToppings}
                />
              ) : (
                <div className="rounded-xl overflow-hidden border border-[#E2E2DE] aspect-[4/3]">
                  <ResilientImage
                    src={INGREDIENTS_IMAGE}
                    alt="手工披萨新鲜食材：发酵面团、圣马扎诺番茄、马苏里拉奶酪与罗勒叶"
                    title="每日新鲜备料"
                    containerClassName="w-full h-full"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
            </div>

            {/* Live Order Summary Card */}
            <div className="bg-white border border-[#E2E2DE] rounded-xl p-5">
              <div className="flex items-baseline justify-between gap-4 pb-3 border-b border-[#EFEFED]">
                <span className="text-sm font-semibold text-[#18181B]">
                  当前搭配清单
                </span>
                <span className="text-lg font-bold text-[#18181B] tabular-nums">
                  {formatVND(totalPrice)}
                </span>
              </div>
              <dl className="mt-3 space-y-1.5 text-xs sm:text-sm text-[#52525B]">
                <div className="flex justify-between gap-3">
                  <dt>尺寸与饼底：</dt>
                  <dd className="text-right text-[#18181B] font-medium">
                    {size} · {selectedCrust.label}
                  </dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt>酱底：</dt>
                  <dd className="text-right text-[#18181B] font-medium">
                    {selectedSauce.label}
                  </dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt>奶酪：</dt>
                  <dd className="text-right text-[#18181B] font-medium">
                    {selectedCheese.label}
                  </dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt>加选配料：</dt>
                  <dd className="text-right text-[#18181B] font-medium">
                    {toppingObjects.length > 0
                      ? toppingObjects.map((t) => t.name).join('、')
                      : '暂未加选'}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Right: Interactive Step-by-Step Controls */}
          <div className="lg:col-span-7 bg-white border border-[#E2E2DE] rounded-xl p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-6">
              {/* Step 1: Size */}
              <div>
                <h3 className="text-sm font-semibold text-[#18181B] mb-2.5">
                  01. 选择披萨尺寸
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {(
                    [
                      { id: '24cm', desc: '24cm · 适合 1 人享用', price: 58 },
                      { id: '30cm', desc: '30cm · 适合 2–3 人分享', price: 76 },
                    ] as const
                  ).map((opt) => {
                    const active = size === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setSize(opt.id)}
                        className={`p-3.5 text-left rounded-lg border transition-colors duration-150 cursor-pointer ${
                          active
                            ? 'border-[#B91C1C] bg-[#B91C1C]/[0.04]'
                            : 'border-[#E2E2DE] hover:border-[#18181B]/40'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-semibold text-[#18181B] tabular-nums">
                            {opt.id}
                          </span>
                          <span className="text-xs font-semibold text-[#18181B] tabular-nums">
                            {formatVND(opt.price)}
                          </span>
                        </div>
                        <p className="text-xs text-[#52525B] mt-1">{opt.desc}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Crust */}
              <div>
                <h3 className="text-sm font-semibold text-[#18181B] mb-2.5">
                  02. 选择饼底面团
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {CRUST_OPTIONS.map((opt) => {
                    const active = crust === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setCrust(opt.id)}
                        className={`p-3 text-left rounded-lg border transition-colors duration-150 cursor-pointer ${
                          active
                            ? 'border-[#B91C1C] bg-[#B91C1C]/[0.04]'
                            : 'border-[#E2E2DE] hover:border-[#18181B]/40'
                        }`}
                      >
                        <div className="text-xs font-semibold text-[#18181B]">
                          {opt.label}
                        </div>
                        <div className="text-xs text-[#52525B] mt-1 tabular-nums">
                          {opt.extraPrice === 0
                            ? '标准包含'
                            : `+ ${formatVND(opt.extraPrice)}`}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 3: Sauce & Cheese */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <h3 className="text-sm font-semibold text-[#18181B] mb-2.5">
                    03. 选择酱底
                  </h3>
                  <div className="space-y-2">
                    {SAUCES.map((s) => {
                      const active = sauceId === s.id;
                      return (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => setSauceId(s.id)}
                          className={`w-full px-3.5 py-2.5 text-left rounded-lg border flex items-center justify-between gap-2 transition-colors duration-150 cursor-pointer ${
                            active
                              ? 'border-[#B91C1C] bg-[#B91C1C]/[0.04]'
                              : 'border-[#E2E2DE] hover:border-[#18181B]/40'
                          }`}
                        >
                          <span className="text-xs font-medium text-[#18181B]">
                            {s.label}
                          </span>
                          <span className="text-xs text-[#52525B] tabular-nums shrink-0">
                            {s.price === 0 ? '包含' : `+${formatVND(s.price)}`}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-[#18181B] mb-2.5">
                    04. 选择基底奶酪
                  </h3>
                  <div className="space-y-2">
                    {CHEESES.map((c) => {
                      const active = cheeseId === c.id;
                      return (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => setCheeseId(c.id)}
                          className={`w-full px-3.5 py-2.5 text-left rounded-lg border flex items-center justify-between gap-2 transition-colors duration-150 cursor-pointer ${
                            active
                              ? 'border-[#B91C1C] bg-[#B91C1C]/[0.04]'
                              : 'border-[#E2E2DE] hover:border-[#18181B]/40'
                          }`}
                        >
                          <span className="text-xs font-medium text-[#18181B]">
                            {c.label}
                          </span>
                          <span className="text-xs text-[#52525B] tabular-nums shrink-0">
                            {c.price === 0 ? '包含' : `+${formatVND(c.price)}`}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Step 4: Extra Toppings */}
              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <h3 className="text-sm font-semibold text-[#18181B]">
                    05. 加选新鲜配料
                  </h3>
                  <span className="text-xs text-[#52525B] tabular-nums">
                    已选 {selectedToppings.length}/4
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {EXTRA_TOPPINGS.map((topping) => {
                    const selected = selectedToppings.includes(topping.id);
                    const disabled = !selected && selectedToppings.length >= 4;
                    return (
                      <button
                        key={topping.id}
                        type="button"
                        disabled={disabled}
                        onClick={() => toggleTopping(topping.id)}
                        className={`px-3.5 py-2.5 rounded-lg border text-left flex items-center justify-between gap-2 transition-colors duration-150 ${
                          selected
                            ? 'border-[#B91C1C] bg-[#B91C1C]/[0.04] cursor-pointer'
                            : disabled
                              ? 'border-[#EFEFED] opacity-50 cursor-not-allowed'
                              : 'border-[#E2E2DE] hover:border-[#18181B]/40 cursor-pointer'
                        }`}
                      >
                        <span className="text-xs font-medium text-[#18181B]">
                          {topping.name}
                        </span>
                        <span className="text-xs font-semibold text-[#52525B] tabular-nums shrink-0">
                          +{formatVND(topping.price)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Primary Builder Action */}
            <div className="pt-4 border-t border-[#EFEFED] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="block text-xs text-[#52525B]">
                  定制披萨总价
                </span>
                <span className="text-2xl font-bold text-[#18181B] tabular-nums">
                  {formatVND(totalPrice)}
                </span>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#B91C1C] hover:bg-[#991B1B] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
              >
                {justAdded ? (
                  <>
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>已加入购物车</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4" aria-hidden="true" />
                    <span>将定制披萨加入购物车</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
