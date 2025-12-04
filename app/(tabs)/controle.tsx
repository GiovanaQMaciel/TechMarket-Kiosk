import React, { useState } from "react";
import { SafeAreaView, StyleSheet, View, Text, TextInput, Button, ScrollView, Alert, Keyboard } from "react-native";
import { supabase } from "../../lib/supabase";
import { router } from 'expo-router';

export default function ProductManagementScreen() {

  const [productId, setProductId] = useState('');
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');

  const clearForm = () => {
    setProductId('');
    setTitle('');
    setPrice('');
    setDescription('');
    setImage('');
    Keyboard.dismiss();
  };

  const handleAddProduct = async () => {
    if (!title || !price || !description || !image) {
      Alert.alert('Atenção', 'Preencha todos os campos para adicionar um produto.');
      return;
    }

    const { error } = await supabase.from('products').insert([
      { title, price: parseFloat(price), description, category: 'app-add', image }
    ]);

    if (error) Alert.alert('Erro', error.message);
    else { Alert.alert('Sucesso', 'Produto adicionado!'); clearForm(); }
  };

  const handleUpdateProduct = async () => {
    if (!productId) {
      Alert.alert('Atenção', 'Insira o ID do produto para atualizar');
      return;
    }

    const updateObject: { title?: string, price?: number, description?: string, image?: string } = {};
    if (title) updateObject.title = title;
    if (price) updateObject.price = parseFloat(price);
    if (description) updateObject.description = description;
    if (image) updateObject.image = image;

    if (Object.keys(updateObject).length === 0) {
      Alert.alert('Atenção', 'Preencha pelo menos um campo para atualizar');
      return;
    }

    const { error } = await supabase
      .from('products')
      .update(updateObject)
      .eq('id', productId);

    if (error) Alert.alert('Erro', error.message);
    else { Alert.alert('Sucesso', 'Produto atualizado!'); clearForm(); }
  };

  const handleDeleteProduct = async () => {
    if (!productId) {
      Alert.alert('Atenção', 'Insira o ID do produto para deletar');
      return;
    }

    const { error } = await supabase
      .from('products')
      .delete()
      .eq('id', productId);

    if (error) Alert.alert('Erro', error.message);
    else { Alert.alert('Sucesso', 'Produto deletado!'); clearForm(); }
  };

  function handleBack() {
    router.navigate("/");
  }

  return (
    <View style={styles.container}>
      <Button color={'#11e7ff'} title='Index' onPress={handleBack} />

      <ScrollView contentContainerStyle={styles.form} keyboardShouldPersistTaps="handled">

        <Text style={styles.header}>Gerenciar Produtos</Text>

        <TextInput
          style={styles.input}
          placeholder="ID do Produto (para UPDATE/Delete)"
          value={productId}
          onChangeText={setProductId}
          keyboardType="numeric"
        />

        <TextInput
          style={styles.input}
          placeholder="Título do Produto"
          value={title}
          onChangeText={setTitle}
        />

        <TextInput
          style={styles.input}
          placeholder="Preço"
          value={price}
          onChangeText={setPrice}
          keyboardType="numeric"
        />

        <TextInput
          style={[styles.input, { height: 100, textAlignVertical: 'top' }]}
          placeholder="Descrição"
          value={description}
          onChangeText={setDescription}
          multiline
        />

        <TextInput
          style={styles.input}
          placeholder="URL da imagem do produto"
          value={image}
          onChangeText={setImage}
          keyboardType="url"
          autoCapitalize="none"
        />

     <View style={{ margin: 20, flexDirection: 'column', gap: 20}}>

        <Button title="Adicionar Produto (INSERT)" onPress={handleAddProduct} color="#1effa9ff" />

        <Button title="Atualizar Produto (UPDATE)" onPress={handleUpdateProduct} color="#0095ffff" />

        <Button title="Deletar Produto (DELETE)" onPress={handleDeleteProduct} color="#dc1b14ff" />

        <Button title="Limpar Formulário" onPress={clearForm} color="gray" />
        </View>

      </ScrollView>

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', paddingTop:60 },
  form: { padding: 20, flexGrow: 1 },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  input: {
    backgroundColor: '#fff',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 5,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#ddd'
  }
});
