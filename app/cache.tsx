import { useEffect, useState } from "react";
import { Button, Text, TextInput, View, StyleSheet } from "react-native";
import { useSecureStore } from "./useSecureStore";

export default function Cache() {
    const [nome, setNome] = useState('');
    const { salvar, recuperar, remover } = useSecureStore()
    const salvarNoCache = async () => {
        await salvar('NOME', nome);
    }

    const carregarDoCache = async () => {
        const nomeSalvo = await recuperar('NOME');
        setNome(nomeSalvo ?? '');
    }


    const limparCache = async () => {
        if (remover) {
            await remover('NOME');
            setNome('');
        }
    }

    useEffect(() => {
        carregarDoCache()
    }, [])

    return (

        <View style={styles.container}>
            <Text style={styles.titulo}>Utilizando cache!</Text>
            
            <TextInput
                placeholder="Informe o nome"
                value={nome}
                onChangeText={setNome}
                style={styles.input}
            />
            
            <View style={styles.espacoBotao}>
                <Button title="Salvar" onPress={salvarNoCache} />
            </View>

  
            <View style={styles.espacoBotao}>
                <Button title="Limpar" color="red" onPress={limparCache} />
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center', 
        padding: 20, 
    },
    titulo: {
        fontSize: 18,
        textAlign: 'center',
        marginBottom: 15,
        fontWeight: 'bold'
    },
    input: {
        padding: 10,
        backgroundColor: 'lightgrey',
        borderRadius: 10,
        marginBottom: 20
    },
    espacoBotao: {
        marginBottom: 10 
    }
});