import LoginForm from '../../components/auth/LoginForm/LoginForm';
import SocialLogin from '../../components/auth/SocialLogin/SocialLogin';
import { useNavigate, useLocation } from 'react-router-dom';
import { USER_ROLES } from '../../utils/constants';

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const registered = location.state?.registered;

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-8 border border-gray-100 dark:border-gray-700">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 text-center">Welcome Back</h1>
        <p className="text-gray-500 dark:text-gray-400 text-center mb-6">Login to your ElectroMart account</p>
        {registered && (
          <div className="mb-4 p-3 rounded-lg bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 text-sm text-center">
            Registration successful! Please log in with your credentials.
          </div>
        )}
        <LoginForm onSuccess={(user) => navigate(user.role === USER_ROLES.ADMIN ? '/admin' : '/')} />
        <SocialLogin />
      </div>
    </div>
  );
};

export default Login;