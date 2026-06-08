import { StatusBar } from 'expo-status-bar';
// Hook para navegação entre telas
import { useNavigation } from '@react-navigation/native';
// Hooks de estado e ciclo de vida
import { useState } from 'react';
// Componentes básicos do React Native
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Alert } from 'react-native';
import api from '../../api/api';

export default function CategoriaScreenIncluir() {
  // Hook para controlar navegação (ex: voltar para tela anterior)
  const navigation = useNavigation();

  // CORRIGIDO: Iniciando com string vazia para evitar erro de .trim() em valor undefined
  const [nomeCategoria, setNomeCategoria] = useState('');
  // NOVO: Estado para armazenar a descrição da categoria
  const [descricaoCategoria, setDescricaoCategoria] = useState('');

  // Função responsável por salvar a nova categoria
  async function salvar() {
    try {
      // Validação: campo obrigatório e mínimo de 3 caracteres
      if (!nomeCategoria || nomeCategoria.trim().length < 3) {
        Alert.alert('Atenção', 'Informe corretamente o nome da categoria (mínimo 3 caracteres)');
        return;
      }

      // CORRIGIDO: Agora envia tanto o 'nome' quanto a 'descricao' para a API
      await api.post('/categorias', { 
        nome: nomeCategoria.trim(), 
        descricao: descricaoCategoria.trim() 
      });

      Alert.alert('Sucesso', 'Categoria adicionada com sucesso!');

      // Volta para a tela anterior após salvar
      navigation.goBack();
    } catch (error) {
      console.log(error);
      // Pega a mensagem amigável que colocamos no controller, se houver
      const msgErro = error?.response?.data?.message || 'Não foi possível salvar a categoria.';
      Alert.alert('Ocorreu um erro', msgErro);
    }
  }

  return (
    <View style={styles.container}>
      {/* Título da tela */}
      <Text style={styles.titulo}>Incluir Categoria</Text>

      {/* Barra de status do sistema */}
      <StatusBar style="auto" />

      {/* Input para digitar o nome da categoria */}
      <Text style={styles.label}>Nome da Categoria *</Text>
      <TextInput
        placeholder="Digite o nome da categoria"
        value={nomeCategoria}
        onChangeText={setNomeCategoria} // atualiza estado conforme digitação
        style={styles.input}
      />

      {/* NOVO: Input para digitar a descrição da categoria */}
      <Text style={styles.label}>Descrição (Opcional)</Text>
      <TextInput
        placeholder="Digite uma breve descrição"
        value={descricaoCategoria}
        onChangeText={setDescricaoCategoria}
        style={[styles.input, styles.textArea]}
        multiline={true} // Permite quebra de linha se o texto for longo
        numberOfLines={3}
      />

      {/* Área dos botões */}
      <View style={styles.actions}>

        {/* Botão cancelar: volta sem salvar */}
        <TouchableOpacity
          style={[styles.button, styles.cancelButton]}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.cancelButtonText}>Cancelar</Text>
        </TouchableOpacity>

        {/* Botão salvar: executa função salvar */}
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

// Estilos da tela
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 16, // Adicionado um recuo nas laterais da tela inteira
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
    height: 80, // Um pouco mais alto para a descrição
    textAlignVertical: 'top', // Garante que o texto comece no topo no Android
  },
  actions: {
    flexDirection: "row", // botões lado a lado
    justifyContent: "flex-end", // alinhados à direita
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
    backgroundColor: "#f1f5f9", // botão cinza claro moderno
  },
  cancelButtonText: {
    color: "#475569",
    fontWeight: "600"
  },
  saveButton: {
    backgroundColor: "#4CAF50", // botão de ação (salvar)
  },
});