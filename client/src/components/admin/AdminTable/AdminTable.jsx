import { useState } from 'react';
import { FiSearch, FiEdit, FiTrash2 } from 'react-icons/fi';
import Button from '../../common/Button/Button';

const AdminTable = ({ columns, data, onEdit, onDelete, searchable = true }) => {
  const [search, setSearch] = useState('');
  const filtered = searchable && search
    ? data.filter((row) => columns.some((col) => String(row[col.key] || '').toLowerCase().includes(search.toLowerCase())))
    : data;

  return (
    <div>
      {searchable && (
        <div className="mb-4 relative">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search..."
            className="w-full max-w-xs pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
          />
          <FiSearch className="absolute left-3 top-2.5 text-gray-400" />
        </div>
      )}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 dark:bg-gray-900">
              {columns.map((col) => (
                <th key={col.key} className="px-4 py-3 text-left font-semibold text-gray-700 dark:text-gray-300">{col.label}</th>
              ))}
              {(onEdit || onDelete) && <th className="px-4 py-3 text-right font-semibold text-gray-700 dark:text-gray-300">Actions</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
            {filtered.map((row, idx) => (
              <tr key={row._id || idx} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                {columns.map((col) => (
                  <td key={col.key} className="px-4 py-3 text-gray-700 dark:text-gray-300">{col.render ? col.render(row[col.key], row) : row[col.key]}</td>
                ))}
                {(onEdit || onDelete) && (
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-2">
                      {onEdit && <button onClick={() => onEdit(row)} className="p-1.5 text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded-lg"><FiEdit size={16} /></button>}
                      {onDelete && <button onClick={() => onDelete(row._id)} className="p-1.5 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg"><FiTrash2 size={16} /></button>}
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!filtered.length && <p className="text-center py-8 text-gray-500 dark:text-gray-400">No data found</p>}
    </div>
  );
};

export default AdminTable;