import { Link } from 'react-router-dom';
import Button from '../../common/Button/Button';
import { FiShoppingCart } from 'react-icons/fi';

const EmptyCart = () => {
  return (
    <div className="flex flex-col items-center justify-center py-16">
      <div className="w-24 h-24 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mb-6">
        <FiShoppingCart className="text-gray-400" size={48} />
      </div>
      <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Your cart is empty</h2>
      <p className="text-gray-500 dark:text-gray-400 mb-6">Looks like you haven't added any products yet.</p>
      <Link to="/products">
        <Button>Start Shopping</Button>
      </Link>
    </div>
  );
};

export default EmptyCart;