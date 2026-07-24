import { Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'
import { EstilosGlobal } from '../styles/EstilosGlobal';
import { supabase } from '../supabase/Config';


export default function LoginScreen({navigation}: any) {
    const [correo, setCorreo] = useState('');
    const [contrasenia, setContrasenia] = useState('')

    async function login(){
      // Validación de campos vacíos
      if (!correo || !contrasenia) {
        Alert.alert("Error", "Debe ingresar correo y contraseña");
        return;
      }
      const { data, error } = await supabase.auth.signInWithPassword({
        email: correo,
        password: contrasenia,
      })

      if (error == null) {
        navigation.navigate("Tabs")
      } else {
        Alert.alert("Error", error?.message ?? "Credenciales incorrectas")
      }
    }

  async function cargar(){
    const { data, error } = await supabase.auth.getClaims()
    console.log(data);
  }
    
  return (
    <View style={EstilosGlobal.container}>
      <TextInput
        placeholder="Correo"
        onChangeText={setCorreo}
        style={EstilosGlobal.input}
        />
        <TextInput
        placeholder="Contraseña"
        onChangeText={setContrasenia}
        style={EstilosGlobal.input}
        secureTextEntry
        />
        <Button 
            title='Iniciar Sesión' 
            onPress={() => login()}/>
        <Text onPress={() => navigation.navigate('Registro')}>No tienes cuenta? Regístrate aquí</Text>
    </View>
  )
}

const styles = StyleSheet.create({})