//app/(tabs)/index.tsx

import React, {useCallback, useState } from 'react';
import { Button, StyleSheet, View, Text, FlatList, ActivityIndicator, Image } from "react-native";

import {router, useFocusEffect } from 'expo-router';

import { supabase } from '../../lib/supabase'

import { Product } from '../../types/Product';


export default function ProductListScreen() {

  //Estado para armazenar a lista de produtos vinda do banco de dados
  const [products, setProducts] = useState<Product[]>([]);

  //Estado para controlar a exibição do indicador de carregamento (spinner).
  const [loading, setLoading] = useState(true);

  //Estado para armazenar e exibir mensagens de erro, caso ocorram.
  const [error, setError] = useState<string | null>(null);


  //Função assíncrona para buscar os produtos no Suprabase.
  const fetchProducts = async () => {
    setLoading(true);
    try {
      //Aqui acontece a "mágica": Chamamos o Supabase.
      const { data, error: dbError } = await supabase
        .from('products')
        .select('*')
        .order('id', { ascending:true});

      //Se o Suprabase retornar um erro, nós lançamos para ser capiturado pelo bloco 'catch'.
      if (dbError) throw dbError;

      //Se a busca for bem-sucedida, atualizar o estado 'products' com os dados recebidos
      setProducts(data || []);

      //Limpara erros anteriores
      setError(null);
      }catch (err: any){
        //se qualquer erro ocorrer no bloco try, ele é capiturado aqui
        setError('Ocorreu um erro ao buscar os prudutos');
        console.error(err.message)
      }finally {
        setLoading(false);
      }
  };


  useFocusEffect(
    useCallback(() => {
      fetchProducts();
    }, [])
  );

  //Renderização condicional
  if(loading){
    return <View style={styles.center}><ActivityIndicator size="large" color="#007aff"/> </View>
  }

  if(error) {
    return <View style={styles.center}><Text style={styles.errorText}>{error}</Text></View>
  }
  function handleHome(){
    router.navigate("/");
  }

  return(
    <View style={styles.container}>
      <View style={{margin:20, flexDirection:'row', justifyContent:'space-around'}}>
        <Button
          title='Voltar a Tela Inicial'
          color={'#11e7ff'}
          onPress={handleHome}
          />
      </View>
      <FlatList
      data={products}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => (
        <View style={styles.productContainer}>
        {}
        <Image source={{uri: item.image}} style={styles.productImage} />
        <View style={styles.infoContainer}>
        {}
        <Text style={styles.productTitle} numberOfLines={2}>{item.title}</Text>
        <Text>{item.description}</Text>
        <Text style={styles.productPrice}>R$ {item.price.toFixed(2)}</Text>
        </View>
    </View>
      )}
  />
  </View>
  );
};

const styles = StyleSheet.create({
  container:{
    flex:1,
    backgroundColor:'#f8f8f8',
    paddingTop:40,
    paddingBottom:10
  },

  center:{
    flex:1,
    justifyContent:'center',
    alignItems:'center'
  },

  errorText:{
    color:'red',
    fontSize:16
  },

  productContainer:{
    flexDirection:'row',
    padding:10,
    marginVertical:8,
    marginHorizontal: 16,
    backgroundColor: '#ffffff',
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
    elevation: 3,
    },

  productImage: {
    width: 100,
    height: 100,
    resizeMode: 'contain',
    marginRight: 10
  },

  infoContainer: {
    flex: 1,
    justifyContent: 'center'
  },

  productTitle: {
    fontSize: 16,
    fontWeight: 'bold'
  },

  productPrice: {
    fontSize: 18,
    color: '#2e8b57',
    marginTop: 8
  }

  });