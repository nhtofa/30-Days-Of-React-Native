<div align="center">
  <h1> 30 Days Of React Native: Navigation and Deep Linking</h1>
  <a class="header-badge" target="_blank" href="https://github.com/nhtofa">
  <img src="https://img.shields.io/badge/GitHub-nhtofa-181717?logo=github&style=social">
  </a>
  <a class="header-badge" target="_blank" href="https://reactnative.dev/">
  <img src="https://img.shields.io/badge/React_Native-0.85.3-61DAFB?logo=react&style=flat">
  </a>
  <a class="header-badge" target="_blank" href="https://expo.dev/">
  <img src="https://img.shields.io/badge/Expo-56.0.11-000020?logo=expo&style=flat">
  </a>

<sub>Author: <a href="https://github.com/nhtofa" target="_blank">nhtofa</a><br>
<small>React Native 0.85.3, Expo 56.0.11, React 19.2.3</small></sub>
</div>

[<< Day 10](../10_Day_Navigation_Basics/10_navigation_basics.md) | [Day 12 >>](../12_Day_Fetching_APIs/12_fetching_apis.md)

![30 Days of React Native banner](../images/30_days_of_react_native.svg)

---

- [Navigation and Deep Linking](#navigation-and-deep-linking)
  - [Learning goals](#learning-goals)
  - [Core concepts](#core-concepts)
  - [Modern React Native pattern](#modern-react-native-pattern)
  - [Production grade practices](#production-grade-practices)
  - [Exercises](#exercises)
  - [Solution](#solution)

---

## Navigation and Deep Linking

Add nested navigation, linking config, redirects and route-safe screen organization.

> React Native 0.85.3 update: this course uses the current React Native/Expo toolchain instead of old global CLI habits. Use `npx create-expo-app`, React 19.2.3, React Native 0.85.3, Expo 56.0.11, and production checks before sharing an app.

### Learning goals

By the end of this day you should be able to:

1. Explain the main idea of navigation and deep linking in a mobile app.
2. Write a small working example using current React Native APIs.
3. Identify at least three production risks before shipping.
4. Complete the exercises and commit your work.

### Core concepts

- Use React Native 0.85.3 with React 19.2.3 and Expo 56.0.11 unless a native module requires bare workflow.
- Prefer function components, hooks, explicit props, feature folders and accessible UI.
- Design for Android and iOS differences: permissions, safe areas, gestures, fonts and keyboard behavior.
- Use React Navigation 7.3.1 and keep route params centralized.

### Modern React Native pattern

```jsx
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'

const Stack = createNativeStackNavigator()

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name='Home' component={HomeScreen} />
        <Stack.Screen name='Details' component={DetailsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  )
}
```

### Production grade practices

- Test on a real device, not only a simulator.
- Provide loading, error and empty states.
- Use safe areas and large touch targets.
- Never store private API secrets in the app bundle.

### Exercises

#### Exercises: Level 1

1. Reproduce the example for Day 11 in the starter app.
2. Add one visible loading, error or empty state where it fits.
3. Commit your notes under `solutions/day-11`.

#### Exercises: Level 2

1. Extract one reusable component.
2. Add accessibility labels or roles to interactive UI.
3. Test the screen manually on Android and iOS/simulator when available.

#### Exercises: Level 3

1. Write a short production note about what can fail in a real app.
2. Improve spacing, typography and color contrast.
3. Run the available validation command and commit your solution.


### Solution

After trying the exercises yourself, compare your work with the reference solution: [Day 11 Solution](../solutions/day-11/README.md).

🎉 CONGRATULATIONS ! 🎉

[<< Day 10](../10_Day_Navigation_Basics/10_navigation_basics.md) | [Day 12 >>](../12_Day_Fetching_APIs/12_fetching_apis.md)
