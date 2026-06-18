import { formatCurrency } from '../../../utils/formatCurrency';
import Button from '../../common/Button/Button';
import { useCart } from '../../../hooks/useCart/useCart';
import { Link } from 'react-router-dom';

const CartSummary = ({ showCheckout = true }) => {
  const { cartTotal, cartCount } = useCart();
  const shipping = cartTotal > 100 ? 0 : 10;
  const tax = cartTotal * 0.08;
  const total = cartTotal + shipping + tax;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-100 dark:border-gray-700">
      <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Order Summary</h3>
      <div className="space-y-3 text-sm">
        <div className="flex justify-between text-gray-600 dark:text-gray-400">
          <span>Subtotal ({cartCount} items)</span>
          <span>{formatCurrency(cartTotal)}</span>
        </div>
        <div className="flex justify-between text-gray-600 dark:text-gray-400">
          <span>Shipping</span>
          <span>{shipping === 0 ? 'Free' : formatCurrency(shipping)}</span>
        </div>
        <div className="flex justify-between text-gray-600 dark:text-gray-400">
          <span>Tax (8%)</span>
          <span>{formatCurrency(tax)}</span>
        </div>
        <hr className="border-gray-200 dark:border-gray-700" />
        <div className="flex justify-between text-lg font-bold text-gray-900 dark:text-white">
          <span>Total</span>
          <span>{formatCurrency(total)}</span>
        </div>
      </div>
      {cartTotal > 0 && cartTotal <= 100 && (
        <p className="mt-3 text-xs text-accent-600 dark:text-accent-400">Add {formatCurrency(100 - cartTotal)} more for free shipping!</p>
      )}
      {showCheckout && (
        <Link to="/checkout" className="block mt-6">
          <Button fullWidth size="lg">Proceed to Checkout</Button>
        </Link>
      )}
      <Link to="/products" className="block mt-3">
        <Button variant="ghost" fullWidth>Continue Shopping</Button>
      </Link>
    </div>
  );
};

export default CartSummary;