'use client';

import { useState, useEffect } from 'react';

const menus = [
  "CRM","Utilities","Insurance","Assets","Mutual","Research",
  "Transact Online","Goal GPS","Financial Planning","Wealth Report","Other"
];

export default function Navbar() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    if (dark) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [dark]);

  return (
    <header className="bg-white dark:bg-neutral-900 border-b border-gray-200 dark:border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 py-2 flex items-center gap-3">
        <div className="font-bold text-lg text-brand-red">WealthElite</div>
        <input className="flex-1 bg-gray-100 dark:bg-neutral-800 rounded-md px-3 py-2 text-sm outline-none"
               placeholder="ex: Live portfolio" />
        <div className="flex items-center gap-2">
          <button className="btn btn-ghost text-sm" onClick={() => setDark(d => !d)}>
            {dark ? "Light" : "Dark"}
          </button>
          <button className="btn btn-primary text-sm">Logout</button>
        </div>
      </div>
      <nav className="bg-brand-red text-white">
        <div className="max-w-7xl mx-auto px-4 py-2 flex flex-wrap gap-4 text-sm">
          {menus.map(m => (
            <button key={m} className="hover:underline">{m}</button>
          ))}
        </div>
      </nav>
    </header>
  );
}
