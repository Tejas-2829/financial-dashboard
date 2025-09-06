'use client';

import { useEffect, useState } from 'react';
import Navbar from "@/components/Navbar";
import StatCard from "@/components/StatCard";
import ChartClients from "@/components/ChartClients";
import ChartSIP from "@/components/ChartSIP";
import ChartMonthly from "@/components/ChartMonthly";
import FilterBar from "@/components/FilterBar";
import PDFButton from "@/components/PDFButton";

type AUM = { value: string; mom: string };
type SIP = { value: string; mom: string };
type Stats = { title: string; value: number; money: string }[];

export default function Page() {
  const [range, setRange] = useState("3D");
  const [aum, setAum] = useState<AUM>({ value: "0", mom: "+0% MoM" });
  const [sip, setSip] = useState<SIP>({ value: "0", mom: "+0% MoM" });
  const [stats, setStats] = useState<Stats>([]);
  const [clients, setClients] = useState<any[]>([]);
  const [sipChart, setSipChart] = useState<any[]>([]);
  const [monthly, setMonthly] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  async function fetchAll(r = range) {
    setLoading(true);
    const [aumRes, sipRes, statsRes, chartsRes] = await Promise.all([
      fetch(`/api/aum?range=${r}`).then(r=>r.json()),
      fetch(`/api/sip?range=${r}`).then(r=>r.json()),
      fetch(`/api/stats?range=${r}`).then(r=>r.json()),
      fetch(`/api/charts?range=${r}`).then(r=>r.json()),
    ]);
    setAum(aumRes);
    setSip(sipRes);
    setStats(statsRes);
    setClients(chartsRes.clients);
    setSipChart(chartsRes.sipBusiness);
    setMonthly(chartsRes.monthlyMIS);
    setLoading(false);
  }

  useEffect(() => { fetchAll(); }, []);

  useEffect(() => { fetchAll(range); }, [range]);

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-neutral-950">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 py-6 space-y-4" id="dashboard-root">
        <div className="flex items-center justify-between">
          <FilterBar selected={range} onSelect={setRange} />
          <PDFButton />
        </div>

        {/* Top cards */}
        <div className="grid md:grid-cols-2 gap-4">
          <StatCard title="Current AUM" value={aum.value + ' Cr'} subtitle={aum.mom} />
          <StatCard title="Current SIP" value={sip.value + ' Lakh'} subtitle={sip.mom} />
        </div>

        {/* Stat row */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {stats.map((s, i) => (
            <div key={i} className="card">
              <div className="text-sm text-gray-500">{s.title}</div>
              <div className="mt-2 text-2xl font-semibold">{s.value}</div>
              <div className="text-xs text-gray-500">{s.money}</div>
            </div>
          ))}
        </div>

        {/* Charts */}
        {loading ? (
          <div className="grid md:grid-cols-3 gap-4">
            {Array.from({length:3}).map((_,i)=>(
              <div key={i} className="card animate-pulse h-[340px]" />
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-4">
            <ChartClients data={clients} />
            <ChartSIP data={sipChart} />
            <ChartMonthly data={monthly} />
          </div>
        )}
      </main>
    </div>
  );
}
