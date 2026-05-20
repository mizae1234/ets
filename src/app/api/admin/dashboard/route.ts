import { NextResponse } from 'next/server';
import { dashboardStats } from '@/lib/mockData';

// TODO: Replace with PostgreSQL query
// GET /api/admin/dashboard
export async function GET() {
  // TODO: Aggregate data from database
  return NextResponse.json(dashboardStats);
}
