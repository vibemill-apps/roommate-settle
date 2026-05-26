'use client';

import { useState } from 'react';
import { data, Roommate } from '@/lib/data';
import StatCard from '@/lib/components/StatCard';
import ExpenseTable from '@/lib/components/ExpenseTable';
import { formatCurrency, getTotalOwed } from '@/lib/utils';

export default function DashboardPage() {
  const [filterRoommates, setFilterRoommates] = useState<string[]>([]);
  const [showSettlements, setShowSettlements] = useState(false);

  const totalOwed = getTotalOwed(data.roommates);

  const toggleRoommateFilter = (name: string) => {
    setFilterRoommates(prev =>
      prev.includes(name) ? prev.filter(n => n !== name) : [...prev, name]
    );
  };

  return (
    <div className="min-h-screen bg-gray-200 p-6">
      <header className="mb-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-900">RoomieSplit Dashboard</h1>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <span className="inline-block w-2 h-2 bg-emerald-500 rounded-full"></span>
            Last updated: Feb 25, 2025
          </div>
        </div>
        <p className="mt-1 text-gray-600">Split expenses and settle debts with your roommates automatically.</p>
      </header>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Total Expenses" value={formatCurrency(data.totalExpenses)} trend="up" color="emerald" />
        <StatCard label="Transactions" value={data.numTransactions} trend="neutral" color="blue" />
        <StatCard label="Outstanding Debts" value={formatCurrency(data.outstandingDebts)} trend="down" color="amber" />
        <StatCard label="Settlement Txs" value={data.settlementTransactions} trend="down" color="rose" />
      </div>

      {/* Roommate Balances + Filter */}
      <div className="bg-white rounded-xl shadow-sm p-4 mb-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold">Roommate Balances</h2>
          <div className="flex gap-2 flex-wrap">
            {data.roommates.map(r => (
              <button
                key={r.id}
                onClick={() => toggleRoommateFilter(r.name)}
                className={`px-3 py-1 rounded-full text-sm font-medium border transition-colors ${
                  filterRoommates.includes(r.name)
                    ? 'bg-emerald-100 border-emerald-400 text-emerald-800'
                    : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                }`}
              >
                {r.name} {r.balance > 0 ? `+${formatCurrency(r.balance)}` : r.balance < 0 ? formatCurrency(r.balance) : '$0.00'}
              </button>
            ))}
          </div>
        </div>
        <p className="text-sm text-gray-500">
          Total owed: {formatCurrency(totalOwed)} · Click a name to filter expenses by that roommate.
        </p>
      </div>

      {/* Expense Log */}
      <div className="bg-white rounded-xl shadow-sm p-4 mb-6">
        <h2 className="text-lg font-semibold mb-3">Expense Log</h2>
        <ExpenseTable expenses={data.expenses} filterRoommate={filterRoommates} />
      </div>

      {/* Settlement Plan */}
      <div className="bg-white rounded-xl shadow-sm p-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold">Settlement Plan</h2>
          <button
            onClick={() => setShowSettlements(!showSettlements)}
            className="text-sm text-emerald-600 hover:underline"
          >
            {showSettlements ? 'Hide' : 'Show'} plan
          </button>
        </div>
        {showSettlements && (
          <ul className="space-y-2">
            {data.settlements.filter(s => s.amount > 0).map((s, i) => (
              <li key={i} className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                <span>
                  <span className="font-medium">{s.from}</span> → <span className="font-medium">{s.to}</span>
                </span>
                <span className="font-mono text-emerald-700">{formatCurrency(s.amount)}</span>
              </li>
            ))}
            {data.settlements.filter(s => s.amount > 0).length === 0 && (
              <p className="text-sm text-gray-500">No debts to settle. Everyone is even!</p>
            )}
          </ul>
        )}
      </div>
    </div>
  );
}
// tweak
// trying
