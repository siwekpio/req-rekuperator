[Polski](README.md) · **English**

# Rekuperator reQ

<img src="custom_components/req_rekuperator/brand/icon.png" width="100" alt="Rekuperator reQ">

Monitor and control your REQNET heat recovery ventilation unit directly in Home Assistant. Temperatures, air quality, ventilation settings and history charts in one place, using local MQTT.

**Independence:** the project is not created, sponsored, endorsed or officially supported by the REQNET device manufacturer. Manufacturer trade names are used solely to identify the protocol and compatibility.

[![Open Rekuperator reQ in your Home Assistant Marketplace](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=siwekpio&repository=req-rekuperator&category=integration)

## Features

- Temperatures, airflow, humidity and CO₂ (where provided by the device).
- Operating modes, airing, bypass and comfort temperature control.
- Fan power, calculated heat recovery efficiency and filter information.
- Dedicated control panel and three Recorder history charts.
- MQTT diagnostics and optional local API device information.

## Screenshots

Actual readings from the maintainer's ventilation unit on PC and Android. Click an image to enlarge it.

| PC — panel | PC — wykresy / charts |
|---|---|
| [![Panel PC](screenshots/panel_pc.png)](screenshots/panel_pc.png) | [![Wykresy PC](screenshots/wykresy_pc.png)](screenshots/wykresy_pc.png) |

| Android — panel | Android — wykresy / charts |
|---|---|
| <a href="screenshots/panel_android.png"><img src="screenshots/panel_android.png" width="250" alt="Panel Android"></a> | <a href="screenshots/wykresy_android.png"><img src="screenshots/wykresy_android.png" width="250" alt="Wykresy / charts Android"></a> |

*Screenshots show the earlier layout. Filter reset is now under Settings → Rekuperator → Filters.*

## Requirements

- Home Assistant Core **2026.11.2 or newer** (declared minimum, not a complete test matrix).
- REQNET Wi-Fi module and a working MQTT broker reachable on the local network.
- Readings verified on one reQ V.400 HRV L unit (`DeviceType=6`, firmware 9.25, Wi-Fi API 113). Full model compatibility is not established; other codes are displayed without unverified commercial names. iZZi is outside the current development scope.

## Installation step by step

### 1. Set up MQTT in Home Assistant

Use your existing broker if MQTT already works. On HAOS you can install and start Mosquitto Broker from the app catalog. Add the standard MQTT integration under **Settings → Devices & services**. Create a dedicated MQTT account for the ventilation unit, not an administrator account. Note the broker IP, port (typically 1883 without TLS), username and password. [MQTT help](https://www.home-assistant.io/integrations/mqtt/).

### 2. Connect the ventilation unit to the broker

If the unit already sends data to the same MQTT broker, **skip this step**. The REQNET module is an MQTT client; the broker runs e.g. in Home Assistant, not inside the unit.

**Setup in a web browser** (no additional software)

1. Find the ventilation unit's local Wi-Fi module IP address (e.g. in your router).
2. Copy the address below into a local text editor and replace the example values with your own. Do not send the request yet.

```text
http://192.168.7.1/API/RunFunction?name=ChangeAdditionalBrokerConfiguration&MQTT_ADDITIONAL_BROKER_ADDRESS=192.168.1.100&MQTT_ADDITIONAL_BROKER_PORT=1883&MQTT_ADDITIONAL_BROKER_USER=req_mqtt&MQTT_ADDITIONAL_BROKER_PASSWORD=your_password
```

| Example value | Replace with your own details |
|---|---|
| `192.168.7.1` | Ventilation unit's Wi-Fi module IP address |
| `192.168.1.100` | MQTT broker IP reachable from the unit (not `localhost`) |
| `1883` | MQTT broker port |
| `req_mqtt` | MQTT username |
| `your_password` | MQTT password |

**Important:** use only a trusted LAN and dedicated MQTT credentials. The manufacturer's API sends the password in an unencrypted HTTP URL parameter. The address may remain in browser history, the clipboard or device/network logs. Private browsing reduces history retention but does not encrypt the connection. Never share the URL or credentials. Special characters in the username and password require URL encoding (e.g. `&` → `%26`, `+` → `%2B`, `#` → `%23`, `%` → `%25`, space → `%20`). If unsure, use the optional helper below; do not paste passwords into online URL encoders.

3. Check your details. Paste the prepared address into the browser's address bar and press Enter **only once**. This changes the additional MQTT connection settings; do not refresh the page to retry the request.

**Verify the configuration**

Example of a successful API response:

```json
{
  "ChangeAdditionalBrokerConfigurationResult": true,
  "Message": ""
}
```

A value of `true` means the API reported successful configuration. Check the broker logs and whether the unit connected; after installing the integration, check actual readings. The API response alone does not guarantee MQTT connectivity. If the result is uncertain, check the device rather than automatically retrying.

**Alternative — Python setup helper (optional)**

Download and extract the manual installation package from [Releases](https://github.com/siwekpio/req-rekuperator/releases). On a computer with Python 3, run `python tools/configure_mqtt.py` from the extracted directory (Windows: `py -3 tools/configure_mqtt.py`, Linux/macOS: `python3 tools/configure_mqtt.py`). The helper hides password input, encodes the parameters and sends the request only after you enter `TAK` (yes). Enter `NIE` (no) to exit without sending. HTTP remains unencrypted.

[More about MQTT setup and the optional helper](docs/MQTT.en.md).

### 3. Install the integration

Make a full Home Assistant backup before installation.

**Marketplace — recommended method**

1. Open **Settings → Marketplace**.
2. Search for **Rekuperator reQ**. Alternatively, use the My Home Assistant button above or **Add from link** (`https://github.com/siwekpio/req-rekuperator`, type **Integration**). Follow HA prompts for connecting GitHub if adding a custom repository.
3. Open Rekuperator reQ, select **Install**, choose the available stable release and confirm. Restart Home Assistant.

The integration was accepted into the community catalog on 28 November 2026. A separate HACS installation is not needed on Home Assistant 2026.11. This is a community project, not officially reviewed or supported by Home Assistant. [Marketplace documentation](https://www.home-assistant.io/integrations/marketplace/).

**Alternative — manual installation**

Download and extract the manual installation archive from [Releases](https://github.com/siwekpio/req-rekuperator/releases) if you have not already done so. Copy the entire `custom_components/req_rekuperator` directory to `/config/custom_components/req_rekuperator` and restart Home Assistant. Choose one installation method; do not mix files from different versions.

**Configure the integration (both methods)**

Open **Settings → Devices & services → Add integration**, search for **Rekuperator reQ** and enter the module's private IPv4 address or MAC. MAC alone is supported if local HTTP is unavailable. Check that entities show actual readings. If the integration is already configured, keep existing entries; do not add the devices again.

### 4. Add the panel and charts

Enable advanced mode in your HA profile if Resources is hidden. Under **Settings → Dashboards → Resources**, add a **JavaScript module** resource:

```text
/req-rekuperator/rekuperator-js.js?v=0.3.0
```

For YAML-managed resources, add the same URL to the existing resource configuration. Do not create duplicates.

Create a dashboard with two views (Control and Charts). Use [examples/dashboard.yaml](examples/dashboard.yaml) in the dashboard YAML editor; do not overwrite an existing dashboard without a backup. Cards are `custom:req-rekuperator-card` and `custom:req-rekuperator-charts`. For multiple devices set the correct config `entry_id` in both cards. Recorder must record the relevant entities for charts to have history.

### Long-term history

The Charts card offers 1, 3, 7, 14, 30, 90, 180 and 365 days, plus a custom date range (up to 366 days per view; use the arrows to navigate earlier periods). Short ranges retain the detailed history and existing sampling. For ranges longer than seven days, state history is limited to the most recent seven days (with a bounded prior-state lookup); older numerical measurements use hourly Home Assistant statistics. Short historical selections keep available detailed history and can supplement its older prefix with statistics. Hourly means are labelled in tooltips; missing hours remain gaps, not zeros. Bypass, heater, stopped periods and sensors without statistics (e.g. efficiency) only have available detailed history; missing states are not interpreted as off. The top tiles remain current readings. The small per-sensor history popups retain their existing hourly ranges.

Since 0.2.1, calculated heat recovery efficiency requires confirmed power ON and positive actual supply and extract airflow, in addition to the existing temperature, bypass and heater conditions. During a stop it is shown as “—”. In the three default charts, the grey “Rek. wyłączony” (unit OFF) overlay marks only recorded OFF intervals of the existing power switch. Toggling the legend hides the overlay, not the efficiency correction. Previously incorrect efficiency readings are masked in the chart only where matching OFF history is retained; Recorder is not rewritten. Missing power history is not evidence of a stop and older measurements may remain unverified. Temperatures and other measurements remain actual readings.

### Alarms, messages and history (0.3.0)

The status bar displays current device error and message codes, including simultaneous codes. **Settings → Rekuperator → Alarmy i komunikaty** reads the device log on opening or refresh (up to 15 documented entries). Event timestamps are device wall-clock times; two-digit years are displayed as 20xx. A timeout or response without an explicit row count is not an empty log. The last received log is identified separately if a later request fails. No log deletion, inferred threshold alarms or default push notifications. Short descriptions are informational, checked against two app versions, not physically confirmed for every code; unknown codes remain numeric. Two new HA sensors expose error and message codes for user automations (0 = no active code; unknown/unavailable is not zero). The optional MQTT log request does not affect normal telemetry or control.

Click an active code in the status bar or settings, or a device log entry, to see a Polish diagnostic description, possible causes, user advice and expandable installer guidance. Current details show available readings when the dialog is opened, not when the event occurred; historic details never show current readings. These texts are guidance, not a confirmed diagnosis. The existing code sensors expose `reqnet_description`, `reqnet_cause`, `reqnet_user_advice`, `reqnet_installer_advice` for positive active codes only; these attributes disappear for zero or unavailable readings. Unknown codes use generic guidance. No new commands or entities.


On phones the range selector is a drop-down list. The information icon opens the source description; missing-data warnings remain visible. The full-screen icon expands the chart within the available HA viewport and hides current-reading tiles while retaining range selection, legend and zoom. Exit with the same icon or Escape on desktop. Very short screens may require scrolling.

No change to `purge_keep_days`, extra database or manufacturer cloud is required. Data is available only from when HA started recording it; no REQNET cloud import is provided. If statistics fail, available history is still shown with a notice. [Home Assistant long-term statistics](https://www.home-assistant.io/docs/configuration/long-term-statistics/).

## Updating and troubleshooting

Back up HA. For Marketplace-managed installations, use **Settings → Updates**; for manual installations, replace the entire component directory. Restart HA and update the existing JavaScript resource. Keep integration entries and history. [Update and rollback instructions](docs/INSTALLATION.en.md).

- **No readings?** Check the broker, MQTT credentials, module MAC and HA logs.
- **No charts?** Check Recorder, time range and the correct device entry.
- **Missing model?** Check MQTT freshness and optional HTTP diagnostics. Code 6 is associated with reQ V.400 HRV; other codes and unknown mounting types remain unidentified. Conflicting MQTT/HTTP codes are shown as a mismatch.
- **Old card version after updating?** Check the card version and existing resource `/req-rekuperator/rekuperator-js.js?v=0.3.0` (no duplicate). On your HA instance open `/req-rekuperator/rekuperator-js.js?diag=0.3.0a` and inspect the file version header. Try the dashboard in a private browser window; if it is current there, refresh the normal session (Ctrl+F5 on PC) and close/reopen the Android app or refresh its frontend. Report persistent problems; do not uninstall the integration or delete Recorder data.
- **Uncertain command result?** Check the actual device. Do not retry automatically or control from multiple instances at once.

Not all models, firmware and commands have been separately verified. Help improve compatibility by [reporting your model](docs/ZGLOSZENIE_MODELU.md) (Polish template; English reports welcome). Never share IP/MAC addresses, serial numbers, passwords or tokens.

## Filter configuration

Open **Settings → Rekuperator → Filters** (Polish UI: Ustawienia → Rekuperator → Filtry). The accordion automatically requests the cycle and warning threshold via MQTT at startup, every 10 minutes, and when opened (rate-limited). The fields show the values reported by the controller. The thin progress bar shows remaining time, not dirt; the red marker indicates the reported warning threshold. The displayed remaining-time percentage is rounded down; the bar and marker positions retain their exact ratios. Missing fresh data is shown as unavailable or explicitly stale, never replaced with YAML defaults.

Edit the values and click **Zapisz ustawienia** (Save settings) to send both parameters to the controller. Only a fresh readback matching both values confirms the write. Changes from another client detected in a readback block a stale edit. Local write validation permits a 1–365 day cycle and a threshold of 0 to cycle minus 1; this is not a verified firmware range. Changing the cycle may affect the remaining-day counter. If confirmation fails, check the actual device; do not retry automatically. Saving is disabled without fresh data. After physically replacing the filters, use **Reset filtrów po wymianie** in the same section and confirm. The reset button has been removed from the main card; the existing HA reset entity is retained.

Legacy YAML keys `filter_auto_config`, `filter_cycle_days` and `filter_warning_days` are ignored and need not be removed. Do not change the broker configuration. Writing requires compatible device firmware; compatibility with every model has not been verified.

## Alarms and messages

Open Settings → Rekuperator → Alarmy i komunikaty. Active codes and historical entries are clickable; details include Polish descriptions, possible causes and user/installer advice. Two code sensors expose diagnostic attributes for automations. Device history is read-only and depends on firmware and MQTT routing; unknown codes and missing data are explicit. No automatic notifications or fault clearing.

**Home Assistant history:**separate from the device log. Read-only REST History/Recorder lookup for the two existing code sensors, on demand, 1/7/30-day windows (7 by default). A recorded zero ends an observed episode; a different positive code indicates a code change, not necessarily a resolved fault. Unknown/unavailable or invalid states interrupt observation without proving resolution. The first positive state in a window or after a gap has an uncertain onset. Duration is shown only when both observation boundaries are known. HA timestamps use the browser timezone; the display is a snapshot, not a live log. Available even while MQTT is offline; failed sources are explicit. Click an episode for diagnostic details, without live readings. No new database, retention settings, entities or device commands. Completeness depends on Recorder, retention and received telemetry; unrecorded outages cannot always be detected. No long-term statistics for codes. A local limit of 20,000 states per entity/request produces an unavailable-source notice rather than truncation; 25 episodes per page, 25-second timeout per source.

## Support and license

If Rekuperator reQ is useful to you and you would like to support its development, you can do so through [GitHub Sponsors](https://github.com/sponsors/siwekpio). Support is entirely voluntary; all integration features remain free.

[Issues and suggestions](https://github.com/siwekpio/req-rekuperator/issues) · [Security](SECURITY.md) · [Changelog](CHANGELOG.md) · [REQNET protocol](docs/PROTOCÓŁ_REQNET.md) (Polish)

Code and original documentation: [GNU GPL v3 (GPL-3.0-only)](LICENSE). Artwork and name: [separate terms](BRANDING.en.md). [License scope](LICENSING.md).
