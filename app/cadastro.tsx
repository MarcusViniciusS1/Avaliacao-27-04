import React from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAddProduct } from '../app/hooks/useAddProduct';


const productSchema = z.object({
  title: z.string().min(1, 'O nome do produto é obrigatório'),
  price: z.coerce.number({ message: 'Deve ser um número' }).positive('O preço deve ser maior que zero'),
});

type ProductFormData = z.infer<typeof productSchema>;

export default function CadastroProduto() {
  const { addProduct, loading } = useAddProduct();
  
  const { control, handleSubmit, formState: { errors }, reset } = useForm<ProductFormData>({
    resolver: zodResolver(productSchema) as any,
    defaultValues: { title: '', price: undefined as any }
  });

  const onSubmit = async (data: ProductFormData) => {
    try {
      const result = await addProduct(data);
      Alert.alert('Sucesso!', `Produto criado com ID: ${result.id}`);
      reset(); 
    } catch (e) {
      Alert.alert('Erro', 'Não foi possível cadastrar o produto.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cadastrar Produto</Text>

      <Text>Nome do Produto</Text>
      <Controller
        control={control}
        name="title"
        render={({ field: { onChange, value } }) => (
          <TextInput style={styles.input} onChangeText={onChange} value={value} />
        )}
      />
      {errors.title && <Text style={styles.error}>{errors.title.message}</Text>}

      <Text style={{ marginTop: 10 }}>Preço</Text>
      <Controller
        control={control}
        name="price"
        render={({ field: { onChange, value } }) => (
          <TextInput 
            style={styles.input} 
            onChangeText={onChange} 
            value={value ? String(value) : ''} 
            keyboardType="numeric" 
          />
        )}
      />
      {errors.price && <Text style={styles.error}>{errors.price.message}</Text>}

      <View style={{ marginTop: 20 }}>
        <Button title={loading ? "Salvando..." : "Salvar Produto"} onPress={handleSubmit(onSubmit)} disabled={loading} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f5f5f5' },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 15 },
  input: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#ddd', padding: 10, borderRadius: 5, marginTop: 5 },
  error: { color: 'red', fontSize: 12, marginTop: 2 }
});