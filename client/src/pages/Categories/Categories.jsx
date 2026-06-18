import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useProducts } from '../../hooks/useProducts/useProducts';
import Spinner from '../../components/common/Spinner/Spinner';

const Categories = () => {
  const { categories, loading, fetchCategories } = useProducts();

  useEffect(() => { fetchCategories(); }, []);

  if (loading) return <Spinner size="lg" className="py-16" />;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">All Categories</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {categories.map((cat) => (
          <Link key={cat._id} to={`/products?category=${cat.name}`} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-md transition-all overflow-hidden border border-gray-100 dark:border-gray-700 group">
            <div className="aspect-video bg-gray-100 dark:bg-gray-700 overflow-hidden">
              {cat.image ? (
                <img src={cat.image} alt={cat.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-4xl">⚡</div>
              )}
            </div>
            <div className="p-4">
              <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-primary-600">{cat.name}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{cat.productCount || 0} products</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Categories;