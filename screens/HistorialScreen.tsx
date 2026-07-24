import React,{useEffect,useState} from 'react';
import {View,Text,FlatList,Modal,ImageBackground,StyleSheet,Button}from 'react-native';
import {supabase} from '../supabase/Config';
import ItemOperacion from '../components/ItemOperaciones';

export default function HistorialScreen(){

const [operaciones,setOperaciones]=useState<any[]>([]);
const [seleccionado,setSeleccionado]=useState<any>(null);
const [modal,setModal]=useState(false);

useEffect(()=>{

    cargarOperaciones();

},[]);

async function cargarOperaciones(){
    const {data}=await supabase
    .from('operaciones')
    .select('*')
    .order('id',{ascending:false});

    if(data){
        setOperaciones(data);
    }
   }
   function abrir(item:any){
    setSeleccionado(item);
    setModal(true);
}
return(


<View style={styles.container}>

<Text style={styles.titulo}>
    Historial de Operaciones
</Text>

<FlatList

data={operaciones}

keyExtractor={(item)=>item.id.toString()}


renderItem={({item})=>(

<ItemOperacion

item={item}

onPress={()=>abrir(item)}/>

)}
/>

<Modal

visible={modal}

transparent={false}

animationType="slide"
>
<ImageBackground

source={{
uri:'https://picsum.photos/500/700'
}}

style={styles.modal}
>
<View style={styles.info}>
<Text style={styles.texto}>
ITEM: {seleccionado?.item}
</Text>
<Text style={styles.texto}>
CANTIDAD: {seleccionado?.cantidad}
</Text>
<Text style={styles.texto}>
PRECIO: ${seleccionado?.precio}
</Text>
<Button

title="Cerrar"

onPress={()=>setModal(true)}
/>
</View>
</ImageBackground>
</Modal>
</View>

);}


const styles=StyleSheet.create({


container:{
flex:1,
padding:10
},


titulo:{
fontSize:22,
fontWeight:'bold',
textAlign:'center'
},


modal:{
flex:1,
justifyContent:'center',
alignItems:'center'
},


info:{
backgroundColor:'rgba(177, 82, 82, 0.8)',
padding:30,
borderRadius:15
},


texto:{
fontSize:20,
margin:10,
fontWeight:'bold'
}


});