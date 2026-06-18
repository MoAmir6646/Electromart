import { useState } from 'react';
import Input from '../../common/Input/Input';
import Button from '../../common/Button/Button';
import * as categoryService from '../../../services/categoryService';

const AdminCategoryForm = ({ category, onClose, onSaved }) => {
  const [formData, setFormData] = useState({
    name: category?.name || '',
    description: category?.description || '',
    image: category?.image || '',
  });
  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const data = new FormData();
      Object.entries(formData).forEach(([key, val]) => {
        if (key === 'image') return;
        data.append(key, val);
      });
      if (imageFile) data.append('image', imageFile);
      if (category) {
        await categoryService.updateCategory(category._id, data);
      } else {
        await categoryService.createCategory(data);
      }
      onSaved?.();
      onClose?.();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save category');
    } finally { setLoading(false); }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && <p className="text-red-500 text-sm bg-red-50 dark:bg-red-900/20 p-3 rounded-lg">{error}</p>}
      <Input label="Category Name" name="name" value={formData.name} onChange={handleChange} required />
      <Input label="Description" name="description" value={formData.description} onChange={handleChange} />
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Category Image</label>
        <input type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files[0])} className="w-full text-sm text-gray-500" />
      </div>
      <div className="flex gap-3">
        <Button type="submit" loading={loading}>{category ? 'Update Category' : 'Create Category'}</Button>
        <Button variant="secondary" onClick={onClose}>Cancel</Button>
      </div>
    </form>
  );
};

export default AdminCategoryForm;