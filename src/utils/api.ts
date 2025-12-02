const API_BASE = "https://fakestoreapi.com";

const fetchWithTimeout = async (
  url: string,
  options: RequestInit = {},
  timeout = 10000
) => {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeout);

  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
    });
    clearTimeout(id);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return response.json();
  } catch (error) {
    clearTimeout(id);
    if (error instanceof Error && error.name === "AbortError") {
      throw new Error("Request timeout");
    }
    throw error;
  }
};

export const fetchProducts = async (
  category?: string,
  sort?: "asc" | "desc"
) => {
  try {
    let url = `${API_BASE}/products`;

    if (category) {
      url = `${API_BASE}/products/category/${category}`;
    }

    const products = await fetchWithTimeout(url);

    // Apply basic sorting if requested
    if (sort === "asc") {
      return products.sort((a: any, b: any) => a.price - b.price);
    } else if (sort === "desc") {
      return products.sort((a: any, b: any) => b.price - a.price);
    }

    return products;
  } catch (error) {
    console.error("Error fetching products:", error);
    throw error;
  }
};

export const fetchProductById = async (id: string) => {
  try {
    return await fetchWithTimeout(`${API_BASE}/products/${id}`);
  } catch (error) {
    console.error(`Error fetching product ${id}:`, error);
    throw error;
  }
};

export const fetchCategories = async () => {
  try {
    return await fetchWithTimeout(`${API_BASE}/products/categories`);
  } catch (error) {
    console.error("Error fetching categories:", error);
    throw error;
  }
};
