import { Link } from 'react-router-dom';
import { FiShoppingCart, FiMoon, FiSun } from 'react-icons/fi';

const MobileMenu = ({ isOpen, onClose, user, logout, cartCount, theme, toggleTheme }) => {
  return (
    <div className={`fixed inset-0 z-50 md:hidden ${isOpen ? '' : 'hidden'}`}>
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="absolute left-0 top-0 bottom-0 w-72 bg-white dark:bg-gray-900 shadow-xl p-6 transform transition-transform">
        <div className="flex items-center justify-between mb-6">
          <Link to="/" onClick={onClose} className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center text-white font-bold">⚡</div>
            <span className="text-xl font-bold text-gray-900 dark:text-white">ElectroMart</span>
          </Link>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">✕</button>
        </div>

        <nav className="space-y-3">
          <Link to="/" onClick={onClose} className="block px-3 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg font-medium">Home</Link>
          <Link to="/products" onClick={onClose} className="block px-3 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg font-medium">Products</Link>
          <Link to="/categories" onClick={onClose} className="block px-3 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg font-medium">Categories</Link>
          <Link to="/about" onClick={onClose} className="block px-3 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg font-medium">About</Link>
          <Link to="/contact" onClick={onClose} className="block px-3 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg font-medium">Contact</Link>
        </nav>

        <hr className="my-4 border-gray-200 dark:border-gray-700" />

        <div className="space-y-3">
          <button onClick={toggleTheme} className="flex items-center gap-2 px-3 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg w-full">
            {theme === 'light' ? <FiMoon /> : <FiSun />}
            {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
          </button>

          <Link to="/cart" onClick={onClose} className="flex items-center gap-2 px-3 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg">
            <FiShoppingCart />
            Cart ({cartCount})
          </Link>

          {user ? (
            <>
              <Link to="/profile" onClick={onClose} className="block px-3 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg">Profile</Link>
              <Link to="/orders" onClick={onClose} className="block px-3 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg">My Orders</Link>
              {user.role === 'admin' && (
                <Link to="/admin" onClick={onClose} className="block px-3 py-2 text-purple-600 hover:bg-gray-50 rounded-lg">Admin Dashboard</Link>
              )}
              <button onClick={() => { logout(); onClose(); }} className="block w-full text-left px-3 py-2 text-red-600 hover:bg-gray-50 rounded-lg">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={onClose} className="block px-3 py-2 text-primary-600 hover:bg-gray-50 rounded-lg font-medium">Login</Link>
              <Link to="/register" onClick={onClose} className="block px-3 py-2 text-primary-600 hover:bg-gray-50 rounded-lg font-medium">Register</Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default MobileMenu;