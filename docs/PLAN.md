# Plan

**Goal:** when something happens to a stock I follow, tell me quickly and show the proof.

## Setup

- Node 24, pinned in `.nvmrc`
- Expo SDK 58 (React Native 0.88, React 19.3), TypeScript, Expo Router
- Screens live in `app/` at the project root, not the template's `src/app/`

| Package | Why |
| --- | --- |
| `expo-router` and the packages it requires | Navigation, and opening a screen from a notification |
| `@react-native-async-storage/async-storage` | Saved prices, settings, past alerts |
| `expo-notifications` | Local notifications |
| `jest`, `jest-expo`, `@types/jest` (dev only) | Tests for the rules |

The chart is drawn with plain `View` bars, so it needs no chart package.

## Routes

| File | Screen |
| --- | --- |
| `app/(tabs)/index.tsx` | My Stocks |
| `app/(tabs)/alerts.tsx` | Alerts |
| `app/(tabs)/demo.tsx` | Demo Controls |
| `app/company/[symbol].tsx` | Company |
| `app/results/[symbol].tsx` | Results |

## Phases

### Phase 0: Plan
- [x] Write this file
- [ ] Plan approved

### Phase 1: Setup, navigation, colours and text styles
- [ ] 1.1 Create the Expo app on Node 24; it opens on a phone
- [ ] 1.2 Three tabs, plus empty Company and Results screens
- [ ] 1.3 Colours and text styles, with fixed-width digits

### Phase 2: Demo data and My Stocks
- [ ] 2.1 JSON for 6 companies, with types; made-up values marked as sample
- [ ] 2.2 Price and change formatting, with tests
- [ ] 2.3 My Stocks list: name, price, change, last updated, "Results out", "Demo data"

### Phase 3: Company screen
- [ ] 3.1 Price, what changed, 4 key numbers
- [ ] 3.2 Small chart, with a text summary for screen readers
- [ ] 3.3 Sections that open on tap

### Phase 4: Saved data and slow network
- [ ] 4.1 Save and read prices with AsyncStorage
- [ ] 4.2 Simulated request: normal, Slow 4G, offline
- [ ] 4.3 The 0, 2 and 7 second states as a tested function
- [ ] 4.4 Ignore late responses that are older than what is shown, with tests
- [ ] 4.5 Connect to the Company screen, with Retry

### Phase 5: Results screen
- [ ] 5.1 Revenue, profit, margin, each with definition, period and source
- [ ] 5.2 Tata Power's two figures: statutory first, management below, one-line explanation

### Phase 6: Notifications
- [ ] 6.1 Rule function returning send, silent or in-app plus a reason, with tests
- [ ] 6.2 Permission, Android channel, and sending a local notification
- [ ] 6.3 Tap opens the exact Results screen, including when the app was closed
- [ ] 6.4 In-app message when that company is already open

### Phase 7: Alerts and Demo Controls
- [ ] 7.1 Past alerts, each with its reason
- [ ] 7.2 Settings: followed stocks, quiet hours, WhatsApp only or both
- [ ] 7.3 Demo Controls: Slow 4G, Offline, Results filed, WhatsApp already sent, Reset

### Phase 8: Checks and README
- [ ] 8.1 iPhone and Android: small phone, large text, screen reader
- [ ] 8.2 README and a final pass over DECISIONS.md

Phases 4 to 6 use small temporary buttons on the Demo Controls tab for testing. Phase 7 turns them into the final screen.
`docs/DECISIONS.md` starts in Phase 1 and gets a short note whenever a real choice is made.

## Notification rules

Checked in this order; the first match wins.

| # | Situation | Result |
| --- | --- | --- |
| 1 | Stock not followed | silent |
| 2 | Filing already handled | silent |
| 3 | That company is open now | in-app |
| 4 | WhatsApp delivered it, and the user has not chosen both | silent |
| 5 | Quiet hours | silent |
| 6 | Anything else | send |

"Silent" means no phone notification. The alert still appears in past alerts with its reason, except duplicates.

"Company is open" is rule 3 because the user is already looking at the app, so an in-app message does not disturb them.

## Slow network states

With a saved price that is 20 minutes old:

| Time | Screen |
| --- | --- |
| 0 sec | Saved page with "20 min old" |
| 2 sec | Same page, plus a small "Updating" label |
| 7 sec | "Couldn't update" with Retry; saved data stays |

- Every price has a timestamp. A response replaces the saved price only if its timestamp is newer.
- A response that arrives after 7 seconds is still used if it is newer, and it clears the error.
- With no saved data, show a simple loading state.

## Demo data

- Given in the brief: TCS price ₹2,506.00, down 0.51%, 1 Jan 2027; TCS Q2 FY27 revenue ₹73,188 Cr, up 11.2%; both Tata Power revenue figures.
- Every other value is made up and marked as sample data.
- No network calls. EquiSense is not called or scraped.

## Risks

- **Tap when the app was closed.** Expo Go may open its own home screen instead of this app. Test it at step 6.3; if it fails, use a development build.
- **Testing devices.** This Mac has no Xcode and no Android emulator, so checks need real phones.
- **Simulated filing.** The phone creates the alert itself. A real product needs a server and push notifications, because a closed app cannot detect a filing.

## Questions to settle

- [ ] README questions 5, 6 and 7: are they A (notifications), B (slow 4G) and C (two revenue figures)?
- [ ] Quiet hours: 10 pm to 7 am by default?
- [ ] Is the rule order above right?
