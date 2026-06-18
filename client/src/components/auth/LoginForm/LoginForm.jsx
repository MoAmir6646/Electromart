import { useState } from 'react';
import Input from '../../common/Input/Input';
import Button from '../../common/Button/Button';
import { validateForm } from '../../../utils/validateForm';
import { useAuth } from '../../../hooks/useAuth/useAuth';
import { Link } from 'react-router-dom';
import { FiMail, FiLock } from 'react-icons/fi';

const LoginForm = ({ onSuccess }) => {
  const { login } = useAuth();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validateForm({
      email: { value: formData.email, rules: ['required', 'email'] },
      password: { value: formData.password, rules: ['required', 'password'] },
    });
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setLoading(true);
    setServerError('');
    try {
      const user = await login(formData);
      onSuccess?.(user);
    } catch (err) {
      setServerError(err.response?.data?.message || 'Login failed');
    } finally { setLoading(false); }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {serverError && <p className="text-red-500 text-sm bg-red-50 dark:bg-red-900/20 p-3 rounded-lg">{serverError}</p>}
      <Input label="Email" name="email" type="email" value={formData.email} onChange={handleChange} error={errors.email} required />
      <Input label="Password" name="password" type="password" value={formData.password} onChange={handleChange} error={errors.password} required />
      <Button type="submit" fullWidth loading={loading} size="lg">Login</Button>
      <p className="text-sm text-gray-500 dark:text-gray-400 text-center">
        Don't have an account? <Link to="/register" className="text-primary-600 hover:underline">Register</Link>
      </p>
    </form>
  );
};

export default LoginForm;