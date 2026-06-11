# Day 17 Solution: Animations and Gestures

[Course lesson](../../17_Day_Animations_Gestures/17_animations_gestures.md) | [Previous solution](../day-16/README.md) | [Next solution](../day-18/README.md)

## Solution summary

Add a measured fade/scale animation and gesture notes.

## Exercise answers

### Level 1

1. The solution reproduces the lesson's core example in `App.js` or provides exact commands/configuration for tool-only days.
2. The screen or notes include a loading, error, empty, permission-denied, or validation state where relevant.
3. The solution is organized under `solutions/day-17` so it can be copied into the `starter/` app or used as implementation notes.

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
```

## Manual test checklist

- [ ] App opens without a red screen.
- [ ] Content is readable on a small phone screen.
- [ ] Touch targets are comfortable.
- [ ] Screen works with large text enabled.
- [ ] Android and iOS-specific behavior is documented.
- [ ] Loading/error/empty or permission-denied states are visible where relevant.
