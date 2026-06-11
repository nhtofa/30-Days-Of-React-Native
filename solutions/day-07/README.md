# Day 07 Solution: State and Events

[Course lesson](../../07_Day_State_Events/07_state_events.md) | [Previous solution](../day-06/README.md) | [Next solution](../day-08/README.md)

## Solution summary

Handle press/input events with safe state updates.

## Exercise answers

### Level 1

1. The solution reproduces the lesson's core example in `App.js` or provides exact commands/configuration for tool-only days.
2. The screen or notes include a loading, error, empty, permission-denied, or validation state where relevant.
3. The solution is organized under `solutions/day-07` so it can be copied into the `starter/` app or used as implementation notes.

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
```

## Manual test checklist

- [ ] App opens without a red screen.
- [ ] Content is readable on a small phone screen.
- [ ] Touch targets are comfortable.
- [ ] Screen works with large text enabled.
- [ ] Android and iOS-specific behavior is documented.
- [ ] Loading/error/empty or permission-denied states are visible where relevant.
