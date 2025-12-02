import React from "react";
import { Link, Outlet } from "react-router-dom";
import CartIcon from "./CartIcon";
import Footer from "./Footer";

const Layout: React.FC = () => {
  return (
    <div
      style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}
    >
      <header
        style={{
          backgroundColor: "white",
          boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
          padding: "16px 0",
          position: "sticky",
          top: 0,
          zIndex: 100,
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "0 20px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Link
            to="/"
            style={{
              textDecoration: "none",
              fontSize: "24px",
              fontWeight: "bold",
              color: "#333",
            }}
          >
            ShopEasy
          </Link>

          <nav>
            <ul
              style={{
                display: "flex",
                listStyle: "none",
                gap: "24px",
                alignItems: "center",
                margin: 0,
                padding: 0,
              }}
            >
              <li>
                <Link
                  to="/"
                  style={{
                    textDecoration: "none",
                    color: "#333",
                    fontWeight: "500",
                  }}
                >
                  Home
                </Link>
              </li>
              <li>
                <CartIcon />
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <main
        style={{
          flex: 1,
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "20px",
          width: "100%",
        }}
      >
        <Outlet />
      </main>

      <Footer />
    </div>
  );
};

export default Layout;
