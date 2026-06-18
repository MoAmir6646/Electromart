import { useEffect, useState } from 'react';
import AdminTable from '../../../components/admin/AdminTable/AdminTable';
import OrderStatusBadge from '../../../components/admin/OrderStatusBadge/OrderStatusBadge';
import Spinner from '../../../components/common/Spinner/Spinner';
import { formatCurrency } from '../../../utils/formatCurrency';
import { ORDER_STATUS } from '../../../utils/constants';
import * as orderService from '../../../services/orderService';

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const res = await orderService.getAllOrders();
      setOrders(res.data || []);
    } catch { /* backend not ready */ }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchOrders(); }, []);

  const handleStatusChange = async (id, status) => {
    try {
      await orderService.updateOrderStatus(id, status);
      fetchOrders();
    } catch { /* ignore */ }
  };

  const columns = [
    { key: '_id', label: 'Order ID', render: (val) => val?.slice(-8) },
    { key: 'user', label: 'Customer', render: (val) => val?.name || '—' },
    { key: 'totalAmount', label: 'Total', render: (val) => formatCurrency(val) },
    { key: 'status', label: 'Status', render: (val) => <OrderStatusBadge status={val} /> },
    { key: 'createdAt', label: 'Date', render: (val) => new Date(val).toLocaleDateString() },
  ];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Orders</h1>
      {loading ? <Spinner /> : (
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 p-4">
          <AdminTable
            columns={columns}
            data={orders}
            onEdit={(row) => {
              const nextStatus = Object.values(ORDER_STATUS)[Object.values(ORDER_STATUS).indexOf(row.status) + 1];
              if (nextStatus) handleStatusChange(row._id, nextStatus);
            }}
          />
        </div>
      )}
    </div>
  );
};

export default AdminOrders;