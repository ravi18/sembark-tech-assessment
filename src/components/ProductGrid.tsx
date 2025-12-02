import React, { useEffect, useState, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import ProductGrid from "../components/ProductGrid";
import FilterSidebar from "../components/FilterSidebar";
import type { Product } from "../types";
import { fetchProducts } from "../utils/api";

const HomePage: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | undefined>();
  const [searchParams] = useSearchParams();

  const loadProducts = useCallback(async () => {
    setLoading(true);
    setError(undefined);

    try {
      const categories =
        searchParams.get("categories")?.split(",").filter(Boolean) || [];
      const sortParam = searchParams.get("sort");

      let allProducts: Product[] = [];

      if (categories.length > 0) {
        // Fetch products for each category
        const promises = categories.map((category) =>
          fetchProducts(
            category,
            sortParam === "price_asc"
              ? "asc"
              : sortParam === "price_desc"
              ? "desc"
              : undefined
          )
        );
        const results = await Promise.all(promises);
        allProducts = results.flat();

        // Remove duplicates
        const uniqueProducts = Array.from(
          new Map(allProducts.map((product) => [product.id, product])).values()
        );
        allProducts = uniqueProducts;
      } else {
        allProducts = await fetchProducts(
          undefined,
          sortParam === "price_asc"
            ? "asc"
            : sortParam === "price_desc"
            ? "desc"
            : undefined
        );
      }

      // Apply additional sorting
      if (sortParam === "title") {
        allProducts.sort((a, b) => a.title.localeCompare(b.title));
      }

      setProducts(allProducts);
    } catch (error) {
      console.error("Error loading products:", error);
      setError("Failed to load products. Please try again.");
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }, [searchParams]);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  return (
    <div
      style={{
        display: "flex",
        gap: "30px",
        flexDirection: "row",
        minHeight: "calc(100vh - 200px)",
      }}
    >
      <div
        style={{
          flexShrink: 0,
          position: "sticky",
          top: "100px",
          alignSelf: "flex-start",
          height: "fit-content",
        }}
      >
        <FilterSidebar />
      </div>

      <div style={{ flex: 1 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "24px",
            flexWrap: "wrap",
            gap: "16px",
          }}
        >
          <h1 style={{ margin: 0 }}>Products</h1>
          {!loading && !error && (
            <div
              style={{
                fontSize: "16px",
                color: "#666",
                backgroundColor: "#f8f9fa",
                padding: "8px 16px",
                borderRadius: "20px",
              }}
            >
              {products.length} {products.length === 1 ? "item" : "items"}
            </div>
          )}
        </div>

        <ProductGrid products={products} loading={loading} error={error} />
      </div>
    </div>
  );
};

export default HomePage;
