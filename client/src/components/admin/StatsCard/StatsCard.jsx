import { FiDollarSign, FiShoppingCart, FiUsers, FiPackage } from 'react-icons/fi';

const StatsCard = ({ title, value, icon, color, percentage }) => {
  const colors = {
    blue: 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400',
    green: 'bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400',
    purple: 'bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400',
    orange: 'bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400',
  };

  const icons = {
    dollar: <FiDollarSign />,
    cart: <FiShoppingCart />,
    users: <FiUsers />,
    package: <FiPackage />,
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-100 dark:border-gray-700">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500 dark:text-gray-400">{title}</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{value}</p>
          {percentage && <p className={`text-xs mt-1 ${percentage > 0 ? 'text-green-600' : 'text-red-600'}`}>{percentage > 0 ? '+' : ''}{percentage}% vs last month</p>}
        </div>
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${colors[color]}`}>
          {icons[icon] || icons.dollar}
        </div>
      </div>
    </div>
  );
};

export default StatsCard;