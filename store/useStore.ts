import { create } from 'zustand';
import {
  Product,
  CartItem,
  Cart,
  Order,
  OrderStatus,
  Review,
  Category,
  SearchFilters,
  Coupon,
  PaymentMethod,
  Notification,
} from '@/types';

// Mock Data
const mockCategories: Category[] = [
  {
    id: 'cat-1',
    name: 'Electronics',
    icon: 'laptop-outline',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
    productCount: 1234,
  },
  {
    id: 'cat-2',
    name: 'Fashion',
    icon: 'shirt-outline',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400',
    productCount: 5678,
  },
  {
    id: 'cat-3',
    name: 'Home & Garden',
    icon: 'home-outline',
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400',
    productCount: 2345,
  },
  {
    id: 'cat-4',
    name: 'Sports',
    icon: 'fitness-outline',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400',
    productCount: 987,
  },
  {
    id: 'cat-5',
    name: 'Beauty',
    icon: 'sparkles-outline',
    image: 'https://images.unsplash.com/photo-1560343090-f0409e92791a?w=400',
    productCount: 1567,
  },
  {
    id: 'cat-6',
    name: 'Books',
    icon: 'book-outline',
    image: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=400',
    productCount: 3456,
  },
];

const mockProducts: Product[] = [
  {
    id: 'prod-1',
    title: 'Premium Wireless Headphones Pro',
    description:
      'Experience crystal-clear audio with our premium wireless headphones. Features active noise cancellation, 30-hour battery life, and premium comfort for all-day listening. Perfect for music lovers, gamers, and professionals.',
    price: 249.99,
    originalPrice: 349.99,
    rating: 4.8,
    reviewCount: 2847,
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800',
      'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800',
    ],
    category: 'Electronics',
    inventory: 156,
    specifications: {
      'Battery Life': '30 hours',
      'Driver Size': '40mm',
      Connectivity: 'Bluetooth 5.2',
      'Noise Cancellation': 'Active (ANC)',
      Weight: '250g',
    },
    seller: { id: 'seller-1', name: 'TechPro Audio', rating: 4.9, verified: true },
    badge: 'bestseller',
    deliveryDays: 2,
    freeShipping: true,
  },
  {
    id: 'prod-2',
    title: 'Ultra-Comfort Running Shoes',
    description:
      'Engineered for performance, our ultra-comfort running shoes feature responsive cushioning, breathable mesh upper, and superior traction. Perfect for marathon runners and casual joggers alike.',
    price: 129.99,
    originalPrice: 159.99,
    rating: 4.6,
    reviewCount: 1923,
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800',
      'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=800',
      'https://images.unsplash.com/photo-1491553895911-0055uj55d0e?w=800',
    ],
    category: 'Fashion',
    inventory: 89,
    specifications: {
      Material: 'Breathable Mesh',
      Sole: 'Responsive Foam',
      Weight: '280g',
      'Available Sizes': '6-13',
      Color: 'Ocean Blue',
    },
    seller: { id: 'seller-2', name: 'SportStyle Co', rating: 4.7, verified: true },
    badge: 'new',
    deliveryDays: 3,
    freeShipping: true,
  },
  {
    id: 'prod-3',
    title: 'Smart Watch Series X',
    description:
      'Stay connected and track your fitness with our latest Smart Watch Series X. Features heart rate monitoring, GPS tracking, 5-day battery life, and seamless smartphone integration.',
    price: 399.99,
    rating: 4.9,
    reviewCount: 4521,
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800',
      'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=800',
    ],
    category: 'Electronics',
    inventory: 234,
    specifications: {
      Display: '1.9" AMOLED',
      'Battery Life': '5 days',
      'Water Resistance': '50m',
      Sensors: 'Heart Rate, SpO2, GPS',
      Compatibility: 'iOS & Android',
    },
    seller: { id: 'seller-3', name: 'TechInnovate', rating: 4.8, verified: true },
    badge: 'bestseller',
    deliveryDays: 1,
    freeShipping: true,
  },
  {
    id: 'prod-4',
    title: 'Organic Skincare Gift Set',
    description:
      'Pamper yourself with our premium organic skincare collection. Includes cleansing foam, toner, serum, and moisturizer - all made with natural ingredients for radiant, healthy skin.',
    price: 89.99,
    originalPrice: 129.99,
    rating: 4.7,
    reviewCount: 856,
    images: [
      'https://images.unsplash.com/photo-1560343090-f0409e92791a?w=800',
      'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=800',
    ],
    category: 'Beauty',
    inventory: 67,
    specifications: {
      'Set Includes': '4 Products',
      'Skin Type': 'All Types',
      Ingredients: '100% Organic',
      'Paraben Free': 'Yes',
      'Cruelty Free': 'Yes',
    },
    seller: { id: 'seller-4', name: 'NaturalGlow', rating: 4.9, verified: true },
    badge: 'sale',
    deliveryDays: 2,
    freeShipping: false,
  },
  {
    id: 'prod-5',
    title: 'Professional Camera Drone',
    description:
      'Capture stunning aerial footage with our professional camera drone. Features 4K video, 3-axis gimbal stabilization, 45-minute flight time, and intelligent flight modes.',
    price: 899.99,
    rating: 4.5,
    reviewCount: 623,
    images: [
      'https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?w=800',
      'https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=800',
    ],
    category: 'Electronics',
    inventory: 23,
    specifications: {
      Camera: '4K 60fps',
      'Flight Time': '45 minutes',
      Range: '10km',
      Weight: '570g',
      Gimbal: '3-axis Mechanical',
    },
    seller: { id: 'seller-5', name: 'DroneWorld', rating: 4.6, verified: true },
    badge: 'limited',
    deliveryDays: 4,
    freeShipping: true,
  },
  {
    id: 'prod-6',
    title: 'Ergonomic Office Chair',
    description:
      'Work in comfort with our ergonomic office chair. Features adjustable lumbar support, breathable mesh back, 4D armrests, and premium memory foam seat for all-day comfort.',
    price: 349.99,
    originalPrice: 449.99,
    rating: 4.8,
    reviewCount: 1234,
    images: [
      'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=800',
      'https://images.unsplash.com/photo-1589364100146-e9f8e5f79f18?w=800',
    ],
    category: 'Home & Garden',
    inventory: 45,
    specifications: {
      'Max Weight': '300 lbs',
      'Seat Height': '17-21"',
      Material: 'Mesh & Memory Foam',
      Warranty: '5 Years',
      Assembly: 'Required',
    },
    seller: { id: 'seller-6', name: 'ComfortZone', rating: 4.7, verified: true },
    badge: 'sale',
    deliveryDays: 5,
    freeShipping: true,
  },
  {
    id: 'prod-7',
    title: 'Portable Bluetooth Speaker',
    description:
      'Take your music anywhere with our waterproof portable speaker. Delivers 360° immersive sound, 24-hour playtime, and rugged durability for outdoor adventures.',
    price: 79.99,
    rating: 4.4,
    reviewCount: 3456,
    images: [
      'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800',
      'https://images.unsplash.com/photo-1545454675-3531b543be5d?w=800',
    ],
    category: 'Electronics',
    inventory: 189,
    specifications: {
      'Battery Life': '24 hours',
      'Water Rating': 'IP67',
      'Sound Output': '20W',
      Connectivity: 'Bluetooth 5.0',
      Weight: '520g',
    },
    seller: { id: 'seller-1', name: 'TechPro Audio', rating: 4.9, verified: true },
    deliveryDays: 2,
    freeShipping: false,
  },
  {
    id: 'prod-8',
    title: 'Yoga Mat Premium Collection',
    description:
      'Elevate your practice with our premium yoga mat. Features extra-thick cushioning, non-slip surface, eco-friendly materials, and beautiful oceanic design.',
    price: 59.99,
    rating: 4.6,
    reviewCount: 789,
    images: [
      'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800',
      'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800',
    ],
    category: 'Sports',
    inventory: 234,
    specifications: {
      Thickness: '6mm',
      Material: 'Natural Rubber',
      Size: '72" x 24"',
      Weight: '2.5 lbs',
      'Eco Friendly': 'Yes',
    },
    seller: { id: 'seller-7', name: 'ZenFit', rating: 4.8, verified: true },
    badge: 'new',
    deliveryDays: 3,
    freeShipping: true,
  },
];

