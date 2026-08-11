# Gamescom TG Search

Chrome extension that adds a live search field to filter the card list on:

- https://www.gamescom.global/de/epix/cards
- https://www.gamescom.global/en/epix/cards

It matches against each card's image `alt` text, plus the `card_title` and
`card_number` looked up from `card_annotations.json` (keyed by the card's
image ID, i.e. the last path segment of the image URL with a `.png`
extension appended).

## Load unpacked (dev, from source)

1. Open `chrome://extensions`
2. Enable "Developer mode" (toggle, top right)
3. Click "Load unpacked" and select this folder

## Build

The `.github/workflows/build.yml` workflow packages the extension into a zip
on every push to `main` and uploads it as a build artifact. Pushing a tag
matching `v*` (e.g. `v1.0.0`) also creates a GitHub release with the zip
attached.

## Installing from the built zip

Chrome cannot load a `.zip` directly — it has to be an unpacked, extracted
folder. Steps:

1. Download the zip:
   - From a workflow run: go to **Actions** → the run → **Artifacts** →
     download `gamescom-tg-search-<version>.zip`.
     **Note:** GitHub wraps artifacts in an extra zip layer, so what you
     download here is itself a zip containing the real
     `gamescom-tg-search-<version>.zip` — you need to unzip **twice**
     before you reach `manifest.json`.
   - From a release: go to **Releases** → the tag → download the `.zip`
     asset directly. This one only needs to be unzipped **once**.
2. Extract the zip (once or twice, per above) to a folder you intend to
   keep around (e.g. `Documents\gamescom-tg-search`). Don't extract into
   `Downloads` or a temp folder — Chrome reads the extension from that
   folder every time it starts, and if you delete or move it later, the
   extension breaks.
   - Windows' built-in "Extract All" sometimes creates an extra
     subfolder named after the zip on top of that (so you can end up with
     `gamescom-tg-search-1.0.0\gamescom-tg-search-1.0.0\manifest.json`).
     Keep going into subfolders until you actually see `manifest.json` —
     that folder is the one you pick in step 6, not any folder above it.
3. Open `chrome://extensions` in Chrome.
4. Enable **Developer mode** using the toggle in the top-right corner.
5. Click **Load unpacked**.
6. In the file picker, navigate all the way down and select the folder
   that *directly contains* `manifest.json` — not the zip file, and not
   any parent/wrapper folder above it. If Chrome complains "Could not load
   manifest" or "Invalid value", you're almost always one folder level too
   high.
7. The extension "Gamescom Cards Search" now appears in the list and is
   active. Visit
   [gamescom.global/de/epix/cards](https://www.gamescom.global/de/epix/cards)
   or
   [gamescom.global/en/epix/cards](https://www.gamescom.global/en/epix/cards)
   to see the search field.

To update after a new build/version: repeat steps 1–2 into the same folder
(overwriting the old files), then go to `chrome://extensions` and click the
reload icon (↻) on the extension's card — no need to remove and re-add it.
