import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function Shop() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>ร้านสวัสดิการ IT</Text>
        <Text style={styles.text}>เปิดร้านเวลา : 8.00 น.</Text>
        <Text style={styles.text}>เจ้าของร้าน: นายสิทธิโชค คิดดี</Text>
        <Text style={styles.text}>รหัสนักศึกษา: 68319010015</Text>
        <Link href={'/products'} style={styles.btn}>ดูสินค้า</Link>
        <Link href={'/order'} style={styles.btn}>คำนวนสินค้า</Link>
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
    width: '100%',
    paddingVertical: 12,
    textAlign: 'center',
    borderRadius: 8,
    alignItems: 'center',
    color: "#fff"
  },
});