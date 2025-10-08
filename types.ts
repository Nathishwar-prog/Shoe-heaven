export interface Shoe {
  id: number;
  name: string;
  price: number;
  imageUrl: string;
  category: string;
  stock: number;
}

export interface CartItem extends Shoe {
  quantity: number;
}

export type SortOrder = 'default' | 'price-asc' | 'price-desc';