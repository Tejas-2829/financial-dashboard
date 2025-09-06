'use client';

import { ResponsiveContainer, ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';

type Props = { data: { month: string; bar: number; line: number; }[] };

export default function ChartSIP({ data }: Props) {
  return (
    <div className="card">
      <div className="flex items-center justify-between mb-2">
        <div className="font-semibold">SIP BUSINESS CHART</div>
        <button className="text-xs text-brand-red">View Report</button>
      </div>
      <div style={{ width: '100%', height: 280 }}>
        <ResponsiveContainer>
          <ComposedChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="bar" />
            <Line type="monotone" dataKey="line" />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
