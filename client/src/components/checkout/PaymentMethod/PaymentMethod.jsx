import { PAYMENT_METHODS } from '../../../utils/constants';
import { FiCreditCard, FiDollarSign, FiSmartphone } from 'react-icons/fi';

const PaymentMethod = ({ selected, onChange }) => {
  const methods = [
    { key: PAYMENT_METHODS.CARD, label: 'Credit/Debit Card', icon: <FiCreditCard size={24} />, desc: 'Pay with Visa, Mastercard, etc.' },
    { key: PAYMENT_METHODS.COD, label: 'Cash on Delivery', icon: <FiDollarSign size={24} />, desc: 'Pay when you receive the order' },
    { key: PAYMENT_METHODS.UPI, label: 'UPI / Digital Wallet', icon: <FiSmartphone size={24} />, desc: 'Google Pay, PhonePe, etc.' },
  ];

  return (
    <div>
      <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Payment Method</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {methods.map((m) => (
          <button
            key={m.key}
            onClick={() => onChange(m.key)}
            className={`p-4 rounded-xl border-2 text-left transition-all ${
              selected === m.key
                ? 'border-primary-600 bg-primary-50 dark:bg-primary-900/20'
                : 'border-gray-200 dark:border-gray-700 hover:border-primary-300'
            }`}
          >
            <div className="text-primary-600 mb-2">{m.icon}</div>
            <h3 className="font-semibold text-gray-900 dark:text-white">{m.label}</h3>
            <p className="text-xs text-gray-500 dark:text-gray-400">{m.desc}</p>
          </button>
        ))}
      </div>
    </div>
  );
};

export default PaymentMethod;