import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function WelcomeScreen({navigation}:any){

    return(

        <View style={styles.container}>

            <Text style={styles.titulo}>
                WELCOME
            </Text>


            <TouchableOpacity
                style={styles.boton}
                onPress={()=>navigation.navigate("Login")}
            >
                <Text style={styles.textoBoton}>
                    LOGIN
                </Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.boton}
                onPress={()=>navigation.navigate("Registro")}
            >
                <Text style={styles.textoBoton}>
                    REGISTRO
                </Text>
            </TouchableOpacity>

            <Text style={styles.footer}>
                Desarrollado por Fernando Quinatoa
            </Text>

        </View>

    )

}

const styles=StyleSheet.create({

container:{
flex:1,
justifyContent:"center",
alignItems:"center",
backgroundColor:"#F5F5F5"
},

titulo:{
fontSize:32,
fontWeight:"bold",
marginBottom:20
},

icono:{
fontSize:80,
marginBottom:30
},

boton:{
backgroundColor:"#104d94",
width:220,
padding:15,
borderRadius:10,
marginTop:15
},

textoBoton:{
textAlign:"center",
color:"white",
fontWeight:"bold",
fontSize:18
},

footer:{
marginTop:50,
fontSize:16
}

})