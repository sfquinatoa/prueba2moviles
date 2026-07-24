import React from 'react';
import { Text, TouchableOpacity, StyleSheet, View } from 'react-native';


interface Props {

    item:any;
    onPress:()=>void;

}

export default function ItemOperacion({item,onPress}:Props){

    return (

        <TouchableOpacity
            style={styles.card}
            onPress={onPress}
        >

            <Text style={styles.text}>
                Item: {item.item}
            </Text>


            <Text>
                Cantidad: {item.cantidad}
            </Text>


            <Text>
                Precio: ${item.precio}
            </Text>


        </TouchableOpacity>

    );

}



const styles=StyleSheet.create({

    card:{
        backgroundColor:'#fff',
        padding:15,
        margin:10,
        borderRadius:10,
        elevation:5
    },


    text:{
        fontSize:18,
        fontWeight:'bold'
    }

});