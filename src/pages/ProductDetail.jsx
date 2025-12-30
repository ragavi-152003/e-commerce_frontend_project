import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getProduct } from "../services/api";
import { useCart } from "../context/CartContext";

const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);

  useEffect(() => {
    getProduct(id).then((res) => setProduct(res.data));
  }, [id]);

  if (!product) return <p>Loading...</p>;

  const imageUrl =
    product.image?.startsWith("http")
      ? product.image
      : `http://127.0.0.1:8000${product.image}`;

  return (
    <div style={{ padding: 30 }}>
      <img src={imageUrl} width="300" />
      <h2>{product.name}</h2>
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

export default ProductDetail;
