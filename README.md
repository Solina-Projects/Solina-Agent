# Solina Agent

Solina Agent is an Android app: a personal agent that runs on your phone, with Persian and Arabic (right to left) among its languages. It is built on OpenMinis 1.13 and is GPL-3.0-or-later.

This repository holds the Android app only.

## Layout

```
android/src/android   the app (Kotlin, Gradle); ours lives in io.github.nanomuse.* and res/values*/nm_strings.xml
android/src/shared    files shared with the app's build (bashism rules)
android/deps          native dependencies (proot, ish, ffmpeg, lame, rclone-mobile)
scripts/android       native build, APK checks
scripts/rebrand.py    sets the application id, product name and version; idempotent
assets/               brand art and avatar presets
```

## Build

See [android/BUILDING.md](android/BUILDING.md). In short: JDK 21, NDK r27c, then

```sh
bash scripts/android/build-natives.sh
cd android/src/android && ./gradlew :app:assembleDebug --console=plain --no-daemon
```

## Signing

Release builds use the key named in `android/keystore.properties` (git-ignored; `storeFile`, `storePassword`, `keyAlias`, `keyPassword`; use an absolute `storeFile`). Without that file the build falls back to the debug key. Never commit a keystore or its passwords.

## Application id

`io.github.solinaprojects.agent`. The Kotlin package `com.openminis.app` and the Gradle namespace stay as they are.
