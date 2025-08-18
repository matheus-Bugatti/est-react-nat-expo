import { View, Text, StyleSheet } from 'react-native'

export default function Footer() {
    return (
        <View style={estilos.footer}>
            <Text style={estilos.footerTxt}> SALVEZUDO </Text>
        </View>
    )
}

const estilos = StyleSheet.create({
    footer: {
        flex: 2,
        width: "100%",
        backgroundColor: "#000000ff",
        justifyContent: 'center',
        alignItems: 'center'
    },
    footerTxt: {
        color: '#fff'
    }
});