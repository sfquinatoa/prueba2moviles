import { Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'
import { EstilosGlobal } from '../styles/EstilosGlobal';
import { supabase } from '../supabase/Config';

export default function OperacionesScreen({navigation}: any) {
    const [idOperacion, setIdOperacion] = useState('');
    const [precio, setPrecio] = useState('');
    const [cantidad, setCantidad] = useState('');
    const [descripcion, setDescripcion] = useState('');

    async function guardar() {
        
        if (!idOperacion || !precio || !cantidad || !descripcion) {
            Alert.alert("Error", "Todos los campos son obligatorios");
            return;
        }
        const montoNum = parseFloat(precio);
        const cantidadNum = parseInt(cantidad);

        if (isNaN(montoNum) || isNaN(cantidadNum)) {
            Alert.alert("Error", "Precio y cantidad deben ser numéricos");
            return;
        }

        if (montoNum < 0) {
            Alert.alert("Error", "El monto no puede ser negativo");
            return;
        }

        if (montoNum < 1 || montoNum > 20) {
            Alert.alert(
                "Confirmar operación",
                "El monto está fuera del rango habitual (1-20). ¿Desea continuar?",
                [
                    { text: "Cancelar", style: "cancel" },
                    { text: "Continuar", onPress: () => guardarOperacion(montoNum, cantidadNum) }
                ]
            );
        } else {
            guardarOperacion(montoNum, cantidadNum);
        }
    }

    async function guardarOperacion(montoNum: number, cantidadNum: number) {
        const { data: userData } = await supabase.auth.getUser();

        const { error } = await supabase
            .from('operaciones')
            .insert({
                user_id: userData.user?.id,
                id_operacion: idOperacion,
                precio: montoNum,
                cantidad: cantidadNum,
                descripcion: descripcion,
            });

        if (error == null) {
            Alert.alert("Éxito", "La operación se realizó con éxito");
            limpiarCampos();
        } else {
            Alert.alert("Error", "No se pudo guardar la operación: " + error.message);
        }
    }

    function limpiarCampos() {
        setIdOperacion('');
        setPrecio('');
        setCantidad('');
        setDescripcion('');
    }

    return (
        <View style={EstilosGlobal.container}>
            <Text>Operaciones</Text>

            <TextInput
                placeholder="id operación"
                value={idOperacion}
                onChangeText={setIdOperacion}
                style={EstilosGlobal.input}
            />
            <TextInput
                placeholder="Precio"
                value={precio}
                onChangeText={setPrecio}
                style={EstilosGlobal.input}
                keyboardType="numeric"
            />
            <TextInput
                placeholder="Cantidad"
                value={cantidad}
                onChangeText={setCantidad}
                style={EstilosGlobal.input}
                keyboardType="numeric"
            />
            <TextInput
                placeholder="Descripción"
                value={descripcion}
                onChangeText={setDescripcion}
                style={EstilosGlobal.input}
            />

            <Button
                title="Guardar"
                onPress={() => guardar()}
            />
        </View>
    )
}

const styles = StyleSheet.create({})

