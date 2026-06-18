import { Link } from 'react-router-dom';
import CartItem from '../../components/cart/CartItem/CartItem';
import CartSummary from '../../components/cart/CartSummary/CartSummary';
import EmptyCart from '../../components/cart/EmptyCart/EmptyCart';
import { useCart } from '../../hooks/useCart/useCart';

const Cart = () => {
  const { cartItems, loading, clearCart } = useCart();

  if (loading) return <div className="py-16 text-center text-gray-500">Loading cart...</div>;

  if (!cartItems.length) return <EmptyCart />;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Shopping Cart</h1>
        <button onClick={clearCart} className="text-sm text-red-600 hover:text-red-700 font-medium">Clear Cart</button>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        <div className="flex-1 space-y-4">
          {cartItems.map((item) => (
            <CartItem key={item._id} item={item} />
          ))}
        </div>
        <div className="lg:w-80 shrink-0">
          <CartSummary />
        </div>
      </div>
    </div>
  );
};

export default Cart;