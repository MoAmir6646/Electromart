import StatsCard from '../../../components/admin/StatsCard/StatsCard';
import { useEffect, useState } from 'react';
import * as productService from '../../../services/productService';
import * as categoryService from '../../../services/categoryService';
import * as orderService from '../../../services/orderService';
import * as userService from '../../../services/userService';

const AdminDashboard = () => {
  const [stats, setStats] = useState({ products: 0, categories: 0, orders: 0, users: 0, revenue: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [products, categories, orders, users] = await Promise.all([
          productService.getProducts({ page: 1, limit: 1 }),
          categoryService.getCategories(),
          orderService.getAllOrders({ page: 1, limit: 1 }),
          userService.getAllUsers({ page: 1, limit: 1 }),
        ]);
        setStats({
          products: products.data?.pagination?.total || 0,
          categories: categories.data?.length || 0,
          orders: orders.data?.pagination?.total || 0,
          users: users.data?.pagination?.total || 0,
          revenue: 0,
        });
      } catch { /* will work once backend is ready */ }
      finally { setLoading(false); }
    };
    fetchStats();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Dashboard Overview</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard title="Total Products" value={stats.products} icon="cart" color="blue" />
        <StatsCard title="Total Orders" value={stats.orders} icon="package" color="green" />
        <StatsCard title="Total Users" value={stats.users} icon="users" color="purple" />
        <StatsCard title="Revenue" value={`$${stats.revenue.toLocaleString()}`} icon="dollar" color="orange" />
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-100 dark:border-gray-700">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <a href="/admin/products" className="flex items-center gap-2 p-3 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 hover:bg-blue-100">📦 Manage Products</a>
            <a href="/admin/categories" className="flex items-center gap-2 p-3 rounded-lg bg-purple-50 dark:bg-purple-900/20 text-purple-700 dark:text-purple-400 hover:bg-purple-100">🏷️ Manage Categories</a>
            <a href="/admin/orders" className="flex items-center gap-2 p-3 rounded-lg bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 hover:bg-green-100">🛒 Manage Orders</a>
            <a href="/admin/users" className="flex items-center gap-2 p-3 rounded-lg bg-orange-50 dark:bg-orange-900/20 text-orange-700 dark:text-orange-400 hover:bg-orange-100">👥 Manage Users</a>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-100 dark:border-gray-700">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Recent Activity</h3>
          <p className="text-gray-500 dark:text-gray-400 text-sm">Activity feed will populate once the backend is connected.</p>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;