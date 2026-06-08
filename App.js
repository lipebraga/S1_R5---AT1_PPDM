import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from './src/screens/Home';

// Categorias
import CategoriaScreen from './src/screens/Categoria/index.js';
import CategoriaScreenIncluir from './src/screens/Categoria/incluirCategoria';
import CategoriaScreenEditar from './src/screens/Categoria/editarCategoria';

// Produtos - APENAS O INDEX E O EDITAR
import ProdutoScreen from './src/screens/Produto'; 
import EditarProdutoScreen from './src/screens/Produto/editarProduto'; 

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        {/* Home */}
        <Stack.Screen name='HomeScreen' component={HomeScreen} options={{ headerShown: false }} />
        
        {/* Categorias */}
        <Stack.Screen name='CategoriaScreen' component={CategoriaScreen} options={{ title: 'Manutenção de categorias'}}/>
        <Stack.Screen name='CategoriaScreenIncluir' component={CategoriaScreenIncluir} options={{ title: 'Inclusão de categorias'}}/>
        <Stack.Screen name='CategoriaScreenEditar' component={CategoriaScreenEditar} options={{ title: 'Edição de categorias'}}/>
        
        {/* Produtos */}
        <Stack.Screen name='ProdutoScreen' component={ProdutoScreen} options={{ title: 'Manutenção de produtos'}}/>
        
        {/* Rota de Edição (Chama o arquivo editarProduto.js) */}
        <Stack.Screen name='editarProduto' component={EditarProdutoScreen} options={{ title: 'Edição de produto'}}/>
      </Stack.Navigator>
    </NavigationContainer>
  );
}