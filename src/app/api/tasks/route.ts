import { NextResponse } from 'next/server';
import { tasks } from '@/lib/mockData';

// TODO: Replace with PostgreSQL query
// GET /api/tasks
export async function GET() {
  // TODO: Query database for all tasks
  return NextResponse.json(tasks);
}
