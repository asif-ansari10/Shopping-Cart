import { useCart } from "../context/CartContext";
import "./CartItem.css";

export default function CartItem({ item }) {
  const { updateQty, removeFromCart } = useCart();

  return (
    <div className="citem">
      <img src={item.thumbnail} alt={item.title} />

      <div className="right">
        <h3>{item.title}</h3>
        <p>₹{item.price} x {item.qty}</p>

        <div className="qty-box">
          <button onClick={() => updateQty(item.id, item.qty - 1)}>-</button>
          <span>{item.qty}</span>
          <button onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
        </div>

        <p className="remove" onClick={() => removeFromCart(item.id)}>
          Remove
        </p>
      </div>
    </div>
  );
}
