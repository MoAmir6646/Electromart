import { createContext, useState } from 'react';
import * as orderService from '../../services/orderService';

export const OrderContext = createContext();

export const OrderProvider = ({ children }) => {
  const [orders, setOrders] = useState([]);
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchOrders = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await orderService.getOrders();
      setOrders(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch orders');
    } finally {
      setLoading(false);
    }
  };

  const fetchOrderById = async (id) => {
    setLoading(true);
    setError(null);
    try {
      const res = await orderService.getOrderById(id);
      setOrder(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch order');
    } finally {
      setLoading(false);
    }
  };

  const createOrder = async (orderData) => {
    setLoading(true);
    setError(null);
    try {
      const res = await orderService.createOrder(orderData);
      setOrder(res.data);
      return res.data;
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create order');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const fetchAllOrders = async (params) => {
    setLoading(true);
    setError(null);
    try {
      const res = await orderService.getAllOrders(params);
      setOrders(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch orders');
    } finally {
      setLoading(false);
    }
  };

  const updateOrderStatus = async (id, status) => {
    try {
      const res = await orderService.updateOrderStatus(id, status);
      setOrders(orders.map((o) => (o._id === id ? res.data : o)));
      if (order?._id === id) setOrder(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update order');
    }
  };

  return (
    <OrderContext.Provider value={{
      orders, order, loading, error,
      fetchOrders, fetchOrderById, createOrder, fetchAllOrders, updateOrderStatus,
    }}>
      {children}
    </OrderContext.Provider>
  );
};