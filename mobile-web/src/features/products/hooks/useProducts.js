import { useCallback, useEffect, useRef, useState } from 'react';

import { listProducts } from '../services/productService';

export function useProducts() {
  const mountedRef = useRef(true);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadProducts = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const data = await listProducts();

      if (mountedRef.current) {
        setProducts(Array.isArray(data) ? data : []);
      }
    } catch {
      if (mountedRef.current) {
        setError('Não foi possível carregar os produtos.');
      }
    } finally {
      if (mountedRef.current) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    mountedRef.current = true;
    loadProducts();

    return () => {
      mountedRef.current = false;
    };
  }, [loadProducts]);

  return {
    products,
    loading,
    error,
    reload: loadProducts,
  };
}
