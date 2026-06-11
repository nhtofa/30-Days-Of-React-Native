# 30 Days Of React Native Solutions

These are reference solutions for the exercises in the course. They follow the same mobile production rules as the lessons: safe areas, accessible UI, loading/error/empty states, platform notes and Expo validation.

> Versions used by the starter app: React Native 0.85.3, Expo 56.0.11, React 19.2.3.

## How to use

1. Open a day folder.
2. Read `README.md` for Level 1, Level 2 and Level 3 answers.
3. For UI-based days, copy `App.js` into `../starter/App.js` and run the starter app.
4. Keep your own implementation in a separate branch or fork.

```bash
cd starter
npm install
npm run start
npm run doctor
```

## Solution index

| Day | Solution | Lesson | Outcome |
| --- | :------- | :----- | :------ |
| 01 | [React Native Overview](./day-01/README.md) | [Lesson](../01_Day_React_Native_Overview/01_react_native_overview.md) | Build a first reusable LessonCard and write production-risk notes. |
| 02 | [Environment Setup](./day-02/README.md) | [Lesson](../02_Day_Environment_Setup/02_environment_setup.md) | Document setup commands, simulator/device checks, and expo-doctor validation. |
| 03 | [Expo First App](./day-03/README.md) | [Lesson](../03_Day_Expo_First_App/03_expo_first_app.md) | Replace the default app with a polished welcome screen. |
| 04 | [Core Components](./day-04/README.md) | [Lesson](../04_Day_Core_Components/04_core_components.md) | Use core components with accessible labels and safe-area layout. |
| 05 | [Styling and Layouts](./day-05/README.md) | [Lesson](../05_Day_Styling_Layouts/05_styling_layouts.md) | Create a responsive card layout with design tokens and Flexbox. |
| 06 | [Props and Reusable UI](./day-06/README.md) | [Lesson](../06_Day_Props_Reusable_UI/06_props_reusable_ui.md) | Extract reusable buttons/cards with explicit props. |
| 07 | [State and Events](./day-07/README.md) | [Lesson](../07_Day_State_Events/07_state_events.md) | Handle press/input events with safe state updates. |
| 08 | [Lists, Keys and FlatList](./day-08/README.md) | [Lesson](../08_Day_Lists_Keys_FlatList/08_lists_keys_flatlist.md) | Render a FlatList with stable keys, empty state and separator. |
| 09 | [Forms and Inputs](./day-09/README.md) | [Lesson](../09_Day_Forms_Inputs/09_forms_inputs.md) | Build a validated mobile form with keyboard handling. |
| 10 | [Navigation Basics](./day-10/README.md) | [Lesson](../10_Day_Navigation_Basics/10_navigation_basics.md) | Create a stack navigator and document install steps. |
| 11 | [Navigation and Deep Linking](./day-11/README.md) | [Lesson](../11_Day_Navigation_Deep_Linking/11_navigation_deep_linking.md) | Add linking config and route-safe navigation notes. |
| 12 | [Fetching APIs](./day-12/README.md) | [Lesson](../12_Day_Fetching_APIs/12_fetching_apis.md) | Fetch data with abort, loading, error, empty and retry states. |
| 13 | [Local Storage](./day-13/README.md) | [Lesson](../13_Day_AsyncStorage_SecureStore/13_asyncstorage_securestore.md) | Persist theme preferences and keep secrets in SecureStore. |
| 14 | [Images, Icons and Assets](./day-14/README.md) | [Lesson](../14_Day_Images_Icons_Assets/14_images_icons_assets.md) | Render local/remote images and icon usage notes. |
| 15 | [Theming and Dark Mode](./day-15/README.md) | [Lesson](../15_Day_Theming_Dark_Mode/15_theming_dark_mode.md) | Implement light/dark design tokens using useColorScheme. |
| 16 | [Context and State Management](./day-16/README.md) | [Lesson](../16_Day_Context_State_Management/16_context_state_management.md) | Use a small reducer-backed context provider. |
| 17 | [Animations and Gestures](./day-17/README.md) | [Lesson](../17_Day_Animations_Gestures/17_animations_gestures.md) | Add a measured fade/scale animation and gesture notes. |
| 18 | [Device APIs](./day-18/README.md) | [Lesson](../18_Day_Device_APIs/18_device_apis.md) | Handle permissions for location/notifications/haptics safely. |
| 19 | [Offline First Apps](./day-19/README.md) | [Lesson](../19_Day_Offline_First/19_offline_first.md) | Design optimistic updates and retry queue notes. |
| 20 | [Performance](./day-20/README.md) | [Lesson](../20_Day_Performance/20_performance.md) | Optimize lists with memoization and measured bottleneck notes. |
| 21 | [Accessibility](./day-21/README.md) | [Lesson](../21_Day_Accessibility/21_accessibility.md) | Add labels, roles, hitSlop, contrast and large-text checks. |
| 22 | [Testing](./day-22/README.md) | [Lesson](../22_Day_Testing/22_testing.md) | Add RNTL test examples and behavior-oriented assertions. |
| 23 | [TypeScript](./day-23/README.md) | [Lesson](../23_Day_TypeScript/23_typescript.md) | Type props, navigation params and API data. |
| 24 | [Architecture](./day-24/README.md) | [Lesson](../24_Day_Architecture/24_architecture.md) | Propose a feature-based production folder structure. |
| 25 | [Authentication](./day-25/README.md) | [Lesson](../25_Day_Authentication/25_authentication.md) | Build auth screen logic with secure token handling notes. |
| 26 | [Maps and Location](./day-26/README.md) | [Lesson](../26_Day_Maps_Location/26_maps_location.md) | Show map/location patterns and privacy-first permission copy. |
| 27 | [Push Notifications](./day-27/README.md) | [Lesson](../27_Day_Push_Notifications/27_push_notifications.md) | Register push tokens and configure notification channels notes. |
| 28 | [Build with EAS](./day-28/README.md) | [Lesson](../28_Day_Build_EAS/28_build_eas.md) | Create EAS profiles and pre-build validation checklist. |
| 29 | [App Store Release](./day-29/README.md) | [Lesson](../29_Day_App_Store_Release/29_app_store_release.md) | Prepare store assets, privacy labels and release checklist. |
| 30 | [Final Project and Conclusions](./day-30/README.md) | [Lesson](../30_Day_Final_Project/30_final_project.md) | Specify a complete offline habit tracker final project. |
