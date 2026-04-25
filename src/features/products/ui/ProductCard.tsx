import { Product } from "../model/productTypes";

interface ProductCardProps {
  product: Product;
  onSelect: (id: number) => void;
}

export default function ProductCard({
  product,
  onSelect,
}: ProductCardProps) {
  return (
    <div
      onClick={() => onSelect(product.id)}
      style={{
        border: "1px solid #ddd",
        padding: "12px",
        marginBottom: "12px",
        cursor: "pointer",
        borderRadius: "8px",
      }}
    >
      <h3>{product.name}</h3>
      <p>SKU: {product.sku}</p>
      <p>₹{product.price}</p>
      <p> {product.category}</p>
    </div>
  );
}