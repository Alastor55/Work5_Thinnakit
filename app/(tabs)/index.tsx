import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage'
// เพิ่ม type snackTypeเพื่อไม่ให้ text แสดงerror
type snackType = {
    snackName: string,
    snackPrice: string
}

export default function Home() {

    const [allSnacks, setAllSnacks] = useState<snackType[]>([])

    useEffect(() => {
        loadSnack()
    }, [allSnacks])

    async function loadSnack() {
        const data = await AsyncStorage.getItem("snack")
        if (data != null)
            setAllSnacks(JSON.parse(data))
    }
    async function removeSnack(index: number) {
        const newSnacks = allSnacks.filter((_, i) => i !== index)
        
        setAllSnacks(newSnacks)
        await AsyncStorage.setItem("snack", JSON.stringify(newSnacks))
        
    }


    return (
        <View style={{ flex: 1 }}>
            <Text>หน้าแรก</Text>

            <FlatList
                data={allSnacks}
                keyExtractor={(_, i) => i.toString()}
                renderItem={({ item, index }) => (
                    <View>
                        <Text>ชื่อ : {item.snackName}</Text>
                        <Text>ราคา : {item.snackPrice}</Text>

                        <TouchableOpacity onPress={() => removeSnack(index)}>
                            <Text style={{ color: 'red' }}>ลบ</Text>
                        </TouchableOpacity>

                        <Text>--------------------</Text>
                    </View>
                )}
            />
        </View>
    )


}