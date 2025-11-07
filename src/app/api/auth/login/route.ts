import { axiosInstance } from '@/configs';
import { apiEndPoints, PUBLIC_BASE_URL } from '@/constants';
import cookie from 'cookie';
import { NextRequest, NextResponse } from 'next/server';

export const POST = async (request: NextRequest) => {
  try {
    const requestBody = await request.json();

    const options = {
      url: `${PUBLIC_BASE_URL}${apiEndPoints.public.auth.login.path}`,
      method: apiEndPoints.public.auth.login.method,
      data: requestBody,
    };

    const response = await axiosInstance(options);

    if (response?.data?.data?.access_token) {
      const res = new Response(
        JSON.stringify({
          type: 'SUCCESS',
          body: response.data || {},
        }),
        {
          status: response.status || 200,
        }
      );

      let accessTokenMaxAge = 0;
      let refreshTokenMaxAge = 0;

      if (response.data.data.access_token_expires_at) {
        const now = new Date();
        const expiresDate = new Date(response.data.data.access_token_expires_at);
        accessTokenMaxAge = Math.floor((expiresDate.getTime() - now.getTime()) / 1000);
      }

      if (response.data.data.refresh_token_expires_at) {
        const now = new Date();
        const expiresDate = new Date(response.data.data.refresh_token_expires_at);
        refreshTokenMaxAge = Math.floor((expiresDate.getTime() - now.getTime()) / 1000);
      }

      res.headers.append(
        'Set-Cookie',
        cookie.serialize('access_token', `${response.data.data.access_token}`, {
          httpOnly: true,
          secure: false,
          maxAge: accessTokenMaxAge,
          sameSite: 'lax',
          path: '/',
        })
      );

      res.headers.append(
        'Set-Cookie',
        cookie.serialize('refresh_token', `${response.data.data.refresh_token}`, {
          httpOnly: true,
          secure: false,
          maxAge: refreshTokenMaxAge,
          sameSite: 'lax',
          path: '/',
        })
      );

      return res;
    } else {
      const error: any = new Error('Token not found.');
      error.response = {
        status: 401,
        data: {
          message: 'Token not found.',
        },
      };
      throw error;
    }
  } catch (err: any) {
    return NextResponse.json(
      {
        type: 'ERROR',
        body: err?.response?.data || {},
      },
      {
        status: err?.response?.status || err?.status || 500,
      }
    );
  }
};
