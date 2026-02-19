# Mini Delivery App (React Native + Expo)

A delivery workflow demo focused on **architecture**, **offline-first behavior**, **background location tracking**, and **post-shipment payment selection**.

## Tech Stack

- Expo (React Native + TypeScript)
- React Navigation (stack)
- AsyncStorage for persistence
- Expo Network for online/offline awareness
- Expo Location + TaskManager for background location updates
- React Native Maps for live tracking visualization

## Setup Instructions

1. Install dependencies:
   ```bash
   npm install
   ```
2. Run the app:
   ```bash
   npm run start
   ```
3. Open on Android/iOS simulator/device from Expo CLI.

> Background location tracking is best validated on a physical device.

## Feature Coverage

### 1) Main Order Hub (`OrderListScreen`)
- Consolidates remote fallback orders and local orders.
- Pull-to-refresh support.
- Unsynced items clearly labeled (`Pending Sync`).
- Item display includes Order ID, Sender, Recipient, Status.
- Navigation rules:
  - `In Transit` ➜ Tracking
  - Others ➜ Order Details
- Includes a prominent `Create Request` button.

### 2) Create Delivery Request (`CreateRequestScreen`)
- Fields: Recipient Name, Address, Contact Information.
- Offline-first creation:
  - Creates local order immediately.
  - Marks unsynced when offline.
  - Appears in Order Hub right away.
- After creation, routes to Payment Selection.

### 3) Payment Selection (`PaymentSelectionScreen`)
- Online and COD options.
- If offline:
  - Online payment disabled.
  - COD still enabled.
- Payment method and status shown throughout order views.

### 4) Order Details (`OrderDetailsScreen`)
Displays:
- Shipment details
- Delivery status
- Payment method
- Payment status
- Sync status

### 5) Delivery Tracking (`TrackingScreen`)
- Shows map + animated delivery marker.
- Simulated movement through predefined route coordinates.
- Supports order completion (`Mark Delivered`).

### 6) Mandatory Background Location Tracking
- Permission handling:
  - Foreground + background location permissions requested.
- Android foreground service:
  - Persistent notification while tracking.
- iOS background mode enabled (`UIBackgroundModes: location`).
- Battery-conscious defaults:
  - Balanced accuracy
  - 50m distance interval
  - 30s time interval
  - auto-pause updates
- Persists location history in local storage.

## Architecture Notes

Code is split by responsibility:

- `src/services`: network/api/location logic
- `src/repositories`: persistence access
- `src/context`: state orchestration & use-case operations
- `src/screens`: UI and user flow
- `src/components`: reusable UI pieces
- `src/types`: shared domain types

## Key Technical Decisions (with justification)

1. **Context + repository/service split instead of direct screen-side fetch/storage**  
   This keeps UI thin and improves scalability. Screens only request actions/state. Data and infra concerns stay in dedicated layers.

2. **Expo Location + TaskManager for background tracking**  
   Provides cross-platform location tracking with built-in Android foreground service support and iOS background mode integration, reducing native complexity while still covering mandatory requirements.

## Security Considerations

- HTTPS remote endpoint configured in `apiClient`.
- Standardized headers (`Authorization`, client metadata).
- Location history stored locally and capped to reduce retention risk.
- No hardcoded sensitive production credentials (demo token only).

## AI Usage Note

AI was used to accelerate scaffolding, architecture drafting, and requirement-to-feature mapping. All final implementation choices were reviewed and can be explained/defended (data flow, offline strategy, background tracking configuration, and payment constraints).
