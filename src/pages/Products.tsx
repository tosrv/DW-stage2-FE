import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { api } from "@/services/api";
import { useEffect, useState } from "react";

type ProductType = {
  id: number;
  title: string;
  description: string;
};

export default function Products() {
  const [products, setProducts] = useState<ProductType[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState<ProductType | null>(
    null
  );

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await api.get("/products");
        setProducts(res.data);
      } catch (error) {
        console.error("Failed to fetch products data");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="flex flex-col justify-center items-center">
      <h1 className="text-4xl font-bold p-5">Products</h1>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <ul className="grid grid-cols-3 w-4xl gap-5 mb-10">
          {products.map((product) => (
            <Dialog>
              <DialogTrigger asChild>
                <Card onClick={() => setSelectedProduct(product)} className="max-w-sm justify-center">
                  <CardHeader>
                    <CardTitle className="cursor-pointer hover:text-blue-600">{product.title}</CardTitle>
                    <CardDescription className="truncate">
                      {product.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
              </DialogTrigger>
              <DialogContent className="p-10">
                <DialogHeader>
                  <DialogTitle>{selectedProduct?.title}</DialogTitle>
                  <DialogDescription>
                    {selectedProduct?.description}
                  </DialogDescription>
                </DialogHeader>
              </DialogContent>
            </Dialog>
          ))}
        </ul>
      )}
    </div>
  );
}
