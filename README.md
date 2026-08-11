# Gamescom TG Search

Chrome extension that adds a live search field to filter the card list on:

- https://www.gamescom.global/de/epix/cards
- https://www.gamescom.global/en/epix/cards

It matches against each card's image `alt` text as you type.

## Load unpacked (dev)

1. Open `chrome://extensions`
2. Enable "Developer mode"
3. Click "Load unpacked" and select this folder

## Build

The `.github/workflows/build.yml` workflow packages the extension into a zip
on every push to `main` and uploads it as a build artifact. Pushing a tag
matching `v*` (e.g. `v1.0.0`) also creates a GitHub release with the zip
attached.
