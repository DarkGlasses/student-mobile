import { STUDENT_API_URL } from '@/config';
import { Student } from '@/types';
import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native';

export default function Students() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadStudents = async () => {
    try {
        setLoading(true);
        const res = await fetch(STUDENT_API_URL);
        const data = await res.json();
        setStudents(data);
        setError("")
    } catch (err) {
        setError("Dowload faild")
    } finally {
        setLoading(false)
        console.log("Not found")
    }
  };

  useEffect(() => {
    loadStudents();
  }, []);

  if (loading) return <ActivityIndicator size="large" style={{ flex: 1 }} />;
  if (error) return <Text style={styles.error}>{error}</Text>;

  return (
    <FlatList
      data={students}
      keyExtractor={(item) => item.id.toString()}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => (
        <View>
          <View style={styles.card}>
            <Text style={styles.name}>{item.name}</Text>
            <Text >{item.id}</Text>
            <Text>{item.age}</Text>
            <Text>{item.major}</Text>
          </View>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  list: { padding: 16, gap: 12 },
  error: { margin: 24, color: "#dc2626", fontSize: 16 },
  card: { backgroundColor: "#fff", borderRadius: 14, overflow: "hidden", elevation: 2},
  name: {fontWeight: 'bold'}
});
