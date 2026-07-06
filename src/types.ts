export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'appetizers' | 'mains' | 'breads_rice' | 'desserts' | 'beverages';
  image: string;
  rating: number;
  spicyLevel: 0 | 1 | 2 | 3; // 0 = non-spicy, 1 = mild, 2 = medium, 3 = hot
  isVeg: boolean;
  isVegan?: boolean;
  isGlutenFree?: boolean;
  isChefSpecial?: boolean;
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
  notes?: string;
}

export interface Reservation {
  id: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  seatingPreference: 'Saffron Room (Indoor Fine Dining)' | 'Royal Lounge (Pillowed Divans)' | 'Shalimar Garden (Outdoor Courtyard)';
  occasion?: string;
  specialRequests?: string;
  status: 'confirmed' | 'pending';
  tableNumber: number;
}

export interface DiningEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  description: string;
  pricePerPerson: number;
  maxSeats: number;
  seatsBooked: number;
  image: string;
  artist?: string;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
  designation?: string;
}
