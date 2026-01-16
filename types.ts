
export interface Book {
  id: string;
  title: string;
  author: string;
  description: string;
  category: string;
  ageGroup: string;
  rentPrice: number; // For reference, though sub-based now
  imageUrls: string[];
  stock: number;
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  booksPerMonth: number;
  pricePerYear: number;
  features: string[];
}

export interface ChildDetails {
  name: string;
  age: string;
  address: string;
  preferences: string;
}

export interface CartItem {
  book: Book;
  quantity: number;
  weeks: number;
}

export interface User {
  id: string;
  email: string;
  role: 'customer' | 'admin';
  name: string;
  activePlanId?: string;
  childDetails?: ChildDetails;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  totalPrice: number;
  status: 'pending' | 'shipped' | 'delivered' | 'returned';
  orderDate: string;
}

export interface FAQ {
  question: string;
  answer: string;
}
