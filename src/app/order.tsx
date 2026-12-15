import { StyleSheet, Text, View, TextInput } from 'react-native'
import React, { useState } from 'react'

export default function order() {
    const [price, setPrice] = useState('');
    const [quantity, setQuantity] = useState('');

    const sum = parseInt(price) * parseInt(quantity)
    const discount = sum >= 200 ? sum * 0.1 : 0;
    const total = Math.max(0, sum - discount);

    return (
        <View>
            <Text>order</Text>
            <TextInput
                placeholder='ราคาสินค้า'
                keyboardType='numeric'
                value={price}
                onChangeText={setPrice}
            />
            <TextInput
                placeholder='จำนวนสินค้า'
                keyboardType='numeric'
                value={quantity}
                onChangeText={setQuantity}
            />
            <Text>{sum ? `ยอดรวม: ${sum}` : 'กรุณากรอกข้อมูลให้ครบ'}</Text>
            <Text>{discount ? `ส่วนลด: ${discount}` : 'กรุณากรอกข้อมูลให้ครบ'}</Text>
            <Text>{total ? `ยอดสุทธิ: ${total}` : 'กรุณากรอกข้อมูลให้ครบ'}</Text>
        </View>
    )
}

const styles = StyleSheet.create({})