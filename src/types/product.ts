export interface Product {
  id: number;
  image: string;
  title: string;
  price: number;
  description: string;
}

export interface CartItem extends Product {
  quantity: number;
}
