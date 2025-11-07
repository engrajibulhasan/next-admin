import { cookies } from 'next/headers';
import { NextRequest, NextResponse } from 'next/server';

export const POST = async (request: NextRequest) => {
  try {
    const cookieStore = await cookies();
    const accessToken = cookieStore.get('access_token');
    const refreshToken = cookieStore.get('refresh_token');

    return NextResponse.json({
      accessToken,
      refreshToken,
    });
  } catch (err: any) {
    return NextResponse.json({
      accessToken: null,
      refreshToken: null,
    });
  }
};
