
export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'Burgers' | 'HotDogs' | 'Snacks' | 'Drinks' | 'Shawarma' | 'Samsa';
  image: string;
  isPopular?: boolean;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface OrderDetails {
  containerNumber: string;
  rowNumber: string;
  phoneNumber: string;
  notes?: string;
}
