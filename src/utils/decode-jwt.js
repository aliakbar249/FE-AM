import { jwtDecode } from 'jwt-decode';
// Helper function to decode the JWT token
export const decodeToken = (token) => {
  try {
    return jwtDecode(token);
  } catch (error) {
    return null;
  }
};
