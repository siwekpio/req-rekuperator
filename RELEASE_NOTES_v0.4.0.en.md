# Rekuperator reQ 0.4.0 — release notes

**Stable release**

Version 0.4.0 extends the independent Rekuperator reQ integration with timed operating modes, expanded settings, Home Assistant history, and improvements to the dashboard and charts. The integration communicates locally over MQTT.

## Highlights

- **Timed modes:** airing, cleaning, fireplace and Holiday — duration selection, mode termination, and factor read/write for the investigated device profile.
- **Persistent Holiday timer:** one day means 24 hours from the start observed by the integration. The timer is stored by Home Assistant and restored after a restart. At expiry, the integration makes one termination attempt; an unconfirmed command is never retried automatically.
- **Mode settings:** a combined duration and factor dialog. Durations are local Home Assistant preferences; device factors are written one at a time and require confirmation from a fresh reading.
- **PC and Android profiles:** independent button visibility and client-profile selection.
- **Home Assistant history:** category filters, grouping of short gaps, detailed views and clearer time summaries. Recorder data is not modified.
- **Dashboard and charts:** layout, spacing, powered-off state and data presentation improvements.
- **Diagnostics:** expanded device alarm/message information and device details.

## Safety and limitations

- This is an independent community project. It is not created, sponsored, endorsed or officially supported by the REQNET device manufacturer. Manufacturer trade names are used solely to identify the protocol and compatibility.
- The user has completed physical-device acceptance of the new control and write functions. This does not establish compatibility with every model or installation.
- The integration does not control auxiliary heating or cooling. Do not activate functions that require equipment not present in the installation.
- Unconfirmed control commands are not retried automatically.
- Default restoration values are values initially observed on the investigated device, not a claim about factory defaults for all models.

## Update

1. Create a full Home Assistant backup.
2. Update through HACS or install manually using the [update and rollback instructions](docs/INSTALLATION.en.md).
3. Restart Home Assistant.
4. Update the existing JavaScript resource to `/req-rekuperator/rekuperator-js.js?v=0.4.0` and refresh the dashboard. Do not add a duplicate resource or remove the existing integration entry.


## Screenshots

The README includes real PC and Android dashboard and chart screenshots supplied by the user.
