import { useCart } from "../context/CartContext";
import "./ProductCard.css";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="pcard">
      <img src={product.thumbnail} alt={product.title} />

      <h3>{product.title}</h3>
      <p className="desc">{product.description.slice(0, 50)}...</p>

      <p className="rating">⭐ {product.rating}</p>

      <div className="price-row">
        <p className="price">₹{product.price}</p>
        <button onClick={() => addToCart(product)}>Add to Cart</button>
      </div>
    </div>
  );
}
