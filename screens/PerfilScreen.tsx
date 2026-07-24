import React,{useEffect,useState} from 'react';
import {View,Text,StyleSheet} from 'react-native';

import {supabase} from '../supabase/Config';


export default function PerfilScreen(){

const [usuario,setUsuario]=useState<any>(null);


    useEffect(()=>{obtenerUsuario();

     },[]);

    async function obtenerUsuario(){
     const {data}=await supabase.auth.getUser();
    setUsuario(data.user);
    }

     return(
    <View style={styles.container}>
    <Text style={styles.titulo}>
     Perfil de Usuario</Text>
     <View style={styles.card}>


    <Text style={styles.subtitulo}>
        Información Personal
     </Text>

     <Text>Correo:</Text>

         <Text style={styles.texto}>
            {usuario?.email}
            </Text>
            </View>
            
            <View style={styles.card}>
                <Text style={styles.subtitulo}>
                    Cuenta
                    </Text>
                    <Text>
                    ID Usuario:
                        </Text>
                    <Text style={styles.texto}>
                        {usuario?.id}
                    </Text>
                </View>
                <View style={styles.card}>
                <Text style={styles.subtitulo}>Estado</Text>
                <Text style={styles.texto}>Usuario activo</Text>
                </View>
                </View>
                );
            }

const styles=StyleSheet.create({

container:{
flex:1,
padding:20,
backgroundColor:'#f5f5f5'
},

titulo:{
fontSize:25,
fontWeight:'bold',
textAlign:'center',
marginBottom:20
},

card:{
backgroundColor:'white',
padding:20,
marginBottom:15,
borderRadius:10,
elevation:5
},

subtitulo:{
fontSize:18,
fontWeight:'bold',
marginBottom:10
},

texto:{
fontSize:16,
marginTop:5
}
});