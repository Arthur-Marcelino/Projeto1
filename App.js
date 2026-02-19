import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';

export function App() {
  return (
    <View style={styles.background}>
      <StatusBar style="light" />

      <View style={styles.phone}>
        <View style={styles.card}>

          <Ionicons
            name="person-circle-outline"
            size={90}
            color="#bdbdbd"
            style={{ marginBottom: 10 }}
          />

          <Text style={styles.label}>Email</Text>
          <TextInput
            style={styles.input}
            placeholder="Digite seu email"
          />

          <Text style={styles.label}>Senha</Text>
          <TextInput
            style={styles.input}
            placeholder="Digite sua senha"
            secureTextEntry
          />

          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Logar</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.buttonSecondary}>
            <Text style={styles.buttonText}>Cadastre-se</Text>
          </TouchableOpacity>

          <Text style={styles.forgot}>esqueceu a senha</Text>

        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },

  phone: {
    width: 280,
    height: 520,
    backgroundColor: '#fff',
    borderRadius: 40,
    padding: 20,
    justifyContent: 'center',
  },

  card: {
    alignItems: 'center',
  },

  label: {
    alignSelf: 'flex-start',
    marginLeft: 5,
    fontWeight: 'bold',
    marginTop: 10,
  },

  input: {
    width: '100%',
    height: 40,
    backgroundColor: '#eee',
    borderRadius: 5,
    paddingHorizontal: 10,
    marginBottom: 10,
  },

  button: {
    width: '100%',
    height: 45,
    backgroundColor: '#2ecc71',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },

  buttonSecondary: {
    width: '100%',
    height: 45,
    backgroundColor: '#58d68d',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },

  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },

  forgot: {
    marginTop: 15,
    fontWeight: 'bold',
  },
  cabeca:{
    fontSize: 45,
    backgroundColor: '#9d9898'
  }
});


export function dor() {
  return (
    <View style={styles.background}>
      <StatusBar style="light" />

      <View style={styles.phone}>
        <View style={styles.card}>

          
          <header style={styles.cabeca}>Cadastro
          </header>

           <Text style={styles.label}>Nome</Text>
          <TextInput
            style={styles.input}
            placeholder="Digite seu nome"
          />

          <Text style={styles.label}>Email</Text>
          <TextInput
            style={styles.input}
            placeholder="Digite seu email"
          />

          <Text style={styles.label}>Senha</Text>
          <TextInput
            style={styles.input}
            placeholder="Digite sua senha"
            secureTextEntry
          />

          <TouchableOpacity style={styles.buttonSecondary}>
            <Text style={styles.buttonText}>Cadastre-se</Text>
          </TouchableOpacity>

        </View>
      </View>
    </View>
  );
}


export function dor() {
  return (
    <View style={styles.background}>
      <StatusBar style="light" />

      <View style={styles.phone}>
        <View style={styles.card}>

          
          <header style={styles.cabeca}>Cadastro
          </header>

           <Text style={styles.label}>Nome</Text>
          <TextInput
            style={styles.input}
            placeholder="Digite seu nome"
          />

          <Text style={styles.label}>Email</Text>
          <TextInput
            style={styles.input}
            placeholder="Digite seu email"
          />

          <Text style={styles.label}>Senha</Text>
          <TextInput
            style={styles.input}
            placeholder="Digite sua senha"
            secureTextEntry
          />

          <TouchableOpacity style={styles.buttonSecondary}>
            <Text style={styles.buttonText}>Cadastre-se</Text>
          </TouchableOpacity>

        </View>
      </View>
    </View>
  );
}
