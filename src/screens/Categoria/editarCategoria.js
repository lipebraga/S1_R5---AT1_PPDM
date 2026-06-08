import { StatusBar } from 'expo-status-bar';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Alert } from 'react-native';
import api from '../../api/api';

export default function CategoriaScreenEditar() {
  const route = useRoute();
  const navigation = useNavigation();

  // CORRIGIDO: Estados iniciando vazios para evitar falhas de renderização
  const [idCategoria, setIdCategoria] = useState('');
  const [nomeCategoria, setNomeCategoria] = useState('');
  // NOVO: Estado para a descrição da categoria
  const [descricaoCategoria, setDescricaoCategoria] = useState('');
  
  useEffect(() => {    
    if (route.params) {
      setIdCategoria(route.params.id);
      setNomeCategoria(route.params.nome || '');
      // NOVO: Captura a descrição vinda da listagem (caso exista)
      setDescricaoCategoria(route.params.descricao || '');
    }
  }, [route.params]);

  async function salvar() {
    if (!nomeCategoria || nomeCategoria.trim().length < 3) {
      Alert.alert('Atenção', 'Informe corretamente o nome da categoria (mínimo 3 caracteres)');
      return;
    }

    if (!idCategoria || idCategoria <= 0) {
      Alert.alert('Atenção', 'Verifique o ID da categoria');
      return;
    }

    try {
      // CORRIGIDO: Enviando nome e descricao no corpo da requisição PUT
      await api.put(`/categorias/${idCategoria}`, { 
        nome: nomeCategoria.trim(),
        descricao: descricaoCategoria.trim()
      });

      Alert.alert('Sucesso', 'Categoria atualizada com sucesso!');
      navigation.goBack();
    } catch (error) {
      console.log(error);
      const msgErro = error?.response?.data?.message || 'Não foi possível atualizar a categoria.';
      Alert.alert('Erro', msgErro);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Editar Categoria</Text>

      <StatusBar style="auto" />

      {/* CORRIGIDO: ID agora é apenas visual (Text), impedindo o usuário de alterar o código do registro */}
      <View style={styles.idContainer}>
        <Text style={styles.idText}>Código da Categoria: {idCategoria}</Text>
      </View>

      {/* Input de Nome */}
      <Text style={styles.label}>Nome da Categoria *</Text>
      <TextInput
        placeholder="Digite o nome da categoria"
        value={nomeCategoria}
        onChangeText={setNomeCategoria}
        style={styles.input}
      />

      {/* NOVO: Input de Descrição */}
      <Text style={styles.label}>Descrição (Opcional)</Text>
      <TextInput
        placeholder="Digite uma breve descrição"
        value={descricaoCategoria}
        onChangeText={setDescricaoCategoria}
        style={[styles.input, styles.textArea]}
        multiline={true}
        numberOfLines={3}
      />

      <View style={styles.actions}>
        <TouchableOpacity
          style={[styles.button, styles.cancelButton]}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.cancelButtonText}>Cancelar</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.saveButton]}
          onPress={salvar}
        >
          <Text style={{ color: "#fff", fontWeight: "600" }}>Salvar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 16,
  },
  titulo: {
    marginTop: 40,
    marginBottom: 25,
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1E293B',
    textAlign: 'center',
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#475569',
    marginBottom: 6,
    alignSelf: 'flex-start',
  },
  idContainer: {
    width: '100%',
    backgroundColor: '#f8fafc',
    padding: 12,
    borderRadius: 10,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  idText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#64748b',
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    padding: 12,
    marginBottom: 16,
    width: '100%',
    fontSize: 15,
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  actions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginTop: 10,
    width: '100%'
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginLeft: 12,
    minWidth: 100,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: "#f1f5f9",
  },
  cancelButtonText: {
    color: "#475569",
    fontWeight: "600"
  },
  saveButton: {
    backgroundColor: "#4CAF50",
  },
});