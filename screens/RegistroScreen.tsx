import { Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'
import { EstilosGlobal } from '../styles/EstilosGlobal';
import { supabase } from '../supabase/Config';

export default function RegistroScreen({navigation}: any) {
    const [correo, setCorreo] = useState('');
    const [contrasenia, setContrasenia] = useState('');
    const [usuario, setUsuario] = useState('');
    const [celular, setCelular] = useState('');

    async function registrar() {
        // Validación de campos vacíos
        if (!correo || !contrasenia || !usuario || !celular) {
            Alert.alert("Error", "Todos los campos son obligatorios");
            return;
        }

        const { data, error } = await supabase.auth.signUp({
            email: correo,
            password: contrasenia,
        });

        if (error == null) {
            // Guardar datos adicionales del usuario en la tabla 'usuarios'
            if (data.user) {
                const { error: errorInsert } = await supabase
                    .from('usuarios')
                    .insert({
                        id: data.user.id,
                        usuario: usuario,
                        celular: celular,
                        correo: correo,
                    });

                if (errorInsert) {
                    Alert.alert("Error", "No se pudieron guardar los datos: " + errorInsert.message);
                    return;
                }
            }

            Alert.alert("Éxito", "Usuario registrado correctamente");
            navigation.navigate("Login");
        } else {
            Alert.alert("Error", error?.message ?? "No se pudo completar el registro");
        }
    }

    return (
        <View style={EstilosGlobal.container}>
            <Text>Registro</Text>
            <TextInput
                placeholder="Ingrese correo"
                onChangeText={setCorreo}
                style={EstilosGlobal.input}
                autoCapitalize="none"
                keyboardType="email-address"
            />
            <TextInput
                placeholder="Ingrese contraseña"
                onChangeText={setContrasenia}
                style={EstilosGlobal.input}
                secureTextEntry
            />
            <TextInput
                placeholder="Ingrese usuario"
                onChangeText={setUsuario}
                style={EstilosGlobal.input}
            />
            <TextInput
                placeholder="Número de celular"
                onChangeText={setCelular}
                style={EstilosGlobal.input}
                keyboardType="phone-pad"
            />

            <Button
                title="Registro"
                onPress={() => registrar()}
            />

            <Text onPress={() => navigation.navigate('Login')}>¿Ya tienes cuenta? Inicia sesión aquí</Text>
        </View>
    )
}

const styles = StyleSheet.create({})