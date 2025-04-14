import axios from 'axios';

const awsAxios = axios.create({
  baseURL: 'https://bvrjroym3a.execute-api.eu-north-1.amazonaws.com/dev',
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
  // Example: Retrieve token from localStorage or a secure storage
  return localStorage.getItem('jwtToken');
}

export default awsAxios;