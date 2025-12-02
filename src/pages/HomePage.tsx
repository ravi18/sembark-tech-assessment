import React, { useEffect, useState, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import FilterSidebar from '../components/FilterSidebar';
import type { Product } from '../types';
import { fetchProducts } from '../utils/api';

const HomePage: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchParams] = useSearchParams();

  const loadProducts = useCallback(async () => {
    setLoading(true);
    try {
      const categories = searchParams.get('categories')?.split(',').filter(Boolean) || [];
      const sortParam = searchParams.get('sort');
      
      let allProducts: Product[] = [];
      
      if (categories.length > 0) {
        // Fetch products for each category
        const promises = categories.map(category => 
          fetchProducts(category, 
            sortParam === 'price_asc' ? 'asc' : 
            sortParam === 'price_desc' ? 'desc' : undefined
          )
        );
        const results = await Promise.all(promises);
        allProducts = results.flat();
        
        // Remove duplicates in case API returns same products
        const uniqueProducts = Array.from(
          new Map(allProducts.map(product => [product.id, product])).values()
        );
        allProducts = uniqueProducts;
      } else {
        allProducts = await fetchProducts(undefined, 
          sortParam === 'price_asc' ? 'asc' : 
          sortParam === 'price_desc' ? 'desc' : undefined
        );
      }

      // Apply additional sorting
      if (sortParam === 'title') {
        allProducts.sort((a, b) => a.title.localeCompare(b.title));
      }

      setProducts(allProducts);
    } catch (error) {
      console.error('Error loading products:', error);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }, [searchParams]);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  if (loading) {
    return (
      <div style={{ 
        textAlign: 'center', 
        padding: '40px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '400px'
      }}>
        <div style={{ fontSize: '24px', color: '#666' }}>Loading products...</div>
      </div>
    );
  }

  return (
    <div style={{ 
      display: 'flex', 
      gap: '30px',
      flexDirection: 'row',
      minHeight: 'calc(100vh - 200px)'
    }}>
      <div style={{ 
        flexShrink: 0,
        position: 'sticky',
        top: '100px',
        alignSelf: 'flex-start'
      }}>
        <FilterSidebar />
      </div>
      
      <div style={{ flex: 1 }}>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          marginBottom: '24px',
          flexWrap: 'wrap',
          gap: '16px'
        }}>
          <h1 style={{ margin: 0 }}>Products</h1>
          <div style={{ 
            fontSize: '16px', 
            color: '#666',
            backgroundColor: '#f8f9fa',
            padding: '8px 16px',
            borderRadius: '20px'
          }}>
            {products.length} {products.length === 1 ? 'item' : 'items'}
          </div>
        </div>
        
        {products.length === 0 ? (
          <div style={{ 
            textAlign: 'center', 
            padding: '60px 20px',
            backgroundColor: 'white',
            borderRadius: '12px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
          }}>
            <div style={{ fontSize: '48px', marginBottom: '20px', opacity: 0.5 }}>📦</div>
            <h3 style={{ marginBottom: '12px' }}>No products found</h3>
            <p style={{ color: '#666', marginBottom: '24px' }}>
              Try adjusting your filters or clear them to see all products.
            </p>
            <button
              onClick={() => {
                const params = new URLSearchParams(searchParams);
                params.delete('categories');
                params.delete('sort');
                window.location.search = params.toString();
              }}
              style={{
                padding: '10px 20px',
                backgroundColor: '#3498db',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '14px'
              }}
            >
              Clear All Filters
            </button>
          </div>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
              gap: '24px',
              animation: 'fadeIn 0.3s ease-in'
            }}
          >
            {products.map(product => (
              <div
                key={product.id}
                style={{
                  animation: 'slideIn 0.3s ease-out',
                  animationFillMode: 'both',
                  animationDelay: `${Math.min(products.indexOf(product) * 0.05, 0.5)}s`
                }}
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        )}
      </div>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
};

export default HomePage;