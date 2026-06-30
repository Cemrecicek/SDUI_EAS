# SDUI EAS Demo

A simple React Native + Expo demo project for testing EAS Build and EAS Update.

The app renders a campaign screen using a local schema-like structure instead of writing the whole UI directly in JSX. A basic `SduiRenderer` reads the schema and renders sections such as hero, campaign cards, and footer.

This is not a production-ready SDUI system. It is a small demo to show the idea of schema-driven UI and OTA updates with EAS Update.

## Features

- React Native with Expo
- EAS Build setup
- EAS Update / OTA update support
- Android development and preview builds
- Simple schema-driven campaign UI
- Two demo campaigns:
  - Back to School Discount
  - Summer Products Sale

## Development

Run the app with a development build:

```bash
npx expo start --dev-client
```

## Android Builds

Create a development build:

```bash
eas build --profile development --platform android
```

Create a preview build:

```bash
eas build --profile preview --platform android
```

The preview build can run without Metro and is useful for OTA update testing.

## OTA Update Test

After installing the preview APK, make a JavaScript or TypeScript change, then publish an update:

```bash
eas update --channel preview --message "Campaign content updated"
```

Close and reopen the app to receive the update.

## Notes

OTA updates can be used for JavaScript, TypeScript, text, style, and render logic changes.

A new native build is required when adding native dependencies, changing Expo SDK versions, or modifying native app configuration such as permissions, icons, or splash screen.

## Tech Stack

- React Native
- Expo
- EAS Build
- EAS Update
- TypeScript