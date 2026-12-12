# START HERE — ZimzDaylight

0.1.0 initial web interface. TightWad Software. Separate from frozen ZimzRadar.

Open with GitHub Pages (Settings → Pages → Deploy from branch → main / root) or run python3 -m http.server 8000 locally. Use HTTPS or localhost for geolocation and service workers.

Implemented: USNO approximate engine, current location with local fallback/manual entry, fixed-now rotating 24-hour dial, all eight solar events, countdowns until sunset and nautical dusk, total daylight and day-to-day change, offline shell. No external runtime libraries or API requests for solar data. Device timezone must match current location. Use a Safari shortcut if installed standalone location permissions fail, as experienced with ZimzRadar.

Field test: grant location, compare all events with trusted tables, observe dial orientation as time advances, verify countdowns and after-event labels, deny permission and test manual entry, test offline after successful shell cache, test DST and polar dates, check phone and tablet layouts. Widget, annual graph, date browsing and ride calculator are deferred. No physical-device test completed by assistant. SVG icon is provisional; verify iOS home-screen appearance. Do not conflate numerical resolution with accuracy.

ZimzRadar 0.4.0 location-aware widget and iPad work deferred to MacBook development. No changes to that repository.
