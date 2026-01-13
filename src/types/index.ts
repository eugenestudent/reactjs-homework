export interface MenuItem {
  id: string;
  meal: string;
  price: number;
  img: string;
  category: string;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface User {
  uid: string;
  email: string | null;
}

export interface SocialMedia {
  name: string;
  icon: string;
  url: string;
}

export interface AuthState {
  user: User | null;
  loading: boolean;
  error: string | null;
}

export interface CartState {
  items: CartItem[];
}

export interface MenuState {
  items: MenuItem[];
  loading: boolean;
  error: string | null;
  selectedCategory: string;
  visibleCount: number;
}

export interface RootState {
  auth: AuthState;
  cart: CartState;
  menu: MenuState;
}