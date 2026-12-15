import { useEffect, useState } from 'react';
import { CartDrawer } from './components/CartDrawer';
import { CraftAndBookingSection } from './components/CraftAndBookingSection';
import { CustomPizzaBuilder } from './components/CustomPizzaBuilder';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MenuSection } from './components/MenuSection';
import { PizzaDetailModal } from './components/PizzaDetailModal';
import { CRUST_OPTIONS } from './data/pizzas';
import {
  CartItem,
  OrderReceipt,
  PizzaItem,
  PizzaSize,
  TableBooking,
} from './types/pizza';

const STORAGE_CART_KEY = 'forno_rosso_cart_zh_v1';
const STORAGE_RECEIPT_KEY = 'forno_rosso_last_receipt_zh_v1';
const STORAGE_BOOKING_KEY = 'forno_rosso_booking_zh_v1';

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function App() {
  const [cart, setCart] = useState<CartItem[]>(() =>
    readStorage<CartItem[]>(STORAGE_CART_KEY, [])
  );
  const [lastReceipt, setLastReceipt] = useState<OrderReceipt | null>(() =>
    readStorage<OrderReceipt | null>(STORAGE_RECEIPT_KEY, null)
  );
  const [savedBooking, setSavedBooking] = useState<TableBooking | null>(() =>
    readStorage<TableBooking | null>(STORAGE_BOOKING_KEY, null)
  );

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedPizza, setSelectedPizza] = useState<PizzaItem | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      if (lastReceipt) {
        localStorage.setItem(STORAGE_RECEIPT_KEY, JSON.stringify(lastReceipt));
      } else {
        localStorage.removeItem(STORAGE_RECEIPT_KEY);
      }
    } catch {
      // Ignore storage quota errors
    }
  }, [lastReceipt]);

  useEffect(() => {
    try {
      if (savedBooking) {
        localStorage.setItem(STORAGE_BOOKING_KEY, JSON.stringify(savedBooking));
      } else {
        localStorage.removeItem(STORAGE_BOOKING_KEY);
      }
    } catch {
      // Ignore storage quota errors
    }
  }, [savedBooking]);

  const showFeedbackToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 2800);
  };

  const addItemToCart = (newItem: CartItem) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.cartId === newItem.cartId
      );
      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + newItem.quantity,
        };
        return updated;
      }
      return [...prev, newItem];
    });
    showFeedbackToast(`已将 ${newItem.name} (${newItem.size}) 加入购物车`);
  };

  const handleQuickAdd = (pizza: PizzaItem, size: PizzaSize) => {
    const unitPrice = size === '24cm' ? pizza.price24 : pizza.price30;
    addItemToCart({
      cartId: `${pizza.id}-${size}-classic-`,
      pizzaId: pizza.id,
      name: pizza.name,
      size,
      crust: 'classic',
      crustLabel: CRUST_OPTIONS[0].label,
      extras: [],
      unitPrice,
      quantity: 1,
      image: pizza.image,
    });
  };

  const handleUpdateQuantity = (cartId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.cartId === cartId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (cartId: string) => {
    setCart((prev) => prev.filter((item) => item.cartId !== cartId));
  };

  const handlePlaceOrder = (receipt: OrderReceipt) => {
    setLastReceipt(receipt);
    setCart([]);
  };

  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F8F6] text-[#18181B]">
      <Header cartCount={totalCount} onOpenCart={() => setIsCartOpen(true)} />

      <main className="flex-1">
        <HeroSection />
        <MenuSection
          onSelectPizza={(pizza) => setSelectedPizza(pizza)}
          onQuickAdd={handleQuickAdd}
        />
        <CustomPizzaBuilder onAddCustomPizza={addItemToCart} />
        <CraftAndBookingSection
          savedBooking={savedBooking}
          onSaveBooking={(b) => setSavedBooking(b)}
          onClearBooking={() => setSavedBooking(null)}
        />
      </main>

      <Footer />

      {/* Product Detail & Customization Modal */}
      <PizzaDetailModal
        pizza={selectedPizza}
        onClose={() => setSelectedPizza(null)}
        onAddToCart={addItemToCart}
      />

      {/* Slide-Over Cart & Checkout Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        lastReceipt={lastReceipt}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onPlaceOrder={handlePlaceOrder}
        onClearReceipt={() => setLastReceipt(null)}
      />

      {/* Subtle Add-to-Cart Feedback Banner */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-40 bg-[#18181B] text-white px-4 py-3 rounded-lg shadow-lg border border-white/10 flex items-center gap-4 text-xs sm:text-sm"
        >
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setIsCartOpen(true);
            }}
            className="font-semibold text-[#FCA5A5] hover:text-white underline underline-offset-2 whitespace-nowrap cursor-pointer"
          >
            查看购物车
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
