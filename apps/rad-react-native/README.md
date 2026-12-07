# UIF RAD pilot for React Native

This native host uses the same typed screen definitions, job controller, sample data, and validation as the UIF web and Capacitor examples. It renders the list and edit form with React Native views, handles Android Back from the editor, and saves sample titles in the app's Async Storage database.

## Run on iOS or Android

Run `npm ci` from the repository root. Use a Node.js version supported by React Native 0.88.1, such as Node.js 22.13 or later on the 22.x line.

- For iOS, install Xcode and CocoaPods. From `apps/rad-react-native`, run `bundle install` and `bundle exec pod install --project-directory=ios`. Use the generated `RadInspection.xcworkspace` in Xcode to select a signing team for a physical device.
- For Android, install Android Studio, JDK 17, and the SDK, build tools, and NDK versions pinned in `android/build.gradle`. Start an emulator or connect a device before running the app. [React Native environment setup](https://reactnative.dev/docs/0.88/set-up-your-environment)

Start Metro from the repository root in one terminal, then launch the target in another:

```sh
npm --workspace @batoi/uif-rad-react-native run start
npm --workspace @batoi/uif-rad-react-native run ios
npm --workspace @batoi/uif-rad-react-native run android
```

Use the target-specific command for the device or simulator you want to run. The iOS bundle ID and Android application ID both use `com.batoi.uif.radnative`.

## Validate the pilot

Type checking, the renderer tests, and standalone Metro builds can run without the native SDKs:

```sh
npm --workspace @batoi/uif-rad-react-native run typecheck
npm --workspace @batoi/uif-rad-react-native test
npm --workspace @batoi/uif-rad-react-native run bundle:ios
npm --workspace @batoi/uif-rad-react-native run bundle:android
```

On each platform, open a sample job, submit a whitespace-only title, and check that the field shows the required error. Save a valid title and restart the app to verify persistence. Check that Cancel and Android Back discard unsaved text. With the keyboard open, verify that the field and Save button remain reachable. Use VoiceOver or TalkBack to check the field label, error, and focus return to the job list.

The sample uses local data. Staging RAD authentication, photo capture, and server sync still need a staging API and device testing.

The native project scaffolding comes from the React Native Community template. Its MIT notice is in `LICENSE.template`.
