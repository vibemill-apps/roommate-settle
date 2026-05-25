export function formatCurrency(amount: number): string {
  return `$${amount.toFixed(2)}`;
}

export function getTotalOwed(roommates: { balance: number }[]): number {
  return roommates.reduce((sum, r) => sum + Math.max(0, r.balance), 0);
}
