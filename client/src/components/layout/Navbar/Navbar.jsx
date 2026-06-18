// import { useState, useContext } from 'react';
// import { Link } from 'react-router-dom';
// import { useAuth } from '../../../hooks/useAuth/useAuth';
// import { useCart } from '../../../hooks/useCart/useCart';
// import MobileMenu from './MobileMenu';
// import { FiSearch, FiShoppingCart, FiUser, FiMenu, FiSun, FiMoon } from 'react-icons/fi';
// import { ThemeContext } from '../../../context/ThemeContext/ThemeContext';

// const Navbar = () => {
//   const { user, logout } = useAuth();
//   const { cartCount } = useCart();
//   const { theme, toggleTheme } = useContext(ThemeContext);
//   const [mobileOpen, setMobileOpen] = useState(false);
//   const [searchQuery, setSearchQuery] = useState('');

//   const handleSearch = (e) => {
//     e.preventDefault();
//     if (searchQuery.trim()) {
//       window.location.href = `/products?search=${encodeURIComponent(searchQuery.trim())}`;
//     }
//   };

//   return (
//     <nav className="bg-white dark:bg-gray-900 shadow-md sticky top-0 z-40">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex items-center justify-between h-16">
//           <Link to="/" className="flex items-center gap-2">
//             <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center text-white font-bold">⚡</div>
//             <span className="text-xl font-bold text-gray-900 dark:text-white">ElectroMart</span>
//           </Link>

//           <div className="hidden md:flex items-center gap-6">
//             <Link to="/" className="text-gray-700 dark:text-gray-300 hover:text-primary-600 font-medium">Home</Link>
//             <Link to="/products" className="text-gray-700 dark:text-gray-300 hover:text-primary-600 font-medium">Products</Link>
//             <Link to="/categories" className="text-gray-700 dark:text-gray-300 hover:text-primary-600 font-medium">Categories</Link>
//             <Link to="/about" className="text-gray-700 dark:text-gray-300 hover:text-primary-600 font-medium">About</Link>
//             <Link to="/contact" className="text-gray-700 dark:text-gray-300 hover:text-primary-600 font-medium">Contact</Link>
//           </div>

//           <form onSubmit={handleSearch} className="hidden md:flex items-center gap-2">
//             <div className="relative">
//               <input
//                 type="text"
//                 value={searchQuery}
//                 onChange={(e) => setSearchQuery(e.target.value)}
//                 placeholder="Search products..."
//                 className="w-48 pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
//               />
//               <FiSearch className="absolute left-3 top-2.5 text-gray-400" />
//             </div>
//           </form>

//           <div className="hidden md:flex items-center gap-4">
//             <button onClick={toggleTheme} className="text-gray-600 dark:text-gray-400 hover:text-primary-600">
//               {theme === 'light' ? <FiMoon size={20} /> : <FiSun size={20} />}
//             </button>

//             <Link to="/cart" className="relative text-gray-600 dark:text-gray-400 hover:text-primary-600">
//               <FiShoppingCart size={20} />
//               {cartCount > 0 && (
//                 <span className="absolute -top-2 -right-2 bg-primary-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
//                   {cartCount}
//                 </span>
//               )}
//             </Link>

//             {user ? (
//               <div className="relative group">
//                 <button className="flex items-center gap-2 text-gray-700 dark:text-gray-300 hover:text-primary-600">
//                   <FiUser size={20} />
//                   <span className="font-medium">{user.name?.split(' ')[0]}</span>
//                 </button>
//                 <div className="absolute right-0 top-full mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg border dark:border-gray-700 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
//                   <Link to="/profile" className="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700">Profile</Link>
//                   <Link to="/orders" className="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700">My Orders</Link>
//                   {user.role === 'admin' && (
//                     <Link to="/admin" className="block px-4 py-2 text-purple-600 dark:text-purple-400 hover:bg-gray-50 dark:hover:bg-gray-700">Admin Dashboard</Link>
//                   )}
//                   <button onClick={logout} className="block w-full text-left px-4 py-2 text-red-600 dark:text-red-400 hover:bg-gray-50 dark:hover:bg-gray-700">Logout</button>
//                 </div>
//               </div>
//             ) : (
//               <Link to="/login" className="flex items-center gap-2 text-gray-700 dark:text-gray-300 hover:text-primary-600 font-medium">
//                 <FiUser size={20} />
//                 Login
//               </Link>
//             )}
//           </div>

//           <button onClick={() => setMobileOpen(true)} className="md:hidden text-gray-600 dark:text-gray-400">
//             <FiMenu size={24} />
//           </button>
//         </div>
//       </div>

//       <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} user={user} logout={logout} cartCount={cartCount} theme={theme} toggleTheme={toggleTheme} />
//     </nav>
//   );
// };

// export default Navbar;


