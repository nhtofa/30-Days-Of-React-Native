import { StatusBar } from 'expo-status-bar'
import { useState } from 'react'
import { Button, SafeAreaView, StyleSheet, Text, TextInput, View } from 'react-native'

export default function App() {
  const [name, setName] = useState('Learner')
  const [count, setCount] = useState(0)
  const displayName = name.trim() || 'Learner'

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar style='light' />
      <View style={styles.card}>
        <Text style={styles.title}>State and Events</Text>
        <TextInput accessibilityLabel='Learner name' value={name} onChangeText={setName} placeholder='Your name' style={styles.input} />
        <Text style={styles.copy}>Hello {displayName}. You pressed {count} times.</Text>
        <Button title='Increase safely' onPress={() => setCount((value) => value + 1)} />
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  screen: { flex: 1, justifyContent: 'center', padding: 24, backgroundColor: '#0f172a' },
  card: { gap: 16, padding: 24, borderRadius: 20, backgroundColor: '#f8fafc' },
  title: { fontSize: 28, fontWeight: '800' },
  copy: { fontSize: 16, lineHeight: 24 },
  input: { borderWidth: 1, borderColor: '#94a3b8', borderRadius: 12, padding: 12 },
})
