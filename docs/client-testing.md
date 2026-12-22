# Prototypes on a client's phone

A client gets an app with one screen that lists the prototypes that are ready, and clicks through them. No backend is
needed: the data is made up, lives in memory and starts over when the app is closed.

**Status:** the client's version of the app, the list and the build settings are ready. Nothing has been sent yet. It
waits for the accounts below.

## What the client sees

| | Client | Team |
|---|---|---|
| List of prototypes | The first screen, only those marked `ready` | Library tab → Prototypes, all of them |
| Sample app, sign-in, library, compare screens | No | Yes |
| The button at the right edge of a prototype | Back to the list | Variants and every state |

- The version is chosen when the app is built: `EXPO_PUBLIC_AUDIENCE=client` (`apps/mobile/src/lib/audience.ts`).
- The list is `apps/mobile/src/features/prototypes.ts`. `scripts/new-prototype.mjs` adds each new prototype with
  `ready: false`. The designer decides when the client may see it (*"Mark the prototype … ready for the client"*).
  Then it needs one sentence for the client (`description`) and its first real screen (`start`).
- A prototype that isn't ready is only missing from the list. Its code is still in the build and a direct link opens
  it. Something the client must not see at all does not belong on the branch the build is made from.
- The client's version is always light, whatever the phone is set to: the switch for dark mode is in the sample app's
  Settings, which the client doesn't have.
- Each client has their own app, from their project's copy of this repository.

## On your own phone, without any store

Connect the iPhone to the Mac with a cable and say *"Put the client version on my phone"*. Claude Code runs
`npm run ios:client -- --device` (Android: `npm run android:client -- --device`). The phone asks you to trust the
computer and to turn on Developer Mode. With a free Apple account the app stops opening after 7 days and has to be
installed again.

## Accounts (a person creates them and signs in)

| Account | For | Status |
|---|---|---|
| Apple Developer, the company's (paid) | TestFlight | Waiting |
| Expo | Building in the cloud and the Android link. The code is uploaded to Expo's servers: agree on that with the client | Waiting |
| Google Play Console | Only if the client can't install from a link | Later |

## Build and send

Build profiles are in `apps/mobile/eas.json`: `client-ios`, `client-android`, `team-ios`, `team-android`. Run them
from `apps/mobile`, each only after the owner's yes: a build uploads the code and `submit` sends it to Apple.

| | iPhone | Android |
|---|---|---|
| Build | `npx eas-cli build --platform ios --profile client-ios` | `npx eas-cli build --platform android --profile client-android` |
| Send | `npx eas-cli submit --platform ios --profile client-ios` | Nothing: the build has a link |
| The client | Installs the TestFlight app and opens our link | Opens the link and allows the installation |
| Limits | External testers wait for Apple's Beta App Review of the first build. A build works for 90 days | The phone warns about an unknown app. Anyone with the link can install it |

The first time, `npx eas-cli init` connects the app to the Expo account (it writes the project's ID to `app.json`).

Not set up yet: sending changed screens without a new build (EAS Update). It needs the package `expo-updates` and the
project's ID, so it comes with the Expo account.

## Before the first build
- [ ] The app's own icon and splash screen. The base still has Expo's default ones.
- [ ] The app's name and ID in `project.config.json` (the ID can't change later).
- [ ] At least one prototype marked `ready`, checked on both simulators in the client version.

## Texts for TestFlight

Fill in the brackets. **Beta App Description:**
> Clickable prototypes of [app] for [client]. They show how the planned app will look and behave. All data is made up
> and nothing is sent anywhere.

**What to Test:**
> Choose a prototype from the list and go through it as you would in a real app. Tell us where you hesitated or what
> you expected to happen. The button at the right edge returns to the list.

**Notes for the review** (Sign-in required: no):
> This is a design prototype for a closed group of testers from our client. It needs no account. It has no backend:
> all content is sample data kept in memory, and the app makes no network requests.
