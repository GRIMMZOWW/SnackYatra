import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import "./Cart.css";

function Cart() {
  const { cartItems, increaseQty, decreaseQty, removeFromCart, clearCart } = useCart();
  const [ordered, setOrdered] = useState(false);

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // Success screen
  if (ordered) {
    return (
      <main className="cart">
        <div className="container success-screen">
          <div className="success-icon">✓</div>
          <h1>Order Placed!</h1>
          <p>Your regional snack box is on its way. Expect delivery in 2–5 days.</p>
          <Link to="/shop" className="success-btn">Continue Shopping</Link>
        </div>
      </main>
    );
  }

  // Empty cart
  if (cartItems.length === 0) {
    return (
      <main className="cart">
        <div className="container empty-cart">
          <h1>Your Cart Is Empty</h1>
          <p>Add some regional snack boxes to get started.</p>
          <Link to="/shop" className="success-btn">Browse Boxes</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="cart">
      <div className="container">

        <h1 className="cart-title">Shopping Cart</h1>

        <div className="cart-layout">

          {/* Items */}
          <div className="cart-items">
            {cartItems.map((item) => (
              <div className="cart-item" key={item.id}>

                <img src={item.image} alt={item.name} />

                <div className="cart-info">
                  <p className="cart-region">{item.region}</p>
                  <h2>{item.name}</h2>
                  <p className="cart-tagline">{item.tagline}</p>
                </div>

                <div className="cart-right">
                  <h3 className="cart-price">₹{item.price * item.quantity}</h3>

                  <div className="cart-actions">
                    <button onClick={() => decreaseQty(item.id)}>−</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => increaseQty(item.id)}>+</button>
                  </div>

                  <button className="remove-btn" onClick={() => removeFromCart(item.id)}>
                    Remove
                  </button>
                </div>

              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="cart-summary">
            <h2>Order Summary</h2>

            <div className="summary-row">
              <span>Subtotal</span>
              <span>₹{totalPrice}</span>
            </div>
            <div className="summary-row">
              <span>Delivery</span>
              <span>Free</span>
            </div>
            <div className="summary-row summary-total">
              <span>Total</span>
              <span>₹{totalPrice}</span>
            </div>

            <button
              className="checkout-btn"
              onClick={() => {
                clearCart();
                setOrdered(true);
              }}
            >
              Place Order
            </button>

            <Link to="/shop" className="continue-link">← Continue Shopping</Link>
          </div>

        </div>

      </div>
    </main>
  );
}

export default Cart;
