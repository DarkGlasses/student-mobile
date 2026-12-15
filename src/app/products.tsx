import { StyleSheet, Text, View, ActivityIndicator, FlatList,Image,  } from 'react-native'
import React, { use, useEffect, useState, } from 'react'
import { Product } from '@/types'
import { TEST_API } from '@/config';

export default function products() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadProduct = async () => {
    try {
      setLoading(true);
      const res = await fetch(TEST_API);
      const data = await res.json();
      setProducts(data.products);
      setError("");
    } catch (err) {
      setError("โหลดข้อมูลไม่สำเร็จ")
    } finally {
      setLoading(false)
    }
  };

  useEffect(() => {
    loadProduct();
  }, []);

  if (loading) return <ActivityIndicator size="large" style={{ flex: 1 }} />
  if (error) return <Text>{error}</Text>

  return (
    <FlatList 
      data={products}
      keyExtractor={(item) => item.id.toString()}
      contentContainerStyle={styles.list}
      refreshing={loading}
      onRefresh={loadProduct}
      renderItem={({item}) => (
        <View>
          <Image source={{ uri: item.thumbnail }} style={styles.image} />
          <Text>ชื่อสินค้า {item.title}</Text>
          <Text>หมวดหมู่ {item.category}</Text>
          <Text>ราคา {item.price}$</Text>
          <Text>คะแนนรีวิว {item.rating}</Text>
        </View>
      )}
    />
  )
}

const styles = StyleSheet.create({
  list: { padding: 16, gap: 16 },
  image: { width: "100%", height: 160 },
})