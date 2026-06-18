import { useState } from 'react';
import Input from '../../common/Input/Input';
import Button from '../../common/Button/Button';
import { validateForm } from '../../../utils/validateForm';
import { useAuth } from '../../../hooks/useAuth/useAuth';
import { Link } from 'react-router-dom';

const RegisterForm = ({ onSuccess }) => {
  const { register } = useAuth();
  const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validateForm({
      name: { value: formData.name, rules: ['required', { minLength: 2 }] },
      email: { value: formData.email, rules: ['required', 'email'] },
      password: { value: formData.password, rules: ['required', 'password'] },
    });
    if (formData.password !== formData.confirmPassword) errs.confirmPassword = 'Passwords do not match';
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setLoading(true);
    setServerError('');
    try {
      await register({ name: formData.name, email: formData.email, password: formData.password });
      onSuccess?.();
    } catch (err) {
      setServerError(err.response?.data?.message || 'Registration failed');
    } finally { setLoading(false); }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {serverError && <p className="text-red-500 text-sm bg-red-50 dark:bg-red-900/20 p-3 rounded-lg">{serverError}</p>}
      <Input label="Full Name" name="name" value={formData.name} onChange={handleChange} error={errors.name} required />
      <Input label="Email" name="email" type="email" value={formData.email} onChange={handleChange} error={errors.email} required />
      <Input label="Password" name="password" type="password" value={formData.password} onChange={handleChange} error={errors.password} required />
      <Input label="Confirm Password" name="confirmPassword" type="password" value={formData.confirmPassword} onChange={handleChange} error={errors.confirmPassword} required />
      <Button type="submit" fullWidth loading={loading} size="lg">Create Account</Button>
      <p className="text-sm text-gray-500 dark:text-gray-400 text-center">
        Already have an account? <Link to="/login" className="text-primary-600 hover:underline">Login</Link>
      </p>
    </form>
  );
};

export default RegisterForm;