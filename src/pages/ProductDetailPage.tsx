import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import type { Product } from "../types";
import { fetchProductById } from "../utils/api";
import { useCart } from "../context/CartContext";

const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProduct = async () => {
      if (!id) return;

      setLoading(true);
      try {
        const data = await fetchProductById(id);
        setProduct(data);
      } catch (error) {
        console.error("Error loading product:", error);
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [id]);

  const handleAddToCart = () => {
    if (product) {
      addToCart(product);
      // Animation feedback
      const button = document.getElementById("add-to-cart-btn");
      if (button) {
        button.style.transform = "scale(0.95)";
        setTimeout(() => {
          button.style.transform = "scale(1)";
        }, 150);
      }
    }
  };

  if (loading) {
    return (
      <div style={{ textAlign: "center", padding: "40px" }}>
        <div style={{ fontSize: "24px" }}>Loading product...</div>
      </div>
    );
  }

  if (!product) {
    return (
      <div style={{ textAlign: "center", padding: "40px" }}>
        <div style={{ fontSize: "24px", color: "#666" }}>Product not found</div>
        <Link to="/" style={{ color: "#3498db", textDecoration: "none" }}>
          Return to Home
        </Link>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "800px", margin: "0 auto" }}>
      <button
        onClick={() => navigate(-1)}
        style={{
          marginBottom: "20px",
          padding: "8px 16px",
          backgroundColor: "transparent",
          border: "1px solid #ddd",
          borderRadius: "4px",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          gap: "8px",
        }}
      >
        ← Back
      </button>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "40px",
          backgroundColor: "white",
          padding: "30px",
          borderRadius: "12px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          <img
            src={product.image}
            alt={product.title}
            style={{
              maxWidth: "100%",
              maxHeight: "400px",
              objectFit: "contain",
            }}
          />
        </div>

        <div>
          <h1 style={{ fontSize: "24px", marginBottom: "16px" }}>
            {product.title}
          </h1>

          <div style={{ marginBottom: "16px" }}>
            <span
              style={{
                fontSize: "28px",
                fontWeight: "bold",
                color: "#2ecc71",
              }}
            >
              ${product.price.toFixed(2)}
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              marginBottom: "24px",
              padding: "8px 12px",
              backgroundColor: "#f8f9fa",
              borderRadius: "4px",
              display: "inline-flex",
            }}
          >
            <span>⭐ {product.rating.rate}</span>
            <span style={{ color: "#666" }}>
              ({product.rating.count} reviews)
            </span>
          </div>

          <div style={{ marginBottom: "32px" }}>
            <h3 style={{ marginBottom: "12px" }}>Description</h3>
            <p style={{ lineHeight: "1.6", color: "#555" }}>
              {product.description}
            </p>
          </div>

          <div style={{ marginBottom: "24px" }}>
            <span
              style={{
                display: "inline-block",
                padding: "6px 12px",
                backgroundColor: "#e8f4fc",
                color: "#3498db",
                borderRadius: "20px",
                fontSize: "14px",
                fontWeight: "500",
              }}
            >
              {product.category}
            </span>
          </div>

          <button
            id="add-to-cart-btn"
            onClick={handleAddToCart}
            style={{
              width: "100%",
              padding: "16px",
              backgroundColor: "#3498db",
              color: "white",
              border: "none",
              borderRadius: "8px",
              fontSize: "18px",
              fontWeight: "bold",
              cursor: "pointer",
              transition: "transform 0.2s, background-color 0.2s",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                "#2980b9";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                "#3498db";
            }}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
