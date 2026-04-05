let adminToken: string | null = null;

export const getToken = () => adminToken;
export const setToken = (token: string | null) => {
  adminToken = token;
};
