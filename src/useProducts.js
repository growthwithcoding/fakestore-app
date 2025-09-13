import { useQuery } from '@tanstack/react-query';
import { getProducts, getProduct } from './services/api.js';

export const useProducts = () =>
  useQuery({
    queryKey: ['products'],
    queryFn: () => getProducts().then(r => r.data)
  });

export const useProduct = (id) =>
  useQuery({
    queryKey: ['product', id],
    queryFn: () => getProduct(id).then(r => r.data),
    enabled: !!id
  });
