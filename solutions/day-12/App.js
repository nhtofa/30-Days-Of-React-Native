import { StatusBar } from 'expo-status-bar'
import { useEffect, useState } from 'react'
import { ActivityIndicator, Button, SafeAreaView, StyleSheet, Text, View } from 'react-native'

const API_URL = 'https://jsonplaceholder.typicode.com/users'

export default function App() {
  const [state, setState] = useState({ status: 'loading', data: [], error: null })

  function load(signal) {
    setState({ status: 'loading', data: [], error: null })
    fetch(API_URL, { signal })
      .then((response) => {
        if (!response.ok) throw new Error('Request failed')
        return response.json()
      })
      .then((data) => setState({ status: 'success', data, error: null }))
      .catch((error) => {
        if (error.name !== 'AbortError') setState({ status: 'error', data: [], error })
      })
  }

  useEffect(() => {
    const controller = new AbortController()
    load(controller.signal)
    return () => controller.abort()
  }, [])

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar style='dark' />
      <View style={styles.card}>
        <Text style={styles.title}>API users</Text>
        {state.status === 'loading' ? <ActivityIndicator /> : null}
        {state.status === 'error' ? <><Text style={styles.error}>{state.error.message}</Text><Button title='Retry' onPress={() => load()} /></> : null}
        {state.status === 'success' && state.data.length === 0 ? <Text>No users found.</Text> : null}
        {state.status === 'success' ? state.data.slice(0, 3).map((user) => <Text key={user.id}>{user.name}</Text>) : null}
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  screen: { flex: 1, justifyContent: 'center', padding: 24, backgroundColor: '#f8fafc' },
  card: { gap: 12, padding: 20, borderRadius: 20, backgroundColor: '#fff' },
  title: { fontSize: 28, fontWeight: '800' },
  error: { color: '#dc2626' },
})
