# Day 09 Solution: Forms and Inputs

[Course lesson](../../09_Day_Forms_Inputs/09_forms_inputs.md) | [Previous solution](../day-08/README.md) | [Next solution](../day-10/README.md)

## Solution summary

Build a validated mobile form with keyboard handling.

## Exercise answers

### Level 1

1. The solution reproduces the lesson's core example in `App.js` or provides exact commands/configuration for tool-only days.
2. The screen or notes include a loading, error, empty, permission-denied, or validation state where relevant.
3. The solution is organized under `solutions/day-09` so it can be copied into the `starter/` app or used as implementation notes.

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
import { Alert, Button, KeyboardAvoidingView, Platform, SafeAreaView, StyleSheet, Text, TextInput, View } from 'react-native'

export default function App() {
  const [email, setEmail] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const valid = /\S+@\S+\.\S+/.test(email)

  async function submit() {
    if (!valid) return Alert.alert('Check email', 'Enter a valid email address.')
    setSubmitting(true)
    setTimeout(() => {
      setSubmitting(false)
      Alert.alert('Saved', `We saved ${email}`)
    }, 400)
  }

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar style='dark' />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.title}>Contact form</Text>
          <TextInput accessibilityLabel='Email' value={email} onChangeText={setEmail} autoCapitalize='none' keyboardType='email-address' placeholder='you@example.com' style={styles.input} />
          {!valid && email.length > 0 ? <Text style={styles.error}>Email format is invalid.</Text> : null}
          <Button title={submitting ? 'Sending...' : 'Submit'} disabled={submitting} onPress={submit} />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f8fafc' },
  container: { flex: 1, justifyContent: 'center', padding: 24 },
  card: { gap: 14, padding: 20, borderRadius: 20, backgroundColor: '#fff' },
  title: { fontSize: 28, fontWeight: '800' },
  input: { borderWidth: 1, borderColor: '#94a3b8', borderRadius: 12, padding: 12 },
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
