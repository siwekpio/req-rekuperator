**Polski** · [English](README.en.md)

# Rekuperator reQ

<img src="custom_components/req_rekuperator/brand/icon.png" width="100" alt="Rekuperator reQ">

Monitoruj i steruj swoim rekuperatorem REQNET bezpośrednio z Home Assistant — przez lokalne połączenie MQTT, bez chmury producenta. Temperatury, przepływy, jakość powietrza, tryby czasowe, ustawienia filtrów, alarmy i wykresy historii w jednym miejscu.

**Niezależność:** projekt nie jest tworzony, sponsorowany, zatwierdzony ani oficjalnie wspierany przez producenta urządzeń REQNET. Nazwy handlowe producenta służą wyłącznie wskazaniu protokołu i kompatybilności.

[![Otwórz Rekuperator reQ w Marketplace swojego Home Assistant](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=siwekpio&repository=req-rekuperator&category=integration)

## Co oferuje integracja?

- **Pełny podgląd pracy:** temperatury (czerpnia, nawiew, wywiew, wyrzutnia), przepływy powietrza, wilgotność, CO₂ (jeśli urządzenie udostępnia dane), moc wentylatorów, sprawność odzysku ciepła i stan filtrów.
- **Sterowanie lokalne:** zasilanie, tryb automatyczny i ręczny, **tryby czasowe** (Przewietrzanie, Oczyszczanie, Kominek, Urlop z trwałym licznikiem wznawianym po restarcie HA), bypass i temperatura komfortu.
- **Nowoczesny panel i profile PC / Android:** niezależna widoczność przycisków dla PC i Androida, pasek przycisków zawsze rozciągnięty na pełną szerokość oraz warunkowo skracane etykiety (domyślnie pełne nazwy, skróty tylko gdy tekst nie mieści się w przycisku).
- **Wspólne ustawienia trybów:** jedno uproszczone okno konfiguracji czasu domyślnego (w HA) i współczynników centrali z przyciskiem `Zapisz`, podpowiedzią o warunkach zapisu i przywracaniem wartości początkowych bez zamykania okna.
- **Wykresy historii i długoterminowe statystyki:** trzy wykresy Canvas (temperatury, jakość powietrza, przepływ i moc) z zakresami do 365 dni, oznaczeniem postojów „Rek. wyłączony” i trybem pełnoekranowym.
- **Diagnostyka, alarmy i historia HA:** bieżące kody błędów i komunikatów z opisami i zaleceniami (26 opisanych kodów), odczyt dziennika centrali przez MQTT oraz osobna historia alarmów z Recorder (filtrowanie, grupowanie, widoki szczegółowe).
- **Bezpieczeństwo poleceń:** lokalne MQTT, brak chmury, pojedyncza komenda naraz z oczekiwaniem na świeże potwierdzenie, brak automatycznego ponawiania niepotwierdzonych poleceń i brak funkcji serwisowych/dodatkowego grzania lub chłodzenia.

## Zobacz, jak wygląda

Rzeczywiste zrzuty panelu i wykresów z komputera oraz Androida. Kliknij obraz, aby go powiększyć.

| PC — panel | PC — wykresy |
|---|---|
| [![Panel PC](screenshots/panel_pc.png)](screenshots/panel_pc.png) | [![Wykresy PC](screenshots/wykresy_pc.png)](screenshots/wykresy_pc.png) |

| Android — panel | Android — wykresy |
|---|---|
| <a href="screenshots/panel_android.png"><img src="screenshots/panel_android.png" width="250" alt="Panel Android"></a> | <a href="screenshots/wykresy_android.png"><img src="screenshots/wykresy_android.png" width="250" alt="Wykresy Android"></a> |

## Wymagania

- Home Assistant Core **2026.11.2 lub nowszy** (zadeklarowane minimum, nie pełna matryca testów).
- Moduł Wi-Fi REQNET oraz działający broker MQTT dostępny w sieci lokalnej.
- Potwierdzona zgodność odczytów i funkcji na fizycznym urządzeniu: `reQ V.400 HRV L` (`DeviceType=6`, firmware `9.25`, API Wi-Fi `113`). Pełna lista zgodnych modeli nie została ustalona; inne kody są wyświetlane bez przypisywania niezweryfikowanych nazw. iZZi nie jest objęte obecnym zakresem.

## Instalacja krok po kroku

### 1. Przygotuj MQTT w Home Assistant

Jeżeli MQTT już działa, użyj swojego brokera. W HAOS możesz zainstalować i uruchomić Mosquitto Broker z katalogu aplikacji. Dodaj standardową integrację MQTT w **Ustawienia → Urządzenia i usługi**. Przygotuj osobne konto MQTT dla rekuperatora (nie konto administratora). Zapisz adres IP brokera, port (zwykle `1883` bez TLS), użytkownika i hasło. [Pomoc MQTT](https://www.home-assistant.io/integrations/mqtt/).

### 2. Połącz rekuperator z brokerem

Jeżeli rekuperator już przesyła dane do tego samego brokera MQTT, **pomiń ten krok**. Moduł REQNET jest klientem MQTT — broker działa np. w Home Assistant, a nie w centrali.

**Konfiguracja przez przeglądarkę internetową** (bez dodatkowych programów)

1. Znajdź adres IP modułu Wi-Fi rekuperatora w sieci lokalnej (np. w routerze).
2. Skopiuj poniższy adres do lokalnego edytora tekstu i zastąp przykładowe wartości własnymi. Nie wysyłaj jeszcze żądania.

```text
http://192.168.7.1/API/RunFunction?name=ChangeAdditionalBrokerConfiguration&MQTT_ADDITIONAL_BROKER_ADDRESS=192.168.1.100&MQTT_ADDITIONAL_BROKER_PORT=1883&MQTT_ADDITIONAL_BROKER_USER=req_mqtt&MQTT_ADDITIONAL_BROKER_PASSWORD=twoje_haslo
```

| Przykładowa wartość | Zastąp własnymi danymi |
|---|---|
| `192.168.7.1` | Adres IP rekuperatora (modułu Wi-Fi) |
| `192.168.1.100` | Adres IP brokera MQTT dostępny z rekuperatora (nie `localhost`) |
| `1883` | Port brokera MQTT |
| `req_mqtt` | Nazwa użytkownika MQTT |
| `twoje_haslo` | Hasło użytkownika MQTT |

**Ważne:** używaj wyłącznie zaufanej sieci lokalnej i osobnego konta MQTT. API producenta przesyła hasło w adresie URL przez nieszyfrowany HTTP. Adres może pozostać w historii przeglądarki, schowku lub logach urządzenia/sieci. Tryb prywatny ogranicza zapisywanie historii, ale nie szyfruje połączenia. Nie udostępniaj adresu ani danych logowania. Znaki specjalne w nazwie użytkownika i haśle wymagają kodowania URL (np. `&` → `%26`, `+` → `%2B`, `#` → `%23`, `%` → `%25`, spacja → `%20`). Jeśli nie wiesz, jak je zakodować, użyj opcjonalnego konfiguratora poniżej; nie wklejaj haseł do internetowych koderów URL.

3. Sprawdź dane. Wklej przygotowany adres do paska adresu przeglądarki i naciśnij Enter **tylko raz**. To zmienia ustawienia dodatkowego połączenia MQTT; nie odświeżaj strony w celu ponowienia żądania.

**Weryfikacja konfiguracji**

Przykładowa prawidłowa odpowiedź API:

```json
{
  "ChangeAdditionalBrokerConfigurationResult": true,
  "Message": ""
}
```

Wartość `true` oznacza, że API zgłosiło pomyślne wykonanie konfiguracji. Sprawdź następnie logi brokera i czy rekuperator się połączył; po instalacji integracji sprawdź rzeczywiste odczyty. Sama odpowiedź API nie gwarantuje połączenia MQTT. Jeśli wynik jest niepewny, sprawdź stan urządzenia, nie ponawiaj automatycznie.

**Alternatywa — konfigurator Python (opcjonalnie)**

Pobierz i rozpakuj paczkę instalacyjną z [Releases](https://github.com/siwekpio/req-rekuperator/releases). Na komputerze z Pythonem 3 uruchom z jej katalogu `python tools/configure_mqtt.py` (Windows: `py -3 tools/configure_mqtt.py`, Linux/macOS: `python3 tools/configure_mqtt.py`). Konfigurator ukrywa wpisywane hasło, koduje parametry i wysyła żądanie dopiero po wpisaniu `TAK`. Wpisz `NIE`, aby zakończyć bez wysyłania. Połączenie HTTP nadal nie jest szyfrowane.

[Więcej o konfiguracji MQTT i opcjonalnym narzędziu](docs/PIERWSZA_KONFIGURACJA_MQTT.md).

### 3. Zainstaluj integrację

Wykonaj pełną kopię zapasową Home Assistant przed instalacją.

**Marketplace (Katalog społeczności) — metoda zalecana**

1. Otwórz **Ustawienia → Marketplace** (Katalog społeczności).
2. Wyszukaj **Rekuperator reQ**. Alternatywnie skorzystaj z przycisku My Home Assistant powyżej lub opcji **Dodaj z linku** (`https://github.com/siwekpio/req-rekuperator`, typ **Integracja**).
3. Wybierz dostępne stabilne wydanie, kliknij **Zainstaluj** i uruchom ponownie Home Assistant.

**Alternatywa — instalacja ręczna**

Pobierz i rozpakuj paczkę instalacyjną z [Releases](https://github.com/siwekpio/req-rekuperator/releases). Skopiuj cały folder `custom_components/req_rekuperator` do `/config/custom_components/req_rekuperator` i uruchom ponownie Home Assistant. Nie mieszaj plików różnych wersji.

**Konfiguracja integracji (obie metody)**

Otwórz **Ustawienia → Urządzenia i usługi → Dodaj integrację**, wyszukaj **Rekuperator reQ** i podaj prywatny adres IPv4 modułu lub jego MAC. Możesz podać sam MAC, jeśli lokalne HTTP nie działa. Jeżeli integracja jest już skonfigurowana, zachowaj istniejące wpisy — nie dodawaj urządzeń ponownie.

### 4. Dodaj panel i wykresy

Włącz tryb zaawansowany w profilu HA, jeśli opcja zasobów nie jest widoczna. W **Ustawienia → Panele → Zasoby** dodaj (lub zaktualizuj istniejący) zasób typu **Moduł JavaScript**:

```text
/req-rekuperator/rekuperator-js.js?v=0.4.1
```

Nie twórz duplikatów zasobu. Utwórz panel z dwiema zakładkami (Sterowanie i Wykresy) zgodnie z [examples/dashboard.yaml](examples/dashboard.yaml). Karty to `custom:req-rekuperator-card` i `custom:req-rekuperator-charts`. Przy kilku urządzeniach ustaw `entry_id` w obu kartach.

## Najważniejsze funkcje

### Tryby czasowe i ustawienia trybów (`0.4.0` / `0.4.1`)

- Tryby **Przewietrzanie**, **Oczyszczanie**, **Kominek** i **Urlop** mają wybór czasu oraz zakończenie trybu. W oknie uruchamiania Oczyszczania/Kominka/Przewietrzania dostępne są szybkie presety `5 / 10 / 15 / 30 / 60 min`.
- **Trwały licznik Urlopu:** dzień oznacza `24 godziny` (`86 400 s`) od chwili zaobserwowanego początku (również gdy Urlop uruchomiono z aplikacji producenta). Odliczanie jest zapisywane w Home Assistant i wznawiane po restarcie. Po terminie wykonywana jest jedna próba zakończenia `TurnOffHoliday` — bez automatycznych ponowień. Jeśli integracja wystartuje już w trwającym Urlopie bez zapisanego początku, czas jest jawnie oznaczony jako nieznany.
- **Profile PC i Android:** w **Ustawienia → Karta** możesz niezależnie ustawić widoczność przycisków sterujących dla PC i Androida oraz wymusić profil lokalnego klienta. Pasek trybów zawsze wypełnia dostępną szerokość; długie etykiety skracają się warunkowo (`Auto`, `Przewietrz.`, `Oczyszcz.`) dopiero przy braku miejsca. Ukrycie przycisków `Automatyczny` / `Ręczny` nie dodaje zastępczego wiersza sterowania.
- **Uproszczone wspólne okno ustawień trybu:** w **Ustawienia → Rekuperator → Tryby pracy** każdy tryb ma jedno okno konfiguracji czasu domyślnego w HA oraz współczynników centrali (`Wydajność`, a dla Kominka dodatkowo `Nadciśnienie kominka`). Przycisk **`Zapisz`** zapisuje zmieniony czas w HA, a następnie pojedynczo zmienione współczynniki w centrali (każdy potwierdzany świeżym odczytem). Przywracanie wartości początkowych pozostawia okno otwarte i pokazuje wynik na miejscu. Wartości początkowe pochodzą z odczytów badanego urządzenia i nie są deklaracją ustawień fabrycznych wszystkich modeli.

### Historia długoterminowa i sprawność

Na karcie Wykresy dostępne są zakresy `1, 3, 7, 14, 30, 90, 180 i 365 dni` oraz `Od–do` (maksymalnie 366 dni jednorazowo). Dla zakresów dłuższych niż 7 dni integracja łączy szczegółową historię ostatnich 7 dni ze starszymi godzinowymi statystykami Home Assistant — bez własnej bazy i bez zmian `purge_keep_days`. Brak danych nie jest zerem.

Sprawność obliczana jest tylko przy potwierdzonym włączeniu centrali i dodatnich rzeczywistych przepływach obu strumieni. Na trzech domyślnych wykresach szare tło **„Rek. wyłączony”** oznacza potwierdzone okresy OFF istniejącej encji zasilania w Recorder (można je ukryć w legendzie).

### Konfiguracja filtrów

Otwórz **Ustawienia → Rekuperator → Filtry**. Sekcja pobiera cykl i próg przez MQTT, pokazuje pozostały czas (procent obcinany do liczby całkowitej) i czerwony znacznik progu. Zapis wysyła oba parametry i wymaga świeżego odczytu potwierdzającego. Po fizycznej wymianie użyj **Reset filtrów po wymianie**. Starsze klucze YAML `filter_auto_config`, `filter_cycle_days` i `filter_warning_days` są ignorowane.

### Alarmy, komunikaty i historia HA

Pasek stanu pokazuje bieżący kod błędu i komunikatu z centrali; oba są również dostępne jako osobne sensory HA (`Kod błędu`, `Kod komunikatu`) z atrybutami diagnostycznymi przy dodatnim kodzie. W **Ustawienia → Rekuperator → Alarmy i komunikaty** dostępne są:
- **Historia Home Assistant** — oddzielna od dziennika centrali, odczyt z Recorder (`1 / 7 / 30 dni`, filtrowanie kategorii, grupowanie krótkich przerw, widok szczegółowy i format `godz./min/s`).
- **Historia centrali** — odczyt `GetTheListOfMessages` przez MQTT (do 15 wpisów, tylko do odczytu).

## Aktualizacja i rozwiązywanie problemów

Zrób pełny backup. Jeśli integracją zarządza Marketplace, użyj **Ustawienia → Aktualizacje**; w instalacji ręcznej podmień cały katalog `custom_components/req_rekuperator`. Uruchom HA ponownie i zaktualizuj istniejący zasób JavaScript na `/req-rekuperator/rekuperator-js.js?v=0.4.1`. Nie usuwaj wpisów integracji ani danych Recorder. [Szczegóły aktualizacji i powrotu](docs/INSTALACJA_I_AKTUALIZACJA.md).

- **Brak odczytów?** Sprawdź broker, konto MQTT, adres MAC modułu i logi HA.
- **Brak wykresów?** Sprawdź Recorder, zakres czasu i właściwy wpis urządzenia.
- **Brak modelu?** Sprawdź aktualność MQTT i opcjonalną diagnostykę HTTP. Kod `6` jest powiązany z `reQ V.400 HRV`; nieznane/sprzeczne kody nie są zgadywane.
- **Starsza wersja karty po aktualizacji?** Sprawdź w **Ustawienia → Karta → Ogólne** numer wersji (`0.4.1`) oraz zasób `/req-rekuperator/rekuperator-js.js?v=0.4.1` (bez duplikatu). Odśwież stronę na PC (`Ctrl+F5`) lub zrestartuj aplikację na Androidzie.
- **Niepewny wynik polecenia?** Sprawdź stan centrali. Nie ponawiaj automatycznie. Nie steruj jednocześnie z kilku instancji.

Nie wszystkie modele, wersje firmware i polecenia zostały osobno zweryfikowane. Jeśli chcesz pomóc w rozwoju zgodności, [zgłoś model](docs/ZGLOSZENIE_MODELU.md). Nie udostępniaj IP, MAC, numerów seryjnych, haseł ani tokenów.

## Wsparcie i licencja

Jeżeli integracja jest dla Ciebie przydatna i chcesz wesprzeć jej dalszy rozwój, możesz to zrobić przez [GitHub Sponsors](https://github.com/sponsors/siwekpio). Wsparcie jest całkowicie dobrowolne; wszystkie funkcje integracji pozostają bezpłatne.

[Błędy i propozycje](https://github.com/siwekpio/req-rekuperator/issues) · [Bezpieczeństwo](SECURITY.md) · [Historia zmian](CHANGELOG.md) · [Protokół REQNET](docs/PROTOCÓŁ_REQNET.md)

Kod i własna dokumentacja: [GNU GPL v3 (GPL-3.0-only)](LICENSE). Grafiki i nazwa: [osobne zasady](BRANDING.md). [Zakres licencji](LICENSING.md).
