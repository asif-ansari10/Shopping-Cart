import { useCart } from "../context/CartContext";
import CartItem from "../components/CartItem";
import "./Cart.css";

export default function Cart() {
  const { cart, totalQty, totalPrice } = useCart();

  return (
    <div className="cart-page">
      <h2>Shopping Cart</h2>

      <div className="summary-box">
        <p><strong>Total Items:</strong> {totalQty}</p>
        <p><strong>Total Price:</strong> ₹{totalPrice}</p>
      </div>

      {cart.length === 0 ? (
        <p className="empty-cart">Your cart is empty.</p>
      ) : (
        cart.map(item => <CartItem key={item.id} item={item} />)
      )}
    </div>
  );
}