import { useState, useContext } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../../hooks/useAuth/useAuth';
import { useCart } from '../../../hooks/useCart/useCart';
import MobileMenu from './MobileMenu';
import { FiSearch, FiShoppingCart, FiUser, FiMenu, FiSun, FiMoon, FiLogOut, FiSettings } from 'react-icons/fi';
import { ThemeContext } from '../../../context/ThemeContext/ThemeContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { cartCount } = useCart();
  const { theme, toggleTheme } = useContext(ThemeContext);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  const navigate = useNavigate();
  const location = useLocation();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  // Helper to apply active styling to navigation links
  const isActive = (path) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-gray-200/80 bg-white/80 backdrop-blur-md dark:border-gray-800/80 dark:bg-gray-950/80 transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          
          {/* Logo Brand Section */}
          <Link to="/" className="flex items-center gap-2.5 group shrink-0">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-primary-600 to-indigo-600 font-bold text-white shadow-sm transition-transform group-hover:scale-105 group-hover:rotate-6">
              ⚡
            </div>
            <span className="bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-xl font-extrabold tracking-tight text-transparent dark:from-white dark:to-gray-300">
              ElectroMart
            </span>
          </Link>

          {/* Center Navigation Links */}
          <div className="hidden lg:flex items-center gap-1">
            {[
              { name: 'Home', path: '/' },
              { name: 'Products', path: '/products' },
              { name: 'Categories', path: '/categories' },
              { name: 'About', path: '/about' },
              { name: 'Contact', path: '/contact' },
            ].map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive(link.path)
                    ? 'bg-gray-100 text-primary-600 dark:bg-gray-900 dark:text-primary-400'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-900 dark:hover:text-white'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2 sm:gap-4 ml-auto lg:ml-0">
            
            {/* Elegant Search Bar */}
            <form onSubmit={handleSearch} className="hidden md:block relative max-w-xs">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="w-48 xl:w-60 pl-9 pr-4 py-1.5 text-sm rounded-xl border border-gray-200 bg-gray-50/50 text-gray-900 placeholder-gray-400 transition-all duration-200 focus:w-56 xl:focus:w-72 focus:border-primary-500 focus:bg-white focus:ring-2 focus:ring-primary-500/20 dark:border-gray-800 dark:bg-gray-900/50 dark:text-white dark:placeholder-gray-500 dark:focus:bg-gray-950"
              />
              <FiSearch className="absolute left-3 top-2.5 h-4 w-4 text-gray-400 dark:text-gray-500" />
            </form>

            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle Theme"
              className="p-2 rounded-xl text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-gray-900 dark:hover:text-gray-200 transition-colors"
            >
              {theme === 'light' ? <FiMoon size={19} /> : <FiSun size={19} />}
            </button>

            {/* Shopping Cart Button */}
            <Link
              to="/cart"
              className="relative p-2 rounded-xl text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-gray-900 dark:hover:text-gray-200 transition-colors"
            >
              <FiShoppingCart size={19} />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary-600 px-1 text-[10px] font-bold text-white ring-2 ring-white dark:ring-gray-950">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* User Profile / Auth State */}
            <div className="relative group">
              {user ? (
                <>
                  <button className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-900 transition-colors">
                    <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary-100 text-primary-700 dark:bg-primary-950 dark:text-primary-300 font-semibold text-xs uppercase">
                      {user.name ? user.name[0] : <FiUser size={14} />}
                    </div>
                    <span className="hidden sm:block text-sm font-medium text-gray-700 dark:text-gray-300">
                      {user.name?.split(' ')[0]}
                    </span>
                  </button>

                  {/* Enhanced Dropdown Menu Container */}
                  <div className="absolute right-0 top-full mt-1 w-52 origin-top-right rounded-xl border border-gray-100 bg-white p-1.5 shadow-xl transition-all duration-200 opacity-0 invisible scale-95 group-hover:opacity-100 group-hover:visible group-hover:scale-100 dark:border-gray-800 dark:bg-gray-900 z-50">
                    <div className="px-3 py-2 border-b border-gray-100 dark:border-gray-800 mb-1">
                      <p className="text-xs text-gray-400 dark:text-gray-500">Signed in as</p>
                      <p className="text-sm font-semibold truncate text-gray-800 dark:text-gray-200">{user.name}</p>
                    </div>
                    <Link to="/profile" className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800/60 transition-colors">
                      <FiUser size={16} className="text-gray-400" /> Profile
                    </Link>
                    <Link to="/orders" className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800/60 transition-colors">
                      <FiShoppingCart size={16} className="text-gray-400" /> My Orders
                    </Link>
                    {user.role === 'admin' && (
                      <Link to="/admin" className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-purple-600 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-950/40 transition-colors">
                        <FiSettings size={16} /> Admin Panel
                      </Link>
                    )}
                    <button onClick={logout} className="w-full flex items-center gap-2 px-3 py-2 mt-1 rounded-lg text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors">
                      <FiLogOut size={16} /> Logout
                    </button>
                  </div>
                </>
              ) : (
                <Link to="/login" className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-800 dark:text-gray-300 dark:hover:bg-gray-900 transition-colors">
                  <FiUser size={16} />
                  <span className="hidden sm:inline">Login</span>
                </Link>
              )}
            </div>

            {/* Mobile Hamburger Trigger */}
            <button 
              onClick={() => setMobileOpen(true)} 
              className="lg:hidden p-2 rounded-xl text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-900 transition-colors"
            >
              <FiMenu size={22} />
            </button>

          </div>
        </div>
      </div>

      <MobileMenu 
        isOpen={mobileOpen} 
        onClose={() => setMobileOpen(false)} 
        user={user} 
        logout={logout} 
        cartCount={cartCount} 
        theme={theme} 
        toggleTheme={toggleTheme} 
      />
    </nav>
  );
};

export default Navbar;