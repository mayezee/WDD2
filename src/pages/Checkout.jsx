import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../contexts/CartContext";
import { useAuth } from "../contexts/AuthContext";
import { createOrder } from "../services/orders";
import "./Checkout.css";

export default function Checkout() {
  const { cartItems, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const [shipping, setShipping] = useState({
    name: "",
    address: "",
    email: "",
  });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!shipping.name || !shipping.address || !shipping.email) {
      setMessage("Please complete all fields.");
      return;
    }

    try {
      const orderItems = cartItems.map((item) => ({
        product: item._id || item.id,
        qty: item.qty,
        price: item.price,
      }));

      await createOrder(
        {
          orderItems,
          shippingAddress: shipping,
          totalPrice: cartTotal,
        },
        user.token,
      );

      clearCart();
      setMessage("Order placed successfully! Thank you.");
      setTimeout(() => {
        navigate("/");
      }, 1200);
    } catch (error) {
      setMessage(error.message || "Failed to place order.");
    }
  };

  return (
    <section className="checkout-page">
      <h2>Checkout</h2>
      <form className="checkout-form" onSubmit={handleSubmit}>
        <label>
          Name
          <input
            value={shipping.name}
            onChange={(e) =>
              setShipping((prev) => ({ ...prev, name: e.target.value }))
            }
            required
          />
        </label>
        <label>
          Email
          <input
            type="email"
            value={shipping.email}
            onChange={(e) =>
              setShipping((prev) => ({ ...prev, email: e.target.value }))
            }
            required
          />
        </label>
        <label>
          Address
          <textarea
            value={shipping.address}
            onChange={(e) =>
              setShipping((prev) => ({ ...prev, address: e.target.value }))
            }
            required
          />
        </label>
        <p>
          <strong>Order total: ₱{cartTotal.toFixed(2)}</strong>
        </p>
        <button className="btn btn-primary" type="submit">
          Place Order
        </button>
      </form>
      {message && <div className="alert-success">{message}</div>}
    </section>
  );
}
