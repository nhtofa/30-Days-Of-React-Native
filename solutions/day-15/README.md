# Day 15 Solution: Theming and Dark Mode

[Course lesson](../../15_Day_Theming_Dark_Mode/15_theming_dark_mode.md) | [Previous solution](../day-14/README.md) | [Next solution](../day-16/README.md)

## Solution summary

Implement light/dark design tokens using useColorScheme.

## Exercise answers

### Level 1

1. The solution reproduces the lesson's core example in `App.js` or provides exact commands/configuration for tool-only days.
2. The screen or notes include a loading, error, empty, permission-denied, or validation state where relevant.
3. The solution is organized under `solutions/day-15` so it can be copied into the `starter/` app or used as implementation notes.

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
```

## Manual test checklist

- [ ] App opens without a red screen.
- [ ] Content is readable on a small phone screen.
- [ ] Touch targets are comfortable.
- [ ] Screen works with large text enabled.
- [ ] Android and iOS-specific behavior is documented.
- [ ] Loading/error/empty or permission-denied states are visible where relevant.
