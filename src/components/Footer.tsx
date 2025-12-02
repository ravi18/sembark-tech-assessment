import React from "react";
import { useCart } from "../context/CartContext";

const Footer: React.FC = () => {
  const { totalItems, totalPrice } = useCart();

  return (
    <footer
      style={{
        backgroundColor: "#333",
        color: "white",
        padding: "20px",
        marginTop: "40px",
        position: "sticky",
        bottom: 0,
        left: 0,
        right: 0,
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "20px",
        }}
      >
        <div>
          <h3 style={{ margin: 0 }}>Shopping Cart</h3>
          <p style={{ margin: "8px 0 0 0", fontSize: "14px", opacity: 0.8 }}>
            Your one-stop shop for all products
          </p>
        </div>

        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: "18px", fontWeight: "bold" }}>
            Items in Cart: {totalItems}
          </div>
          <div
            style={{ fontSize: "24px", fontWeight: "bold", color: "#2ecc71" }}
          >
            Total: ${totalPrice.toFixed(2)}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
