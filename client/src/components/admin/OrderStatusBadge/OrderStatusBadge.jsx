import { ORDER_STATUS_COLORS } from '../../../utils/constants';

const OrderStatusBadge = ({ status }) => {
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${ORDER_STATUS_COLORS[status] || 'bg-gray-100 text-gray-800'}`}>
      {status}
    </span>
  );
};

export default OrderStatusBadge;