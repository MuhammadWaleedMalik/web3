import { useState } from 'react';
import { Trash2, Mail, User } from 'lucide-react';
import { useNotification } from '../../../context/NotificationContext';

interface UserListProps {
  onUserDeleted: () => void;
}

const MOCK_USERS = [
  { _id: '1', name: 'Sarah Chen', email: 'sarah.chen@chainlink.io', role: 'user', createdAt: '2025-11-14T08:00:00Z' },
  { _id: '2', name: 'Alex Rivera', email: 'alex.rivera@defi.com', role: 'user', createdAt: '2025-12-01T10:30:00Z' },
  { _id: '3', name: 'James Park', email: 'james.park@polygon.network', role: 'user', createdAt: '2025-12-10T14:00:00Z' },
  { _id: '4', name: 'Priya Kapoor', email: 'priya.kapoor@opensea.io', role: 'user', createdAt: '2026-01-03T09:15:00Z' },
  { _id: '5', name: 'Omar Al-Rashid', email: 'omar@coinbase.com', role: 'user', createdAt: '2026-01-15T11:00:00Z' },
  { _id: '6', name: 'Emily Watson', email: 'emily.watson@binance.com', role: 'user', createdAt: '2026-01-22T16:45:00Z' },
  { _id: '7', name: 'Lucas Mendes', email: 'lucas.mendes@uniswap.org', role: 'user', createdAt: '2026-02-01T08:30:00Z' },
  { _id: '8', name: 'Aisha Nkosi', email: 'aisha.nkosi@web3tax.io', role: 'user', createdAt: '2026-02-10T13:00:00Z' },
  { _id: '9', name: 'Daniel Kim', email: 'daniel.kim@solidity.dev', role: 'user', createdAt: '2026-02-18T10:20:00Z' },
  { _id: '10', name: 'Maria Santos', email: 'maria.santos@nftplatform.xyz', role: 'user', createdAt: '2026-02-22T09:00:00Z' },
  { _id: 'admin-1', name: 'Admin', email: 'admin@gmail.com', role: 'admin', createdAt: '2025-10-01T00:00:00Z' },
];

export default function UserList({ onUserDeleted }: UserListProps) {
  const [users, setUsers] = useState(MOCK_USERS);
  const { showNotification } = useNotification();

  const deleteUser = (id: string) => {
    if (!confirm('Are you sure you want to delete this user?')) return;
    setUsers(users.filter((u) => u._id !== id));
    onUserDeleted();
    showNotification('User removed successfully', 'success');
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="px-6 py-4 text-sm font-semibold text-slate-900">User</th>
              <th className="px-6 py-4 text-sm font-semibold text-slate-900">Role</th>
              <th className="px-6 py-4 text-sm font-semibold text-slate-900">Joined</th>
              <th className="px-6 py-4 text-sm font-semibold text-slate-900 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {users.map((user) => (
              <tr key={user._id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center">
                    <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center mr-3">
                      <User className="w-5 h-5 text-slate-600" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-slate-900">{user.name}</div>
                      <div className="text-sm text-slate-500 flex items-center">
                        <Mail className="w-3 h-3 mr-1" />
                        {user.email}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${user.role === 'admin' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'
                    }`}>
                    {user.role}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-slate-500">
                  {new Date(user.createdAt).toLocaleDateString()}
                </td>
                <td className="px-6 py-4 text-right">
                  <button
                    onClick={() => deleteUser(user._id)}
                    className="p-2 text-slate-400 hover:text-red-600 transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
