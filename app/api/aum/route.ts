import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const range = searchParams.get('range') || '3D';
  // Mocked values vary a bit with range
  const map: any = {
    "3D": { value: "12.19", mom: "+0.77% MoM" },
    "7D": { value: "12.25", mom: "+1.02% MoM" },
    "10D": { value: "12.10", mom: "-0.12% MoM" },
    "30D": { value: "12.50", mom: "+1.90% MoM" },
  }
  return NextResponse.json(map[range] || map["3D"]);
}
