# ZimzDaylight Scriptable widget 0.1.0

## Install on iPhone
1. Install/open Scriptable (same app used for ZimzRadar).
2. Open https://raw.githubusercontent.com/doctorzimmy/ZimzDaylight/main/widgets/ZimzDaylight.js and copy the entire script.
3. In Scriptable tap +, paste, and name the script ZimzDaylight. Run it once in the app and allow location while using the app if requested. Default preview is medium.
4. Return to Home Screen, touch and hold empty space, tap Edit / Add Widget (or +), search Scriptable, select small or medium, and add it.
5. Touch and hold the new widget, choose Edit Widget, select ZimzDaylight as Script, and choose Open URL for When Interacting if offered. Leave Parameter blank. Tap outside.
6. Repeat for the other size if desired. To preview small in Scriptable, use the actual small Home Screen widget; normal in-app run previews medium.

## Design
Small: four solar event times, two countdowns, update timestamp, no dial. Medium: same information plus 24-hour dial with fixed white now pointer, clockwise future and upright labels. Palette matches web app. One script automatically detects size; large uses medium layout, lock-screen families not supported. Widget tap opens web app; missing location opens Scriptable to grant access. Last known coordinate fallback in Keychain, separate from web app local storage. Cached fix timestamp displayed when fallback is used. No hardcoded coordinates, geocoding, external astronomical services or runtime downloads. Device timezone must match physical location. iOS manages actual refresh; 15 minutes is a requested earliest refresh, not guaranteed. Dial and countdown are snapshots. Do not interpret countdown as safe unlit riding time.

## Maintenance and test
Widget version independent of web version (currently 0.1.3). Embedded solar.js is a verbatim copy of blob 6c44ee91308f6c8aac5cc5abd1da8c73972f9f84, for one-paste offline installation. Regenerate embedded engine whenever solar.js changes. VISIBILITY = "nautical" remains provisional; switch to civil only when owner approves coordinated web/widget change. Test both sizes on device, permission denied, last-known fallback, location changes, device zone changes, midnight, DST, and missing twilight events in northern Scotland. No device test yet. Scriptable API references: https://docs.scriptable.app/ . Update by replacing the entire script, not adding a second copy. No modification to ZimzRadar.
