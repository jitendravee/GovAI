import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';

// In production, use a proper DB (Postgres, MongoDB, etc.)
// For now, we use a simple in-memory store keyed by userId
const profileStore = new Map<string, object>();

export async function GET() {
  const { userId } = auth();
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const profile = profileStore.get(userId) || null;
  return NextResponse.json({ profile });
}

export async function POST(req: NextRequest) {
  const { userId } = auth();
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const body = await req.json();
  profileStore.set(userId, { ...body, isCompleted: true });
  return NextResponse.json({ success: true });
}
