# MC Deck Check

[**Open MC Deck Check**](https://tombuzi.github.io/mc-deck-check/) · Current version: **0.22**

A compact, installable web app for building physical Marvel Champions: The Card Game decks from MarvelCDB deck lists. Check off the required copies of each card as you gather them.

## Features

- Import a MarvelCDB deck or published decklist by URL or numeric ID. Personal decks must be accessible through the public MarvelCDB API.
- Paste a deck link or choose from the last ten successfully loaded decks using the dropdown.
- Use the external-link button beside the loaded deck name to reopen the original deck or published decklist on MarvelCDB in the browser. The button is hidden for imports without a known MarvelCDB source.
- Compact checklist with quantities, checkmarks and progress; identity-specific cards are excluded.
- Linked cards are discovered from the English MarvelCDB card text (`Linked (Card Title)`), including card-type qualifiers. They are sorted into the normal aspect and card-type groups with a `(Linked)` suffix in English or `(Verknüpft)` in German. Cards without a regular aspect use the triggering card's aspect (or Unknown if neither has a regular aspect). Required quantities use the product's card count, not the deck count. They contribute to checklist progress, not the actual deck size. German names and images are taken from mc.yl.gs when available.
- Ally names include their subtitles, separated by ` * `.
- Cards are grouped by aspect, then by configurable groups of card types, separated by subtle lines.
- Default groups: allies, resources, player side schemes, all other types. Each group is sorted alphabetically.
- **Sort settings:** create, combine, remove and reorder groups; choose name (ascending/descending), type, quantity, printed play cost (ascending/descending) or expansion sorting. **All types separate** and **Restore default** provide quick presets.
- English and German interface, card names and images via the EN/DE switch.
- Tap the image icon beside a card to preview it. Close by tapping the image, the backdrop or the X. Previewing a card does not change its checkmark.
- On-demand persistent image cache (up to 50 entries; oldest entries removed first). Previously cached images can be displayed offline when their URLs are known. Browser storage limits and eviction policies still apply.
- Print the checklist or reset its checkmarks. Toggle **Headings** to label card-type group separators (including combined groups); the choice is stored locally and applies to printed checklists too.
- Checklist progress for the current deck, language, sorting preferences and deck history are stored locally on the device.
- App shell available offline once cached. Importing decks, retrieving uncached card data and loading new images require internet access.

## Install on Android

1. Open [MC Deck Check](https://tombuzi.github.io/mc-deck-check/) in Chrome.
2. Open the browser menu and select **Install app** (or **Add to Home screen**, then install if offered).
3. Open a deck on MarvelCDB and share its link with **MC Deck Check**, if the installed app is offered in the Android share menu.

Web Share Target support depends on the browser and operating system. Alternatively, paste the link into the app. No account is required for the checklist itself.

## Data sources

| Data | English | German |
| --- | --- | --- |
| Deck import | [MarvelCDB](https://marvelcdb.com/) | [MarvelCDB](https://marvelcdb.com/) |
| Card names and subtitles | MarvelCDB | [mc.yl.gs](https://mc.yl.gs/) |
| Card images | MarvelCDB | mc.yl.gs |

[German API documentation](https://mc.yl.gs/docs/api#/). Where German card names are unavailable, English names may be shown as a fallback. Missing images are reported in the preview.

## Development and hosting

The app is static HTML, CSS and JavaScript. No build step, backend or API key is required. GitHub Pages serves the root of the `main` branch over HTTPS.

- `index.html`: interface, deck import, sorting, localization and image previews.
- `manifest.webmanifest`: PWA installation and Web Share Target metadata.
- `sw.js`: offline app shell and a separate, persistent card image cache.
- `icon-192-v21.png` and `icon-512-v21.png`: application icons with an opaque blue background. `icon-512-maskable-v21.png`: separate Android adaptive icon with the same artwork scaled uniformly into the safe zone. Previous icons remain for compatibility.

For a new release, update the displayed version in `index.html`, increment the app-shell cache version in `sw.js`, and update this README and its changelog. Keep the image cache independent of app-shell releases so existing card images remain available. No reinstall should be required for ordinary updates.

The legacy JSON import is hidden from the normal interface; the implementation remains available internally.

## Changelog

- **0.22** — Add a direct link beside the deck title back to the original MarvelCDB deck or published decklist, including restored and recently loaded decks.
- **0.21** — Use the approved upright-card icon with a full-bleed uniform blue background, checkbox and rounded cards. Add a dedicated maskable Android icon to avoid unwanted white framing. Preserve app identity, checklist data and image cache.
- **0.20** — Re-export the transparent deck icon as 32-bit RGBA PNGs and use new icon filenames in the manifest and app cache. Preserve app identity and data. Android may still add its own launcher background.
- **0.19** — Localize the Linked card suffix to `(Verknüpft)` in German; English remains `(Linked)`.
- **0.18** — Sort Linked cards alongside ordinary cards according to their aspect, type and configured ordering. Append `(Linked)` to their names in both languages; migrate existing checklists without clearing checkmarks.
- **0.17** — Automatically add Linked cards, with product quantities, trigger headings, localized names and image previews. Existing checklists are upgraded without clearing checkmarks. Detection relies on the English API's card text and available card data.
- **0.16** — Optional card-type headings on group separators, including the first group in each aspect. The setting is saved locally and works in print.
- **0.15** — Sort each card-type group by printed play cost, ascending or descending. Ties are alphabetical; X-cost cards and cards without a cost follow fixed-cost cards in both directions. Existing checklists retrieve missing costs when cost sorting is enabled.
- **0.14** — New yellow deck-of-cards app icon with a checkbox, transparent background and bold navy outlines.
- **0.13** — Hide the JSON import section, add a version number to the footer, and refresh this README.
- **0.12** — Persistent, bounded image cache; remember successful image URLs.
- **0.11** — Tap the card image to close its preview.
- **0.10** — Card image previews and German card data from mc.yl.gs.
- **0.9** — English/German language switch.
- **0.8** — Dropdown with the last ten imported decks.
- **0.7** — Compact import controls; remove the demo button.
- **0.6** — Quick preset for separate card-type groups.
- **0.5** — Configurable sorting and card-type groups.
- **0.4** — Initial GitHub Pages release with compact checklist, identity-specific card filtering, ally subtitles and PWA support.

## Disclaimer

Unofficial fan tool. It is not affiliated with Marvel, Fantasy Flight Games, MarvelCDB or mc.yl.gs. Card names and images belong to their respective rights holders. The app does not validate deck-building rules.
