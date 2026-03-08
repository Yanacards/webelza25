import { NextResponse } from 'next/server';

export async function POST(_: Request, { params }: { params: { provider: string } }) {
  return NextResponse.json({ success: true, data: { provider: params.provider, test: 'passed', amount: 1, currency: 'SAR' } });
}
