
import  { useState } from 'react';
import { getUserTransactions } from '../lib/transactions';
import Chart from '../components/charts/Chart';
import AddTransactionForm from '../components/ui/AddTransactionForm';
import type { User } from '@/types/auth';

interface DashboardProps {
  user: User;
}

export default function UserDashboard({ user }: DashboardProps) {
  const [, setRefresh] = useState(0);
  const transactions = getUserTransactions(user.id).sort((a, b) => b.date.localeCompare(a.date));
  const recent10 = transactions.slice(0, 10);
  
  const chartData = Array.from({ length: 7 }).map((_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - i));
    const dateStr = date.toISOString().slice(0, 10);
    const amount = transactions
      .filter(tx => tx.date.slice(0, 10) === dateStr)
      .reduce((sum, tx) => sum + tx.amount, 0);
    return { date: dateStr, amount };
  });

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow mt-8">
      <h2 className="text-2xl font-bold mb-4 text-blue-700">Welcome, {user.username}</h2>
      <AddTransactionForm user={user} onAdd={() => setRefresh(r => r + 1)} />
      <h3 className="text-lg font-semibold mt-6 mb-2">Spending (Last 7 Days)</h3>
      <Chart data={chartData} />
      <h3 className="text-lg font-semibold mt-6 mb-2">Recent Transactions</h3>
      <ul className="divide-y divide-gray-200 mb-4">
        {recent10.length === 0 && <li className="py-2 text-gray-500">No transactions yet.</li>}
        {recent10.map(tx => (
          <li key={tx.id} className="py-2 flex justify-between items-center">
            <span className="text-gray-700">{tx.date.slice(0, 10)}: {tx.description}</span>
            <span className="font-semibold text-blue-600">${tx.amount}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
