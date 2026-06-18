import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "../components/layout/Layout";
import Sidebar from "../components/layout/Sidebar/Sidebar";
import ProtectedRoute from "./ProtectedRoute";
import AdminRoute from "./AdminRoute";

import Home from "../pages/Home/Home";
import Products from "../pages/Products/Products";
import ProductDetails from "../pages/ProductDetails/ProductDetails";
import Categories from "../pages/Categories/Categories";
import Cart from "../pages/Cart/Cart";
import Checkout from "../pages/Checkout/Checkout";
import Login from "../pages/Login/Login";
import Register from "../pages/Register/Register";
import Profile from "../pages/Profile/Profile";
import Orders from "../pages/Orders/Orders";
import About from "../pages/About/About";
import Contact from "../pages/Contact/Contact";

import AdminDashboard from "../pages/admin/AdminDashboard/AdminDashboard";
import AdminProducts from "../pages/admin/AdminProducts/AdminProducts";
import AdminCategories from "../pages/admin/AdminCategories/AdminCategories";
import AdminOrders from "../pages/admin/AdminOrders/AdminOrders";
import AdminUsers from "../pages/admin/AdminUsers/AdminUsers";

const AdminLayout = ({ children }) => (
  <div className="flex min-h-screen bg-gray-50 dark:bg-gray-950">
    <Sidebar />
    <div className="flex-1">{children}</div>
  </div>
);

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public pages wrapped in Layout */}
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<ProductDetails />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>

      {/* Protected pages wrapped in Layout */}
      <Route element={<Layout />}>
        <Route
          path="/checkout"
          element={
            <ProtectedRoute>
              <Checkout />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />
        <Route
          path="/orders"
          element={
            <ProtectedRoute>
              <Orders />
            </ProtectedRoute>
          }
        />
      </Route>

      {/* Admin pages with sidebar layout */}
      <Route
        path="/admin"
        element={
          <AdminRoute>
            <AdminLayout>
              <AdminDashboard />
            </AdminLayout>
          </AdminRoute>
        }
      />
      <Route
        path="/admin/dashboard"
        element={
          <AdminRoute>
            <AdminLayout>
              <AdminDashboard />
            </AdminLayout>
          </AdminRoute>
        }
      />
      <Route
        path="/admin/products"
        element={
          <AdminRoute>
            <AdminLayout>
              <AdminProducts />
            </AdminLayout>
          </AdminRoute>
        }
      />
      <Route
        path="/admin/categories"
        element={
          <AdminRoute>
            <AdminLayout>
              <AdminCategories />
            </AdminLayout>
          </AdminRoute>
        }
      />
      <Route
        path="/admin/orders"
        element={
          <AdminRoute>
            <AdminLayout>
              <AdminOrders />
            </AdminLayout>
          </AdminRoute>
        }
      />
      <Route
        path="/admin/users"
        element={
          <AdminRoute>
            <AdminLayout>
              <AdminUsers />
            </AdminLayout>
          </AdminRoute>
        }
      />

      {/* 404 */}
      <Route
        path="*"
        element={
          <Layout>
            <div className="max-w-3xl mx-auto text-center py-16">
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                404
              </h1>
              <p className="text-gray-500 dark:text-gray-400 mb-6">
                Page not found
              </p>
              <a href="/" className="text-primary-600 hover:underline">
                Go Home
              </a>
            </div>
          </Layout>
        }
      />
    </Routes>
  );
};

export default AppRoutes;
