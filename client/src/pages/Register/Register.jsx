import RegisterForm from '../../components/auth/RegisterForm/RegisterForm';
import SocialLogin from '../../components/auth/SocialLogin/SocialLogin';
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const navigate = useNavigate();

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-8 border border-gray-100 dark:border-gray-700">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 text-center">Create Account</h1>
        <p className="text-gray-500 dark:text-gray-400 text-center mb-6">Join ElectroMart and start shopping</p>
        <RegisterForm onSuccess={() => navigate('/login', { state: { registered: true } })} />
        <SocialLogin />
      </div>
    </div>
  );
};

export default Register;