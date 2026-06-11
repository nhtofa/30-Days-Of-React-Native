# Day 21 Solution: Accessibility

[Course lesson](../../21_Day_Accessibility/21_accessibility.md) | [Previous solution](../day-20/README.md) | [Next solution](../day-22/README.md)

## Solution summary

Add labels, roles, hitSlop, contrast and large-text checks.

## Exercise answers

### Level 1

1. The solution reproduces the lesson's core example in `App.js` or provides exact commands/configuration for tool-only days.
2. The screen or notes include a loading, error, empty, permission-denied, or validation state where relevant.
3. The solution is organized under `solutions/day-21` so it can be copied into the `starter/` app or used as implementation notes.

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
```

## Manual test checklist

- [ ] App opens without a red screen.
- [ ] Content is readable on a small phone screen.
- [ ] Touch targets are comfortable.
- [ ] Screen works with large text enabled.
- [ ] Android and iOS-specific behavior is documented.
- [ ] Loading/error/empty or permission-denied states are visible where relevant.
