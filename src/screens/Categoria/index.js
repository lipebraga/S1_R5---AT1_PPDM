import { StatusBar } from 'expo-status-bar';
import { useState, useEffect, useCallback } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, FlatList, Alert } from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';

import api from '../../api/api';

export default function CategoriaScreen() {
  const navigation = useNavigation();
  const [categorias, setCategorias] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  async function loadData() {
    try {
      const response = await api.get('/categorias'); 
      setCategorias(response.data); 
    } catch (error) {
      console.log("Erro ao carregar categorias:", error);
      Alert.alert('Ocorreu um erro', error.message);
    }
  }

  async function deletarCategoria(idOrigem) {
    const id = Number(idOrigem);

    Alert.alert('Confirmação', 'Deseja realmente excluir esta categoria?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: async () => {
          try {
            if (idOrigem === undefined || idOrigem === null || idOrigem === '') {
              Alert.alert('Atenção', 'ID da categoria não foi encontrado.');
              return;
            }

            // Deleta chamando a rota certa do backend
            await api.delete(`/categorias/${id}`);

            // Remove da tela na hora
            setCategorias(prev => prev.filter(c => Number(c.id || c.Id) !== id));

            Alert.alert('Sucesso', 'Categoria excluída com sucesso!');

          } catch (error) {
            console.log("Erro ao deletar categoria:", error);
            const backendErro = error?.response?.data?.message || error?.response?.data?.errorMessage || "";
            
            if (backendErro.toLowerCase().includes('foreign key') || error?.message?.toLowerCase().includes('foreign key')) {
              Alert.alert(
                "Exclusão bloqueada",
                "Essa categoria possui produtos vinculados a ela no banco de dados."
              );
            } else {
              Alert.alert("Erro", backendErro || "Não foi possível excluir a categoria.");
            }
          }
        }
      }
    ]);
  }

  async function editarCategoria(item) {
    try {
      if (!item) {
        Alert.alert('Atenção', 'Selecione uma categoria para editar');
        return;
      }
      navigation.navigate('CategoriaScreenEditar', item);
    } catch (error) {
      console.log(error);
      Alert.alert("Erro", "Não foi possível abrir a edição.");
    }
  }

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />

      <View style={styles.header}>
        <Text style={styles.titleScreen}>Gestão de categorias</Text>
        <TouchableOpacity style={styles.addButton} onPress={() => navigation.navigate('CategoriaScreenIncluir')}>
          <Text style={styles.addButtonText}>+</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={categorias}
        keyExtractor={(item) => String(item.id !== undefined ? item.id : item.Id)} 
        contentContainerStyle={{ paddingBottom: 20 }}
        renderItem={({ item }) => {
          const currentId = item.id !== undefined ? item.id : item.Id;

          return (
            <View style={styles.card}>
              <View style={styles.sideBar} />
              <View style={styles.conteudo}>
                <View style={styles.cardInner}>
                  <View style={styles.cardContent}>
                    <Text style={styles.title}>ID: {currentId}</Text>
                    <Text style={styles.title}>Categoria: {item.nome}</Text>
                    {item.descricao ? <Text style={styles.subtitle}>Descrição: {item.descricao}</Text> : null}
                  </View>
                </View>

                <View style={styles.actions}>
                  <TouchableOpacity
                    style={[styles.iconButton, { backgroundColor: "#E3F2FD" }]}
                    onPress={() => editarCategoria(item)}
                  >
                    <Text style={styles.iconText}>✏️ Editar</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[styles.iconButton, { backgroundColor: "#FFEBEE" }]}
                    onPress={() => deletarCategoria(currentId)}
                  >
                    <Text style={styles.iconText}>🗑️ Excluir</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  sideBar: { width: 6, backgroundColor: "#FF9800" },
  conteudo: { flex: 1, padding: 5, flexDirection: 'column' },
  cardInner: { flex: 1, padding: 16 },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: 16, paddingTop: 40 },
  titleScreen: { fontSize: 18, fontWeight: "bold", color: "#1E293B" },
  addButton: { backgroundColor: "#4CAF50", paddingVertical: 6, paddingHorizontal: 15, borderRadius: 25 },
  addButtonText: { color: "#fff", fontWeight: "800", fontSize: 20 },
  card: { flexDirection: 'row', width: '95%', backgroundColor: "#ffffff", borderRadius: 6, marginTop: 12, marginHorizontal: 10, overflow: 'hidden', elevation: 2 },
  cardContent: { gap: 4 },
  title: { fontSize: 14, fontWeight: "600", color: "#333" },
  subtitle: { fontSize: 12, color: "#666" },
  actions: { flexDirection: "row" },
  iconButton: { flex: 1, paddingVertical: 12, justifyContent: "center", alignItems: "center", marginEnd: 5, borderRadius: 4 },
  iconText: { fontWeight: "600" }
});