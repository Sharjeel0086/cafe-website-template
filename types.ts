export interface Dish {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  rating: number;
  calories?: number;
  time?: string;
}

export interface Recipe {
  id: string;
  title: string;
  description: string;
  image: string;
}

export interface Review {
  id: string;
  name: string;
  role: string;
  avatar: string;
  content: string;
  rating: number;
}

export interface CartItem extends Dish {
  quantity: number;
}
