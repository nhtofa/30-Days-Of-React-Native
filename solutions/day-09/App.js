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
