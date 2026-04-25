import { useGetProductByIdQuery } from "../api/productApi";

interface ProductDetailsProps {
  productId: number;
}

export default function ProductDetails({
  productId,
}: ProductDetailsProps) {
  const { data: product, isLoading } = useGetProductByIdQuery(productId);

  if (isLoading) return <h2>Loading product details...</h2>;
  if (!product) return <h2>Product not found</h2>;

  return (
    <div style={{ border: "1px solid #ddd", padding: "16px", borderRadius: "8px" }}>
      <img src={product.image} alt={product.name} width="150" />
      <h2>{product.name}</h2>
      <p><strong>ID:</strong> {product.id}</p>
      <p><strong>SKU:</strong> {product.sku}</p>
      <p><strong>Brand:</strong> {product.brand}</p>
      <p><strong>Category:</strong> {product.category}</p>
      <p><strong>Price:</strong> ₹{product.price}</p>
      <p><strong>Stock:</strong> {product.stock}</p>
      <p><strong>Rating:</strong> {product.rating}</p>
      <p>
        <strong>Link:</strong>{" "}
        <a href={product.productLink} target="_blank" rel="noreferrer">
          View Product
        </a>
      </p>
    </div>
  );
}