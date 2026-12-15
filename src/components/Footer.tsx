export function Footer() {
  return (
    <footer className="border-t border-[#E2E2DE] bg-white py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-[#EFEFED]">
          <div className="md:col-span-5">
            <a
              href="#top"
              className="font-serif text-2xl font-bold text-[#18181B]"
            >
              Forno Rosso
            </a>
            <p className="mt-3 text-sm text-[#52525B] max-w-sm leading-relaxed">
              专注正统那不勒斯木柴窑烤手工披萨，每日现揉发酵面团，提供舒适堂食与热腾外送服务。
            </p>
          </div>

          <div className="md:col-span-4 space-y-1.5 text-sm text-[#52525B]">
            <h4 className="font-semibold text-[#18181B] mb-2">
              门店地址与营业时间
            </h4>
            <p>上海市静安区安福路 42 号</p>
            <p className="tabular-nums">11:00 – 22:30（周一至周日）</p>
            <p className="tabular-nums">订餐专线：021-5404-4242</p>
          </div>

          <div className="md:col-span-3 space-y-2 text-sm text-[#52525B]">
            <h4 className="font-semibold text-[#18181B] mb-2">快速导航</h4>
            <ul className="space-y-1.5">
              <li>
                <a
                  href="#thuc-don"
                  className="hover:text-[#18181B] transition-colors"
                >
                  窑烤菜单
                </a>
              </li>
              <li>
                <a
                  href="#tu-chon"
                  className="hover:text-[#18181B] transition-colors"
                >
                  定制专属披萨
                </a>
              </li>
              <li>
                <a
                  href="#cau-chuyen"
                  className="hover:text-[#18181B] transition-colors"
                >
                  发酵与窑烤工艺
                </a>
              </li>
              <li>
                <a
                  href="#dat-ban"
                  className="hover:text-[#18181B] transition-colors"
                >
                  门店订座
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#71717A]">
          <p>© {new Date().getFullYear()} Forno Rosso Pizzeria. 保留所有权利。</p>
          <p>72小时天然发酵面团 · 485°C 橡木柴火窑烤</p>
        </div>
      </div>
    </footer>
  );
}
