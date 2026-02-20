import { useState } from 'react';
import type { User } from '../types/auth';
import { getUserTransactions } from '../lib/transactions';
import AddTransactionForm from '../components/ui/AddTransactionForm';

interface TransactionsPageProps {
  user: User;
}

export default function TransactionsPage({ user }: TransactionsPageProps) {
  const [, setRefresh] = useState(0);
  const allTransactions = getUserTransactions(user.id).sort((a, b) => b.date.localeCompare(a.date));
  const [page, setPage] = useState(1);
  const pageSize = 10;
  const totalPages = Math.ceil(allTransactions.length / pageSize);
  const transactions = allTransactions.slice((page - 1) * pageSize, page * pageSize);

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow mt-8">
      <h2 className="text-2xl font-bold mb-4 text-blue-700">All Transactions</h2>
      <AddTransactionForm user={user} onAdd={() => setRefresh(r => r + 1)} />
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