const mockReviews: Review[] = [
  {
    id: 'rev-1',
    productId: 'prod-1',
    userId: 'user-2',
    userName: 'Sarah Miller',
    userAvatar: 'https://randomuser.me/api/portraits/women/44.jpg',
    rating: 5,
    title: 'Best headphones I\'ve ever owned!',
    comment:
      'The sound quality is absolutely incredible. The noise cancellation is top-notch and the battery lasts forever. Worth every penny!',
    images: [],
    helpful: 234,
    createdAt: new Date('2024-11-15'),
    verified: true,
  },
  {
    id: 'rev-2',
    productId: 'prod-1',
    userId: 'user-3',
    userName: 'Mike Johnson',
    userAvatar: 'https://randomuser.me/api/portraits/men/45.jpg',
    rating: 4,
    title: 'Great quality, comfortable fit',
    comment:
      'Very comfortable for long listening sessions. The only minor issue is the touch controls can be a bit sensitive.',
    images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400'],
    helpful: 89,
    createdAt: new Date('2024-11-10'),
    verified: true,
  },
  {
    id: 'rev-3',
    productId: 'prod-2',
    userId: 'user-4',
    userName: 'Emma Wilson',
    userAvatar: 'https://randomuser.me/api/portraits/women/32.jpg',
    rating: 5,
    title: 'Perfect for running marathons',
    comment:
      'These shoes are incredibly comfortable and provide excellent support. I\'ve run two marathons in them without any issues!',
    images: [],
    helpful: 156,
    createdAt: new Date('2024-11-08'),
    verified: true,
  },
];

