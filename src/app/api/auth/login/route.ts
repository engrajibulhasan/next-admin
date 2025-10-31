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

    if (response?.data && response?.data?.data?.access_token) {
      const res = new Response(
        JSON.stringify({
          type: 'SUCCESS',
          body: response.data.data || {},
          status: response.status || '',
          message: response.data.msg || '',
        }),
        {
          status: 200,
        }
      );

      let maxAge = 0;
      if (response.data.data.token_expires_at) {
        const now = new Date();
        const expiresDate = new Date(response.data.data.token_expires_at);
        maxAge = Math.floor((expiresDate.getTime() - now.getTime()) / 1000);
      } else {
        maxAge = 60 * 60 * 24 * 7;
      }

      res.headers.append(
        'Set-Cookie',
        cookie.serialize('access_token', `${response.data.data.access_token}`, {
          httpOnly: true,
          secure: false,
          maxAge,
          sameSite: 'lax',
          path: '/',
        })
      );

      res.headers.append(
        'Set-Cookie',
        cookie.serialize(
          'refresh_token',
          `${response.data.data.refresh_token}`,
          {
            httpOnly: true,
            secure: false,
            maxAge: 60 * 60 * 24 * 30,
            sameSite: 'lax',
            path: '/',
          }
        )
      );

      return res;
    } else {
      throw new Error('Token not found in response');
    }
  } catch (err: any) {
    return NextResponse.json({
      type: 'ERROR',
      body: err?.response?.data || {},
      status: err?.response?.status || '',
      message: err?.message || 'Network Error',
    });
  }
};
