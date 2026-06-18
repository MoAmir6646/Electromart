import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Spinner from '../../components/common/Spinner/Spinner';
import { useOrders } from '../../hooks/useOrders/useOrders';
import { formatCurrency } from '../../utils/formatCurrency';
import { ORDER_STATUS_COLORS } from '../../utils/constants';

const Orders = () => {
  const { orders, loading, error, fetchOrders } = useOrders();

  useEffect(() => { fetchOrders(); }, []);

  if (loading) return <Spinner size="lg" className="py-16" />;
  if (error) return <p className="text-center py-16 text-red-500">{error}</p>;

  if (!orders.length) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">📦</div>
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">No orders yet</h2>
        <p className="text-gray-500 dark:text-gray-400 mb-6">Start shopping to see your orders here.</p>
        <Link to="/products" className="inline-flex items-center px-6 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700">Shop Now</Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">My Orders</h1>
      <div className="space-y-4">
        {orders.map((order) => (
          <div key={order._id} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-100 dark:border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Order #{order._id?.slice(-8)}</p>
                <p className="text-xs text-gray-400 dark:text-gray-500">{new Date(order.createdAt).toLocaleDateString()}</p>
              </div>
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${ORDER_STATUS_COLORS[order.status] || 'bg-gray-100 text-gray-800'}`}>
                {order.status}
              </span>
            </div>
            <div className="space-y-2 mb-4">
              {order.items?.map((item) => (
                <div key={item.product?._id} className="flex items-center gap-3 text-sm">
                  <img src={item.product?.images?.[0] || '/images/placeholder-product.svg'} alt="" className="w-10 h-10 rounded-lg object-cover bg-gray-100" />
                  <span className="text-gray-700 dark:text-gray-300">{item.product?.name}</span>
                  <span className="text-gray-400">× {item.quantity}</span>
                  <span className="text-gray-900 dark:text-white font-medium ml-auto">{formatCurrency(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>
            <hr className="border-gray-200 dark:border-gray-700 my-3" />
            <div className="flex items-center justify-between">
              <span className="font-semibold text-gray-900 dark:text-white">Total: {formatCurrency(order.totalAmount)}</span>
              <span className="text-xs text-gray-500 capitalize">{order.paymentMethod}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;