const mockOrders: Order[] = [
  {
    id: 'order-1',
    userId: 'user-1',
    items: [
      {
        productId: 'prod-1',
        quantity: 1,
        price: 249.99,
        title: 'Premium Wireless Headphones Pro',
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
      },
      {
        productId: 'prod-7',
        quantity: 2,
        price: 79.99,
        title: 'Portable Bluetooth Speaker',
        image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400',
      },
    ],
    status: 'in_transit',
    totalPrice: 409.97,
    shippingAddress: {
      id: 'addr-1',
      street: '123 Ocean Drive',
      city: 'Miami',
      state: 'FL',
      zipcode: '33139',
      country: 'United States',
      isDefault: true,
      type: 'home',
    },
    billingAddress: {
      id: 'addr-1',
      street: '123 Ocean Drive',
      city: 'Miami',
      state: 'FL',
      zipcode: '33139',
      country: 'United States',
      isDefault: true,
      type: 'home',
    },
    paymentMethod: {
      id: 'pm-1',
      type: 'card',
      last4: '4242',
      brand: 'Visa',
      isDefault: true,
    },
    trackingNumber: 'TRK123456789',
    estimatedDelivery: new Date('2024-12-20'),
    createdAt: new Date('2024-12-15'),
    updatedAt: new Date('2024-12-17'),
  },
  {
    id: 'order-2',
    userId: 'user-1',
    items: [
      {
        productId: 'prod-3',
        quantity: 1,
        price: 399.99,
        title: 'Smart Watch Series X',
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400',
      },
    ],
    status: 'delivered',
    totalPrice: 399.99,
    shippingAddress: {
      id: 'addr-1',
      street: '123 Ocean Drive',
      city: 'Miami',
      state: 'FL',
      zipcode: '33139',
      country: 'United States',
      isDefault: true,
      type: 'home',
    },
    billingAddress: {
      id: 'addr-1',
      street: '123 Ocean Drive',
      city: 'Miami',
      state: 'FL',
      zipcode: '33139',
      country: 'United States',
      isDefault: true,
      type: 'home',
    },
    paymentMethod: {
      id: 'pm-1',
      type: 'card',
      last4: '4242',
      brand: 'Visa',
      isDefault: true,
    },
    trackingNumber: 'TRK987654321',
    estimatedDelivery: new Date('2024-12-10'),
    createdAt: new Date('2024-12-05'),
    updatedAt: new Date('2024-12-10'),
  },
  {
    id: 'order-3',
    userId: 'user-1',
    items: [
      {
        productId: 'prod-4',
        quantity: 1,
        price: 89.99,
        title: 'Organic Skincare Gift Set',
        image: 'https://images.unsplash.com/photo-1560343090-f0409e92791a?w=400',
      },
    ],
    status: 'processing',
    totalPrice: 89.99,
    shippingAddress: {
      id: 'addr-2',
      street: '456 Business Park',
      city: 'Miami',
      state: 'FL',
      zipcode: '33101',
      country: 'United States',
      isDefault: false,
      type: 'work',
    },
    billingAddress: {
      id: 'addr-1',
      street: '123 Ocean Drive',
      city: 'Miami',
      state: 'FL',
      zipcode: '33139',
      country: 'United States',
      isDefault: true,
      type: 'home',
    },
    paymentMethod: {
      id: 'pm-2',
      type: 'wallet',
      walletName: 'Apple Pay',
      isDefault: false,
    },
    estimatedDelivery: new Date('2024-12-22'),
    createdAt: new Date('2024-12-18'),
    updatedAt: new Date('2024-12-18'),
  },
];

