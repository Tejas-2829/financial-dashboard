import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const range = searchParams.get('range') || '3D';
  const map: any = {
    "3D": { value: "1.39", mom: "+0.0% MoM" },
    "7D": { value: "1.45", mom: "+1.2% MoM" },
    "10D": { value: "1.30", mom: "-0.5% MoM" },
    "30D": { value: "1.60", mom: "+2.8% MoM" },
  }
  return NextResponse.json(map[range] || map["3D"]);
}
