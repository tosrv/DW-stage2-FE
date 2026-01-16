import ProductDialog from "@/components/ProductDialog";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useProducts } from "@/hooks/useProducts";
import { Trash2 } from "lucide-react";
import { useState } from "react";

export default function Cart() {
  const {
    cart,
    selectedProduct,
    setSelectedProduct,
    updateQuantity,
    removeFromCart,
  } = useProducts();
  const [edit, setEdit] = useState(false);

  return (
    <div className="flex justify-center items-center">
      <div className="flex flex-col items-center w-full">
        <h1 className="text-4xl font-bold p-5">Cart</h1>
        <ul className="space-y-2 mb-10 w-2/4">
          {cart.map((product) => (
            <li key={product.title}>
              <Card className="flex flex-row items-center w-full p-2">
                <section className="w-1/10 flex space-x-5 h-full">
                  <div className="w-20 h-20">
                    <img
                      src={product.image}
                      alt="Product Image"
                      className="w-full h-full object-scale-down"
                    />
                  </div>
                </section>
                <section className="h-full flex flex-col w-6/10 justify-start">
                  <p
                    className="truncate cursor-pointer hover:text-blue-600"
                    onClick={() => setSelectedProduct(product)}
                  >
                    {product.title}
                  </p>
                  <p>Price: $ {product.price}</p>
                </section>
                <section className="w-2/10">
                  {edit ? (
                    <input
                      type="number"
                      min={1}
                      value={product.quantity}
                      onChange={(e) =>
                        updateQuantity(product.id, Number(e.target.value))
                      }
                      onBlur={() => setEdit(false)}
                      className="w-10"
                    />
                  ) : (
                    <p onClick={() => setEdit(true)}>{product.quantity} pcs</p>
                  )}
                  <p>Total Price: $ {product.price * product.quantity}</p>
                </section>
                <section>
                  <Button
                    onClick={() => removeFromCart(product.id)}
                    className="bg-red-700 hover:bg-red-600 text-white p-1 rounded-md"
                  >
                    <Trash2 className="w-6 h-6" />
                  </Button>
                </section>
              </Card>
            </li>
          ))}
        </ul>
        <ProductDialog
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      </div>
    </div>
  );
}
