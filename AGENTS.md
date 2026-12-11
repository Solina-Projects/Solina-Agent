# AGENTS.md

Solina Agent is the Android app only (Kotlin, Gradle). Read [CONTRIBUTING.md](CONTRIBUTING.md) and [android/BUILDING.md](android/BUILDING.md) first.

- Do not rename the Kotlin package `com.openminis.app` or the Gradle `namespace`; only the `applicationId` is ours.
- New code goes in new files (`io.github.nanomuse.*`); an edit inside an upstream file carries a `// nanoMuse:` comment.
- Our strings live in `res/values*/nm_strings.xml` with `nm_` keys; every locale carries every key (`NmStringsParityTest`).
- Commits follow Conventional Commits and carry a DCO sign-off (`git commit -s`).
- No secrets: `android/keystore.properties` and `*.keystore` stay git-ignored.
- Tests: `cd android/src/android && ./gradlew :app:testDebugUnitTest --tests 'io.github.nanomuse.*' --console=plain --no-daemon`
