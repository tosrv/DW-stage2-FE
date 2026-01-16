import ProductDialog from "@/components/ProductDialog";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useProducts } from "@/hooks/useProducts";
import { Trash2 } from "lucide-react";

export default function Products() {
  const {
    products,
    selectedProduct,
    setSelectedProduct,
    loading,
    cart,
    addToCart,
    removeFromCart,
  } = useProducts();

  return (
    <div className="flex flex-col justify-center items-center">
      <h1 className="text-4xl font-bold p-5">Products</h1>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <ul className="container grid md:grid-cols-4 sm:grid-cols-2 w-6xl gap-5 mb-10 p-5 place-content-center">
          {products.map((product) => {
            const isInCart = cart.some((item) => item.id === product.id);
            const cartItem = cart.find((item) => item.id === product.id);
            const count = cartItem?.quantity ?? 0;

            return (
              <li key={product.id}>
                <Card className="h-full max-sm:w-sm">
                  <CardHeader className="flex justify-center items-center">
                    <img
                      src={product.image}
                      alt="Product Image"
                      className="h-30 w-auto"
                    />
                  </CardHeader>

                  <CardContent className="flex-1">
                    <CardTitle
                      className="cursor-pointer hover:text-blue-600 mb-1"
                      onClick={() => setSelectedProduct(product)}
                    >
                      {product.title}
                    </CardTitle>
                    <CardDescription className="space-y-1">
                      <p className="truncate">{product.description}</p>
                    </CardDescription>
                  </CardContent>

                  <CardFooter className="flex-col space-y-2 bottom-0">
                    <section className="w-full flex">
                      <p className="text-lg font-bold">$ {product.price}</p>
                    </section>
                    <section className="w-full flex justify-end">
                      {isInCart ? (
                        <div className="w-full flex justify-between">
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
                    </section>
                  </CardFooter>
                </Card>
              </li>
            );
          })}
        </ul>
      )}
      <ProductDialog
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}
