import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
} from "@/components/ui/dialog";
import type { Product } from "@/types/product";
import { DialogTitle } from "@radix-ui/react-dialog";
import { Button } from "./ui/button";
import { useProducts } from "@/hooks/useProducts";
import { Trash2 } from "lucide-react";

interface ProductDialogProps {
  product: Product | null;
  onClose: () => void;
}

export default function ProductDialog({
  product,
  onClose,
}: ProductDialogProps) {
  if (!product) return null;
  const { cart, addToCart, removeFromCart } = useProducts();

  const isInCart = cart.some((item) => item.id === product.id);
  const cartItem = cart.find((item) => item.id === product.id);
  const count = cartItem?.quantity ?? 0;

  return (
    <Dialog open={!!product} onOpenChange={onClose}>
      <DialogContent className="p-10">
        <DialogHeader className="flex items-center">
          <img
            src={product.image}
            alt={product.title}
            className="w-50 h-auto"
          />
        </DialogHeader>
        <DialogTitle className="text-lg font-bold">{product.title}</DialogTitle>
        <DialogDescription>
          <p>{product.description}</p>
        </DialogDescription>
        <DialogFooter className="flex flex-col">
          <div className="w-full">
            <p className="text-lg font-bold">$ {product.price}</p>
          </div>
          {isInCart ? (
            <div className="w-full flex justify-end space-x-3">
              <Button
                onClick={() => removeFromCart(product.id)}
                className="bg-red-700 hover:bg-red-600 text-white"
              >
                <Trash2 />
              </Button>
              <Button
                onClick={() => {
                  addToCart(product);
                }}
                className="bg-green-700 hover:bg-green-600 active:bg-green-800 text-white"
              >
                Add ({count})
              </Button>
            </div>
          ) : (
            <Button
              onClick={() => addToCart(product)}
              className="bg-green-700 hover:bg-green-600 active:bg-green-800 text-white"
            >
              Add to Cart
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
