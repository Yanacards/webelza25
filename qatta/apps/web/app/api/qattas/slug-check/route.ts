import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const body = (await req.json()) as { slug?: string };
  if (!body.slug) {
    return NextResponse.json({ success: false, code: 'VALIDATION_ERROR', message: 'Slug is required' }, { status: 400 });
  }
  const taken = ['noura-baby', 'sara-grad'].includes(body.slug);
  return NextResponse.json({ success: true, data: { available: !taken } });
}
