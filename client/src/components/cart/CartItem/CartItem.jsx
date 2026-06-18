import { formatCurrency } from '../../../utils/formatCurrency';
import QuantitySelector from '../../common/QuantitySelector/QuantitySelector';
import { useCart } from '../../../hooks/useCart/useCart';
import { Link } from 'react-router-dom';
import { FiTrash2 } from 'react-icons/fi';

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <div className="flex items-center gap-4 p-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700">
      <Link to={`/products/${item._id}`} className="w-20 h-20 shrink-0 rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-700">
        <img src={item.images?.[0] || '/images/placeholder-product.svg'} alt={item.name} className="w-full h-full object-cover" />
      </Link>
      <div className="flex-1 min-w-0">
        <Link to={`/products/${item._id}`} className="text-sm font-semibold text-gray-900 dark:text-white hover:text-primary-600 truncate">
          {item.name}
        </Link>
        <p className="text-xs text-gray-500 dark:text-gray-400">{item.category?.name || 'Electronics'}</p>
      </div>
      <div className="flex items-center gap-3">
        <QuantitySelector quantity={item.quantity} onChange={(qty) => updateQuantity(item._id, qty)} />
      </div>
      <span className="text-base font-bold text-gray-900 dark:text-white min-w-[80px] text-right">
        {formatCurrency(item.price * item.quantity)}
      </span>
      <button onClick={() => removeFromCart(item._id)} className="text-red-500 hover:text-red-700 p-1">
        <FiTrash2 size={18} />
      </button>
    </div>
  );
};

export default CartItem;