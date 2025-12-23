import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../styles/Home.css";

// STATIC IMAGES
import mobileImg from "../assets/mobile.jpeg";
import lapImg from "../assets/lap.jpeg";
import fashonImg from "../assets/fashon.jpeg";
import homeImg from "../assets/home.jpeg";
import eleImg from "../assets/electronic.jpeg";

import earImg from "../assets/earbut.jpeg";
import watchImg from "../assets/smwatch.jpeg";
import cameraImg from "../assets/camera.jpeg";
import bluethoothImg from "../assets/bluethooth.jpeg";

import menImg from "../assets/men.jpeg";
import womenImg from "../assets/women.jpeg";
import kidsImg from "../assets/kids.jpeg";

import nikeImg from "../assets/nike.jpeg";
import adidasImg from "../assets/adidas.jpeg";
import pumaImg from "../assets/puma.png";
import zaraImg from "../assets/zara.jpeg";
import hmImg from "../assets/hm.jpeg";

// API
import { getProducts } from "../services/api";

export default function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    getProducts()
      .then((data) => {
        console.log("HOME PRODUCTS:", data);
        setProducts(data);
      })
      .catch((err) => console.error(err));
  }, []);

  const categories = [
    { name: "Mobiles", img: mobileImg },
    { name: "Laptops", img: lapImg },
    { name: "Fashion", img: fashonImg },
    { name: "Home Appliances", img: homeImg },
    { name: "Electronics", img: eleImg },
  ];

  const featured = [
    { name: "Wireless Earbuds", price: "₹1299", img: earImg },
    { name: "Smart Watch", price: "₹2499", img: watchImg },
    { name: "DSLR Camera", price: "₹39999", img: cameraImg },
    { name: "Bluetooth Speaker", price: "₹999", img: bluethoothImg },
  ];

  const brands = [
    { name: "Nike", img: nikeImg },
    { name: "Adidas", img: adidasImg },
    { name: "Puma", img: pumaImg },
    { name: "Zara", img: zaraImg },
    { name: "H&M", img: hmImg },
  ];

  return (
    <div className="home-container">

      {/* HERO */}
      <div className="hero-ecom">
        <div className="hero-content">
          <h1>Shop the Latest Electronics & Fashion</h1>
          <p>Unbeatable deals. Best quality. Fast delivery.</p>
          <Link className="shop-btn" to="/products">
            Explore Deals →
          </Link>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1585386959984-a4155224a1ad"
            alt="Hero"
          />
        </div>
      </div>

      {/* BEST OFFERS */}
      <div className="section offer-section">
        <h2 className="title">🔥 Todays Best Deals</h2>
        <div className="offer-grid">
          <div className="offer-card">Up to 50% Off on Mobiles</div>
          <div className="offer-card">Buy 1 Get 1 Free - Fashion</div>
          <div className="offer-card">Laptops Starting at ₹29999</div>
          <div className="offer-card">Smart Watches from ₹999</div>
        </div>
      </div>

      {/* CATEGORIES */}
      <div className="section">
        <h2>Top Categories</h2>
        <div className="category-grid">
          {categories.map((c, i) => (
            <div key={i} className="card category-card">
              <img src={c.img} alt={c.name} />
              <h4>{c.name}</h4>
            </div>
          ))}
        </div>
      </div>

      {/* 🔥 BACKEND PRODUCTS (IMPORTANT) */}
      {/* <div className="section">
        <h2>Latest Products</h2>

        <div className="product-grid">
          {products.map((p) => (
            <div key={p.id} className="card product-card">
              <img src={p.image} alt={p.name} />
              <h4>{p.name}</h4>
              <p className="price">₹{p.price}</p>
              <p className="stock">Stock: {p.stock}</p>
            </div>
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: "20px" }}>
          <Link to="/products" className="shop-btn">
            View All Products →
          </Link>
        </div>
      </div> */}

      {/* POPULAR BRANDS */}
      <section className="brands-section">
        <h2 className="section-title"  style={{ textAlign: "center" }}>Popular Brands</h2>
        <div className="brands-grid">
          {brands.map((b, i) => (
            <div key={i} className="brand-card">
              <img src={b.img} alt={b.name} />
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED COLLECTIONS */}
      <section className="featured-section">
        <h2 className="section-title" style={{ textAlign: "center" }}>Featured Collections</h2>
        <div className="featured-grid">
          <div className="featured-card">
            <img src={menImg} alt="Men" />
            <h3>Mens Collection</h3>
          </div>
          <div className="featured-card">
            <img src={womenImg} alt="Women" />
            <h3>Women Collection</h3>
          </div>
          <div className="featured-card">
            <img src={kidsImg} alt="Kids" />
            <h3>Kids Collection</h3>
          </div>
        </div>
      </section>

      {/* TRUST */}
      <div className="section trust-section">
        <h2>Why Shop With Us?</h2>
        <div className="trust-grid">
          <div>🚚 Fast Delivery</div>
          <div>💳 Secure Payments</div>
          <div>🔄 Easy Returns</div>
          <div>⭐ 24/7 Support</div>
        </div>
      </div>

      {/* NEWSLETTER */}
      <div className="newsletter">
        <h2>Stay Updated!</h2>
        <input type="email" placeholder="Enter your email" />
        <button>Subscribe</button>
      </div>

    </div>
  );
}
