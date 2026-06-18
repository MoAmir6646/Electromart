import { useState } from 'react';
import Input from '../../common/Input/Input';
import Button from '../../common/Button/Button';
import { PRODUCT_CATEGORIES } from '../../../utils/constants';
import * as productService from '../../../services/productService';
import * as categoryService from '../../../services/categoryService';

const AdminProductForm = ({ product, onClose, onSaved }) => {
  const [formData, setFormData] = useState({
    name: product?.name || '',
    description: product?.description || '',
    price: product?.price || '',
    salePrice: product?.salePrice || '',
    category: product?.category?.name || '',
    stock: product?.stock || 0,
    featured: product?.featured || false,
    images: product?.images || [],
  });
  const [imageFiles, setImageFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === 'checkbox' ? checked : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const data = new FormData();
      Object.entries(formData).forEach(([key, val]) => {
        if (key === 'images') return;
        data.append(key, val);
      });
      imageFiles.forEach((file) => data.append('images', file));
      if (product) {
        await productService.updateProduct(product._id, data);
      } else {
        await productService.createProduct(data);
      }
      onSaved?.();
      onClose?.();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save product');
    } finally { setLoading(false); }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && <p className="text-red-500 text-sm bg-red-50 dark:bg-red-900/20 p-3 rounded-lg">{error}</p>}
      <Input label="Product Name" name="name" value={formData.name} onChange={handleChange} required />
      <Input label="Description" name="description" value={formData.description} onChange={handleChange} required />
      <Input label="Price" name="price" type="number" value={formData.price} onChange={handleChange} required />
      <Input label="Sale Price" name="salePrice" type="number" value={formData.salePrice} onChange={handleChange} />
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Category</label>
        <select name="category" value={formData.category} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
          <option value="">Select Category</option>
          {PRODUCT_CATEGORIES.map((cat) => <option key={cat} value={cat}>{cat}</option>)}
        </select>
      </div>
      <Input label="Stock" name="stock" type="number" value={formData.stock} onChange={handleChange} required />
      <div className="mb-4 flex items-center gap-2">
        <input type="checkbox" name="featured" checked={formData.featured} onChange={handleChange} className="rounded" />
        <label className="text-sm text-gray-700 dark:text-gray-300">Featured Product</label>
      </div>
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Images</label>
        <input type="file" multiple accept="image/*" onChange={(e) => setImageFiles([...e.target.files])} className="w-full text-sm text-gray-500" />
      </div>
      <div className="flex gap-3">
        <Button type="submit" loading={loading}>{product ? 'Update Product' : 'Create Product'}</Button>
        <Button variant="secondary" onClick={onClose}>Cancel</Button>
      </div>
    </form>
  );
};

export default AdminProductForm;