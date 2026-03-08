import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const body = (await req.json()) as { url?: string };
  if (!body.url) {
    return NextResponse.json({ success: false, code: 'VALIDATION_ERROR', message: 'url is required' }, { status: 400 });
  }
  return NextResponse.json({
    success: true,
    data: {
      title: 'هدية تجريبية',
      titleAr: 'هدية تجريبية',
      price: 199,
      currency: 'SAR',
      imageUrl: 'https://res.cloudinary.com/demo/image/upload/sample.jpg',
      storeName: 'Mock Store',
      availability: 'in_stock',
    },
  });
}
