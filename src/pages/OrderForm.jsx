import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { placeOrder } from "../services/api";
import "../styles/OrderForm.css";

const OrderForm = () => {
  const navigate = useNavigate();
  const { state } = useLocation();
  const product = state?.product;

  const [form, setForm] = useState({
    name: "",
    address: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!product) {
      alert("Product not found");
      return;
    }

    // ✅ BACKEND expects only these fields
    const orderData = {
      name: form.name,
      address: form.address,
      total_price: product.price,
      product_name: product.name,
      product_image: product.image,
    };

    console.log("ORDER DATA:", orderData);

    try {
      await placeOrder(orderData);
      alert("Order placed successfully ✅");
      navigate("/orders");
    } catch (err) {
      console.error(err);
      alert("Failed to place order ❌");
    }
  };

  return (
    <div className="order-form-page">
      {product && (
        <div className="order-product-card">
          <img src={product.image} alt={product.name} />
          <h3>{product.name}</h3>
          <p>₹{product.price}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="order-form">
        <input
          name="name"
          placeholder="Your Name"
          required
          onChange={handleChange}
        />

        <textarea
          name="address"
          placeholder="Delivery Address"
          required
          onChange={handleChange}
        />

        <button type="submit">Confirm Order</button>
      </form>
    </div>
  );
};

export default OrderForm;
