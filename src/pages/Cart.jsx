import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import "../styles/Cart.css";

const Cart = () => {
  const { cartItems, removeFromCart } = useContext(CartContext);
  const navigate = useNavigate(); // ✅ NEW

  if (cartItems.length === 0) {
    return <h2>Your Cart is Empty</h2>;
  }

  const handleSingleOrder = (item) => {
    // ✅ Order Form-ku product data send pannrom
    navigate("/order-form", { state: { product: item } });
  };

  return (
    <div className="cart-page">
      <h2>Your Cart</h2>

      <div className="cart-items">
        {cartItems.map((item) => (
          <div key={item.id} className="cart-item">
            <img src={item.image} alt={item.name} />

            <div className="cart-item-info">
              <h3>{item.name}</h3>
              <p>Price: ₹{item.price}</p>
              <p>Quantity: {item.quantity}</p>

              <div className="cart-actions">
                <button
                  className="btn order-btn"
                  onClick={() => handleSingleOrder(item)}
                >
                  Order
                </button>

                <button
                  className="btn remove-btn"
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Cart;
