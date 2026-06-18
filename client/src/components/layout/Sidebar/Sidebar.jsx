import { Link } from 'react-router-dom';
import { FiHome, FiShoppingCart, FiPackage, FiUsers, FiGrid, FiSettings } from 'react-icons/fi';

const Sidebar = ({ activePage }) => {
  const links = [
    { path: '/admin', label: 'Dashboard', icon: <FiHome /> },
    { path: '/admin/products', label: 'Products', icon: <FiShoppingCart /> },
    { path: '/admin/categories', label: 'Categories', icon: <FiGrid /> },
    { path: '/admin/orders', label: 'Orders', icon: <FiPackage /> },
    { path: '/admin/users', label: 'Users', icon: <FiUsers /> },
  ];

  return (
    <aside className="w-64 bg-white dark:bg-gray-900 border-r dark:border-gray-700 min-h-screen">
      <div className="p-6">
        <Link to="/admin" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center text-white font-bold">⚡</div>
          <span className="text-lg font-bold text-gray-900 dark:text-white">Admin Panel</span>
        </Link>
      </div>

      <nav className="px-4 space-y-1">
        {links.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium ${
              activePage === link.path
                ? 'bg-purple-50 dark:bg-purple-900/20 text-purple-700 dark:text-purple-400'
                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800'
            }`}
          >
            {link.icon}
            {link.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;