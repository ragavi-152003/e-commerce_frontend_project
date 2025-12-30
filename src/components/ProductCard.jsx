import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";
import "../styles/Product.css";

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext);

  const imageUrl =
    product.image?.startsWith("http")
      ? product.image
      : `http://127.0.0.1:8000${product.image}`;

  return (
    <div className="modern-card">
      {/* ✅ IMAGE CLICK */}
      <Link to={`/products/${product.id}`}>
        <img src={imageUrl} alt={product.name} />
      </Link>

      <h3>{product.name}</h3>
      <p>₹{product.price}</p>
      <p>Stock: {product.stock}</p>

      <button
        onClick={() => {
          addToCart(product);
          alert("Product added to cart 🛒");
        }}
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
