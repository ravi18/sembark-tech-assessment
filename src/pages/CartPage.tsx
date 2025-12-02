import React from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

const CartPage: React.FC = () => {
  const { cartItems, removeFromCart, updateQuantity, clearCart, totalPrice } =
    useCart();
  const navigate = useNavigate();

  if (cartItems.length === 0) {
    return (
      <div style={{ textAlign: "center", padding: "60px 20px" }}>
        <div style={{ fontSize: "48px", marginBottom: "20px" }}>🛒</div>
        <h2 style={{ marginBottom: "16px" }}>Your cart is empty</h2>
        <p style={{ marginBottom: "24px", color: "#666" }}>
          Add some products to your cart to see them here!
        </p>
        <button
          onClick={() => navigate("/")}
          style={{
            padding: "12px 24px",
            backgroundColor: "#3498db",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontSize: "16px",
          }}
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
      <h1 style={{ marginBottom: "30px" }}>Your Shopping Cart</h1>

      <div style={{ display: "flex", gap: "30px", flexWrap: "wrap" }}>
        <div style={{ flex: 1, minWidth: "300px" }}>
          {cartItems.map((item) => (
            <div
              key={item.product.id}
              style={{
                display: "flex",
                gap: "20px",
                padding: "20px",
                marginBottom: "20px",
                backgroundColor: "white",
                borderRadius: "8px",
                boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
                transition: "transform 0.2s",
                position: "relative",
                overflow: "hidden",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.transform =
                  "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.transform =
                  "translateY(0)";
              }}
            >
              <img
                src={item.product.image}
                alt={item.product.title}
                style={{
                  width: "100px",
                  height: "100px",
                  objectFit: "contain",
                }}
              />

              <div style={{ flex: 1 }}>
                <h3 style={{ marginBottom: "8px" }}>{item.product.title}</h3>
                <p
                  style={{
                    color: "#2ecc71",
                    fontSize: "18px",
                    fontWeight: "bold",
                  }}
                >
                  ${item.product.price.toFixed(2)}
                </p>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    marginTop: "12px",
                  }}
                >
                  <button
                    onClick={() =>
                      updateQuantity(item.product.id, item.quantity - 1)
                    }
                    style={{
                      width: "30px",
                      height: "30px",
                      borderRadius: "50%",
                      border: "1px solid #ddd",
                      backgroundColor: "white",
                      cursor: "pointer",
                      fontSize: "18px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    -
                  </button>

                  <span
                    style={{
                      fontSize: "16px",
                      minWidth: "30px",
                      textAlign: "center",
                    }}
                  >
                    {item.quantity}
                  </span>

                  <button
                    onClick={() =>
                      updateQuantity(item.product.id, item.quantity + 1)
                    }
                    style={{
                      width: "30px",
                      height: "30px",
                      borderRadius: "50%",
                      border: "1px solid #ddd",
                      backgroundColor: "white",
                      cursor: "pointer",
                      fontSize: "18px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    +
                  </button>

                  <button
                    onClick={() => removeFromCart(item.product.id)}
                    style={{
                      marginLeft: "auto",
                      padding: "6px 12px",
                      backgroundColor: "#ff6b6b",
                      color: "white",
                      border: "none",
                      borderRadius: "4px",
                      cursor: "pointer",
                      fontSize: "14px",
                    }}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}

          <button
            onClick={clearCart}
            style={{
              padding: "12px 24px",
              backgroundColor: "#ff6b6b",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              fontSize: "16px",
              marginTop: "20px",
            }}
          >
            Clear All Items
          </button>
        </div>

        <div style={{ width: "300px" }}>
          <div
            style={{
              padding: "24px",
              backgroundColor: "white",
              borderRadius: "8px",
              boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
              position: "sticky",
              top: "100px",
            }}
          >
            <h3 style={{ marginBottom: "20px" }}>Order Summary</h3>

            <div style={{ marginBottom: "20px" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "12px",
                }}
              >
                <span>
                  Items (
                  {cartItems.reduce((sum, item) => sum + item.quantity, 0)})
                </span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "12px",
                }}
              >
                <span>Shipping</span>
                <span>Free</span>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "20px",
                  paddingTop: "20px",
                  borderTop: "1px solid #eee",
                }}
              >
                <span style={{ fontWeight: "bold", fontSize: "18px" }}>
                  Total
                </span>
                <span
                  style={{
                    fontWeight: "bold",
                    fontSize: "24px",
                    color: "#2ecc71",
                  }}
                >
                  ${totalPrice.toFixed(2)}
                </span>
              </div>
            </div>

            <button
              onClick={() => {
                alert("Checkout functionality would be implemented here!");
              }}
              style={{
                width: "100%",
                padding: "16px",
                backgroundColor: "#2ecc71",
                color: "white",
                border: "none",
                borderRadius: "8px",
                fontSize: "18px",
                fontWeight: "bold",
                cursor: "pointer",
                transition: "background-color 0.2s",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                  "#27ae60";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                  "#2ecc71";
              }}
            >
              Proceed to Checkout
            </button>

            <button
              onClick={() => navigate("/")}
              style={{
                width: "100%",
                padding: "12px",
                backgroundColor: "transparent",
                color: "#3498db",
                border: "1px solid #3498db",
                borderRadius: "8px",
                fontSize: "16px",
                cursor: "pointer",
                marginTop: "12px",
              }}
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
