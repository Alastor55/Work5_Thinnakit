import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { useEffect, useState } from 'react'

export default function Add() {
    const [name, setName] = useState("")
    const [price, setPrice] = useState("")
    const [allSnack, setAllSnack] = useState([])

    useEffect(() => {
        loadSnack()
    }, [])

    async function loadSnack() {
        const data = await AsyncStorage.getItem("snack")
        if (data != null)
            setAllSnack(JSON.parse(data))
    }

    async function addSnack() {
        const snack = {
            snackName: name,
            snackPrice: price
        }

        const newSnack = [...allSnack, snack]
        await AsyncStorage.setItem("snack", JSON.stringify(newSnack))
        setName("")
        setPrice("")
    }

    return (
        <View style={styles.container}>
            <View style={styles.card}>
                <Text style={styles.title}>เพิ่มข้อมูลขนม</Text>

                <TextInput
                    style={styles.input}
                    placeholder="ชื่อขนม"
                    value={name}
                    onChangeText={setName}
                />

                <TextInput
                    style={styles.input}
                    placeholder="ราคา"
                    keyboardType="numeric"
                    value={price}
                    onChangeText={setPrice}
                />

                <TouchableOpacity style={styles.button} onPress={addSnack}>
                    <Text style={styles.buttonText}>บันทึก</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f2f2f2'
    },
    card: {
        width: '90%',
        backgroundColor: '#fff',
        padding: 20,
        borderRadius: 12,
        elevation: 5, // Android shadow
        shadowColor: '#000', // iOS shadow
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 15,
        textAlign: 'center'
    },
    input: {
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        padding: 10,
        marginBottom: 12
    },
    button: {
        backgroundColor: '#89FA43',
        padding: 12,
        borderRadius: 8,
        alignItems: 'center'
    },
    buttonText: {
        color: '#fff',
        fontWeight: 'bold'
    }
})
