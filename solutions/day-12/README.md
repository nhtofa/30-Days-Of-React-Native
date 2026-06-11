# Day 12 Solution: Fetching APIs

[Course lesson](../../12_Day_Fetching_APIs/12_fetching_apis.md) | [Previous solution](../day-11/README.md) | [Next solution](../day-13/README.md)

## Solution summary

Fetch data with abort, loading, error, empty and retry states.

## Exercise answers

### Level 1

1. The solution reproduces the lesson's core example in `App.js` or provides exact commands/configuration for tool-only days.
2. The screen or notes include a loading, error, empty, permission-denied, or validation state where relevant.
3. The solution is organized under `solutions/day-12` so it can be copied into the `starter/` app or used as implementation notes.

### Level 2

1. The implementation extracts or names a reusable component/pattern rather than keeping all ideas implicit.
2. Interactive UI includes accessibility labels, roles, readable text, or safe touch targets.
3. Manual testing checklist covers Android and iOS/simulator when available.

### Level 3

1. Production risk note: Real apps can fail on slow networks, small screens, large font settings, denied permissions, and platform-specific UI differences.
2. UI polish: spacing, color contrast, readable typography, safe area handling, and meaningful empty/error states are included.
3. Validation: run `cd starter && npm run doctor`; for copied UI samples also run `npm run start` and test in Expo Go or a simulator.

## How to run this solution

For UI-based days, copy this day's `App.js` into `starter/App.js`, then run:

```bash
cd starter
npm install
npm run start
```

For command/configuration days, follow the commands and checklist below instead of copying code blindly.

## App.js

```jsx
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
```

## Manual test checklist

- [ ] App opens without a red screen.
- [ ] Content is readable on a small phone screen.
- [ ] Touch targets are comfortable.
- [ ] Screen works with large text enabled.
- [ ] Android and iOS-specific behavior is documented.
- [ ] Loading/error/empty or permission-denied states are visible where relevant.
