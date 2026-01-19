import { create } from 'zustand';
import { User, Address } from '@/types';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string, name: string) => Promise<void>;
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;
  addAddress: (address: Omit<Address, 'id'>) => void;
  updateAddress: (id: string, address: Partial<Address>) => void;
  deleteAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;
}

const mockUser: User = {
  id: 'user-1',
  email: 'john.doe@example.com',
  name: 'John Doe',
  phone: '+1 (555) 123-4567',
  avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
  createdAt: new Date('2024-01-15'),
  addresses: [
    {
      id: 'addr-1',
      street: '123 Ocean Drive',
      city: 'Miami',
      state: 'FL',
      zipcode: '33139',
      country: 'United States',
      isDefault: true,
      type: 'home',
      label: 'Home',
    },
    {
      id: 'addr-2',
      street: '456 Business Park',
      city: 'Miami',
      state: 'FL',
      zipcode: '33101',
      country: 'United States',
      isDefault: false,
      type: 'work',
      label: 'Office',
    },
  ],
};

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,

  login: async (email: string, password: string) => {
    set({ isLoading: true });
    await new Promise((resolve) => setTimeout(resolve, 1500));
    set({ user: mockUser, isAuthenticated: true, isLoading: false });
  },

  signup: async (email: string, password: string, name: string) => {
    set({ isLoading: true });
    await new Promise((resolve) => setTimeout(resolve, 1500));
    const newUser: User = {
      ...mockUser,
      id: `user-${Date.now()}`,
      email,
      name,
      addresses: [],
    };
    set({ user: newUser, isAuthenticated: true, isLoading: false });
  },

  logout: () => {
    set({ user: null, isAuthenticated: false });
  },

  updateProfile: (data: Partial<User>) => {
    const { user } = get();
    if (user) {
      set({ user: { ...user, ...data } });
    }
  },

  addAddress: (address: Omit<Address, 'id'>) => {
    const { user } = get();
    if (user) {
      const newAddress: Address = {
        ...address,
        id: `addr-${Date.now()}`,
      };
      set({
        user: {
          ...user,
          addresses: [...user.addresses, newAddress],
        },
      });
    }
  },

  updateAddress: (id: string, addressData: Partial<Address>) => {
    const { user } = get();
    if (user) {
      set({
        user: {
          ...user,
          addresses: user.addresses.map((addr) =>
            addr.id === id ? { ...addr, ...addressData } : addr
          ),
        },
      });
    }
  },

  deleteAddress: (id: string) => {
    const { user } = get();
    if (user) {
      set({
        user: {
          ...user,
          addresses: user.addresses.filter((addr) => addr.id !== id),
        },
      });
    }
  },

  setDefaultAddress: (id: string) => {
    const { user } = get();
    if (user) {
      set({
        user: {
          ...user,
          addresses: user.addresses.map((addr) => ({
            ...addr,
            isDefault: addr.id === id,
          })),
        },
      });
    }
  },
}));