const mockNotifications: Notification[] = [
  {
    id: 'notif-1',
    type: 'order',
    title: 'Order Shipped!',
    message: 'Your order #order-1 has been shipped and is on its way.',
    read: false,
    createdAt: new Date('2024-12-17'),
    data: { orderId: 'order-1' },
  },
  {
    id: 'notif-2',
    type: 'promo',
    title: '🎄 Holiday Sale!',
    message: 'Up to 50% off on selected items. Use code HOLIDAY50',
    read: false,
    createdAt: new Date('2024-12-16'),
  },
  {
    id: 'notif-3',
    type: 'order',
    title: 'Order Delivered',
    message: 'Your order #order-2 has been delivered successfully.',
    read: true,
    createdAt: new Date('2024-12-10'),
    data: { orderId: 'order-2' },
  },
];

interface StoreState {
  // Products
  products: Product[];
  featuredProducts: Product[];
  categories: Category[];
  searchQuery: string;
  searchFilters: SearchFilters;
  searchResults: Product[];
  recentlyViewed: Product[];
  
  // Cart
  cart: Cart;
  
  // Orders
  orders: Order[];
  activeOrder: Order | null;
  
  // Wishlist
  wishlist: Product[];
  
  // Reviews
  reviews: Review[];
  
  // Notifications
  notifications: Notification[];
  
  // Payment Methods
  paymentMethods: PaymentMethod[];
  
  // Loading states
  isLoading: boolean;
  
  // Actions - Products
  fetchProducts: () => Promise<void>;
  searchProducts: (query: string, filters?: SearchFilters) => void;
  getProductById: (id: string) => Product | undefined;
  addToRecentlyViewed: (product: Product) => void;
  
  // Actions - Cart
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
  
  // Actions - Orders
  createOrder: (shippingAddressId: string, paymentMethodId: string) => Promise<Order>;
  fetchOrders: () => Promise<void>;
  getOrderById: (id: string) => Order | undefined;
  cancelOrder: (id: string) => void;
  
  // Actions - Wishlist
  addToWishlist: (product: Product) => void;
  removeFromWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  
  // Actions - Reviews
  fetchReviews: (productId: string) => Promise<Review[]>;
  addReview: (review: Omit<Review, 'id' | 'createdAt' | 'helpful'>) => void;
  
  // Actions - Notifications
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  
  // Actions - Payment Methods
  addPaymentMethod: (method: Omit<PaymentMethod, 'id'>) => void;
  removePaymentMethod: (id: string) => void;
  setDefaultPaymentMethod: (id: string) => void;
}

const initialCart: Cart = {
  id: 'cart-1',
  userId: 'user-1',
  items: [],
  subtotal: 0,
  tax: 0,
  shipping: 0,
  total: 0,
};

const calculateCartTotals = (items: CartItem[], coupon?: Coupon): Omit<Cart, 'id' | 'userId' | 'items' | 'appliedCoupon'> => {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal >= 50 ? 0 : 5.99;
  let discount = 0;
  
  if (coupon) {
    if (coupon.type === 'percentage') {
      discount = subtotal * (coupon.discount / 100);
    } else {
      discount = coupon.discount;
    }
  }
  
  const taxableAmount = subtotal - discount;
  const tax = taxableAmount * 0.08; // 8% tax
  const total = taxableAmount + tax + shipping;
  
  return { subtotal, tax, shipping, total: Math.max(0, total) };
};

