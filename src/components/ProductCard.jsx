// import { useContext } from "react";
// import { CartContext } from "../context/CartContext";
// import "../styles/ProductCard.css";

// const ProductCard = ({ product }) => {
//   const { addToCart } = useContext(CartContext);

//   return (
//     <div className="product-card">
//       <img src={product.image} alt={product.name} />
//       <h3>{product.name}</h3>
//       <p className="price">₹{product.price}</p>
//       <p className="stock">Stock: {product.stock}</p>

//       <div className="product-buttons">
//         <button className="btn add-to-cart" onClick={() => addToCart(product)}>
//           Add to Cart
//         </button>
//       </div>
//     </div>
//   );
// };

// export default ProductCard;
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";
import "../styles/ProductCard.css";

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext);

  const imageUrl =
    product.image && product.image.startsWith("http")
      ? product.image
      : `http://127.0.0.1:8000${product.image}`;

  return (
    <div className="modern-card">

      {/* 🔥 DISCOUNT BADGE */}
      <span className="discount-badge">-20%</span>

      <img src={imageUrl} alt={product.name} />

      <div className="card-body">
        <h3>{product.name}</h3>

        {/* ⭐ RATING */}
        <div className="rating">⭐⭐⭐⭐☆</div>

        <p className="price">
          ₹{product.price}
          <span className="old-price">₹{product.price + 2000}</span>
        </p>

        <p className="stock">Stock: {product.stock}</p>

        <div className="btn-group">
          <button onClick={() => addToCart(product)}>Add to Cart</button>

          {/* 👁️ VIEW DETAILS */}
          {/* <Link to={`/products/${product.slug}`} className="view-btn">
            View
          </Link> */}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
