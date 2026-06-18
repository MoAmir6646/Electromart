import { useEffect, useState } from 'react';
import AdminTable from '../../../components/admin/AdminTable/AdminTable';
import Modal from '../../../components/common/Modal/Modal';
import Spinner from '../../../components/common/Spinner/Spinner';
import * as userService from '../../../services/userService';
import { USER_ROLES } from '../../../utils/constants';
import { useAuth } from '../../../hooks/useAuth/useAuth';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [roleModal, setRoleModal] = useState({ open: false, user: null });
  const { user: currentUser } = useAuth();

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await userService.getAllUsers();
      setUsers(res.data || []);
    } catch { /* backend not ready */ }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchUsers(); }, []);

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this user?')) return;
    try {
      await userService.deleteUser(id);
      fetchUsers();
    } catch { /* ignore */ }
  };

  const handleRoleChange = async () => {
    if (!roleModal.user) return;
    try {
      await userService.updateUserRole(roleModal.user._id, roleModal.newRole);
      setRoleModal({ open: false, user: null });
      fetchUsers();
    } catch { /* ignore */ }
  };

  const columns = [
    { key: 'name', label: 'Name' },
    { key: 'email', label: 'Email' },
    {
      key: 'role',
      label: 'Role',
      render: (val, row) => (
        <button
          onClick={() => {
            if (currentUser && row._id === currentUser._id) return;
            setRoleModal({ open: true, user: row, newRole: val });
          }}
          disabled={currentUser && row._id === currentUser._id}
          className={`px-2 py-1 rounded text-xs font-medium transition-colors ${
            val === 'admin'
              ? 'bg-purple-100 text-purple-700 hover:bg-purple-200'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          } ${currentUser && row._id === currentUser._id ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'}`}
        >
          {val}
        </button>
      ),
    },
    { key: 'createdAt', label: 'Joined', render: (val) => new Date(val).toLocaleDateString() },
  ];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Users</h1>
      {loading ? <Spinner /> : (
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 p-4">
          <AdminTable columns={columns} data={users} onDelete={handleDelete} />
        </div>
      )}

      {roleModal.open && (
        <Modal
          isOpen={roleModal.open}
          onClose={() => setRoleModal({ open: false, user: null })}
          title="Change User Role"
          size="sm"
        >
          <div className="space-y-4">
            <p className="text-gray-600 dark:text-gray-400">
              Change role for <strong className="text-gray-900 dark:text-white">{roleModal.user?.name}</strong> ({roleModal.user?.email})
            </p>
            <div className="flex gap-3">
              {Object.values(USER_ROLES).map((role) => (
                <button
                  key={role}
                  onClick={() => setRoleModal({ ...roleModal, newRole: role })}
                  className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium border-2 transition-colors ${
                    roleModal.newRole === role
                      ? role === 'admin'
                        ? 'border-purple-500 bg-purple-50 text-purple-700'
                        : 'border-gray-500 bg-gray-50 text-gray-700'
                      : 'border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-500 dark:text-gray-400 hover:border-gray-300'
                  }`}
                >
                  {role.charAt(0).toUpperCase() + role.slice(1)}
                </button>
              ))}
            </div>
            {roleModal.newRole === 'admin' && (
              <p className="text-sm text-yellow-600 dark:text-yellow-400 bg-yellow-50 dark:bg-yellow-900/20 px-3 py-2 rounded-lg">
                Warning: Promoting to admin grants full access to the dashboard and all management features.
              </p>
            )}
            <div className="flex gap-3 justify-end pt-2">
              <button
                onClick={() => setRoleModal({ open: false, user: null })}
                className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600"
              >
                Cancel
              </button>
              <button
                onClick={handleRoleChange}
                className="px-4 py-2 text-sm font-medium text-white bg-primary-600 rounded-lg hover:bg-primary-700"
              >
                Update Role
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default AdminUsers;