import { Link } from 'react-router-dom';
import { formatCurrency } from '../../../utils/formatCurrency';
import { calculateDiscountPercent } from '../../../utils/calculateDiscount';
import { truncateText } from '../../../utils/truncateText';
import RatingStars from '../../common/RatingStars/RatingStars';
import { FiHeart, FiShoppingCart, FiEye } from 'react-icons/fi';
import { useCart } from '../../../hooks/useCart/useCart';
import { useState } from 'react';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const [wishlisted, setWishlisted] = useState(false);

  const hasDiscount = product.salePrice && product.salePrice < product.price;
  const discountPercent = hasDiscount ? calculateDiscountPercent(product.price, product.salePrice) : 0;
  const displayPrice = hasDiscount ? product.salePrice : product.price;

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product, 1);
  };

  return (
    <Link to={`/products/${product._id}`} className="group">
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden border border-gray-100 dark:border-gray-700">
        <div className="relative aspect-square overflow-hidden bg-gray-100 dark:bg-gray-700">
          <img
            src={product.images?.[0] || '/images/placeholder-product.svg'}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {hasDiscount && (
            <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-lg">
              -{discountPercent}%
            </span>
          )}
          {product.featured && (
            <span className="absolute top-2 right-2 bg-primary-600 text-white text-xs font-bold px-2 py-1 rounded-lg">
              Featured
            </span>
          )}
          <div className="absolute bottom-0 left-0 right-0 p-2 bg-black/40 translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex items-center justify-center gap-2">
            <button onClick={handleAddToCart} className="p-2 bg-white rounded-lg hover:bg-primary-50 text-primary-600"><FiShoppingCart size={16} /></button>
            <button onClick={(e) => { e.preventDefault(); setWishlisted(!wishlisted); }} className={`p-2 bg-white rounded-lg ${wishlisted ? 'text-red-500' : 'text-gray-600 hover:text-red-500'}`}><FiHeart size={16} /></button>
            <button onClick={(e) => e.preventDefault()} className="p-2 bg-white rounded-lg hover:bg-primary-50 text-primary-600"><FiEye size={16} /></button>
          </div>
        </div>

        <div className="p-4">
          <p className="text-xs text-primary-600 dark:text-primary-400 font-medium mb-1">{product.category?.name || 'Electronics'}</p>
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">{product.name}</h3>
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">{truncateText(product.description, 60)}</p>
          <div className="flex items-center gap-1 mb-2">
            <RatingStars rating={product.rating || 0} size="sm" />
            <span className="text-xs text-gray-500 dark:text-gray-400">({product.numReviews || 0})</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-primary-600 dark:text-primary-400">{formatCurrency(displayPrice)}</span>
            {hasDiscount && (
              <span className="text-sm text-gray-400 line-through">{formatCurrency(product.price)}</span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;