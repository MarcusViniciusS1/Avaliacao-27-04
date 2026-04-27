import { useState } from 'react';
import axios from 'axios';

export const useAddProduct = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const addProduct = async (data: { title: string; price: number }) => {
    try {
      setLoading(true);
      setError(null);

      const response = await axios.post('https://dummyjson.com/products/add', data);
      return response.data;
    } catch (err) {
      setError('Erro ao salvar o produto.');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { addProduct, loading, error };
};