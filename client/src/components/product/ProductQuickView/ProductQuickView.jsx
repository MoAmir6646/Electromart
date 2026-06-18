import Modal from '../../common/Modal/Modal';
import { formatCurrency } from '../../../utils/formatCurrency';
import { calculateDiscountPercent } from '../../../utils/calculateDiscount';
import RatingStars from '../../common/RatingStars/RatingStars';
import QuantitySelector from '../../common/QuantitySelector/QuantitySelector';
import Button from '../../common/Button/Button';
import { useCart } from '../../../hooks/useCart/useCart';
import { useState } from 'react';

const ProductQuickView = ({ product, isOpen, onClose }) => {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  const hasDiscount = product.salePrice && product.salePrice < product.price;
  const discountPercent = hasDiscount ? calculateDiscountPercent(product.price, product.salePrice) : 0;
  const displayPrice = hasDiscount ? product.salePrice : product.price;

  const handleAddToCart = () => {
    addToCart(product, quantity);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={product.name} size="lg">
      <div className="flex flex-col md:flex-row gap-6">
        <div className="md:w-1/2">
          <img src={product.images?.[0] || '/images/placeholder-product.svg'} alt={product.name} className="w-full rounded-lg object-cover" />
        </div>
        <div className="md:w-1/2">
          <p className="text-sm text-primary-600 font-medium mb-2">{product.category?.name}</p>
          <div className="flex items-center gap-2 mb-3">
            <RatingStars rating={product.rating || 0} />
            <span className="text-sm text-gray-500">({product.numReviews || 0} reviews)</span>
          </div>
          <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">{product.description}</p>
          <div className="flex items-center gap-3 mb-4">
            <span className="text-2xl font-bold text-primary-600">{formatCurrency(displayPrice)}</span>
            {hasDiscount && <span className="text-lg text-gray-400 line-through">{formatCurrency(product.price)}</span>}
          </div>
          <div className="flex items-center gap-4 mb-6">
            <span className="text-sm text-gray-600 dark:text-gray-400">Quantity:</span>
            <QuantitySelector quantity={quantity} onChange={setQuantity} />
          </div>
          <Button onClick={handleAddToCart} fullWidth>Add to Cart</Button>
        </div>
      </div>
    </Modal>
  );
};

export default ProductQuickView;