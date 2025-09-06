'use client';

import { ResponsiveContainer, ScatterChart, Scatter, XAxis, YAxis, ZAxis, Tooltip, CartesianGrid } from 'recharts';

type Props = { data: { x: number; y: number; z: number; name: string; }[] };

export default function ChartClients({ data }: Props) {
  return (
    <div className="card">
      <div className="flex items-center justify-between mb-2">
        <div className="font-semibold">CLIENTS</div>
        <button className="text-xs text-brand-red">Download Report</button>
      </div>
      <div style={{ width: '100%', height: 280 }}>
        <ResponsiveContainer>
          <ScatterChart>
            <CartesianGrid />
            <XAxis dataKey="x" name="Active" />
            <YAxis dataKey="y" name="New" />
            <ZAxis dataKey="z" range={[60, 400]} />
            <Tooltip cursor={{ strokeDasharray: '3 3' }} />
            <Scatter data={data} />
          </ScatterChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-3 flex gap-4 text-xs">
        <span className="badge bg-green-100 text-green-700">Online</span>
        <span className="badge bg-red-100 text-red-600">New</span>
        <span className="badge bg-amber-100 text-amber-700">Active</span>
        <span className="badge bg-gray-100 text-gray-600">Inactive</span>
      </div>
    </div>
  );
}
