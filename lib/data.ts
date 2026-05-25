export interface Roommate {
  id: string;
  name: string;
  balance: number; // positive = owed, negative = owes
}

export interface Expense {
  id: string;
  description: string;
  paidBy: string;
  amount: number;
  date: string;
  splitAmong: string[];
}

export interface Settlement {
  from: string;
  to: string;
  amount: number;
}

export interface DashboardData {
  totalExpenses: number;
  numTransactions: number;
  outstandingDebts: number;
  settlementTransactions: number;
  roommates: Roommate[];
  expenses: Expense[];
  settlements: Settlement[];
}

export const data: DashboardData = {
  totalExpenses: 1425.73,
  numTransactions: 12,
  outstandingDebts: 385.20,
  settlementTransactions: 3,
  roommates: [
    { id: '1', name: 'Alice', balance: 120.50 },
    { id: '2', name: 'Bob', balance: -85.30 },
    { id: '3', name: 'Charlie', balance: -35.20 },
    { id: '4', name: 'Diana', balance: 0 },
  ],
  expenses: [
    { id: 'e1', description: 'Electric Bill', paidBy: 'Alice', amount: 150.00, date: '2025-02-01', splitAmong: ['Alice', 'Bob', 'Charlie', 'Diana'] },
    { id: 'e2', description: 'Groceries - Week 1', paidBy: 'Bob', amount: 85.30, date: '2025-02-03', splitAmong: ['Alice', 'Bob', 'Charlie'] },
    { id: 'e3', description: 'Internet', paidBy: 'Charlie', amount: 75.00, date: '2025-02-05', splitAmong: ['Bob', 'Charlie', 'Diana'] },
    { id: 'e4', description: 'Water Bill', paidBy: 'Diana', amount: 40.00, date: '2025-02-07', splitAmong: ['Alice', 'Diana'] },
    { id: 'e5', description: 'Pizza Night', paidBy: 'Alice', amount: 45.20, date: '2025-02-10', splitAmong: ['Alice', 'Bob', 'Charlie', 'Diana'] },
    { id: 'e6', description: 'Cleaning Supplies', paidBy: 'Bob', amount: 23.50, date: '2025-02-12', splitAmong: ['Bob', 'Charlie'] },
    { id: 'e7', description: 'Rent', paidBy: 'Alice', amount: 800.00, date: '2025-02-01', splitAmong: ['Alice', 'Bob', 'Charlie', 'Diana'] },
    { id: 'e8', description: 'Netflix Subscription', paidBy: 'Charlie', amount: 15.99, date: '2025-02-15', splitAmong: ['Alice', 'Charlie', 'Diana'] },
    { id: 'e9', description: 'Gas Bill', paidBy: 'Diana', amount: 65.00, date: '2025-02-18', splitAmong: ['Alice', 'Bob', 'Diana'] },
    { id: 'e10', description: 'Takeout - Thai', paidBy: 'Alice', amount: 38.74, date: '2025-02-20', splitAmong: ['Alice', 'Bob'] },
    { id: 'e11', description: 'Laundry Card', paidBy: 'Bob', amount: 20.00, date: '2025-02-22', splitAmong: ['Bob', 'Charlie'] },
    { id: 'e12', description: 'Birthday Treat', paidBy: 'Charlie', amount: 67.00, date: '2025-02-25', splitAmong: ['Alice', 'Charlie', 'Diana'] },
  ],
  settlements: [
    { from: 'Bob', to: 'Alice', amount: 85.30 },
    { from: 'Charlie', to: 'Alice', amount: 35.20 },
    { from: 'Charlie', to: 'Diana', amount: 0 }, // minimal, but we keep
  ],
};
// idk
