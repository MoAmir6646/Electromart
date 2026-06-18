import { useEffect, useState } from 'react';
import AdminTable from '../../../components/admin/AdminTable/AdminTable';
import AdminCategoryForm from '../../../components/admin/AdminCategoryForm/AdminCategoryForm';
import Modal from '../../../components/common/Modal/Modal';
import Button from '../../../components/common/Button/Button';
import Spinner from '../../../components/common/Spinner/Spinner';
import * as categoryService from '../../../services/categoryService';

const AdminCategories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editCategory, setEditCategory] = useState(null);

  const fetchCategories = async () => {
    setLoading(true);
    try {
      const res = await categoryService.getCategories();
      setCategories(res.data);
    } catch { /* backend not ready */ }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchCategories(); }, []);

  const handleDelete = async (id) => {
    if (!confirm('Are you sure?')) return;
    try {
      await categoryService.deleteCategory(id);
      fetchCategories();
    } catch { /* ignore */ }
  };

  const columns = [
    { key: 'name', label: 'Name' },
    { key: 'description', label: 'Description', render: (val) => val?.substring(0, 50) + (val?.length > 50 ? '...' : '') || '—' },
    { key: 'productCount', label: 'Products', render: (val) => val || 0 },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Categories</h1>
        <Button onClick={() => { setEditCategory(null); setModalOpen(true); }}>+ Add Category</Button>
      </div>

      {loading ? <Spinner /> : (
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 p-4">
          <AdminTable columns={columns} data={categories} onEdit={(row) => { setEditCategory(row); setModalOpen(true); }} onDelete={handleDelete} />
        </div>
      )}

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editCategory ? 'Edit Category' : 'Add Category'} size="md">
        <AdminCategoryForm category={editCategory} onClose={() => setModalOpen(false)} onSaved={fetchCategories} />
      </Modal>
    </div>
  );
};

export default AdminCategories;