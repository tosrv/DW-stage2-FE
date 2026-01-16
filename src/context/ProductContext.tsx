import type { CartItem, Product } from "@/types/product";
import { createContext } from "react";

interface ProductContextType {
  products: Product[];
  selectedProduct: Product | null;
  setSelectedProduct: React.Dispatch<React.SetStateAction<Product | null>>;
  cart: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: number) => void;
  updateQuantity: (id: number, newQuantity: number) => void;
  loading: boolean;
}

export const ProductContext = createContext<ProductContextType | undefined>(
  undefined
);
