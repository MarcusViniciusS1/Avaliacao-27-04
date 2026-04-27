import * as SecureStore from 'expo-secure-store';

export function useSecureStore() {
  const salvar = async (key: string, value: string) => {
    try {
      await SecureStore.setItemAsync(key, value);
    } catch (error) {
      console.error('Erro ao salvar item:', error);
    }
  };

  const recuperar = async (key: string) => {
    try {
      return await SecureStore.getItemAsync(key);
    } catch (error) {
      console.error('Erro ao recuperar item:', error);
      return null;
    }
  };

  const remover = async (key: string) => {
    try {
      await SecureStore.deleteItemAsync(key);
    } catch (error) {
      console.error('Erro ao remover item:', error);
    }
  };

  return { salvar, recuperar, remover };
}