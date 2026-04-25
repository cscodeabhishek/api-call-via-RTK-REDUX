import { useState } from "react";
import { useGetProductsQuery } from "../../features/products/api/productApi";
import { Product } from "../../features/products/model/productTypes";
import ProductCard from "../../features/products/ui/ProductCard";
import ProductDetails from "../../features/products/ui/ProductDetails";

export default function ProductsPage() {
  const { data, isLoading } = useGetProductsQuery();
  const products: Product[] = data ?? [];

  const [selectedProductId, setSelectedProductId] = useState<number>(1);

  if (isLoading) return <h2>Loading products...</h2>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Product Catalog</h1>

      <div style={{ display: "flex", gap: "20px" }}>
        <div style={{ flex: 1 }}>
          {products.map((product: Product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={setSelectedProductId}
            />
          ))}
        </div>

        <div style={{ flex: 1 }}>
          <ProductDetails productId={selectedProductId} />
        </div>
      </div>
    </div>
  );
}