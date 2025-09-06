import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const data = [
    { title: "Purchases", value: 0, money: "0.00 INR" },
    { title: "Redemptions", value: 0, money: "0.00 INR" },
    { title: "Rej. Transactions", value: 0, money: "0.00 INR" },
    { title: "SIP Rejections", value: 0, money: "0.00 INR" },
    { title: "New SIP", value: 0, money: "0.00 INR" },
  ];
  return NextResponse.json(data);
}
