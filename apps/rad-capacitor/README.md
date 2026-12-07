# UIF RAD pilot for iOS and Android

The Capacitor host bundles the existing portable inspection job list, edit form, and UIF web renderer. It starts with two sample jobs and saves edited titles using Capacitor Preferences. The sample works offline and opens the saved titles again after relaunch. Android Back returns from the editor to the list. The form also provides a Cancel button on both platforms.

## Build and run

Use Node.js 22 or later for the Capacitor CLI. Run these commands from the repository root. The native projects are included in `apps/rad-capacitor/ios` and `apps/rad-capacitor/android`.

The web-only workspace build (`npm --workspace @batoi/uif-rad-capacitor run build`) does not invoke the native CLI and still works on the repository's Node 20 baseline. npm can report engine warnings for native development tools during a Node 20 install; run `cap sync`, device builds, and native tooling on Node 22 or later. The root lockfile scopes the patched archive dependency to Capacitor CLI 8.6.3; review and remove that override once the CLI's own declared dependency is patched.

```sh
npm ci
npm --workspace @batoi/uif-rad-capacitor run sync
npm --workspace @batoi/uif-rad-capacitor run run:ios
npm --workspace @batoi/uif-rad-capacitor run run:android
```

`sync` builds the web bundle and copies it into both native projects. Each `run` command builds and syncs its target before selecting a simulator or connected device. You can also run `open:ios` or `open:android` after syncing to open the project in its IDE.

- iOS uses Swift Package Manager and requires Xcode 26 or later. Select a signing team in Xcode for a physical device or archive. The project includes the privacy manifest for Preferences. [Capacitor iOS setup](https://capacitorjs.com/docs/v8/ios)
- Android uses the bundled Gradle wrapper, JDK 21, and Android SDK Platform 36, as pinned by the generated Gradle project. Test with an up-to-date Android System WebView. Use Android Studio's signing workflow for a release build. [Capacitor Android setup](https://capacitorjs.com/docs/v8/android)

The pilot uses `com.batoi.uif.radpilot` as its bundle and application ID. Configure the intended distribution ID and signing in both projects before publishing.

## Verify on a device

Launch with networking disabled and open a job. Save a whitespace-only title and check that the error appears and focus returns to the field. Save a valid title, terminate the app, and relaunch to check that it persists. On Android, use Back from the edit form and verify it returns to the list without saving. On both platforms, verify that the focused field and Save button are reachable with the keyboard open.

The data client is a local fixture. Connecting it to staging RAD, adding the photo workflow, and verifying authenticated sync require the staging API and device testing.
