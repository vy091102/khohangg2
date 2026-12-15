import { useMemo, useState } from 'react';
import { Plus, Search } from 'lucide-react';
import { formatVND, PIZZAS } from '../data/pizzas';
import { PizzaCategory, PizzaItem, PizzaSize } from '../types/pizza';
import { ResilientImage } from './ResilientImage';

interface MenuSectionProps {
  onSelectPizza: (pizza: PizzaItem) => void;
  onQuickAdd: (pizza: PizzaItem, size: PizzaSize) => void;
}

const FILTER_TABS: { id: PizzaCategory; label: string }[] = [
  { id: 'all', label: '全部口味' },
  { id: 'tomato', label: '番茄红酱' },
  { id: 'white', label: '奶油白酱' },
  { id: 'vegan', label: '纯素风味' },
];

export function MenuSection({ onSelectPizza, onQuickAdd }: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<PizzaCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSizes, setSelectedSizes] = useState<Record<string, PizzaSize>>({});

  const featuredPizzas = useMemo(() => PIZZAS.filter((p) => p.featured), []);

  const filteredMenu = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PIZZAS.filter((pizza) => {
      const matchesCat =
        activeCategory === 'all' || pizza.category === activeCategory;
      const matchesSearch =
        !q ||
        pizza.name.toLowerCase().includes(q) ||
        pizza.description.toLowerCase().includes(q) ||
        pizza.ingredients.some((ing) => ing.toLowerCase().includes(q));
      return matchesCat && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const getSize = (id: string): PizzaSize => selectedSizes[id] ?? '30cm';

  const setSize = (id: string, size: PizzaSize) => {
    setSelectedSizes((prev) => ({ ...prev, [id]: size }));
  };

  return (
    <section id="thuc-don" className="py-12 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-medium text-[#B91C1C] mb-2">
              主厨严选菜单
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#18181B] tracking-tight text-balance">
              砖窑招牌经典披萨
            </h2>
          </div>
          <p className="text-sm text-[#52525B] max-w-md leading-relaxed">
            门店每晚最受欢迎的三款窑烤风味，采用 72 小时低温慢发酵面团与每日鲜配乳酪制作。
          </p>
        </div>

        {/* 3-Column Featured Signature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {featuredPizzas.map((pizza) => (
            <article
              key={pizza.id}
              className="group bg-white border border-[#E2E2DE] rounded-xl overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5"
            >
              <button
                type="button"
                onClick={() => onSelectPizza(pizza)}
                className="block w-full aspect-[4/3] overflow-hidden text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#B91C1C]"
              >
                <ResilientImage
                  src={pizza.image}
                  alt={pizza.name}
                  title={pizza.name}
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </button>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs text-[#52525B] mb-1.5">
                    {pizza.subtitle}
                  </p>
                  <button
                    type="button"
                    onClick={() => onSelectPizza(pizza)}
                    className="text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B91C1C]"
                  >
                    <h3 className="font-serif text-xl font-semibold text-[#18181B] group-hover:text-[#B91C1C] transition-colors">
                      {pizza.name}
                    </h3>
                  </button>
                  <p className="mt-2 text-sm text-[#52525B] leading-relaxed">
                    {pizza.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#EFEFED] flex items-center justify-between gap-4">
                  <div>
                    <span className="block text-xs text-[#52525B]">30cm 标准</span>
                    <span className="text-base font-semibold text-[#18181B] tabular-nums">
                      {formatVND(pizza.price30)}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectPizza(pizza)}
                      className="px-3 py-2 text-xs font-semibold text-[#18181B] bg-[#F1F1EE] hover:bg-[#E4E4E0] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
                    >
                      自选规格
                    </button>
                    <button
                      type="button"
                      onClick={() => onQuickAdd(pizza, '30cm')}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#18181B] hover:bg-[#B91C1C] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
                    >
                      <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>加入</span>
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Full Filterable Menu Board */}
        <div className="bg-white border border-[#E2E2DE] rounded-xl p-6 sm:p-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#E2E2DE]">
            <div>
              <h3 className="font-serif text-2xl font-bold text-[#18181B]">
                全系列窑烤菜单
              </h3>
              <p className="text-sm text-[#52525B] mt-1">
                可选 24cm（单人独享）或 30cm（2–3人分享），点击菜品可查看详细风味与加料。
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              {/* Interactive Category Filter Buttons */}
              <div
                role="tablist"
                aria-label="按酱底筛选披萨"
                className="inline-flex items-center gap-1 p-1 bg-[#F1F1EE] rounded-lg overflow-x-auto"
              >
                {FILTER_TABS.map((tab) => {
                  const active = activeCategory === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveCategory(tab.id)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[36px] ${
                        active
                          ? 'bg-white text-[#18181B] shadow-xs'
                          : 'text-[#52525B] hover:text-[#18181B]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Search Field */}
              <div className="relative">
                <Search
                  className="w-4 h-4 text-[#52525B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="搜索披萨名称或配料..."
                  aria-label="搜索披萨"
                  className="w-full sm:w-56 pl-9 pr-3 py-2 text-sm bg-[#F8F8F6] border border-[#E2E2DE] rounded-lg text-[#18181B] placeholder:text-[#71717A] focus:outline-none focus:border-[#B91C1C] min-h-[40px]"
                />
              </div>
            </div>
          </div>

          {filteredMenu.length === 0 ? (
            <div className="py-12 text-center">
              <p className="text-base font-medium text-[#18181B]">
                未找到匹配的披萨菜品
              </p>
              <p className="text-sm text-[#52525B] mt-1 mb-4">
                请尝试清空搜索关键词或切回全部分类。
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('all');
                  setSearchQuery('');
                }}
                className="px-4 py-2 text-xs font-semibold text-white bg-[#18181B] hover:bg-[#B91C1C] rounded-lg transition-colors cursor-pointer"
              >
                查看全部菜单
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:gap-x-10">
              {filteredMenu.map((pizza, idx) => {
                const currentSize = getSize(pizza.id);
                const price =
                  currentSize === '24cm' ? pizza.price24 : pizza.price30;
                return (
                  <div
                    key={pizza.id}
                    className={`py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#EFEFED] ${
                      idx >= filteredMenu.length - 2 ? 'lg:border-b-0' : ''
                    }`}
                  >
                    <div className="flex items-start gap-4 min-w-0 flex-1">
                      <button
                        type="button"
                        onClick={() => onSelectPizza(pizza)}
                        aria-label={`查看 ${pizza.name} 详情`}
                        className="w-24 aspect-[4/3] rounded-lg overflow-hidden border border-[#E2E2DE] shrink-0 cursor-pointer group focus-visible:outline-2 focus-visible:outline-[#B91C1C]"
                      >
                        <ResilientImage
                          src={pizza.image}
                          alt={pizza.name}
                          title={pizza.name}
                          containerClassName="w-full h-full"
                          className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-105"
                        />
                      </button>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 text-xs text-[#52525B] mb-1">
                          <span>{pizza.categoryLabel}</span>
                          {pizza.tag && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="text-[#B91C1C] font-medium">
                                {pizza.tag}
                              </span>
                            </>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => onSelectPizza(pizza)}
                          className="text-left font-serif text-lg font-semibold text-[#18181B] hover:text-[#B91C1C] transition-colors cursor-pointer"
                        >
                          {pizza.name}
                        </button>
                        <p className="text-xs sm:text-sm text-[#52525B] mt-1 line-clamp-2">
                          {pizza.ingredients.join('、')}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                      {/* Size Segmented Control */}
                      <div
                        className="inline-flex p-0.5 bg-[#F1F1EE] rounded-md"
                        role="group"
                        aria-label={`选择 ${pizza.name} 尺寸`}
                      >
                        {(['24cm', '30cm'] as PizzaSize[]).map((size) => (
                          <button
                            key={size}
                            type="button"
                            onClick={() => setSize(pizza.id, size)}
                            className={`px-2 py-1 text-xs font-medium rounded transition-colors cursor-pointer tabular-nums ${
                              currentSize === size
                                ? 'bg-white text-[#18181B] shadow-xs'
                                : 'text-[#52525B] hover:text-[#18181B]'
                            }`}
                          >
                            {size}
                          </button>
                        ))}
                      </div>

                      <div className="text-right min-w-[64px] text-sm font-semibold text-[#18181B] tabular-nums">
                        {formatVND(price)}
                      </div>

                      <button
                        type="button"
                        onClick={() => onQuickAdd(pizza, currentSize)}
                        aria-label={`将 ${pizza.name} (${currentSize}) 加入购物车`}
                        className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#18181B] hover:bg-[#B91C1C] text-white transition-colors duration-150 shrink-0 cursor-pointer"
                      >
                        <Plus className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
