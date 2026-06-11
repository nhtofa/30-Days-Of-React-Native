# Day 08 Solution: Lists, Keys and FlatList

[Course lesson](../../08_Day_Lists_Keys_FlatList/08_lists_keys_flatlist.md) | [Previous solution](../day-07/README.md) | [Next solution](../day-09/README.md)

## Solution summary

Render a FlatList with stable keys, empty state and separator.

## Exercise answers

### Level 1

1. The solution reproduces the lesson's core example in `App.js` or provides exact commands/configuration for tool-only days.
2. The screen or notes include a loading, error, empty, permission-denied, or validation state where relevant.
3. The solution is organized under `solutions/day-08` so it can be copied into the `starter/` app or used as implementation notes.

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
import { FlatList, SafeAreaView, StyleSheet, Text, View } from 'react-native'

const topics = [
  { id: 'safe-area', title: 'Safe areas' },
  { id: 'flatlist', title: 'FlatList' },
  { id: 'accessibility', title: 'Accessibility' },
]

function TopicRow({ item }) {
  return <Text style={styles.row}>{item.title}</Text>
}

export default function App() {
  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar style='dark' />
      <FlatList contentContainerStyle={styles.list} data={topics} keyExtractor={(item) => item.id} renderItem={({ item }) => <TopicRow item={item} />} ItemSeparatorComponent={() => <View style={styles.separator} />} ListHeaderComponent={<Text style={styles.title}>Learning topics</Text>} ListEmptyComponent={<Text style={styles.empty}>No topics found.</Text>} />
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f8fafc' },
  list: { padding: 24 },
  title: { marginBottom: 16, fontSize: 28, fontWeight: '800' },
  row: { padding: 18, borderRadius: 16, backgroundColor: '#dbeafe', fontSize: 16, fontWeight: '700' },
  separator: { height: 12 },
  empty: { padding: 24, textAlign: 'center', color: '#64748b' },
})
```

## Manual test checklist

- [ ] App opens without a red screen.
- [ ] Content is readable on a small phone screen.
- [ ] Touch targets are comfortable.
- [ ] Screen works with large text enabled.
- [ ] Android and iOS-specific behavior is documented.
- [ ] Loading/error/empty or permission-denied states are visible where relevant.
