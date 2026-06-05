export const isAuthenticated = (): boolean => {
  const token = localStorage.getItem('token');
  const expiry = localStorage.getItem('tokenExpiry');

  if (!token || !expiry) {
    return false;
  }

  if (Date.now() > Number(expiry)) {
    localStorage.removeItem('token');
    localStorage.removeItem('tokenExpiry');
    return false;
  }

  return true;
};