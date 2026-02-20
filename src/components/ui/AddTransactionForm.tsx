import React, { useState } from 'react';
import type { User } from '../../types/auth';
import { addTransaction } from '../../lib/transactions';

interface AddTransactionFormProps {
  user: User;
  onAdd: () => void;
}

export default function AddTransactionForm({ user, onAdd }: AddTransactionFormProps) {
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = parseFloat(amount);
    if (isNaN(amt) || amt === 0) {
      setError('Enter a valid amount');
      return;
    }
    if (!description.trim()) {
      setError('Description required');
      return;
    }
    addTransaction({
      id: Math.random().toString(36).substr(2, 9),
      userId: user.id,
      amount: amt,
      description,
      date: new Date().toISOString(),
    });
    setAmount('');
    setDescription('');
    setError('');
    onAdd();
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-2 mb-4 items-center">
      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={e => setAmount(e.target.value)}
        step="0.01"
        required
        className="border rounded px-3 py-2 focus:outline-none focus:ring focus:border-blue-400 w-full md:w-32"
      />
      <input
        type="text"
        placeholder="Description"
        value={description}
        onChange={e => setDescription(e.target.value)}
        required
        className="border rounded px-3 py-2 focus:outline-none focus:ring focus:border-blue-400 w-full md:flex-1"
      />
      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition w-full md:w-auto"
      >Add Transaction</button>
      {error && <span className="text-red-600 ml-2">{error}</span>}
    </form>
  );
}
