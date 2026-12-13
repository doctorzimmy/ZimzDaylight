# START HERE — ZimzDaylight

0.1.3 asset freshness fix. TightWad Software. Separate from frozen ZimzRadar.

Open with GitHub Pages (Settings → Pages → Deploy from branch → main / root) or run python3 -m http.server 8000 locally. Use HTTPS or localhost for geolocation and service workers.

Implemented: USNO approximate engine, current location with local fallback/manual entry, fixed-now rotating 24-hour dial, all eight solar events, countdowns until sunset and nautical dusk, total daylight and day-to-day change, offline shell. No external runtime libraries or API requests for solar data. Device timezone must match current location. Use a Safari shortcut if installed standalone location permissions fail, as experienced with ZimzRadar.

Field test: grant location, compare all events with trusted tables, observe dial orientation as time advances, verify countdowns and after-event labels, deny permission and test manual entry, test offline after successful shell cache, test DST and polar dates, check phone and tablet layouts. Widget available; annual graph, date browsing and ride calculator are deferred. No physical-device test completed by assistant. SVG icon is provisional; verify iOS home-screen appearance. Do not conflate numerical resolution with accuracy.

ZimzRadar 0.4.0 location-aware widget and iPad work deferred to MacBook development. No changes to that repository.

## v0.1.1 — approved opening layout (2026-12-13)

Three-column Event / Morning / Evening table, ordered astronomical twilight, Can / Can't see, civil twilight, sunrise / sunset. Row colors correspond to solar bands. Three daily statistics: daylight (above −0.833°), usable light (above −12°, not a safety guarantee), and daylight change versus yesterday at the same coordinates. Both countdowns and fixed-now dial are unchanged. Owner approved layout; device rendering still requires field testing. Offline shell cache version advanced. No changes to solar engine or location logic.

## v0.1.2 — landscape alignment (2026-12-13)

Owner verified v0.1.1 portrait rendering on iPhone and reported misaligned landscape layout. Group dial and current time in one panel; group countdowns, table and totals in another. Explicitly align panels side by side in landscape widths of at least 600 CSS pixels; retain stacked portrait layout. Omit zero minutes in daily change. Advance offline cache version. No solar-engine or location changes. Landscape and portrait regression testing pending.

## v0.1.3 — asset freshness and twilight field study (2026-12-13)

Owner confirmed portrait and landscape alignment in v0.1.2 on iPhone and desktop; both continued to display −0m 23s even though repository JavaScript already omitted zero minutes. Suspected mixed cached assets, not independently confirmed. Version CSS, scripts and manifest URLs; match those exact URLs in the offline shell, reload shell assets on installation and revalidate same-origin requests. Formatting expression unchanged; check displayed −23s after deployment and refresh. Offline regression test pending.

Open research question: should Can / Can't see represent civil (−6°) or nautical (−12°) twilight? Current implementation retains nautical for the labels, countdown and usable-light total until evidence supports a coordinated change. See docs/SOLAR-METHODOLOGY.md for the observation protocol. No change to solar engine, dial, layout or location behavior.

## Widget 0.1.0 — 2026-12-13

Standalone Scriptable script at [widgets/ZimzDaylight.js](widgets/ZimzDaylight.js), with [installation guide](widgets/README.md). Small = four event times, two countdowns, update timestamp; medium adds the fixed-now dial. Automatic location with locally cached fallback, local-only calculations using the verbatim web solar engine, device timezone, 15-minute requested refresh (iOS controls actual schedule), tap opens full app. Nautical visibility threshold retained pending empirical decision; one widget constant controls both visibility times and countdown. Web stays at 0.1.3. Device testing pending. Annual graph, date selection, ride calculator remain deferred. ZimzRadar unchanged.
