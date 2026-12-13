# ZimzDaylight

*Because the solar system doesn't have a billing department, and math is math.*

I bought an application that told me when the sun would set. Somewhere along the way, telling people when the sun would set became a recurring revenue opportunity.

The Earth rotates. The Earth revolves around the sun. Neither activity requires my credit card information.

So I built my own damn daylight app.

No advertisements. No subscriptions. No tracking. Just sunlight.

A TightWad Software project — maximizing consumer surplus since 2026.

## Status
0.1.2 development baseline. Solar calculations use approximate USNO solar coordinates and conventional horizon thresholds. All calculations local; device timezone must match location. No external astronomical services. See START-HERE.md for limitations and testing.

## Web interface

The v0.1.0 opening screen is implemented: fixed-now rotating dial, eight solar events, two countdowns, daily duration/change, automatic location with local fallback and manual coordinates, and offline shell. Enable GitHub Pages from main / root. Automated test file supplied; execution and physical device acceptance remain pending. Widget and additional views deferred.

## v0.1.1 — approved opening layout (2026-12-13)

Three-column Event / Morning / Evening table, ordered astronomical twilight, Can / Can't see, civil twilight, sunrise / sunset. Row colors correspond to solar bands. Three daily statistics: daylight (above −0.833°), usable light (above −12°, not a safety guarantee), and daylight change versus yesterday at the same coordinates. Both countdowns and fixed-now dial are unchanged. Owner approved layout; device rendering still requires field testing. Offline shell cache version advanced. No changes to solar engine or location logic.

## v0.1.2 — landscape alignment (2026-12-13)

Owner verified v0.1.1 portrait rendering on iPhone and reported misaligned landscape layout. Group dial and current time in one panel; group countdowns, table and totals in another. Explicitly align panels side by side in landscape widths of at least 600 CSS pixels; retain stacked portrait layout. Omit zero minutes in daily change. Advance offline cache version. No solar-engine or location changes. Landscape and portrait regression testing pending.
