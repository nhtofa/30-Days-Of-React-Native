import { StatusBar } from 'expo-status-bar'
import { SafeAreaView, StyleSheet, Text, useColorScheme, View } from 'react-native'

const themes = {
  light: { background: '#f8fafc', card: '#ffffff', text: '#0f172a', muted: '#475569' },
  dark: { background: '#0f172a', card: '#1e293b', text: '#f8fafc', muted: '#cbd5e1' },
}

export default function App() {
  const scheme = useColorScheme()
  const theme = themes[scheme === 'dark' ? 'dark' : 'light']
  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: theme.background }]}>
      <StatusBar style={scheme === 'dark' ? 'light' : 'dark'} />
      <View style={[styles.card, { backgroundColor: theme.card }]}>
        <Text style={[styles.title, { color: theme.text }]}>Theme aware UI</Text>
        <Text style={[styles.copy, { color: theme.muted }]}>This screen follows system light or dark mode.</Text>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  screen: { flex: 1, justifyContent: 'center', padding: 24 },
  card: { gap: 12, padding: 24, borderRadius: 24 },
  title: { fontSize: 28, fontWeight: '800' },
  copy: { fontSize: 16, lineHeight: 24 },
})
