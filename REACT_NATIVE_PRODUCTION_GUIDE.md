# React Native Production Guide

> This guide supports the 30 Days Of React Native lessons. It uses React Native 0.85.3, Expo 56.0.11, React 19.2.3 and React Navigation 7.3.1.

> Version note: npm showed standalone `react-native` 0.86.0, but Expo SDK 56 validates managed apps against React Native 0.85.3 and React 19.2.3. This course uses the Expo-verified stack so `expo-doctor` passes.

## Recommended default stack

- Expo for app creation, native builds and device APIs
- React Navigation for navigation
- AsyncStorage for non-sensitive local app state
- Expo SecureStore for tokens and secrets that must live on-device
- TanStack Query or framework data loaders for larger server-state apps
- React Native Testing Library for component behavior tests
- EAS Build for Android and iOS binaries

## Production checklist

1. Run the app on at least one real Android device.
2. Run the app on at least one iOS simulator/device when available.
3. Test offline, slow network and API failure states.
4. Check permissions denied, unavailable and granted states.
5. Verify safe area, keyboard, rotation and large text behavior.
6. Keep tokens in SecureStore, never in AsyncStorage.
7. Add crash reporting before public release.
8. Build with EAS preview profile before store submission.

## Useful commands

```bash
npm install
npm run start
npm run android
npm run ios
npm run web
npx expo-doctor
```
