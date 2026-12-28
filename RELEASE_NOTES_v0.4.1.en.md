# Rekuperator reQ 0.4.1 — Release Notes

Version **0.4.1** is a maintenance release following `0.4.0`, cleanly re-implementing the complete set of UI, mode button bar, mobile label, and mode editor fixes. The Python backend, MQTT protocol layer, entities, persistent Holiday timer, and Recorder data remain compatible with `0.4.0`.

## Key Fixes

- **Full-width mode button bar:** 1–4 visible mode buttons use an equal-column CSS Grid filling 100% of the bar width. 5–6 buttons fill wide screens cleanly and wrap symmetrically on narrow displays.
- **Conditional measured button labels (PC & Android WebView):** full labels (`Automatyczny`, `Przewietrzanie`, `Oczyszczanie`) are shown by default and shortened (`Auto`, `Przewietrz.`, `Oczyszcz.`) only when measured text does not fit inside the button. Width measurement combines `getBoundingClientRect()`, `Range.getBoundingClientRect()`, and `Canvas` with explicit font properties (avoiding Android WebView empty `style.font` quirks), guarded by `overflow: hidden`.
- **Removed redundant `Tryb: <name> [Zakończ tryb]` row:** neither hiding basic mode buttons (`Auto`/`Manual`) nor activating timed modes (`Przewietrzanie`, `Oczyszczanie`, `Kominek`, `Urlop`) spawns an extra row under the status bar (active mode and remaining time are already shown in the status bar and countdown pill). The row remains only for frost protection or fast heating/cooling.
- **Simplified unified mode editor:** removed duration presets from the settings editor (kept in launch dialogs), removed separate save buttons and redundant captions. A single **`Zapisz`** button saves the local HA default duration (when changed) and then each changed device factor sequentially with fresh readback confirmation and no automatic retries. Factor labels now read **`Wydajność`** (plus **`Nadciśnienie kominka`** for Fireplace).
- **Live write-readiness hint and non-closing reset:** when controller write conditions are not met, both `Zapisz` and `Przywróć wartości początkowe` are disabled with an inline explanation. Restoring initial values keeps the editor open and displays the result; cancelling confirmation returns to the editor.
- **Aligned mode cards on PC:** all `Konfiguruj` buttons in `Ustawienia → Rekuperator → Tryby pracy` align along the same bottom edge.

## Safety & Compatibility

- Independent community project; not created, sponsored, endorsed, or officially supported by the REQNET manufacturer.
- Unconfirmed control commands are never retried automatically.
- No auxiliary heating/cooling or installer/service commands are included.
- Confirmed hardware compatibility remains `reQ V.400 HRV L` (`DeviceType=6`, firmware `9.25`, Wi-Fi API `113`).

## Updating

1. Make a full Home Assistant backup.
2. Replace the entire `custom_components/req_rekuperator` directory (or update via Marketplace once published).
3. Restart Home Assistant.
4. Update the existing JavaScript resource to `/req-rekuperator/rekuperator-js.js?v=0.4.1` and refresh both PC and Android clients. Do not create duplicate resources or delete the integration entry.
