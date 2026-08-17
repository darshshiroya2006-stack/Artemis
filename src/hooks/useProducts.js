import { useQuery } from '@tanstack/react-query';
import { products } from '../data/products';
import { api } from '../services/api';

// Simulated API fetcher for products with luxury cache configuration
const fetchAllProducts = async () => {
  // In real backend: const { data } = await api.get('/products'); return data;
  // Simulating micro-latency for smooth UI transition
  await new Promise((resolve) => setTimeout(resolve, 150));
  return products;
};

const fetchProductById = async (id) => {
  await new Promise((resolve) => setTimeout(resolve, 100));
  const found = products.find((p) => p.id === id);
  if (!found) {
    throw new Error(`Product not found: ${id}`);
  }
  return found;
};

// Hook for all products with 5-minute staleTime caching
export const useProducts = () => {
  return useQuery({
    queryKey: ['products'],
    queryFn: fetchAllProducts,
    staleTime: 1000 * 60 * 5, // 5 minutes fresh
    gcTime: 1000 * 60 * 15,    // 15 minutes garbage collection
    refetchOnWindowFocus: false,
    placeholderData: products, // Instant initial render with zero flash
  });
};

// Hook for single product detail
export const useProduct = (id) => {
  return useQuery({
    queryKey: ['product', id],
    queryFn: () => fetchProductById(id),
    staleTime: 1000 * 60 * 5,
    enabled: !!id,
    placeholderData: () => products.find((p) => p.id === id) || products[0],
  });
};

// Hook for category specific products
export const useCategoryProducts = (categorySlug = 'all') => {
  const { data: allProducts = products, isLoading, error } = useProducts();

  const filtered = (allProducts || []).filter((p) => {
    if (!categorySlug || categorySlug === 'all') return true;
    if (!p.category) return false;
    const catLower = p.category.toLowerCase().trim();
    const slugLower = categorySlug.toLowerCase().trim();
    return catLower === slugLower || catLower.replace(/\s+/g, '-') === slugLower;
  });

  return {
    products: filtered,
    isLoading,
    error,
  };
};

export default useProducts;
