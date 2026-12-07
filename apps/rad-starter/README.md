# RAD job app starter

Use this project to build the same inspection-job app with Batoi UIF’s native rendering engine, Capacitor, or React Native. Each build includes the job list, edit form, required-title validation, and offline sample data. Edit [the shared controller and screens](src/job-app.ts) or [the sample jobs](src/job-fixtures.ts) once, then rebuild any target.

## Set up the workspace

From the UIF repository root, run `npm ci` with Node.js 22.13 or later on the 22.x line. Builds use the native tooling for the platform you choose.

- **iOS** requires macOS, Xcode, and an iOS Simulator runtime. Use Xcode 26 or later for Capacitor. For React Native, install CocoaPods and run `npm run setup:ios -w @batoi/uif-rad-react-native` after installing npm dependencies. The setup uses the pinned `Podfile.lock`.
- **Android** uses the shell Gradle wrapper on macOS or Linux. Set `ANDROID_HOME` and `JAVA_HOME`. Use SDK Platform 36 and JDK 21 for Batoi UIF and Capacitor. For React Native, install SDK Platform 37, Build Tools 37.0.0, and NDK 27.1.12297006. The [React Native host guide](../rad-react-native/README.md) covers its JDK setup.

## Select a target

```sh
npm run rad:build -- --list
npm run rad:build -- --target uif --platform ios
npm run rad:build -- --target capacitor --platform android
npm run rad:build -- --target react-native --platform ios
```

Every target accepts both `ios` and `android`. The command prints the artifact path after the build. Each artifact contains its JavaScript, so you can launch it offline.

| Target | iOS Simulator app | Android local APK |
| --- | --- | --- |
| `uif` | `apps/rad-native/dist/ios/Build/Products/Debug-iphonesimulator/RadEngine.app` | `apps/rad-native/android/app/build/outputs/apk/debug/app-debug.apk` |
| `capacitor` | `apps/rad-capacitor/ios/App/build/Build/Products/Debug-iphonesimulator/App.app` | `apps/rad-capacitor/android/app/build/outputs/apk/debug/app-debug.apk` |
| `react-native` | `apps/rad-react-native/dist/ios/Build/Products/Release-iphonesimulator/RadInspection.app` | `apps/rad-react-native/android/app/build/outputs/apk/release/app-release.apk` |

On a booted iOS simulator, install with `xcrun simctl install booted <app-path>` and open the app from the Home Screen. On a connected Android emulator or device, use `adb install -r <apk-path>`. To verify the workflow, open a job, save with a blank title, then enter a valid title and save. Relaunch to check that the title persists.

## Configure the app

| Target | Sample app ID | Minimum iOS / Android | Host configuration |
| --- | --- | --- | --- |
| Batoi UIF | `com.batoi.uif.radengine` | 15.1 / API 33 | [Native host](../rad-native/) |
| Capacitor | `com.batoi.uif.radpilot` | 15.0 / API 24 | [Capacitor host](../rad-capacitor/) |
| React Native | `com.batoi.uif.radnative` | 15.1 / API 24 | [React Native host](../rad-react-native/) |

Each sample ID installs as a separate app, with its own saved titles. The starter does not migrate data between targets. It uses fixtures for the RAD data client.

To set your app ID, change `PRODUCT_BUNDLE_IDENTIFIER` in the selected Xcode app target and `applicationId` in its Android `app/build.gradle`. For Capacitor also update [its app config](../rad-capacitor/capacitor.config.ts) and Android URL scheme if your app uses one. Configure iOS capabilities in Xcode and Android permissions in the host’s `AndroidManifest.xml`. The starter builds unsigned iOS simulator apps and locally signed Android APKs. For distribution, use your own signing configuration and build through Xcode or Gradle.
