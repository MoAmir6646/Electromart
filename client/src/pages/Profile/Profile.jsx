import { useState } from 'react';
import Input from '../../components/common/Input/Input';
import Button from '../../components/common/Button/Button';
import Spinner from '../../components/common/Spinner/Spinner';
import { useAuth } from '../../hooks/useAuth/useAuth';
import { validateForm } from '../../utils/validateForm';
import { updateProfile, changePassword } from '../../services/authService';
import Toast from '../../components/common/Toast/Toast';

const Profile = () => {
  const { user, updateUser } = useAuth();
  const [formData, setFormData] = useState({ name: user?.name || '', email: user?.email || '', phone: user?.phone || '' });
  const [passwordData, setPasswordData] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [toast, setToast] = useState(null);
  const [activeTab, setActiveTab] = useState('profile');

  if (!user) return null;

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    const errs = validateForm({
      name: { value: formData.name, rules: ['required'] },
      email: { value: formData.email, rules: ['required', 'email'] },
    });
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setLoading(true);
    try {
      const res = await updateProfile(formData);
      updateUser(res.data);
      setToast({ message: 'Profile updated!', type: 'success' });
    } catch (err) {
      setToast({ message: 'Update failed', type: 'error' });
    } finally { setLoading(false); }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setErrors({ confirmPassword: 'Passwords do not match' });
      return;
    }
    setLoading(true);
    try {
      await changePassword(passwordData);
      setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
      setToast({ message: 'Password changed!', type: 'success' });
    } catch (err) {
      setToast({ message: 'Password change failed', type: 'error' });
    } finally { setLoading(false); }
  };

  const tabs = ['profile', 'password', 'addresses'];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">My Profile</h1>

      <div className="flex gap-4 mb-6">
        {tabs.map((tab) => (
          <button key={tab} onClick={() => setActiveTab(tab)} className={`px-4 py-2 rounded-lg text-sm font-medium capitalize ${activeTab === tab ? 'bg-primary-600 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'}`}>
            {tab === 'addresses' ? 'Addresses' : tab}
          </button>
        ))}
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-100 dark:border-gray-700">
        {activeTab === 'profile' && (
          <form onSubmit={handleProfileUpdate} className="space-y-4">
            <Input label="Full Name" name="name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} error={errors.name} required />
            <Input label="Email" name="email" type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} error={errors.email} required />
            <Input label="Phone" name="phone" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} />
            <Button type="submit" loading={loading}>Update Profile</Button>
          </form>
        )}
        {activeTab === 'password' && (
          <form onSubmit={handlePasswordChange} className="space-y-4">
            <Input label="Current Password" name="currentPassword" type="password" value={passwordData.currentPassword} onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })} required />
            <Input label="New Password" name="newPassword" type="password" value={passwordData.newPassword} onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })} required />
            <Input label="Confirm New Password" name="confirmPassword" type="password" value={passwordData.confirmPassword} onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })} error={errors.confirmPassword} required />
            <Button type="submit" loading={loading}>Change Password</Button>
          </form>
        )}
        {activeTab === 'addresses' && (
          <div className="text-center py-8">
            <p className="text-gray-500 dark:text-gray-400">Address management coming soon.</p>
          </div>
        )}
      </div>

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
};

export default Profile;