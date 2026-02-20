import type { Transaction } from '../types/auth';

const TRANSACTIONS_KEY = 'expense-tracker-transactions';

export function getTransactions(): Transaction[] {
  const txs = localStorage.getItem(TRANSACTIONS_KEY);
  return txs ? JSON.parse(txs) : [];
}

export function saveTransactions(transactions: Transaction[]) {
  localStorage.setItem(TRANSACTIONS_KEY, JSON.stringify(transactions));
}

export function getUserTransactions(userId: string): Transaction[] {
  return getTransactions().filter(tx => tx.userId === userId);
}

export function addTransaction(tx: Transaction) {
  const txs = getTransactions();
  txs.push(tx);
  saveTransactions(txs);
}

export function deleteTransaction(id: string) {
  const txs = getTransactions().filter(tx => tx.id !== id);
  saveTransactions(txs);
}
