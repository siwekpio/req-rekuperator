# Rekuperator reQ

<img src="custom_components/req_rekuperator/brand/icon.png" width="100" alt="Rekuperator reQ">

Niezależna integracja Home Assistant do monitorowania i sterowania rekuperatorem REQNET przez lokalne MQTT. Udostępnia odczyty urządzenia, tryby pracy, ustawienia, diagnostykę oraz własny panel i wykresy.

**Niezależność:** projekt nie jest tworzony, sponsorowany, zatwierdzony ani oficjalnie wspierany przez producenta urządzeń REQNET. Nazwy handlowe producenta służą wyłącznie wskazaniu protokołu i kompatybilności.

[![Otwórz Rekuperator reQ w Marketplace swojego Home Assistant](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=siwekpio&repository=req-rekuperator&category=integration)

## Funkcje

- Odczyty temperatur, przepływów, wilgotności, CO₂ (jeśli urządzenie udostępnia dane), mocy wentylatorów i filtrów.
- Sterowanie obsługiwanymi trybami pracy, przewietrzaniem, bypassem i temperaturą komfortu.
- Własny panel sterowania, wykresy historii Home Assistant i diagnostyka urządzenia.
- Lokalna komunikacja MQTT; dane historii pozostają w Home Assistant.

## Wygląd

Rzeczywiste zrzuty panelu i wykresów z komputera oraz Androida.

| PC — panel | PC — wykresy |
|---|---|
| [![Panel PC](screenshots/panel_pc.png)](screenshots/panel_pc.png) | [![Wykresy PC](screenshots/wykresy_pc.png)](screenshots/wykresy_pc.png) |

| Android — panel | Android — wykresy |
|---|---|
| <a href="screenshots/panel_android.png"><img src="screenshots/panel_android.png" width="250" alt="Panel Android"></a> | <a href="screenshots/wykresy_android.png"><img src="screenshots/wykresy_android.png" width="250" alt="Wykresy Android"></a> |

## Wymagania

- Home Assistant Core **2026.11.2 lub nowszy**.
- Moduł Wi-Fi REQNET oraz broker MQTT dostępny w sieci lokalnej.
- Potwierdzona zgodność odczytów: reQ V.400 HRV L (`DeviceType=6`, firmware 9.25, API Wi-Fi 113). Pełna lista zgodnych modeli nie została ustalona; iZZi nie jest objęte obecnym zakresem.

## Instalacja krok po kroku

### 1. Przygotuj MQTT w Home Assistant

Jeśli MQTT już działa, użyj istniejącego brokera. W HAOS możesz zainstalować aplikację Mosquitto Broker, a następnie dodać integrację MQTT w **Ustawienia → Urządzenia i usługi**. Utwórz osobne konto MQTT dla rekuperatora (nie konto administratora) i zanotuj adres brokera, port, użytkownika oraz hasło. [Dokumentacja MQTT](https://www.home-assistant.io/integrations/mqtt/).

### 2. Połącz rekuperator z brokerem

Jeśli rekuperator już publikuje dane do właściwego brokera, pomiń ten krok. Moduł REQNET jest klientem MQTT — broker działa np. w Home Assistant.

Otwórz lokalny adres IP modułu Wi-Fi rekuperatora i przygotuj żądanie API w formacie:

```text
http://192.168.7.1/API/RunFunction?name=ChangeAdditionalBrokerConfiguration&MQTT_ADDITIONAL_BROKER_ADDRESS=192.168.1.100&MQTT_ADDITIONAL_BROKER_PORT=1883&MQTT_ADDITIONAL_BROKER_USER=req_mqtt&MQTT_ADDITIONAL_BROKER_PASSWORD=twoje_haslo
```

Zastąp adresy i dane przykładowe własnymi. Używaj adresu brokera osiągalnego z rekuperatora (nie `localhost`) oraz osobnego konta MQTT. **Ostrzeżenie:** API przesyła hasło w adresie URL przez nieszyfrowany HTTP. Wykonuj operację wyłącznie w zaufanej sieci lokalnej; adres może trafić do historii przeglądarki lub logów. Wyślij żądanie tylko raz. Nie odświeżaj strony, aby ponowić niepewne żądanie. Po odpowiedzi sprawdź logi brokera i rzeczywiste połączenie urządzenia.

Opcjonalny konfigurator Python znajduje się w `tools/configure_mqtt.py`. Uruchom go lokalnie poleceniem `python tools/configure_mqtt.py` (Windows: `py -3 tools/configure_mqtt.py`). Nie wklejaj haseł do internetowych koderów URL. [Szczegóły konfiguracji MQTT](docs/PIERWSZA_KONFIGURACJA_MQTT.md).

### 3. Zainstaluj integrację

Przed instalacją wykonaj pełną kopię zapasową Home Assistant.

**Marketplace — metoda zalecana:**
1. Otwórz **Ustawienia → Marketplace**.
2. Wyszukaj **Rekuperator reQ** lub dodaj repozytorium `https://github.com/siwekpio/req-rekuperator` jako integrację.
3. Wybierz dostępne stabilne wydanie, zainstaluj i uruchom ponownie Home Assistant.

**Instalacja ręczna:** pobierz paczkę z [Releases](https://github.com/siwekpio/req-rekuperator/releases), a następnie skopiuj cały folder `custom_components/req_rekuperator` do `/config/custom_components/req_rekuperator` i uruchom ponownie HA. Nie mieszaj plików z różnych wersji.

W obu metodach przejdź do **Ustawienia → Urządzenia i usługi → Dodaj integrację**, wyszukaj **Rekuperator reQ** i podaj prywatny adres IPv4 modułu lub jego MAC. Jeśli integracja jest już skonfigurowana, zachowaj istniejący wpis — nie dodawaj urządzenia ponownie.

### 4. Dodaj panel i wykresy

W **Ustawienia → Panele → Zasoby** dodaj zasób typu **Moduł JavaScript**:

```text
/req-rekuperator/rekuperator-js.js?v=0.4.0
```

Jeśli zasobami zarządza YAML, dodaj ten sam adres do istniejącej konfiguracji. Nie twórz duplikatu. Utwórz panel z widokami Sterowanie i Wykresy, korzystając z [przykładowej konfiguracji](examples/dashboard.yaml). Karty: `custom:req-rekuperator-card` i `custom:req-rekuperator-charts`. Przy wielu urządzeniach ustaw właściwy `entry_id` w obu kartach. Recorder musi rejestrować odpowiednie encje, aby wykresy miały dane.

## Aktualizacja i diagnostyka

Przed aktualizacją wykonaj pełną kopię zapasową. Zaktualizuj integrację przez Marketplace albo podmień cały katalog przy instalacji ręcznej, uruchom ponownie HA i zaktualizuj istniejący zasób JavaScript do wersji `?v=0.4.0`. Nie usuwaj wpisu integracji ani danych Recorder. Instrukcja [aktualizacji i powrotu do poprzedniej wersji](docs/INSTALACJA_I_AKTUALIZACJA.md).

- **Brak odczytów:** sprawdź broker, dane logowania MQTT i logi Home Assistant.
- **Brak wykresów:** sprawdź Recorder, zakres czasu i wybrane urządzenie.
- **Niepewny wynik polecenia:** sprawdź stan centrali; nie ponawiaj automatycznie.
- Nie wszystkie modele, firmware i polecenia zostały zweryfikowane. Nie udostępniaj adresów IP, MAC, numerów seryjnych, haseł ani tokenów w zgłoszeniach.

## Wsparcie i licencja

[Zgłoszenia i sugestie](https://github.com/siwekpio/req-rekuperator/issues) · [Bezpieczeństwo](SECURITY.md) · [Historia zmian](CHANGELOG.md) · [Opis protokołu REQNET](docs/PROTOCÓŁ_REQNET.md).

Kod i oryginalna dokumentacja: [GNU GPL v3 (GPL-3.0-only)](LICENSE). Grafiki i nazwa podlegają odrębnym warunkom opisanym w [BRANDING.md](BRANDING.md) i [LICENSING.md](LICENSING.md).
