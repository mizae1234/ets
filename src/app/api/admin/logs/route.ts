import { NextResponse } from 'next/server';
import { auditLogs } from '@/lib/mockData';

export async function GET() {
  return NextResponse.json(auditLogs);
}
