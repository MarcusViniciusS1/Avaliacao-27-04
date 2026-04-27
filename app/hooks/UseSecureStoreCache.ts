import * as SecureStore from 'expo-secure-store';

export const useAppCache = () => {
  const saveItem = async (key: string, value: string) => {
    try {
      await SecureStore.setItemAsync(key, value);
    } catch (error) {
      console.error('Erro ao salvar no SecureStore', error);
    }
  };

  const getItem = async (key: string) => {
    try {
      return await SecureStore.getItemAsync(key);
    } catch (error) {
      console.error('Erro ao ler do SecureStore', error);
      return null;
    }
  };

  const removeItem = async (key: string) => {
    try {
      await SecureStore.deleteItemAsync(key);
    } catch (error) {
      console.error('Erro ao remover do SecureStore', error);
    }
  };

  return { saveItem, getItem, removeItem };
};