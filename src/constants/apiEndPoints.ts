export const BASE_URL = process.env.BASE_URL;
export const PUBLIC_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export const apiEndPoints = {
  apiRoute: {
    auth: {
      login: { path: `/api/auth/login`, method: 'POST' as const },
      getToken: { path: `/api/auth/get-token`, method: 'POST' as const },
      regenerateAccessToken: { path: `/api/auth/generate-access-token`, method: 'POST' as const },
    },
  },
  public: {
    auth: {
      login: { path: `/system-user/login`, method: 'POST' as const },
      signUp: { path: `/auth/sign-up`, method: 'POST' as const },
      generateAccessToken: { path: `/system-user/refresh`, method: 'POST' as const },
      tag: 'auth',
    },
  },
  private: {
    categories: {
      fetchAll: { path: `/categories`, method: 'GET' as const },
      fetchById: {
        path: (id: number | string) => {
          return `/categories/${id}`;
        },
        method: 'GET' as const,
      },
      create: { path: `/categories`, method: 'POST' as const },
      update: {
        path: (id: number | string) => {
          return `/categories/${id}`;
        },
        method: 'PUT' as const,
      },
      delete: {
        path: (id: number | string) => {
          return `/categories/${id}`;
        },
        method: 'DELETE' as const,
      },
      tag: 'Categories',
    },
    subCategories: {
      fetchAll: { path: `/sub-categories`, method: 'GET' as const },
      fetchById: {
        path: (id: number | string) => {
          return `/sub-categories/${id}`;
        },
        method: 'GET' as const,
      },
      create: { path: `/sub-categories`, method: 'POST' as const },
      update: {
        path: (id: number | string) => {
          return `/sub-categories/${id}`;
        },
        method: 'PUT' as const,
      },
      delete: {
        path: (id: number | string) => {
          return `/sub-categories/${id}`;
        },
        method: 'DELETE' as const,
      },
      tag: 'SubCategories',
    },
    products: {
      fetchAll: { path: `/products`, method: 'GET' as const },
      fetchById: {
        path: (id: number | string) => {
          return `/categories/${id}`;
        },
        method: 'GET' as const,
      },
      create: { path: `/products`, method: 'POST' as const },
      update: {
        path: (id: number | string) => {
          return `/categories/${id}`;
        },
        method: 'PUT' as const,
      },
      delete: {
        path: (id: number | string) => {
          return `/categories/${id}`;
        },
        method: 'DELETE' as const,
      },
      tag: 'Products',
    },
  },
};
