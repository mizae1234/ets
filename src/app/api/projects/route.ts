import { NextResponse } from 'next/server';
import { projects } from '@/lib/mockData';

// TODO: Replace with PostgreSQL query
// GET /api/projects
export async function GET() {
  // TODO: Query database for active projects
  return NextResponse.json(projects);
}
