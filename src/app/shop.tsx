import { Pressable, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { Link } from 'expo-router';

export default function Shop() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>ร้านสวัสดิการ IT</Text>
        <Text style={styles.text}>เปิดร้านเวลา : 8.00 น.</Text>
        <Text style={styles.text}>เจ้าของร้าน: นายสิทธิโชค คิดดี</Text>
        <Text style={styles.text}>รหัสนักศึกษา: 68319010015</Text>

        <View style={styles.btnGroup}>
          <Link href={'/products'} asChild>
            <Pressable style={styles.btn}>
              <Text style={styles.btnText}>ดูสินค้า</Text>
            </Pressable>
          </Link>

          <Link href={'/order'} asChild>
            <Pressable style={[styles.btn, styles.btnOutline]}>
              <Text style={[styles.btnText, styles.btnOutlineText]}>คิดเงิน</Text>
            </Pressable>
          </Link>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#f3f4f6',
    padding: 16,
  },
  card: {
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    elevation: 2,
    gap: 6,
  },
  title: {
    fontWeight: 'bold',
    fontSize: 26,
    marginBottom: 4,
  },
  text: {
    fontSize: 15,
    color: '#374151',
  },
  btnGroup: {
    width: '100%',
    marginTop: 12,
    gap: 10,
  },
  btn: {
    backgroundColor: '#2563eb',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  btnText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 15,
  },
  btnOutline: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#2563eb',
  },
  btnOutlineText: {
    color: '#2563eb',
  },
});