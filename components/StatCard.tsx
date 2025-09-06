'use client';
type Props = {
  title: string;
  value: string | number;
  subtitle?: string;
  icon?: React.ReactNode;
  money?: string;
}
export default function StatCard({ title, value, subtitle, icon, money }: Props) {
  return (
    <div className="card">
      <div className="flex items-center justify-between">
        <div className="text-sm text-gray-500">{title}</div>
        <button className="text-xs text-brand-red">View Report</button>
      </div>
      <div className="mt-2 flex items-end gap-2">
        <div className="text-3xl font-semibold">{value}</div>
        {money && <div className="text-xs text-gray-500">{money}</div>}
      </div>
      {subtitle && <div className="mt-1 text-xs text-emerald-600">{subtitle}</div>}
    </div>
  );
}
