export interface MenuItem {
  id: string;
  name: string;
  price: number;
  description: string;
  category: 'Starters' | 'Main Course' | 'Desserts' | 'Beverages';
  image: string;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  image: string;
}

export interface Booking {
  id?: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  createdAt: any;
  userId?: string;
}

export interface Reservation {
  id?: string;
  fullName: string;
  email: string;
  phone: string;
  reservationDate: string;
  timestamp: any;
}

export interface UserProfile {
  name: string;
  email: string;
  photoFileName: string;
  isAdmin?: boolean;
}
