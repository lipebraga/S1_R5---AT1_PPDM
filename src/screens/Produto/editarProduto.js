import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Alert } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';

// Importa a sua instância conectada com a API
import api from '../../api/api'; 

export default function EditarProduto() {
  const navigation = useNavigation();
  const route = useRoute();
  
  // Captura o produto clicado na listagem
  const { produto } = route.params;

  // Preenche os campos com os valores atuais do banco
  const [nome, setNome] = useState(produto.nome);
  const [valor, setValor] = useState(produto.valor ? produto.valor.toString() : '');
  const [idCategoria, setIdCategoria] = useState(produto.idCategoria ? produto.idCategoria.toString() : '');

  const handleSalvar = async () => {
    if (!nome.trim() || !valor.trim() || !idCategoria.trim()) {
      Alert.alert('Campos obrigatórios', 'Por favor, preencha todos os campos.');
      return;
    }

    try {
      const dadosAtualizados = {
        idCategoria: Number(idCategoria),
        nome: nome,
        valor: Number(valor)
      };

      // Envia os dados para a rota corrigida do backend: /produtos/ID
      await api.put(`/produtos/${produto.id}`, dadosAtualizados);

      Alert.alert('Sucesso', 'Produto atualizado com sucesso!', [
        { text: 'OK', onPress: () => navigation.goBack() }
      ]);
    } catch (error) {
      console.error(error);
      Alert.alert('Erro', 'Não foi possível salvar as alterações no servidor.');
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      <Text style={styles.titleScreen}>Editar Produto</Text>

      <View style={styles.form}>
        <Text style={styles.label}>Nome do Produto</Text>
        <TextInput style={styles.input} value={nome} onChangeText={setNome} />

        <Text style={styles.label}>Valor (R$)</Text>
        <TextInput style={styles.input} value={valor} onChangeText={setValor} keyboardType="numeric" />

        <Text style={styles.label}>ID da Categoria</Text>
        <TextInput style={styles.input} value={idCategoria} onChangeText={setIdCategoria} keyboardType="numeric" />

        <TouchableOpacity style={styles.saveButton} onPress={handleSalvar}>
          <Text style={styles.saveButtonText}>Salvar Alterações</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.cancelButton} onPress={() => navigation.goBack()}>
          <Text style={styles.cancelButtonText}>Cancelar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', paddingHorizontal: 20, paddingTop: 50 },
  titleScreen: { fontSize: 22, fontWeight: 'bold', color: '#1E293B', marginBottom: 25, textAlign: 'center' },
  form: { width: '100%' },
  label: { fontSize: 14, fontWeight: '600', color: '#475569', marginBottom: 5, marginTop: 12 },
  input: { borderWidth: 1, borderColor: '#CBD5E1', borderRadius: 8, padding: 12, fontSize: 16, backgroundColor: '#F8FAFC' },
  saveButton: { backgroundColor: '#FF9800', padding: 15, borderRadius: 8, alignItems: 'center', marginTop: 35 },
  saveButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  cancelButton: { padding: 15, alignItems: 'center', marginTop: 10 },
  cancelButtonText: { color: '#64748B', fontSize: 16 }
});