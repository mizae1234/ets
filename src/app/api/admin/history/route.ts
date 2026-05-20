import { NextResponse } from 'next/server';
import { historicalRecords } from '@/lib/mockData';

export async function GET() {
  return NextResponse.json(historicalRecords);
}
