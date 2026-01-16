import { useState, useMemo } from "react";
import { useProducts } from "@/hooks/useProducts";
import { useDebounce } from "@/hooks/debounce";
import ProductDialog from "@/components/ProductDialog";

export default function Home() {
  const {
    products,
    selectedProduct,
    setSelectedProduct,
    loading: productLoading,
  } = useProducts();
  const [search, setSearch] = useState("");
  const debounceSearch = useDebounce(search, 500);

  const isSearching = search !== debounceSearch;

  const filteredProducts = useMemo(() => {
    if (!debounceSearch.trim()) return [];
    return products.filter((p) =>
      p.title.toLowerCase().includes(debounceSearch.toLowerCase())
    );
  }, [products, debounceSearch]);

  const showResults = debounceSearch;
  const hasResults = filteredProducts.length > 0;

  return (
    <div className="flex flex-col justify-center items-center h-150 space-y-5">
      <section className="flex flex-col items-center w-2/3">
        <h1 className="text-4xl font-bold p-5">Search&nbsp;Product</h1>

        <input
          type="text"
          placeholder="Enter product name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border w-full h-10 p-2 rounded-md"
        />
      </section>
      <section className="h-6">
        {productLoading && <p>Loading...</p>}
        {isSearching && <p>Searching...</p>}
      </section>
      <section className="absolute top-105 w-2xl pb-10 h-90 overflow-scroll">
        {showResults &&
          (hasResults ? (
            <ul>
              {filteredProducts.map((product) => (
                <li
                  key={product.id}
                  className="cursor-pointer hover:text-blue-600"
                  onClick={() => setSelectedProduct(product)}
                >
                  {product.title}
                </li>
              ))}
              <ProductDialog
                product={selectedProduct}
                onClose={() => setSelectedProduct(null)}
              />
            </ul>
          ) : (
            <p className="flex justify-center">Product not found</p>
          ))}
      </section>
    </div>
  );
}
