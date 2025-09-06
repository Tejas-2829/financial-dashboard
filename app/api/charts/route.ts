import { NextResponse } from 'next/server';

export async function GET() {
  const clients = [
    { x: 3824, y: 60, z: 120, name: "Online" },
    { x: 541, y: 30, z: 200, name: "New" },
    { x: 60, y: 10, z: 80, name: "Active" },
    { x: 2, y: 5, z: 60, name: "Inactive" },
  ];

  const sipBusiness = [
    { month: "Mar", bar: 1.6, line: 2.2 },
    { month: "Apr", bar: 1.5, line: 1.2 },
    { month: "May", bar: 1.5, line: 1.5 },
    { month: "Jun", bar: 1.5, line: 1.5 },
  ];

  const monthlyMIS = [
    { month: "Jan", equity: 0.0, debt: 0.2, hybrid: 0.1 },
    { month: "Feb", equity: -0.1, debt: 0.15, hybrid: 0.12 },
    { month: "Mar", equity: 0.05, debt: 0.18, hybrid: 0.15 },
    { month: "Apr", equity: 0.2, debt: 0.1, hybrid: 0.25 },
    { month: "May", equity: 0.45, debt: 0.05, hybrid: 0.3 },
    { month: "Jun", equity: 0.3, debt: -0.05, hybrid: 0.22 },
  ];

  return NextResponse.json({ clients, sipBusiness, monthlyMIS });
}
