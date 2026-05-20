import { NextResponse } from 'next/server';
import { users } from '@/lib/mockData';

export async function GET() {
  return NextResponse.json(users);
}
