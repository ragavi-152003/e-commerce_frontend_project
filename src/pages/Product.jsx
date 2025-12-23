import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import { getProducts } from "../services/api";
import "../styles/Product.css";

const Product = () => {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    getProducts()
      .then((data) => {
        console.log("Products:", data);
        setProducts(data);
      })
      .catch(() => setError("Failed to load products"));
  }, []);

  return (
    <div className="product-page">
      <h2>Products</h2>
      {error && <p>{error}</p>}
      <div className="product-grid">
        {products.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>
    </div>
  );
};

export default Product;
