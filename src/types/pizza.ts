export type PizzaCategory = 'all' | 'tomato' | 'white' | 'vegan';

export type PizzaSize = '24cm' | '30cm';

export type CrustOption = 'classic' | 'cheese_rim' | 'wholewheat';

export interface ExtraTopping {
  id: string;
  name: string;
  price: number;
}

export interface PizzaItem {
  id: string;
  name: string;
  subtitle: string;
  category: Exclude<PizzaCategory, 'all'>;
  categoryLabel: string;
  tag?: string;
  description: string;
  ingredients: string[];
  tastingNote: string;
  allergens: string;
  price24: number;
  price30: number;
  image?: string;
  featured: boolean;
  spicyLevel?: 0 | 1 | 2;
}

export interface CartItem {
  cartId: string;
  pizzaId: string;
  name: string;
  size: PizzaSize;
  crust: CrustOption;
  crustLabel: string;
  sauceLabel?: string;
  cheeseLabel?: string;
  extras: string[];
  unitPrice: number;
  quantity: number;
  image?: string;
  isCustom?: boolean;
}

export interface OrderReceipt {
  orderCode: string;
  customerName: string;
  phone: string;
  address: string;
  note: string;
  paymentMethod: 'cod' | 'vietqr';
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  createdAt: string;
}

export interface TableBooking {
  bookingCode: string;
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  note: string;
}
