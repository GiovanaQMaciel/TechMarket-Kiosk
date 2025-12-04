//app/(tabs)/index.tsx

import React, { useState } from 'react';
import { Button, StyleSheet, View, Text, Modal, TextInput, TouchableOpacity } from "react-native";
import { router } from 'expo-router';

export default function ProductListScreen() {

  const [modalVisible, setModalVisible] = useState(false);
  const [password, setPassword] = useState("");

  function handleCliente() {
    router.navigate("/inicio");
  }

  function handleConfig() {
    setModalVisible(true);
  }

  function verifyPassword() {
    const correctPassword = "1234";

    if (password === correctPassword) {
      setModalVisible(false);
      router.push("/controle");
    } else {
      alert("Senha incorreta");
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.chamariz}>
        <Text style={styles.name}>TechMarket Solutions</Text>
      <Text style={styles.venha}>Bem vindo ao sistema da loja</Text>

      </View>
      
      <View style={{ margin: 20, flexDirection: 'column', justifyContent: 'space-around', gap:20 }}>
        <Button
          title='Entrar como Cliente'
          color={'#11e7ff'}
          onPress={handleCliente}
        />
        <Button
          title='Área Administrativa'
          color={'#11e7ff'}
          onPress={handleConfig}
        />
      </View>

      {/* Modal */}
      <Modal visible={modalVisible} transparent animationType="fade">
        <View style={styles.modalBackground}>
          <View style={styles.modalBox}>

            <Text style={styles.title}>Digite a senha</Text>

            <TextInput
              secureTextEntry
              placeholder="Senha"
              style={styles.input}
              value={password}
              onChangeText={setPassword}
            />

            <View style={styles.row}>
              <TouchableOpacity style={styles.btn} onPress={() => setModalVisible(false)}>
                <Text style={styles.btnText}>Cancelar</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.btn} onPress={verifyPassword}>
                <Text style={styles.btnText}>Entrar</Text>
              </TouchableOpacity>
            </View>

          </View>
        </View>
      </Modal>

    </View>
  );
}

// estilos iguais aos seus
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f8f8',
    paddingTop:70
  },

  name:{
    color:"#11e7ff",
    fontSize:30,
    fontFamily:"sans-serf",
    padding:10
  },

  venha:{
    color:"#11e7ff",
    fontSize:20,
    fontFamily:"sans-serf",
    padding:5
  },
  chamariz:{
    alignItems:"center",
    paddingBottom:100,
    paddingTop:30
  },

  modalBackground: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center"
  },

  modalBox: {
    width: "80%",
    padding: 20,
    backgroundColor: "#fff",
    borderRadius: 10
  },

  title: {
    fontSize: 18,
    marginBottom: 10,
    fontWeight: "bold"
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 5,
    marginBottom: 15
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between"
  },

  btn: {
    padding: 10,
    backgroundColor: "#11e7ff",
    borderRadius: 5,
    width: "45%",
    alignItems: "center"
  },

  btnText: {
    color: "#fff",
    fontWeight: "bold"
  }
});
