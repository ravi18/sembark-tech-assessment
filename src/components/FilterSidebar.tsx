import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { fetchCategories } from "../utils/api";

const FilterSidebar: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState("");

  // Initialize from URL params
  useEffect(() => {
    const categoriesParam = searchParams.get("categories");
    const sortParam = searchParams.get("sort");

    if (categoriesParam) {
      setSelectedCategories(categoriesParam.split(",").filter(Boolean));
    }

    if (sortParam) {
      setSortBy(sortParam);
    }
  }, [searchParams]);

  // Load categories once
  useEffect(() => {
    const loadCategories = async () => {
      try {
        const data = await fetchCategories();
        setCategories(data);
      } catch (error) {
        console.error("Error loading categories:", error);
      }
    };
    loadCategories();
  }, []);

  const handleCategoryToggle = (category: string) => {
    const newCategories = selectedCategories.includes(category)
      ? selectedCategories.filter((c) => c !== category)
      : [...selectedCategories, category];

    setSelectedCategories(newCategories);

    const params = new URLSearchParams(searchParams);
    if (newCategories.length > 0) {
      params.set("categories", newCategories.join(","));
    } else {
      params.delete("categories");
    }
    setSearchParams(params);
  };

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newSortBy = e.target.value;
    setSortBy(newSortBy);

    const params = new URLSearchParams(searchParams);
    if (newSortBy) {
      params.set("sort", newSortBy);
    } else {
      params.delete("sort");
    }
    setSearchParams(params);
  };

  const clearFilters = () => {
    setSelectedCategories([]);
    setSortBy("");
    setSearchParams({});
  };

  return (
    <div
      style={{
        padding: "24px",
        backgroundColor: "white",
        borderRadius: "12px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        minWidth: "250px",
        maxWidth: "300px",
        position: "sticky",
        top: "100px",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "24px",
        }}
      >
        <h3 style={{ margin: 0 }}>Filters</h3>
        {(selectedCategories.length > 0 || sortBy) && (
          <button
            onClick={clearFilters}
            style={{
              background: "none",
              border: "none",
              color: "#3498db",
              cursor: "pointer",
              fontSize: "14px",
              padding: "0",
            }}
          >
            Clear all
          </button>
        )}
      </div>

      <div style={{ marginBottom: "32px" }}>
        <h4
          style={{
            marginBottom: "16px",
            color: "#333",
            fontSize: "16px",
          }}
        >
          Categories
        </h4>
        <div
          style={{
            maxHeight: "300px",
            overflowY: "auto",
            paddingRight: "8px",
          }}
        >
          {categories.map((category) => (
            <label
              key={category}
              style={{
                display: "flex",
                alignItems: "center",
                marginBottom: "12px",
                cursor: "pointer",
                padding: "8px 12px",
                borderRadius: "6px",
                transition: "background-color 0.2s",
              }}
            >
              <input
                type="checkbox"
                checked={selectedCategories.includes(category)}
                onChange={() => handleCategoryToggle(category)}
                style={{
                  marginRight: "12px",
                  width: "18px",
                  height: "18px",
                  cursor: "pointer",
                }}
              />
              <span
                style={{
                  textTransform: "capitalize",
                  fontSize: "14px",
                }}
              >
                {category}
              </span>
            </label>
          ))}
        </div>
      </div>

      <div style={{ marginBottom: "32px" }}>
        <h4
          style={{
            marginBottom: "12px",
            color: "#333",
            fontSize: "16px",
          }}
        >
          Sort By
        </h4>
        <select
          value={sortBy}
          onChange={handleSortChange}
          style={{
            width: "100%",
            padding: "10px",
            borderRadius: "6px",
            border: "1px solid #ddd",
            backgroundColor: "white",
            fontSize: "14px",
            cursor: "pointer",
            outline: "none",
            transition: "border-color 0.2s",
          }}
        >
          <option value="">Default</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
          <option value="title">Alphabetical</option>
        </select>
      </div>

      <div
        style={{
          borderTop: "1px solid #eee",
          paddingTop: "20px",
          marginTop: "20px",
        }}
      >
        <div
          style={{
            fontSize: "12px",
            color: "#666",
            marginBottom: "8px",
          }}
        >
          Active filters:
        </div>
        {selectedCategories.length > 0 && (
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "8px",
              marginBottom: "12px",
            }}
          >
            {selectedCategories.map((category) => (
              <span
                key={category}
                style={{
                  padding: "4px 8px",
                  backgroundColor: "#e8f4fc",
                  color: "#3498db",
                  borderRadius: "12px",
                  fontSize: "12px",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "4px",
                }}
              >
                {category}
                <button
                  onClick={() => handleCategoryToggle(category)}
                  style={{
                    background: "none",
                    border: "none",
                    color: "inherit",
                    cursor: "pointer",
                    fontSize: "14px",
                    padding: "0 0 0 4px",
                    lineHeight: 1,
                  }}
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        )}
        {sortBy && (
          <div
            style={{
              fontSize: "12px",
              color: "#666",
              display: "flex",
              alignItems: "center",
              gap: "4px",
            }}
          >
            <span>Sorting by:</span>
            <span
              style={{
                fontWeight: "500",
                color: "#333",
              }}
            >
              {sortBy === "price_asc"
                ? "Price: Low to High"
                : sortBy === "price_desc"
                ? "Price: High to Low"
                : "Alphabetical"}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default FilterSidebar;
