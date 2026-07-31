import axios from 'axios';

const baseURL =
  process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:8000/api';

export const api = axios.create({
  baseURL,
  headers: {
    Accept: 'application/json',
  },
});
