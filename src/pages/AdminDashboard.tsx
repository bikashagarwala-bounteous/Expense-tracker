import React, { useState } from 'react';
import { getUsers } from '../lib/auth';
import { getUserTransactions } from '../lib/transactions';
import type { User } from '@/types/auth';

interface AdminDashboardProps {
  user: User;
}

export default function AdminDashboard({ user }: AdminDashboardProps) {
  const users = getUsers().filter(u => u.role === 'user');
  const [selectedUserId, setSelectedUserId] = useState(users.length > 0 ? users[0].id : '');
  const selectedUser = users.find(u => u.id === selectedUserId);
  const allTransactions = selectedUser ? getUserTransactions(selectedUser.id).sort((a, b) => b.date.localeCompare(a.date)) : [];
  const [page, setPage] = useState(1);
  const pageSize = 10;
  const totalPages = Math.ceil(allTransactions.length / pageSize);
  const transactions = allTransactions.slice((page - 1) * pageSize, page * pageSize);

  // Reset page when user changes
  React.useEffect(() => { setPage(1); }, [selectedUserId]);

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow mt-8">
      <h2 className="text-2xl font-bold mb-4 text-blue-700">Admin Dashboard for {user.username}</h2>
      <div className="mb-6 flex items-center gap-2">
        <label className="font-medium">Select User:</label>
        <select
          className="border rounded px-2 py-1 focus:outline-none focus:ring focus:border-blue-400"
          value={selectedUserId}
          onChange={e => setSelectedUserId(e.target.value)}
        >
          {users.map(u => (
            <option key={u.id} value={u.id}>{u.username}</option>
          ))}
        </select>
      </div>
      <h3 className="text-lg font-semibold mb-2">Transactions for {selectedUser ? selectedUser.username : 'N/A'}</h3>
      <ul className="divide-y divide-gray-200 mb-4">
        {transactions.length === 0 && <li className="py-2 text-gray-500">No transactions found.</li>}
        {transactions.map(tx => (
          <li key={tx.id} className="py-2 flex justify-between items-center">
            <span className="text-gray-700">{tx.date.slice(0, 10)}: {tx.description}</span>
            <span className="font-semibold text-blue-600">${tx.amount}</span>
          </li>
        ))}
      </ul>
      <div className="flex items-center gap-4 justify-center mt-4">
        <button
          className="px-3 py-1 rounded bg-blue-500 text-white disabled:bg-gray-300"
          onClick={() => setPage(p => Math.max(1, p - 1))}
          disabled={page === 1}
        >Previous</button>
        <span className="text-gray-700">Page {page} of {totalPages || 1}</span>
        <button
          className="px-3 py-1 rounded bg-blue-500 text-white disabled:bg-gray-300"
          onClick={() => setPage(p => Math.min(totalPages, p + 1))}
          disabled={page === totalPages || totalPages === 0}
        >Next</button>
      </div>
    </div>
  );
}
