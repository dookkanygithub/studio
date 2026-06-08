import { Transaction } from '@/types';

const STORAGE_KEY = 'mahfazaty_transactions';

export function getTransactions(): Transaction[] {
  if (typeof window === 'undefined') return [];
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return [];
  try {
    return JSON.parse(stored);
  } catch (e) {
    console.error('Error parsing stored transactions', e);
    return [];
  }
}

export function saveTransaction(transaction: Transaction): void {
  const transactions = getTransactions();
  const updated = [transaction, ...transactions];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
}

export function updateTransactionInStorage(updatedTransaction: Transaction): void {
  const transactions = getTransactions();
  const updated = transactions.map(t => t.id === updatedTransaction.id ? updatedTransaction : t);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
}

export function deleteTransaction(id: string): void {
  const transactions = getTransactions();
  const updated = transactions.filter(t => t.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
}

export function calculateFinancialSummary(transactions: Transaction[]) {
  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
  
  const totalExpenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);
  
  return {
    totalIncome,
    totalExpenses,
    balance: totalIncome - totalExpenses
  };
}
