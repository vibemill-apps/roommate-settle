'use client';

import { useState, useMemo } from 'react';
import { Expense } from '@/lib/data';

interface ExpenseTableProps {
  expenses: Expense[];
  filterRoommate?: string[]; // list of roommate names to filter by (OR logic)
}

interface SortConfig {
  key: 'date' | 'amount';
  direction: 'asc' | 'desc';
}

export default function ExpenseTable({ expenses, filterRoommate }: ExpenseTableProps) {
  const [sortConfig, setSortConfig] = useState<SortConfig>({ key: 'date', direction: 'desc' });

  const filtered = useMemo(() => {
    if (!filterRoommate || filterRoommate.length === 0) return expenses;
    return expenses.filter(e =>
      e.splitAmong.some(name => filterRoommate.includes(name)) ||
      filterRoommate.includes(e.paidBy)
    );
  }, [expenses, filterRoommate]);

  const sorted = useMemo(() => {
    const sortedList = [...filtered];
    sortedList.sort((a, b) => {
      if (sortConfig.key === 'date') {
        return sortConfig.direction === 'asc'
          ? new Date(a.date).getTime() - new Date(b.date).getTime()
          : new Date(b.date).getTime() - new Date(a.date).getTime();
      } else {
        return sortConfig.direction === 'asc' ? a.amount - b.amount : b.amount - a.amount;
      }
    });
    return sortedList;
  }, [filtered, sortConfig]);

  const handleSort = (key: 'date' | 'amount') => {
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc',
    }));
  };

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Paid By</th>
            <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer" onClick={() => handleSort('amount')}>
              Amount {sortConfig.key === 'amount' ? (sortConfig.direction === 'asc' ? '↑' : '↓') : ''}
            </th>
            <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer" onClick={() => handleSort('date')}>
              Date {sortConfig.key === 'date' ? (sortConfig.direction === 'asc' ? '↑' : '↓') : ''}
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Split With</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {sorted.map(expense => (
            <tr key={expense.id} className="hover:bg-gray-50">
              <td className="px-4 py-3 whitespace-nowrap">{expense.description}</td>
              <td className="px-4 py-3 whitespace-nowrap">{expense.paidBy}</td>
              <td className="px-4 py-3 whitespace-nowrap text-right font-mono">${expense.amount.toFixed(2)}</td>
              <td className="px-4 py-3 whitespace-nowrap text-right text-sm text-gray-500">{expense.date}</td>
              <td className="px-4 py-3 whitespace-nowrap">{expense.splitAmong.join(', ')}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
