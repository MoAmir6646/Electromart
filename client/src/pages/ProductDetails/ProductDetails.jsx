import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import ProductImageGallery from '../../components/product/ProductImageGallery/ProductImageGallery';
import RatingStars from '../../components/common/RatingStars/RatingStars';
import QuantitySelector from '../../components/common/QuantitySelector/QuantitySelector';
import Button from '../../components/common/Button/Button';
import ReviewForm from '../../components/review/ReviewForm/ReviewForm';
import ReviewList from '../../components/review/ReviewList/ReviewList';
import Spinner from '../../components/common/Spinner/Spinner';
import { useProducts } from '../../hooks/useProducts/useProducts';
import { useCart } from '../../hooks/useCart/useCart';
import { formatCurrency } from '../../utils/formatCurrency';
import { calculateDiscount } from '../../utils/calculateDiscount';
import { FiHeart, FiShare2, FiCheck } from 'react-icons/fi';

const ProductDetails = () => {
  const { id } = useParams();
  const { product, loading, error, fetchProductById } = useProducts();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [wishlisted, setWishlisted] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);

  useEffect(() => {
    fetchProductById(id);
  }, [id]);

  if (loading) return <Spinner size="lg" className="py-16" />;
  if (error) return <p className="text-center py-16 text-red-500">{error}</p>;
  if (!product) return null;

  const hasDiscount = product.discountPercent > 0;
  const salePrice = hasDiscount ? calculateDiscount(product.price, product.discountPercent) : product.price;

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Images */}
        <div className="lg:w-1/2">
          <ProductImageGallery images={product.images} />
        </div>

        {/* Details */}
        <div className="lg:w-1/2">
          <p className="text-sm text-primary-600 dark:text-primary-400 font-medium mb-2">{product.category?.name || 'Electronics'}</p>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">{product.name}</h1>

          <div className="flex items-center gap-3 mb-4">
            <RatingStars rating={product.averageRating || 0} />
            <span className="text-sm text-gray-500 dark:text-gray-400">({product.reviewCount || 0} reviews)</span>
          </div>

          <div className="flex items-center gap-3 mb-6">
            <span className="text-3xl font-bold text-primary-600 dark:text-primary-400">{formatCurrency(salePrice)}</span>
            {hasDiscount && (
              <>
                <span className="text-lg text-gray-400 line-through">{formatCurrency(product.price)}</span>
                <span className="text-sm bg-red-100 text-red-600 px-2 py-1 rounded-lg font-medium">-{product.discountPercent}% OFF</span>
              </>
            )}
          </div>

          <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">{product.description}</p>

          {/* Stock */}
          <div className="mb-4">
            {product.stock > 0 ? (
              <span className="inline-flex items-center gap-1 text-green-600 text-sm font-medium"><FiCheck /> In Stock ({product.stock} available)</span>
            ) : (
              <span className="text-red-600 text-sm font-medium">Out of Stock</span>
            )}
          </div>

          {/* Quantity & Add to Cart */}
          <div className="flex items-center gap-4 mb-6">
            <span className="text-gray-600 dark:text-gray-400">Quantity:</span>
            <QuantitySelector quantity={quantity} onChange={setQuantity} max={product.stock} />
          </div>

          <div className="flex gap-3 mb-6">
            <Button onClick={handleAddToCart} size="lg" disabled={product.stock === 0}>
              {addedToCart ? '✓ Added to Cart' : 'Add to Cart'}
            </Button>
            <Button variant="outline" onClick={() => setWishlisted(!wishlisted)} size="lg">
              <FiHeart className={wishlisted ? 'text-red-500 fill-red-500' : ''} />
              {wishlisted ? 'Wishlisted' : 'Wishlist'}
            </Button>
            <Button variant="ghost" size="lg"><FiShare2 /></Button>
          </div>

          {/* Specs */}
          {product.specifications && (
            <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4 mb-6">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Specifications</h3>
              <div className="grid grid-cols-2 gap-2 text-sm">
                {Object.entries(product.specifications).map(([key, val]) => (
                  <div key={key}>
                    <span className="text-gray-500 dark:text-gray-400">{key}:</span>
                    <span className="text-gray-900 dark:text-white ml-2">{val}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Reviews */}
      <section className="mt-12">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Customer Reviews</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <ReviewList productId={id} />
          </div>
          <div>
            <ReviewForm productId={id} onReviewAdded={() => fetchProductById(id)} />
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProductDetails;