import { fetchAuthSession } from 'aws-amplify/auth';
import axios from 'axios';

export const baseURL = 'https://bvrjroym3a.execute-api.eu-north-1.amazonaws.com/dev';

const awsAxios = axios.create({
  baseURL: baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add a request interceptor to include the JWT token
awsAxios.interceptors.request.use(
  async (config) => {
    const token = await getJwtToken(); // Replace with your logic to retrieve the JWT token
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Replace this function with your actual logic to retrieve the JWT token
async function getJwtToken(): Promise<string | null> {
  const fetchSession = await fetchAuthSession();
  // Example: Retrieve token from localStorage or a secure storage
  return fetchSession.tokens?.accessToken?.toString() || null;
}

export default awsAxios;