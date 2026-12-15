import { ArrowRight } from 'lucide-react';
import { HERO_IMAGE } from '../data/pizzas';
import { ResilientImage } from './ResilientImage';

const CRAFT_METRICS = [
  { value: '72 小时', label: '低温天然酵种慢发酵' },
  { value: '485°C', label: '橡木砖砌窑炉火温' },
  { value: '90 秒', label: '火山石板瞬时出炉' },
  { value: '100%', label: '原产圣马扎诺红番茄' },
];

export function HeroSection() {
  return (
    <section id="top" className="pt-8 pb-12 sm:pt-12 sm:pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#52525B] mb-4">
                72小时酵种面团 <span aria-hidden="true">·</span> 485°C 窑炉直烤{' '}
                <span aria-hidden="true">·</span> 30分钟热送
              </p>

              <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight text-[#18181B] leading-[1.15] text-balance mb-6">
                正统那不勒斯木柴窑烤手工披萨
              </h1>

              <p className="text-base text-[#52525B] leading-relaxed mb-8 max-w-[54ch]">
                Forno Rosso 坚持选用意大利 Tipo 00 面粉与天然酵母，历经三天三夜低温静置发酵，并于 485°C 橡木砖窑中仅烤制 90 秒，呈现外脆内柔、豹纹焦香的纯正风味。
              </p>

              <div className="flex flex-wrap items-center gap-5">
                <a
                  href="#thuc-don"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#B91C1C] hover:bg-[#991B1B] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C] min-h-[44px]"
                >
                  <span>浏览精选菜单</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href="#tu-chon"
                  className="inline-flex items-center px-2 py-2.5 text-sm font-semibold text-[#18181B] hover:text-[#B91C1C] underline underline-offset-4 decoration-[#D4D4D0] hover:decoration-[#B91C1C] transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px]"
                >
                  定制专属披萨
                </a>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-[#E2E2DE] text-xs text-[#52525B] flex flex-wrap items-center gap-x-4 gap-y-1">
              <span>堂食 &amp; 外送同步供应</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">每日 11:00 – 22:30</span>
              <span aria-hidden="true">·</span>
              <span>静安区安福路 42 号</span>
            </div>
          </div>

          {/* Right Media Column */}
          <div className="lg:col-span-7">
            <div className="relative h-full min-h-[280px] sm:min-h-[380px] lg:min-h-[460px] rounded-xl overflow-hidden border border-[#E2E2DE]">
              <ResilientImage
                src={HERO_IMAGE}
                alt="Forno Rosso 砖砌柴火窑炉中新鲜出炉的玛格丽特披萨"
                title="Forno Rosso — 手工窑烤披萨"
                containerClassName="w-full h-full"
                className="w-full h-full object-cover"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />
              <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between text-white">
                <p className="text-xs sm:text-sm font-medium tracking-normal text-white/95">
                  刚从橡木砖窑出炉的经典玛格丽特 D.O.P
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Craft Strip below Hero Split */}
        <div className="mt-10 border-y border-[#E2E2DE] grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#E2E2DE]">
          {CRAFT_METRICS.map((metric) => (
            <div key={metric.label} className="py-5 px-4 sm:px-6 first:pl-0">
              <div className="font-serif text-2xl sm:text-3xl font-bold text-[#18181B] tabular-nums">
                {metric.value}
              </div>
              <div className="mt-1 text-xs sm:text-sm text-[#52525B]">
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
