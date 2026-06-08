import { StatusBar } from 'expo-status-bar';
import { useState, useEffect, useCallback } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, FlatList, Alert } from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';

import api from '../../api/api'; 

export default function ProdutoScreen() {
  const navigation = useNavigation();
  const [produtos, setProdutos] = useState([]);

  async function loadData() {
    try {
      const response = await api.get('/produtos');
      setProdutos(response.data); 
    } catch (error) {
      console.log(error);
      Alert.alert('Erro', 'Não foi possível carregar os produtos.');
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  async function handleDelete(id) {
    Alert.alert("Excluir", "Deseja deletar este produto?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Excluir",
        style: "destructive",
        onPress: async () => {
          try {
            await api.delete(`/produtos/${id}`); 
            setProdutos(prev => prev.filter(p => p.id !== id));
            Alert.alert("Sucesso", "Produto deletado!");
          } catch (error) {
            Alert.alert("Erro", "Não foi possível excluir o produto.");
          }
        }
      }
    ]);
  }

  function openEdit(produto) {
    // Agora chama a rota 'editarProduto' cadastrada no seu App.js
    navigation.navigate('editarProduto', { produto });
  }

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      
      {/* Cabeçalho limpo sem o botão de Incluir */}
      <View style={styles.header}>
        <Text style={styles.titleScreen}>Gestão de produtos</Text>
      </View>

      <FlatList
        data={produtos}
        keyExtractor={(item) => String(item.id)} 
        contentContainerStyle={{ paddingBottom: 20 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.sideBar} />
            <View style={styles.cardInner}>
              <View style={styles.cardContent}>
                <Text style={styles.title}>ID: {item.id}</Text>
                <Text style={styles.title}>Produto: {item.nome}</Text>
                <Text style={styles.title}>Valor R$: {Number(item.valor).toFixed(2)}</Text>
                <Text style={styles.title}>Categoria ID: {item.idCategoria}</Text>
              </View>
              <View style={styles.actions}>
                <TouchableOpacity style={styles.iconButton} onPress={() => openEdit(item)}>
                  <Text style={styles.iconText}>✏️ Editar</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.iconButton} onPress={() => handleDelete(item.id)}>
                  <Text style={[styles.iconText, { color: '#ef4444' }]}>🗑️ Excluir</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  sideBar: { width: 6, backgroundColor: "#FF9800" },
  cardInner: { flex: 1, padding: 16 },
  header: { paddingHorizontal: 16, paddingTop: 50, pb: 10 },
  titleScreen: { fontSize: 18, fontWeight: "bold", color: "#1E293B" },
  card: { flexDirection: 'row', width: '95%', backgroundColor: "#ffffff", borderRadius: 12, marginTop: 12, marginHorizontal: 10, overflow: 'hidden', elevation: 4 },
  cardContent: { marginBottom: 12 },
  title: { fontSize: 14, fontWeight: "600", color: "#333", marginBottom: 4 },
  actions: { flexDirection: "row", justifyContent: "flex-end", gap: 15 },
  iconText: { fontWeight: 'bold', color: '#0284c7' }
});