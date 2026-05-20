import { NextRequest, NextResponse } from 'next/server';
import { may2026Weeks } from '@/lib/mockData';

// TODO: Replace with PostgreSQL query
// GET /api/timesheet?userId=u1&month=2026-05
export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const userId = searchParams.get('userId');
  const month = searchParams.get('month');

  // TODO: Query database for user's timesheet data
  // For now, return mock data for May 2026
  return NextResponse.json({
    userId: userId || 'u1',
    month: month || '2026-05',
    weeks: may2026Weeks,
  });
}
