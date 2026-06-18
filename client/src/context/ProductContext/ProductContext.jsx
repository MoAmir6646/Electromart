import { createContext, useState } from 'react';
import * as productService from '../../services/productService';
import * as categoryService from '../../services/categoryService';

export const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [product, setProduct] = useState(null);
  const [categories, setCategories] = useState([]);
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1, total: 0 });

  const fetchProducts = async (params = {}) => {
    setLoading(true);
    setError(null);
    try {
      const res = await productService.getProducts(params);
      setProducts(res.data.products);
      setPagination(res.data.pagination);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch products');
    } finally {
      setLoading(false);
    }
  };

  const fetchProductById = async (id) => {
    setLoading(true);
    setError(null);
    try {
      const res = await productService.getProductById(id);
      setProduct(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch product');
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await categoryService.getCategories();
      setCategories(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch categories');
    }
  };

  const fetchFeatured = async () => {
    try {
      const res = await productService.getFeaturedProducts();
      setFeatured(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch featured products');
    }
  };

  return (
    <ProductContext.Provider value={{
      products, product, categories, featured, loading, error, pagination,
      fetchProducts, fetchProductById, fetchCategories, fetchFeatured,
    }}>
      {children}
    </ProductContext.Provider>
  );
};