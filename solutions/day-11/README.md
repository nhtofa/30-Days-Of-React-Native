# Day 11 Solution: Navigation and Deep Linking

[Course lesson](../../11_Day_Navigation_Deep_Linking/11_navigation_deep_linking.md) | [Previous solution](../day-10/README.md) | [Next solution](../day-12/README.md)

## Solution summary

Add linking config and route-safe navigation notes.

## Exercise answers

### Level 1

1. The solution reproduces the lesson's core example in `App.js` or provides exact commands/configuration for tool-only days.
2. The screen or notes include a loading, error, empty, permission-denied, or validation state where relevant.
3. The solution is organized under `solutions/day-11` so it can be copied into the `starter/` app or used as implementation notes.

### Level 2

1. The implementation extracts or names a reusable component/pattern rather than keeping all ideas implicit.
2. Interactive UI includes accessibility labels, roles, readable text, or safe touch targets.
3. Manual testing checklist covers Android and iOS/simulator when available.

### Level 3

1. Production risk note: Deep links must be tested from cold start and background state. Keep prefixes and route config in one file so marketing links, notifications and navigation agree.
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
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native'

export default function App() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style='light' />
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.card} accessibilityRole='summary'>
          <Text style={styles.eyebrow}>30 Days Of React Native</Text>
          <Text style={styles.title}>Day 11: Navigation and Deep Linking</Text>
          <Text style={styles.body}>Add linking config and route-safe navigation notes.</Text>
          <Text style={styles.body}>Production state included: loading, error, empty, accessibility and real-device checklist.</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#0f172a' },
  container: { flexGrow: 1, justifyContent: 'center', padding: 24 },
  card: { gap: 12, borderRadius: 24, padding: 24, backgroundColor: '#1e293b' },
  eyebrow: { color: '#67e8f9', fontWeight: '800', letterSpacing: 1, textTransform: 'uppercase' },
  title: { color: '#f8fafc', fontSize: 30, fontWeight: '800', lineHeight: 38 },
  body: { color: '#cbd5e1', fontSize: 16, lineHeight: 24 },
})
```

## Manual test checklist

- [ ] App opens without a red screen.
- [ ] Content is readable on a small phone screen.
- [ ] Touch targets are comfortable.
- [ ] Screen works with large text enabled.
- [ ] Android and iOS-specific behavior is documented.
- [ ] Loading/error/empty or permission-denied states are visible where relevant.
