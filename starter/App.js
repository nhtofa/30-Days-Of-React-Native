import { StatusBar } from 'expo-status-bar'
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native'

const days = ['Overview', 'Setup', 'Core Components', 'Navigation', 'APIs', 'Build']

export default function App() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style='light' />
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.eyebrow}>30 Days Of React Native</Text>
        <Text style={styles.title}>Build production-grade mobile apps</Text>
        <Text style={styles.subtitle}>React Native 0.85.3, Expo 56.0.11 and React 19.2.3</Text>
        <View style={styles.card}>
          {days.map((day) => (
            <Text key={day} style={styles.item}>• {day}</Text>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#0f172a' },
  container: { flexGrow: 1, padding: 24, justifyContent: 'center' },
  eyebrow: { color: '#67e8f9', fontWeight: '700', letterSpacing: 1, textTransform: 'uppercase' },
  title: { color: '#f8fafc', fontSize: 36, fontWeight: '800', marginTop: 12 },
  subtitle: { color: '#cbd5e1', fontSize: 18, marginTop: 12, lineHeight: 26 },
  card: { marginTop: 24, padding: 20, borderRadius: 20, backgroundColor: '#1e293b' },
  item: { color: '#f8fafc', fontSize: 16, lineHeight: 28 },
})
