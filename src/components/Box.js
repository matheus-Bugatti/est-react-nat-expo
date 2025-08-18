import { View, Text, StyleSheet } from 'react-native'

export default function Box() {
    return (
        <View style={estilos.box}>
            <Text style={estilos.texto}>Textao</Text>
            <Text style={estilos.textinho}>Textinhozinhoinho pequinininho cajdnaijcnndijc dcajndacjndcajin dcdancdanij cadnacdciaj dcacnadicn acnaidjca candcaindca dcadnaijn</Text>
        </View>
    )
}
const estilos = StyleSheet.create({
    texto: {
        color: '#0400fa',
        fontSize: '30px',
        fontWeight: 'bold',
    },
    box: {
        maxWidth: '500px',
        padding: '10px',
        borderRadius: '10px',
        shadowColor: '#0400fa',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.8,
        shadowRadius: 10,
        backgroundColor: '#fff',
        alignItems: 'flex-start',
        justifyContent: 'center',
        flexWrap: 'wrap'
    },
    textinho: {
        fontSize: '15px'
    }
})