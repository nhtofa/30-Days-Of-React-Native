import { StatusBar } from 'expo-status-bar'
import { FlatList, SafeAreaView, StyleSheet, Text, View } from 'react-native'

const topics = [
  { id: 'safe-area', title: 'Safe areas' },
  { id: 'flatlist', title: 'FlatList' },
  { id: 'accessibility', title: 'Accessibility' },
]

function TopicRow({ item }) {
  return <Text style={styles.row}>{item.title}</Text>
}

export default function App() {
  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar style='dark' />
      <FlatList contentContainerStyle={styles.list} data={topics} keyExtractor={(item) => item.id} renderItem={({ item }) => <TopicRow item={item} />} ItemSeparatorComponent={() => <View style={styles.separator} />} ListHeaderComponent={<Text style={styles.title}>Learning topics</Text>} ListEmptyComponent={<Text style={styles.empty}>No topics found.</Text>} />
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f8fafc' },
  list: { padding: 24 },
  title: { marginBottom: 16, fontSize: 28, fontWeight: '800' },
  row: { padding: 18, borderRadius: 16, backgroundColor: '#dbeafe', fontSize: 16, fontWeight: '700' },
  separator: { height: 12 },
  empty: { padding: 24, textAlign: 'center', color: '#64748b' },
})
