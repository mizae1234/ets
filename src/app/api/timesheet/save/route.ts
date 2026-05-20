import { NextRequest, NextResponse } from 'next/server';

// TODO: Replace with PostgreSQL insert/update
// POST /api/timesheet/save
export async function POST(request: NextRequest) {
  const body = await request.json();

  // TODO: Validate and save to database
  // body: { userId, weekStart, entries: [{projectId, taskId, day, hours}] }
  console.log('Saving timesheet:', body);

  return NextResponse.json({ success: true });
}
