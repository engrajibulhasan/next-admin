export interface LoginApiRouteType {
  [key: string]: any;
  data: {
    type: 'ERROR' | 'SUCCESS';
    body: any;
    status: number;
    message: string;
  };
}

export interface GenerateAccessTokenType extends LoginApiRouteType {}

export interface GetTokenApiResponseType {
  [key: string]: any;
  data: {
    accessToken: { [key: string]: any; value: string };
    refreshToken: { [key: string]: any; value: string };
  };
}

export interface BaseSuccessApiResType {
  page: number;
  size: number;
  total: number;
}
