export const BASE_URL = process.env.BASE_URL;
export const PUBLIC_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export const apiEndPoints = {
  apiRoute: {
    auth: {
      login: { path: `/api/auth/login`, method: 'POST' as const },
    },
  },
  public: {
    auth: {
      login: { path: `/system-user/login`, method: 'POST' as const },
      signUp: { path: `/auth/sign-up`, method: 'POST' as const },
      tag: 'auth',
    },
  },
  private: {
    categories: {
      fetchAll: { path: `/categories`, method: 'GET' as const },
      fetchById: { path: `/categories/:id`, method: 'GET' as const },
      create: { path: `/categories`, method: 'POST' as const },
      update: { path: `/categories/:id`, method: 'PUT' as const },
      delete: { path: `/categories/:id`, method: 'DELETE' as const },
      tag: 'Categories',
    },
    products: {
      fetchAll: { path: `/products`, method: 'GET' as const },
      fetchById: { path: `/products/:id`, method: 'GET' as const },
      create: { path: `/products`, method: 'POST' as const },
      update: { path: `/products/:id`, method: 'PUT' as const },
      delete: { path: `/products/:id`, method: 'DELETE' as const },
      tag: 'Products',
    },
  },
};
