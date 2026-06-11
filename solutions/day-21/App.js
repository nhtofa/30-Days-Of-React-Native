import { StatusBar } from 'expo-status-bar'
import { Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native'

export default function App() {
  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar style='dark' />
      <View style={styles.card} accessibilityRole='summary'>
        <Text style={styles.title}>Accessibility solution</Text>
        <Text style={styles.copy}>Large text, high contrast, clear labels and 44px+ touch target.</Text>
        <Pressable accessibilityRole='button' accessibilityLabel='Add new task' hitSlop={12} style={styles.button} onPress={() => {}}>
          <Text style={styles.buttonText}>Add task</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  screen: { flex: 1, justifyContent: 'center', padding: 24, backgroundColor: '#f8fafc' },
  card: { gap: 16, padding: 24, borderRadius: 24, backgroundColor: '#fff' },
  title: { fontSize: 30, fontWeight: '800', color: '#111827' },
  copy: { fontSize: 18, lineHeight: 28, color: '#334155' },
  button: { minHeight: 48, justifyContent: 'center', borderRadius: 14, backgroundColor: '#0f172a' },
  buttonText: { color: '#fff', textAlign: 'center', fontWeight: '800' },
})
