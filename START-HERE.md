# START HERE — ZimzDaylight

0.1.2 landscape alignment fix. TightWad Software. Separate from frozen ZimzRadar.

Open with GitHub Pages (Settings → Pages → Deploy from branch → main / root) or run python3 -m http.server 8000 locally. Use HTTPS or localhost for geolocation and service workers.

Implemented: USNO approximate engine, current location with local fallback/manual entry, fixed-now rotating 24-hour dial, all eight solar events, countdowns until sunset and nautical dusk, total daylight and day-to-day change, offline shell. No external runtime libraries or API requests for solar data. Device timezone must match current location. Use a Safari shortcut if installed standalone location permissions fail, as experienced with ZimzRadar.

Field test: grant location, compare all events with trusted tables, observe dial orientation as time advances, verify countdowns and after-event labels, deny permission and test manual entry, test offline after successful shell cache, test DST and polar dates, check phone and tablet layouts. Widget, annual graph, date browsing and ride calculator are deferred. No physical-device test completed by assistant. SVG icon is provisional; verify iOS home-screen appearance. Do not conflate numerical resolution with accuracy.

ZimzRadar 0.4.0 location-aware widget and iPad work deferred to MacBook development. No changes to that repository.

## v0.1.1 — approved opening layout (2026-12-13)

Three-column Event / Morning / Evening table, ordered astronomical twilight, Can / Can't see, civil twilight, sunrise / sunset. Row colors correspond to solar bands. Three daily statistics: daylight (above −0.833°), usable light (above −12°, not a safety guarantee), and daylight change versus yesterday at the same coordinates. Both countdowns and fixed-now dial are unchanged. Owner approved layout; device rendering still requires field testing. Offline shell cache version advanced. No changes to solar engine or location logic.

## v0.1.2 — landscape alignment (2026-12-13)

Owner verified v0.1.1 portrait rendering on iPhone and reported misaligned landscape layout. Group dial and current time in one panel; group countdowns, table and totals in another. Explicitly align panels side by side in landscape widths of at least 600 CSS pixels; retain stacked portrait layout. Omit zero minutes in daily change. Advance offline cache version. No solar-engine or location changes. Landscape and portrait regression testing pending.
