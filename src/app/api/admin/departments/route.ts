import { NextResponse } from 'next/server';
import { departments } from '@/lib/mockData';

export async function GET() {
  return NextResponse.json(departments);
}
