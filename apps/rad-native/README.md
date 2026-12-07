# Batoi UIF native rendering pilot

The iOS and Android apps render the same inspection-job workflow as the [UIF web example](../../examples/v4-rad/). They load a bundled copy of the shared TypeScript job controller, screen definitions, fixtures, and validation. The native host supplies local storage and renders the controller’s list and form descriptions. Tapping a job, submitting the field, and cancelling send actions back to the shared controller.

- iOS uses UIKit controls and JavaScriptCore, with `UserDefaults` for saved job titles. The deployment target is iOS 15.1.
- Android uses Android Views and Rhino, with `SharedPreferences` for saved job titles. The minimum is Android 13 (API 33), which provides the Java APIs used by Rhino.

Both apps run offline with sample jobs. This slice supports the portable list and single-field form contract.

## Build and run

Install the root workspace dependencies with `npm ci`. Run the commands below from the repository root. Both native builds bundle the shared app automatically.

| Target | Command | Local testing |
| --- | --- | --- |
| iOS Simulator | `npm run ios -w @batoi/uif-rad-native` | Open `apps/rad-native/ios/RadEngine.xcodeproj` in Xcode and run the `RadEngine` scheme on a simulator. The CLI build outputs `apps/rad-native/dist/ios/Build/Products/Debug-iphonesimulator/RadEngine.app`. |
| Android debug APK | `npm run android -w @batoi/uif-rad-native` | Set `ANDROID_HOME` to the Android SDK with platform 36 and use JDK 21. Install `apps/rad-native/android/app/build/outputs/apk/debug/app-debug.apk` with `adb install -r` or run the `apps/rad-native/android` project from Android Studio. |

On either platform, open a job, clear its title and tap **Save job** to verify required-field validation. Enter a new title and save, then relaunch the app to verify the edit persists.

The `RadEngine` scheme includes an iOS UI test for this flow. Run **Product → Test** on a simulator in Xcode. Run the shared bridge test with `npm exec vitest -- run apps/rad-native/native-app.test.ts` from the repository root.