export const useStore = create<StoreState>((set, get) => ({
  // Initial state
  products: mockProducts,
  featuredProducts: mockProducts.filter((p) => p.badge === 'bestseller' || p.badge === 'new'),
  categories: mockCategories,
  searchQuery: '',
  searchFilters: {},
  searchResults: [],
  recentlyViewed: [],
  cart: initialCart,
  orders: mockOrders,
  activeOrder: null,
  wishlist: [],
  reviews: mockReviews,
  notifications: mockNotifications,
  paymentMethods: [
    { id: 'pm-1', type: 'card', last4: '4242', brand: 'Visa', isDefault: true },
    { id: 'pm-2', type: 'wallet', walletName: 'Apple Pay', isDefault: false },
  ],
  isLoading: false,

  // Products
  fetchProducts: async () => {
    set({ isLoading: true });
    await new Promise((resolve) => setTimeout(resolve, 800));
    set({ isLoading: false });
  },

  searchProducts: (query: string, filters?: SearchFilters) => {
    const { products } = get();
    let results = products;

    if (query) {
      const lowerQuery = query.toLowerCase();
      results = results.filter(
        (p) =>
          p.title.toLowerCase().includes(lowerQuery) ||
          p.description.toLowerCase().includes(lowerQuery) ||
          p.category.toLowerCase().includes(lowerQuery)
      );
    }

    if (filters) {
      if (filters.category) {
        results = results.filter((p) => p.category === filters.category);
      }
      if (filters.minPrice !== undefined) {
        results = results.filter((p) => p.price >= filters.minPrice!);
      }
      if (filters.maxPrice !== undefined) {
        results = results.filter((p) => p.price <= filters.maxPrice!);
      }
      if (filters.rating) {
        results = results.filter((p) => p.rating >= filters.rating!);
      }
      if (filters.freeShipping) {
        results = results.filter((p) => p.freeShipping);
      }
      if (filters.sortBy) {
        switch (filters.sortBy) {
          case 'price_low':
            results = [...results].sort((a, b) => a.price - b.price);
            break;
          case 'price_high':
            results = [...results].sort((a, b) => b.price - a.price);
            break;
          case 'rating':
            results = [...results].sort((a, b) => b.rating - a.rating);
            break;
          case 'newest':
            results = [...results].reverse();
            break;
        }
      }
    }

    set({ searchQuery: query, searchFilters: filters || {}, searchResults: results });
  },

  getProductById: (id: string) => {
    return get().products.find((p) => p.id === id);
  },

  addToRecentlyViewed: (product: Product) => {
    const { recentlyViewed } = get();
    const filtered = recentlyViewed.filter((p) => p.id !== product.id);
    set({ recentlyViewed: [product, ...filtered].slice(0, 10) });
  },

  // Cart
  addToCart: (product: Product, quantity = 1) => {
    const { cart } = get();
    const existingItem = cart.items.find((item) => item.productId === product.id);

    let newItems: CartItem[];
    if (existingItem) {
      newItems = cart.items.map((item) =>
        item.productId === product.id
          ? { ...item, quantity: item.quantity + quantity }
          : item
      );
    } else {
      const newItem: CartItem = {
        id: `cart-item-${Date.now()}`,
        productId: product.id,
        product,
        quantity,
        price: product.price,
        addedAt: new Date(),
      };
      newItems = [...cart.items, newItem];
    }

    const totals = calculateCartTotals(newItems, cart.appliedCoupon);
    set({ cart: { ...cart, items: newItems, ...totals } });
  },

  removeFromCart: (productId: string) => {
    const { cart } = get();
    const newItems = cart.items.filter((item) => item.productId !== productId);
    const totals = calculateCartTotals(newItems, cart.appliedCoupon);
    set({ cart: { ...cart, items: newItems, ...totals } });
  },

  updateCartQuantity: (productId: string, quantity: number) => {
    const { cart } = get();
    if (quantity <= 0) {
      get().removeFromCart(productId);
      return;
    }
    const newItems = cart.items.map((item) =>
      item.productId === productId ? { ...item, quantity } : item
    );
    const totals = calculateCartTotals(newItems, cart.appliedCoupon);
    set({ cart: { ...cart, items: newItems, ...totals } });
  },

  clearCart: () => {
    set({ cart: initialCart });
  },

  applyCoupon: (code: string) => {
    const coupons: Record<string, Coupon> = {
      HOLIDAY50: { code: 'HOLIDAY50', discount: 50, type: 'percentage', minOrder: 100 },
      OCEAN20: { code: 'OCEAN20', discount: 20, type: 'percentage' },
      SAVE10: { code: 'SAVE10', discount: 10, type: 'fixed' },
    };

    const coupon = coupons[code.toUpperCase()];
    if (!coupon) return false;

    const { cart } = get();
    if (coupon.minOrder && cart.subtotal < coupon.minOrder) return false;

    const totals = calculateCartTotals(cart.items, coupon);
    set({ cart: { ...cart, appliedCoupon: coupon, ...totals } });
    return true;
  },

  removeCoupon: () => {
    const { cart } = get();
    const totals = calculateCartTotals(cart.items);
    set({ cart: { ...cart, appliedCoupon: undefined, ...totals } });
  },

  // Orders
  createOrder: async (shippingAddressId: string, paymentMethodId: string) => {
    const { cart, paymentMethods } = get();
    set({ isLoading: true });

    await new Promise((resolve) => setTimeout(resolve, 2000));

    const paymentMethod = paymentMethods.find((pm) => pm.id === paymentMethodId) || paymentMethods[0];

    const newOrder: Order = {
      id: `order-${Date.now()}`,
      userId: 'user-1',
      items: cart.items.map((item) => ({
        productId: item.productId,
        quantity: item.quantity,
        price: item.price,
        title: item.product.title,
        image: item.product.images[0],
      })),
      status: 'payment_confirmed',
      totalPrice: cart.total,
      shippingAddress: {
        id: shippingAddressId,
        street: '123 Ocean Drive',
        city: 'Miami',
        state: 'FL',
        zipcode: '33139',
        country: 'United States',
        isDefault: true,
        type: 'home',
      },
      billingAddress: {
        id: shippingAddressId,
        street: '123 Ocean Drive',
        city: 'Miami',
        state: 'FL',
        zipcode: '33139',
        country: 'United States',
        isDefault: true,
        type: 'home',
      },
      paymentMethod,
      estimatedDelivery: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    set((state) => ({
      orders: [newOrder, ...state.orders],
      cart: initialCart,
      isLoading: false,
    }));

    return newOrder;
  },

  fetchOrders: async () => {
    set({ isLoading: true });
    await new Promise((resolve) => setTimeout(resolve, 500));
    set({ isLoading: false });
  },

  getOrderById: (id: string) => {
    return get().orders.find((o) => o.id === id);
  },

  cancelOrder: (id: string) => {
    set((state) => ({
      orders: state.orders.map((order) =>
        order.id === id ? { ...order, status: 'cancelled' as OrderStatus, updatedAt: new Date() } : order
      ),
    }));
  },

  // Wishlist
  addToWishlist: (product: Product) => {
    const { wishlist } = get();
    if (!wishlist.find((p) => p.id === product.id)) {
      set({ wishlist: [...wishlist, product] });
    }
  },

  removeFromWishlist: (productId: string) => {
    set((state) => ({
      wishlist: state.wishlist.filter((p) => p.id !== productId),
    }));
  },

  isInWishlist: (productId: string) => {
    return get().wishlist.some((p) => p.id === productId);
  },

  // Reviews
  fetchReviews: async (productId: string) => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return get().reviews.filter((r) => r.productId === productId);
  },

  addReview: (review: Omit<Review, 'id' | 'createdAt' | 'helpful'>) => {
    const newReview: Review = {
      ...review,
      id: `rev-${Date.now()}`,
      createdAt: new Date(),
      helpful: 0,
    };
    set((state) => ({ reviews: [newReview, ...state.reviews] }));
  },

  // Notifications
  markNotificationRead: (id: string) => {
    set((state) => ({
      notifications: state.notifications.map((n) =>
        n.id === id ? { ...n, read: true } : n
      ),
    }));
  },

  markAllNotificationsRead: () => {
    set((state) => ({
      notifications: state.notifications.map((n) => ({ ...n, read: true })),
    }));
  },

  // Payment Methods
  addPaymentMethod: (method: Omit<PaymentMethod, 'id'>) => {
    const newMethod: PaymentMethod = {
      ...method,
      id: `pm-${Date.now()}`,
    };
    set((state) => ({ paymentMethods: [...state.paymentMethods, newMethod] }));
  },

  removePaymentMethod: (id: string) => {
    set((state) => ({
      paymentMethods: state.paymentMethods.filter((pm) => pm.id !== id),
    }));
  },

  setDefaultPaymentMethod: (id: string) => {
    set((state) => ({
      paymentMethods: state.paymentMethods.map((pm) => ({
        ...pm,
        isDefault: pm.id === id,
      })),
    }));
  },
}));