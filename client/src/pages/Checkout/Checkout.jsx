import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ShippingForm from '../../components/checkout/ShippingForm/ShippingForm';
import PaymentMethod from '../../components/checkout/PaymentMethod/PaymentMethod';
import OrderReview from '../../components/checkout/OrderReview/OrderReview';
import Button from '../../components/common/Button/Button';
import Spinner from '../../components/common/Spinner/Spinner';
import { useCart } from '../../hooks/useCart/useCart';
import { useOrders } from '../../hooks/useOrders/useOrders';
import { PAYMENT_METHODS } from '../../utils/constants';
import Toast from '../../components/common/Toast/Toast';

const Checkout = () => {
  const navigate = useNavigate();
  const { cartItems, cartTotal, clearCart } = useCart();
  const { createOrder } = useOrders();
  const [step, setStep] = useState(1);
  const [shipping, setShipping] = useState({});
  const [payment, setPayment] = useState(PAYMENT_METHODS.CARD);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  const steps = [
    { num: 1, label: 'Shipping' },
    { num: 2, label: 'Payment' },
    { num: 3, label: 'Review' },
  ];

  if (!cartItems.length) {
    navigate('/cart');
    return null;
  }

  const handlePlaceOrder = async () => {
    setLoading(true);
    try {
      const order = await createOrder({
        shippingInfo: shipping,
        paymentMethod: payment,
        items: cartItems.map((item) => ({ productId: item.productId || item._id, quantity: item.quantity })),
      });
      await clearCart();
      setToast({ message: 'Order placed successfully!', type: 'success' });
      setTimeout(() => navigate(`/orders`), 1500);
    } catch {
      setToast({ message: 'Failed to place order', type: 'error' });
    } finally { setLoading(false); }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Checkout</h1>

      {/* Steps */}
      <div className="flex items-center justify-between mb-8">
        {steps.map((s) => (
          <div key={s.num} className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${step >= s.num ? 'bg-primary-600 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-500'}`}>{s.num}</div>
            <span className={`text-sm font-medium ${step >= s.num ? 'text-primary-600 dark:text-primary-400' : 'text-gray-400'}`}>{s.label}</span>
          </div>
        ))}
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-100 dark:border-gray-700">
        {step === 1 && <ShippingForm data={shipping} onChange={(d) => setShipping({ ...shipping, ...d })} />}
        {step === 2 && <PaymentMethod selected={payment} onChange={setPayment} />}
        {step === 3 && <OrderReview shipping={shipping} payment={payment} />}
      </div>

      <div className="flex justify-between mt-6">
        {step > 1 && <Button variant="secondary" onClick={() => setStep(step - 1)}>Back</Button>}
        {step < 3 ? (
          <Button onClick={() => setStep(step + 1)}>Continue</Button>
        ) : (
          <Button onClick={handlePlaceOrder} loading={loading} size="lg">Place Order</Button>
        )}
      </div>

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
};

export default Checkout;