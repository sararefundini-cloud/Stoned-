# Scripture Ripples (iOS wrap)

This folder is a [Capacitor](https://capacitorjs.com/) project that bundles the Scripture Ripples web app for the Apple App Store. The live website is not changed by these files.

- **App name:** Scripture Ripples
- **Bundle ID:** `com.sararefundini.scriptureripples`
- **Web assets:** everything under `www/` is packaged inside the app and loads with no remote server URL, so the graph, KJV text, and Matthew Henry concise commentary work offline.

Native features (share sheet, on-device Preferences for Build Your Pond, haptics, Safari windows (SFSafariViewController) for external links, parchment splash and status bar) run only when the app is opened inside Capacitor. In a regular browser the existing web behavior is unchanged.

## Build on a Mac (Xcode)

You need Xcode, CocoaPods, and a signing team.

```bash
cd sr_ios
npm install
npx cap sync ios
cd ios/App && pod install && cd ../..
npx cap open ios
```

Then sign the app in Xcode and run it on a device or simulator.

## Build without a Mac

Use a cloud iOS builder such as Codemagic or Ionic Appflow. Point it at this project, run `npm install` and `npx cap sync ios`, then let the service run CocoaPods, sign, and produce an `.ipa`. The exact remaining App Store steps are in `APP_STORE_NOTES.md`.

Do not edit `ios/App/App/public/` by hand; it is overwritten by `npx cap sync ios`.

## Current wrap (November 23, 2026)

The web assets in `www/` are the current Scripture Ripples build (split `app.html` plus `data/`, with the Commonplace Book layer). The app opens `app.html` directly:

- `capacitor.config.json` (and the iOS copy) set `server.appStartPath` to `app.html`.
- `www/index.html` is a full copy of `app.html`, not a redirect, so a fallback still loads the app.
- `app.html` includes `<script src="sr-capacitor-bridge.js"></script>`. The same tag is on `privacy.html` and `support.html`.
- The service worker is not registered when `window.Capacitor.isNativePlatform()` is true, so a cache cannot hide the packaged files.
- The bridge hides the splash screen on a direct `app.html` load (`launchAutoHide` is false).
- Outside `http(s)` links, including `target=_blank`, open with the Capacitor Browser plugin (SFSafariViewController). Relative in-app pages and KJV verse reading stay in the web view.
- Commonplace Book storage (`scripture-ripples.fun.v1`) is included in the on-device Preferences keys the bridge mirrors.

Do not put a service worker or a GitHub Pages redirect in the iOS package. After any change to `www/` or `capacitor.config.json`, run `npx cap sync ios` again.

## App Store settings

- Bundle ID: `com.sararefundini.scriptureripples`
- Display name: Scripture Ripples
- Version 1.0, build 1 (Codemagic increments the build number before each upload)
- iPhone only, portrait orientation (this matches the App Store screenshots)
- `ITSAppUsesNonExemptEncryption` is false
- Privacy manifest: `ios/App/App/PrivacyInfo.xcprivacy` (no tracking, no collected data types; UserDefaults reason CA92.1 for on-device saves)

The signed iPhone build is meant to be made with the `codemagic.yaml` workflow in this folder, which runs `npm ci`, `npx cap sync ios`, `pod install`, increments the build number, and uploads to TestFlight.
