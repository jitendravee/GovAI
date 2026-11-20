import { NextRequest, NextResponse } from 'next/server';
import { rankSchemesForProfile } from '@/lib/gov-data';
import { UserProfile } from '@/types';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const userProfile = (body?.userProfile || {}) as UserProfile;

    // Score and rank verified flagship schemes against the citizen's profile
    const rankedSchemes = rankSchemesForProfile(userProfile);

    return NextResponse.json({
      schemes: rankedSchemes,
      profileMatched: Boolean(
        userProfile.occupation || userProfile.state || userProfile.income || userProfile.category
      ),
    });
  } catch (err) {
    console.error('Schemes API error:', err);
    return NextResponse.json(
      { schemes: rankSchemesForProfile(undefined) },
      { status: 200 }
    );
  }
}