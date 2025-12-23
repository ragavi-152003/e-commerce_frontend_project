import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProduct } from "../services/api";
import { useCart } from "../context/CartContext";

export default function ProductDetail() {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  const { addToCart } = useCart();

  const [blink, setBlink] = useState(false);  // 👈 ADDED

  useEffect(() => {
    getProduct(slug)
      .then((res) => setProduct(res.data))
      .catch((err) => console.error("Product Error:", err))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <p>Loading product...</p>;
  if (!product) return <p>Product not found</p>;

  const handleAddToCart = () => {
    addToCart(product);

    setBlink(true);       // Start blink
    setTimeout(() => setBlink(false), 500);  // Stop after 0.5 sec
  };

  const imageUrl =
    product.image && product.image.startsWith("http")
      ? product.image
      : product.image
      ? `http://127.0.0.1:8000${product.image}`
      : "/placeholder.png";

  return (
    <div style={{ padding: 20, maxWidth: 900, margin: "0 auto" }}>
      <div style={{ display: "flex", gap: 30 }}>
        
        <img
          src={imageUrl}
          alt={product.name}
          style={{ width: 350, height: 350, objectFit: "cover", borderRadius: 10 }}
        />

        <div>
          <h2>{product.name}</h2>
          <p style={{ fontSize: 18 }}>{product.description}</p>

          <p style={{ fontSize: 22, fontWeight: "bold" }}>₹{product.price}</p>
          <p><b>Stock:</b> {product.stock}</p>

          {/* 🔥 ADD TO CART WITH BLINK EFFECT */}
          <button
            onClick={handleAddToCart}
            style={{
              marginTop: 20,
              backgroundColor: "#ff9f00",
              color: "white",
              border: "none",
              padding: "12px 24px",
              fontSize: "16px",
              borderRadius: 6,
              cursor: "pointer",
              transition: "0.2s",

              // 👇 BLINK EFFECT STYLE  
              boxShadow: blink ? "0 0 20px 5px gold" : "none",
              transform: blink ? "scale(1.05)" : "scale(1)",
            }}
          >
            Add to Cart 🛒
          </button>
        </div>
      </div>
    </div>
  );
}
