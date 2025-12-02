import React from "react";
import { Link } from "react-router-dom";
import type { Product } from "../types";

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <Link
      to={`/product/${product.id}/details`}
      style={{
        textDecoration: "none",
        color: "inherit",
        display: "block",
        border: "1px solid #e1e1e1",
        borderRadius: "8px",
        padding: "16px",
        transition: "transform 0.2s, box-shadow 0.2s",
        backgroundColor: "white",
        height: "100%",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)";
        (e.currentTarget as HTMLElement).style.boxShadow =
          "0 4px 20px rgba(0,0,0,0.1)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
        (e.currentTarget as HTMLElement).style.boxShadow = "none";
      }}
    >
      <div
        style={{
          width: "100%",
          height: "200px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: "12px",
        }}
      >
        <img
          src={product.image}
          alt={product.title}
          style={{
            maxWidth: "100%",
            maxHeight: "100%",
            objectFit: "contain",
          }}
        />
      </div>
      <h3
        style={{
          fontSize: "16px",
          marginBottom: "8px",
          height: "40px",
          overflow: "hidden",
          display: "-webkit-box",
          WebkitLineClamp: 2,
          WebkitBoxOrient: "vertical",
        }}
      >
        {product.title}
      </h3>
      <p
        style={{
          fontSize: "20px",
          fontWeight: "bold",
          color: "#2ecc71",
          marginBottom: "8px",
        }}
      >
        ${product.price.toFixed(2)}
      </p>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "4px",
          fontSize: "14px",
          color: "#666",
        }}
      >
        <span>⭐ {product.rating.rate}</span>
        <span>({product.rating.count})</span>
      </div>
    </Link>
  );
};

export default ProductCard;
