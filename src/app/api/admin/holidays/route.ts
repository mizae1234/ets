import { NextResponse } from 'next/server';
import { holidays } from '@/lib/mockData';

export async function GET() {
  return NextResponse.json(holidays);
}
