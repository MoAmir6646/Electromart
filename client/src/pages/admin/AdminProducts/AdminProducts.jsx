import { useEffect, useState } from 'react';
import AdminTable from '../../../components/admin/AdminTable/AdminTable';
import AdminProductForm from '../../../components/admin/AdminProductForm/AdminProductForm';
import Modal from '../../../components/common/Modal/Modal';
import Button from '../../../components/common/Button/Button';
import Spinner from '../../../components/common/Spinner/Spinner';
import * as productService from '../../../services/productService';
import { formatCurrency } from '../../../utils/formatCurrency';

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editProduct, setEditProduct] = useState(null);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await productService.getProducts({ page: 1, limit: 100 });
      setProducts(res.data.products || []);
    } catch { /* backend not ready */ }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchProducts(); }, []);

  const handleDelete = async (id) => {
    if (!confirm('Are you sure?')) return;
    try {
      await productService.deleteProduct(id);
      fetchProducts();
    } catch { /* ignore */ }
  };

  const columns = [
    { key: 'name', label: 'Name' },
    { key: 'category', label: 'Category', render: (val) => val?.name || '—' },
    { key: 'price', label: 'Price', render: (val) => formatCurrency(val) },
    { key: 'stock', label: 'Stock' },
    { key: 'isFeatured', label: 'Featured', render: (val) => val ? '✓' : '—' },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Products</h1>
        <Button onClick={() => { setEditProduct(null); setModalOpen(true); }}>+ Add Product</Button>
      </div>

      {loading ? <Spinner /> : (
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 p-4">
          <AdminTable columns={columns} data={products} onEdit={(row) => { setEditProduct(row); setModalOpen(true); }} onDelete={handleDelete} />
        </div>
      )}

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editProduct ? 'Edit Product' : 'Add Product'} size="xl">
        <AdminProductForm product={editProduct} onClose={() => setModalOpen(false)} onSaved={fetchProducts} />
      </Modal>
    </div>
  );
};

export default AdminProducts;