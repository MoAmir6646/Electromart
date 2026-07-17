import { Link } from 'react-router-dom';
import { FiMail, FiPhone, FiMapPin } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="bg-gray-900 dark:bg-gray-950 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center text-white font-bold">⚡</div>
              <span className="text-xl font-bold text-white">ElectroMart</span>
            </div>
            <p className="text-gray-400 text-sm">Your trusted destination for premium electric products. Quality guaranteed, delivery assured.</p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="text-gray-400 hover:text-primary-400">Home</Link></li>
              <li><Link to="/products" className="text-gray-400 hover:text-primary-400">Products</Link></li>
              <li><Link to="/categories" className="text-gray-400 hover:text-primary-400">Categories</Link></li>
              <li><Link to="/about" className="text-gray-400 hover:text-primary-400">About Us</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-primary-400">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Customer Service</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/cart" className="text-gray-400 hover:text-primary-400">My Cart</Link></li>
              <li><Link to="/orders" className="text-gray-400 hover:text-primary-400">Track Order</Link></li>
              <li><Link to="/profile" className="text-gray-400 hover:text-primary-400">My Account</Link></li>
              <li><a href="#" className="text-gray-400 hover:text-primary-400">Return Policy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary-400">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Contact Info</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2"><FiMapPin /> 123 Electric Ave, Tech City</li>
              <li className="flex items-center gap-2"><FiPhone /> +1 (555) 123-4567</li>
              <li className="flex items-center gap-2"><FiMail /> support@electromart.com</li>
            </ul>
          </div>
        </div>

        <hr className="my-8 border-gray-800" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <p>© 2026 ElectroMart. All rights reserved. Developed by amir</p>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-primary-400">Privacy Policy</a>
            <a href="#" className="hover:text-primary-400">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;