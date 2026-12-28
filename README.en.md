[Polski](README.md) · **English**

# Rekuperator reQ

<img src="custom_components/req_rekuperator/brand/icon.png" width="100" alt="Rekuperator reQ">

Monitor and control your REQNET heat recovery unit directly from Home Assistant over local MQTT, with no manufacturer cloud. Temperatures, airflows, air quality, timed modes, filter settings, alarms and history charts in one place.

**Independence:** this project is not created, sponsored, endorsed or officially supported by the REQNET manufacturer. Manufacturer names are used solely to indicate protocol compatibility.

[![Open Rekuperator reQ in your Home Assistant Marketplace](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=siwekpio&repository=req-rekuperator&category=integration)

## Features

- **Full live monitoring:** intake, supply, extract and exhaust temperatures, airflow rates, humidity, CO₂ (when provided by the unit), fan power, calculated heat recovery efficiency and filter countdown.
- **Local control:** power, automatic and manual modes, **timed modes** (Airing, Cleaning, Fireplace, Holiday with a persistent 24 h/day timer resumed across HA restarts), bypass and comfort temperature.
- **PC and Android profiles:** independent control button visibility per client profile, full-width mode button bar, and conditional measured labels (full names by default, short forms only when text does not fit inside the button).
- **Unified mode settings:** one simplified modal per mode for the HA default duration and controller factors with a single `Zapisz` action, inline write-readiness hint and non-closing restore-defaults flow.
- **History charts and long-term statistics:** three Canvas charts (temperatures, air quality, airflow & power) up to 365 days, confirmed OFF overlays and full-screen view.
- **Diagnostics, alarms and HA history:** active error/message codes with Polish diagnostic guidance (26 described codes), read-only device MQTT log and separate Recorder-based alarm history with filtering and grouping.
- **Command safety:** local MQTT only, one command at a time with fresh non-retained state confirmation, no automatic retries for unconfirmed commands, and no installer/service or auxiliary heater/cooler controls.

## Screenshots

Real dashboard and chart screenshots from desktop and Android. Click an image to enlarge it.

| PC — dashboard | PC — charts |
|---|---|
| [![PC dashboard](screenshots/panel_pc.png)](screenshots/panel_pc.png) | [![PC charts](screenshots/wykresy_pc.png)](screenshots/wykresy_pc.png) |

| Android — dashboard | Android — charts |
|---|---|
| <a href="screenshots/panel_android.png"><img src="screenshots/panel_android.png" width="250" alt="Android dashboard"></a> | <a href="screenshots/wykresy_android.png"><img src="screenshots/wykresy_android.png" width="250" alt="Android charts"></a> |

## Requirements

- Home Assistant Core **2026.11.2 or newer** (declared minimum, not a full test matrix).
- REQNET Wi-Fi module and a local MQTT broker reachable from the unit.
- Confirmed device testing: `reQ V.400 HRV L` (`DeviceType=6`, firmware `9.25`, Wi-Fi API `113`). Full model compatibility is not established; unknown codes are shown without guessed names. iZZi is out of scope.

## Step-by-step installation

### 1. Prepare MQTT in Home Assistant

Use your existing broker if you already run MQTT. On HAOS you can install and start Mosquitto Broker from the add-on store, then add the standard MQTT integration under **Settings → Devices & Services**. Create a dedicated MQTT account for the recuperator (not an administrator account) and note the broker IP, port (usually `1883` without TLS), username and password. [MQTT documentation](https://www.home-assistant.io/integrations/mqtt/).

### 2. Connect the recuperator to the broker

Skip this step if the unit already publishes to the same broker. The REQNET module is an MQTT client — the broker runs e.g. in Home Assistant.

```text
http://192.168.7.1/API/RunFunction?name=ChangeAdditionalBrokerConfiguration&MQTT_ADDITIONAL_BROKER_ADDRESS=192.168.1.100&MQTT_ADDITIONAL_BROKER_PORT=1883&MQTT_ADDITIONAL_BROKER_USER=req_mqtt&MQTT_ADDITIONAL_BROKER_PASSWORD=your_password
```

Replace the example IP/port/user/password with your own (never use `localhost`). **Warning:** the manufacturer API sends credentials in an unencrypted HTTP URL. Use a trusted local network only and send the request **once** — do not refresh to retry an uncertain result. URL-encode special characters or use the optional local Python helper (`python tools/configure_mqtt.py`, Windows: `py -3 tools/configure_mqtt.py`). [MQTT setup details](docs/MQTT.en.md).

### 3. Install the integration

Make a full Home Assistant backup first.

- **Marketplace (recommended):** open **Settings → Marketplace**, search for **Rekuperator reQ** (or add `https://github.com/siwekpio/req-rekuperator` as an integration), install the stable release and restart Home Assistant.
- **Manual:** download the release archive from [Releases](https://github.com/siwekpio/req-rekuperator/releases), copy `custom_components/req_rekuperator` to `/config/custom_components/req_rekuperator` and restart Home Assistant. Do not mix files from different versions.

Then go to **Settings → Devices & Services → Add Integration**, search for **Rekuperator reQ**, and enter the module's private IPv4 address or MAC (MAC alone works if local HTTP is disabled).

### 4. Add the dashboard resource

Under **Settings → Dashboards → Resources**, add or update a single **JavaScript Module** resource:

```text
/req-rekuperator/rekuperator-js.js?v=0.4.1
```

Do not create duplicate resources. Use [examples/dashboard.yaml](examples/dashboard.yaml) to add the `custom:req-rekuperator-card` and `custom:req-rekuperator-charts` views. Set `entry_id` when running multiple units.

## Key functionality

- **Timed modes & unified editor (`0.4.0` / `0.4.1`):** Airing, Cleaning, Fireplace and Holiday support timed runs and stop actions; launch dialogs keep `5 / 10 / 15 / 30 / 60 min` presets. Holiday uses a persistent `24 h/day` timer stored in HA (resumed after restart, single `TurnOffHoliday` attempt on expiry, explicit unknown start if HA starts mid-holiday without a record). Each mode has a single simplified settings modal saving changed local HA duration and changed device factors sequentially with fresh confirmation and no automatic retries.
- **Responsive mode bar:** CSS Grid fills 100% width for 1–4 buttons and wraps cleanly for 5–6 on narrow screens. Labels stay full by default and switch to `Auto`, `Przewietrz.`, `Oczyszcz.` only when measured text exceeds available button space (WebView-safe `Range` + explicit `Canvas` font fallback + `overflow: hidden`). Hiding `Auto`/`Manual` never spawns a fallback control row.
- **Long-term charts & efficiency:** ranges up to `365 days` combine recent detailed history with HA hourly statistics. Efficiency is shown only during confirmed power ON with positive actual flows; confirmed OFF periods appear as a grey overlay.
- **Filters & alarms:** MQTT filter cycle/warning readback and confirmed writes (legacy YAML keys ignored); active error/message code sensors with diagnostic attributes, read-only MQTT device log and separate Recorder alarm history.

## Updating & troubleshooting

Back up HA, update via Marketplace or replace the whole `custom_components/req_rekuperator` directory, restart HA and update the existing resource URL to `?v=0.4.1`. Do not delete integration entries or Recorder data. [Update and rollback guide](docs/INSTALLATION.en.md).

If the card shows an older version after updating, check **Settings → Card → General** (`0.4.1`), verify there is no duplicate resource, hard-refresh on PC (`Ctrl+F5`) or restart the Android app. To help expand device compatibility, see [model reporting](docs/ZGLOSZENIE_MODELU.md). Never share IPs, MACs, serial numbers, passwords or tokens.

## Support & License

Optional voluntary support: [GitHub Sponsors](https://github.com/sponsors/siwekpio). All integration features remain free.

[Issues](https://github.com/siwekpio/req-rekuperator/issues) · [Security](SECURITY.md) · [Changelog](CHANGELOG.md) · [REQNET protocol](docs/PROTOCÓŁ_REQNET.md)

Code and documentation: [GNU GPL v3 (GPL-3.0-only)](LICENSE). Branding and icons: [separate terms](BRANDING.en.md). [License scope](LICENSING.md).
