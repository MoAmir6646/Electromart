import { formatCurrency } from '../../../utils/formatCurrency';
import { useCart } from '../../../hooks/useCart/useCart';

const OrderReview = ({ shipping, payment }) => {
  const { cartItems, cartTotal } = useCart();
  const shippingCost = cartTotal > 100 ? 0 : 10;
  const tax = cartTotal * 0.08;
  const total = cartTotal + shippingCost + tax;

  return (
    <div>
      <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Review Your Order</h2>
      <div className="space-y-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-100 dark:border-gray-700">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Shipping To</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {shipping.fullName}<br />
            {shipping.address}<br />
            {shipping.city}, {shipping.state} {shipping.zipCode}<br />
            {shipping.country}<br />
            Phone: {shipping.phone}
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-100 dark:border-gray-700">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Payment</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 capitalize">{payment}</p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-100 dark:border-gray-700">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Items ({cartItems.length})</h3>
          <div className="space-y-3">
            {cartItems.map((item) => (
              <div key={item._id} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <span className="text-gray-700 dark:text-gray-300">{item.name}</span>
                  <span className="text-gray-400">× {item.quantity}</span>
                </div>
                <span className="font-medium text-gray-900 dark:text-white">{formatCurrency(item.price * item.quantity)}</span>
              </div>
            ))}
          </div>
          <hr className="my-3 border-gray-200 dark:border-gray-700" />
          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-gray-600 dark:text-gray-400"><span>Subtotal</span><span>{formatCurrency(cartTotal)}</span></div>
            <div className="flex justify-between text-gray-600 dark:text-gray-400"><span>Shipping</span><span>{shippingCost === 0 ? 'Free' : formatCurrency(shippingCost)}</span></div>
            <div className="flex justify-between text-gray-600 dark:text-gray-400"><span>Tax</span><span>{formatCurrency(tax)}</span></div>
            <div className="flex justify-between text-lg font-bold text-gray-900 dark:text-white"><span>Total</span><span>{formatCurrency(total)}</span></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderReview;