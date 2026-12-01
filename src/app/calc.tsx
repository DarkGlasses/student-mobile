
import { StyleSheet, Text, View, TextInput } from 'react-native';
import React, { useState } from 'react';

export default function Calc() {
  const [price, setPrice] = useState('');
  const [quantity, setQuantity] = useState('');

  const total = parseInt(price) * parseInt(quantity);
  const vat = total * 0.07
  const totalVat = total + vat

  return (
    <View style={styles.container}>
      <Text style={styles.text}>ราคาสินค้า</Text> 
      <TextInput
        style={styles.input}
        placeholder="ระบุราคาสินค้า"
        keyboardType="numeric"
        value={price}
        onChangeText={setPrice}
      />

      <Text style={styles.text}>จำนวนสินค้า</Text>
      <TextInput
        style={styles.input}
        placeholder="ระบุจำนวนสินค้า"
        keyboardType="numeric"
        value={quantity}
        onChangeText={setQuantity}
      />

      <Text style={styles.result}>
        {total
          ? `ราคารวม (ไม่รวมภาษี): ${total} บาท`
          : 'กรุณากรอกราคาและจำนวน'}
      </Text>
      <Text style={styles.result}>
        {vat
          ? `ภาษี: ${vat} บาท`
          : 'กรุณากรอกราคาและจำนวน'}
      </Text>
      <Text style={styles.result}>
        {total
          ? `ราคารวม (รวมภาษี): ${totalVat} บาท`
          : 'กรุณากรอกราคาและจำนวน'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 25,
    fontWeight: 'bold',
  },
  input: {
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 10,
    padding: 12,
    fontSize: 18,
    width: 250,
    marginBottom: 15,
  },
  result: {
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 10,
    padding: 12,
    fontSize: 18,
    marginTop: 10,
  },
});
