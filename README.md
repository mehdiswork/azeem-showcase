# Azeem Showcase

An Arabic-first mobile prototype for exploring event venues and hospitality services. The demo takes a guest from discovery and search through favorites, a booking review, and simulated payment and order screens.

## What is included

- Expo and React Native screens, navigation, reusable components, theme, and right-to-left layout from the self-contained Azeem mobile prototype.
- Local demo listings for venues, hosts, and hospitality services. The app uses fictional profiles and original neutral illustrations.
- The standalone website booking-window and preparation-time helpers in [`web-example/bookingWindows.ts`](web-example/bookingWindows.ts).

The repository contains the mobile demo and the web utility. End-to-end booking, account verification, and payment screens are UI simulations driven by local data. The production website, server integrations, brand artwork, and production configuration are outside the demo.

## Run locally

Install Node.js 22 or newer, then run:

```bash
npm ci
npm run web
```

For the native Expo preview, run `npm start` and open the app in a compatible Expo Go client or emulator. `npm run android` and `npm run ios` open the respective simulators when available.

For a local preview, use fictional details. The onboarding and booking navigation do not send SMS messages, charge cards, or contact a server.

## Check the source

```bash
npm run typecheck
npm run build:web
```
