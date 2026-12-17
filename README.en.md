# Rekuperator reQ

<img src="custom_components/req_rekuperator/brand/icon.png" width="100" alt="Rekuperator reQ">

An independent Home Assistant integration for monitoring and controlling REQNET ventilation units over local MQTT. It provides device readings, supported operating modes, settings, diagnostics, a custom dashboard and charts.

**Independence:** This project is not created, sponsored, endorsed or officially supported by the REQNET device manufacturer. Manufacturer trade names are used solely to identify the protocol and compatibility.

[![Open Rekuperator reQ in your Home Assistant Marketplace](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=siwekpio&repository=req-rekuperator&category=integration)

## Features

- Temperature, airflow, humidity, CO₂ (when provided by the device), fan power and filter readings.
- Control of supported operating modes, airing, bypass and comfort temperature.
- Custom dashboard, Home Assistant history charts and device diagnostics.
- Local MQTT communication; history data remains in Home Assistant.

## Screenshots

Real dashboard and chart screenshots from a PC and Android device.

| PC — dashboard | PC — charts |
|---|---|
| [![PC dashboard](screenshots/panel_pc.png)](screenshots/panel_pc.png) | [![PC charts](screenshots/wykresy_pc.png)](screenshots/wykresy_pc.png) |

| Android — dashboard | Android — charts |
|---|---|
| <a href="screenshots/panel_android.png"><img src="screenshots/panel_android.png" width="250" alt="Android dashboard"></a> | <a href="screenshots/wykresy_android.png"><img src="screenshots/wykresy_android.png" width="250" alt="Android charts"></a> |

## Requirements

- Home Assistant Core **2026.11.2 or newer**.
- REQNET Wi-Fi module and an MQTT broker reachable on the local network.
- Confirmed reading compatibility: reQ V.400 HRV L (`DeviceType=6`, firmware 9.25, Wi-Fi API 113). A complete compatibility list has not been established; iZZi is outside the current scope.

## Step-by-step installation

### 1. Prepare MQTT in Home Assistant

If MQTT is already running, use the existing broker. On HAOS, you can install the Mosquitto Broker app and then add the MQTT integration under **Settings → Devices & services**. Create a dedicated MQTT account for the ventilation unit (not an administrator account) and note the broker address, port, username and password. [MQTT documentation](https://www.home-assistant.io/integrations/mqtt/).

### 2. Connect the ventilation unit to the broker

Skip this step if the unit already publishes to the correct broker. The REQNET Wi-Fi module is an MQTT client; the broker runs elsewhere, for example in Home Assistant.

Open the Wi-Fi module's local IP address and prepare an API request in this format:

```text
http://192.168.7.1/API/RunFunction?name=ChangeAdditionalBrokerConfiguration&MQTT_ADDITIONAL_BROKER_ADDRESS=192.168.1.100&MQTT_ADDITIONAL_BROKER_PORT=1883&MQTT_ADDITIONAL_BROKER_USER=req_mqtt&MQTT_ADDITIONAL_BROKER_PASSWORD=your_password
```

Replace all example addresses and credentials with your own. Use a broker address reachable from the unit (not `localhost`) and a dedicated MQTT account. **Warning:** the API sends the password in the URL over unencrypted HTTP. Perform this operation only on a trusted local network; the URL may be retained in browser history or logs. Submit the request only once. Do not refresh the page to retry an uncertain request. After the response, check broker logs and verify the actual device connection.

An optional Python configurator is available at `tools/configure_mqtt.py`. Run it locally with `python tools/configure_mqtt.py` (Windows: `py -3 tools/configure_mqtt.py`). Do not paste passwords into online URL encoders. [MQTT setup details](docs/PIERWSZA_KONFIGURACJA_MQTT.md) (Polish).

### 3. Install the integration

Create a full Home Assistant backup before installation.

**Marketplace — recommended:**
1. Open **Settings → Marketplace**.
2. Search for **Rekuperator reQ**, or add `https://github.com/siwekpio/req-rekuperator` as an integration repository.
3. Select the available stable release, install it and restart Home Assistant.

**Manual installation:** download the package from [Releases](https://github.com/siwekpio/req-rekuperator/releases), then copy the entire `custom_components/req_rekuperator` directory to `/config/custom_components/req_rekuperator` and restart HA. Do not mix files from different versions.

For either method, go to **Settings → Devices & services → Add integration**, search for **Rekuperator reQ** and enter the module's private IPv4 address or MAC. If the integration is already configured, keep the existing entry; do not add the device again.

### 4. Add the dashboard and charts

Under **Settings → Dashboards → Resources**, add a **JavaScript module** resource:

```text
/req-rekuperator/rekuperator-js.js?v=0.4.0
```

For YAML-managed resources, add the same URL to the existing configuration. Do not create a duplicate. Create a dashboard with Control and Charts views using the [example configuration](examples/dashboard.yaml). Cards: `custom:req-rekuperator-card` and `custom:req-rekuperator-charts`. For multiple devices, set the correct `entry_id` in both cards. Recorder must record the relevant entities for charts to contain data.

## Updates and troubleshooting

Create a full backup before updating. Update through Marketplace or replace the entire component directory for a manual installation, restart HA and update the existing JavaScript resource to `?v=0.4.0`. Do not remove the integration entry or Recorder data. See [update and rollback instructions](docs/INSTALLATION.en.md).

- **No readings:** check the broker, MQTT credentials and Home Assistant logs.
- **No charts:** check Recorder, the time range and the selected device.
- **Uncertain command result:** check the controller; do not retry automatically.
- Not all models, firmware versions and commands have been verified. Do not include IP addresses, MAC addresses, serial numbers, passwords or tokens in issue reports.

## Support and license

[Issues and suggestions](https://github.com/siwekpio/req-rekuperator/issues) · [Security](SECURITY.md) · [Changelog](CHANGELOG.md) · [REQNET protocol](docs/PROTOCÓŁ_REQNET.md) (Polish).

Code and original documentation: [GNU GPL v3 (GPL-3.0-only)](LICENSE). Artwork and name are subject to separate terms in [BRANDING.en.md](BRANDING.en.md) and [LICENSING.md](LICENSING.md).
