import { StatusBar } from 'expo-status-bar'
import { useEffect, useRef } from 'react'
import { Animated, Pressable, SafeAreaView, StyleSheet, Text } from 'react-native'

export default function App() {
  const scale = useRef(new Animated.Value(0.9)).current
  useEffect(() => {
    Animated.spring(scale, { toValue: 1, useNativeDriver: true }).start()
  }, [scale])

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar style='light' />
      <Animated.View style={[styles.card, { transform: [{ scale }] }]}>
        <Text style={styles.title}>Smooth native animation</Text>
        <Pressable accessibilityRole='button' style={styles.button} onPress={() => Animated.sequence([Animated.timing(scale, { toValue: 0.96, duration: 80, useNativeDriver: true }), Animated.spring(scale, { toValue: 1, useNativeDriver: true })]).start()}>
          <Text style={styles.buttonText}>Tap feedback</Text>
        </Pressable>
      </Animated.View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  screen: { flex: 1, justifyContent: 'center', padding: 24, backgroundColor: '#0f172a' },
  card: { gap: 20, padding: 24, borderRadius: 24, backgroundColor: '#1e293b' },
  title: { color: '#fff', fontSize: 28, fontWeight: '800' },
  button: { padding: 16, borderRadius: 14, backgroundColor: '#06b6d4' },
  buttonText: { color: '#082f49', textAlign: 'center', fontWeight: '800' },
})
