import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductGrid from '../../components/product/ProductGrid/ProductGrid';
import ProductFilters from '../../components/product/ProductFilters/ProductFilters';
import Pagination from '../../components/common/Pagination/Pagination';
import { useProducts } from '../../hooks/useProducts/useProducts';

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { products, pagination, loading, fetchProducts } = useProducts();

  const [filters, setFilters] = useState({
    category: searchParams.get('category') || '',
    search: searchParams.get('search') || '',
    minPrice: null,
    maxPrice: null,
    sort: searchParams.get('sort') || 'newest',
    rating: null,
  });

  useEffect(() => {
    const params = {};
    if (filters.category) params.category = filters.category;
    if (filters.search) params.search = filters.search;
    if (filters.minPrice) params.minPrice = filters.minPrice;
    if (filters.maxPrice) params.maxPrice = filters.maxPrice;
    if (filters.sort) params.sort = filters.sort;
    if (filters.rating) params.rating = filters.rating;
    params.page = searchParams.get('page') || 1;
    fetchProducts(params);
  }, [filters, searchParams]);

  const handleFilterChange = (newFilters) => {
    setFilters({ ...filters, ...newFilters });
    setSearchParams({ page: 1 });
  };

  const clearFilters = () => {
    setFilters({ category: '', search: '', minPrice: null, maxPrice: null, sort: 'newest', rating: null });
    setSearchParams({});
  };

  const handlePageChange = (page) => {
    setSearchParams({ ...Object.fromEntries(searchParams), page });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">All Products</h1>
      <div className="flex gap-8">
        <ProductFilters filters={filters} onFilterChange={handleFilterChange} onClear={clearFilters} />
        <div className="flex-1">
          <ProductGrid products={products} loading={loading} />
          <Pagination
            currentPage={pagination.page}
            totalPages={pagination.totalPages}
            onPageChange={handlePageChange}
          />
        </div>
      </div>
    </div>
  );
};

export default Products;