'use client';

import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';

type Props = { data: { month: string; equity: number; debt: number; hybrid: number }[] };

export default function ChartMonthly({ data }: Props) {
  return (
    <div className="card">
      <div className="flex items-center justify-between mb-2">
        <div className="font-semibold">MONTHLY MIS</div>
        <button className="text-xs text-brand-red">View Report</button>
      </div>
      <div style={{ width: '100%', height: 280 }}>
        <ResponsiveContainer>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="equity" />
            <Line type="monotone" dataKey="debt" />
            <Line type="monotone" dataKey="hybrid" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
