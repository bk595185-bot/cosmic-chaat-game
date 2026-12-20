# Cosmic Chaat – Android starter

This is a starter wrapper for the existing web game. It is **not yet an AdMob-enabled app**.

## Files
- `index.html` – current game page
- `package.json` – Capacitor dependencies
- `capacitor.config.json` – Android app identity and web directory
- `.github/workflows/android-build.yml` – cloud build workflow

## Next
The Android platform project must be generated with Capacitor, then Google Mobile Ads SDK / a compatible Capacitor ads plugin must be integrated and tested using test ads. Do not use live ads during development. Do not publish until app, privacy policy, consent, and ad implementation are reviewed.

## Build preparation
Run `npm install`, then `npx cap add android`, then `npx cap sync android`. The GitHub workflow expects the `android/` platform project to be committed after generation.
