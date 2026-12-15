import { ShoppingBag } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
}

export function Header({ cartCount, onOpenCart }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-[#F8F8F6]/95 backdrop-blur-sm border-b border-[#E2E2DE]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand wordmark (single text element) */}
        <a
          href="#top"
          className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-[#18181B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B91C1C]"
        >
          Forno Rosso
        </a>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav
          aria-label="主导航"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#52525B]"
        >
          <a
            href="#thuc-don"
            className="hover:text-[#18181B] hover:underline underline-offset-4 decoration-[#B91C1C] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B91C1C]"
          >
            精选菜单
          </a>
          <a
            href="#tu-chon"
            className="hover:text-[#18181B] hover:underline underline-offset-4 decoration-[#B91C1C] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B91C1C]"
          >
            定制披萨
          </a>
          <a
            href="#cau-chuyen"
            className="hover:text-[#18181B] hover:underline underline-offset-4 decoration-[#B91C1C] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B91C1C]"
          >
            窑烤工艺
          </a>
          <a
            href="#dat-ban"
            className="hover:text-[#18181B] hover:underline underline-offset-4 decoration-[#B91C1C] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B91C1C]"
          >
            在线订座
          </a>
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#18181B] hover:bg-[#B91C1C] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C] min-h-[40px]"
          >
            <ShoppingBag className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            <span>购物车</span>
            {cartCount > 0 && (
              <span className="tabular-nums font-semibold">({cartCount})</span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
