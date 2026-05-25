interface StatCardProps {
  label: string;
  value: string | number;
  trend?: 'up' | 'down' | 'neutral';
  color?: 'emerald' | 'blue' | 'amber' | 'rose';
}

export default function StatCard({ label, value, trend, color = 'emerald' }: StatCardProps) {
  const trendIcon = trend === 'up' ? '↑' : trend === 'down' ? '↓' : '→';
  const trendColor = trend === 'up' ? 'text-emerald-600' : trend === 'down' ? 'text-red-500' : 'text-gray-500';
  const accent = {
    emerald: 'border-emerald-500 bg-emerald-50',
    blue: 'border-blue-500 bg-blue-50',
    amber: 'border-amber-500 bg-amber-50',
    rose: 'border-rose-500 bg-rose-50',
  }[color];

  return (
    <div className={`rounded-xl border-l-4 p-4 shadow-sm ${accent}`}>
      <p className="text-sm text-gray-500 uppercase tracking-wide">{label}</p>
      <p className="text-3xl font-bold mt-1">{value}</p>
      {trend && <p className={`text-sm mt-1 ${trendColor}`}>{trendIcon} {trend === 'up' ? 'Up' : trend === 'down' ? 'Down' : 'Stable'}</p>}
    </div>
  );
}
