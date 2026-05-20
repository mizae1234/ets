import { NextRequest, NextResponse } from 'next/server';

// TODO: Replace with PostgreSQL insert
// POST /api/timesheet/edit-request
export async function POST(request: NextRequest) {
  const body = await request.json();

  // TODO: Save edit request to database and notify line manager
  // body: { userId, weekStart, reason }
  console.log('Edit request:', body);

  return NextResponse.json({
    success: true,
    requestId: `req-${Date.now()}`,
  });
}
