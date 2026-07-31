import { api } from '../../../shared/services/api';

export async function listProducts() {
  const response = await api.get('/produtos');

  return response.data;
}
