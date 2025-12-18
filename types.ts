
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'Coffee' | 'Pastry' | 'Tea' | 'Brunch';
  image: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface BookingDetails {
  date: string;
  time: string;
  guests: number;
  note?: string;
}

export interface User {
  name: string;
  email: string;
  isLoggedIn: boolean;
}

export enum AppView {
  LANDING = 'LANDING',
  MENU = 'MENU',
  BOOKING = 'BOOKING',
  AUTH = 'AUTH',
}
