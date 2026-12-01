**Polski** · [English](README.en.md)

# Rekuperator reQ

<img src="custom_components/req_rekuperator/brand/icon.png" width="100" alt="Rekuperator reQ">

Monitoruj i steruj swoim rekuperatorem REQNET bezpośrednio z Home Assistant. Temperatury, jakość powietrza, ustawienia wentylacji i wykresy historii w jednym miejscu — przez lokalne połączenie MQTT.

**Niezależność:** projekt nie jest tworzony, sponsorowany, zatwierdzony ani oficjalnie wspierany przez producenta urządzeń REQNET. Nazwy handlowe producenta służą wyłącznie wskazaniu protokołu i kompatybilności.

[![Otwórz Rekuperator reQ w Marketplace swojego Home Assistant](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=siwekpio&repository=req-rekuperator&category=integration)

## Co oferuje integracja?

- Podgląd temperatur, przepływów powietrza, wilgotności i CO₂ (jeśli urządzenie udostępnia te dane).
- Sterowanie trybami pracy, przewietrzaniem, bypassem i temperaturą komfortu.
- Moc wentylatorów, obliczana sprawność odzysku ciepła i informacje o filtrach.
- Własny panel sterowania oraz trzy wykresy historii z Recorder.
- Diagnostyka MQTT i opcjonalne informacje o urządzeniu z lokalnego API.

## Zobacz, jak wygląda

Rzeczywiste odczyty z rekuperatora autora — komputer i Android. Kliknij obraz, aby go powiększyć.

| PC — panel | PC — wykresy / charts |
|---|---|
| [![Panel PC](screenshots/panel_pc.png)](screenshots/panel_pc.png) | [![Wykresy PC](screenshots/wykresy_pc.png)](screenshots/wykresy_pc.png) |

| Android — panel | Android — wykresy / charts |
|---|---|
| <a href="screenshots/panel_android.png"><img src="screenshots/panel_android.png" width="250" alt="Panel Android"></a> | <a href="screenshots/wykresy_android.png"><img src="screenshots/wykresy_android.png" width="250" alt="Wykresy / charts Android"></a> |

*Zrzuty przedstawiają wcześniejszy układ. Reset filtrów przeniesiono do Ustawienia → Rekuperator → Filtry.*

## Wymagania

- Home Assistant Core **2026.11.2 lub nowszy** (zadeklarowane minimum, nie pełna matryca testów).
- Moduł Wi-Fi REQNET oraz działający broker MQTT dostępny w sieci lokalnej.
- Potwierdzono odczyty jednego egzemplarza reQ V.400 HRV L (`DeviceType=6`, firmware 9.25, API Wi-Fi 113). Nie ustalono pełnej listy zgodnych modeli; inne kody są wyświetlane bez przypisywania niezweryfikowanych nazw. iZZi nie jest objęte obecnym zakresem.

## Instalacja krok po kroku

### 1. Przygotuj MQTT w Home Assistant

Jeżeli MQTT już działa, użyj swojego brokera. W HAOS możesz zainstalować i uruchomić Mosquitto Broker z katalogu aplikacji. Dodaj standardową integrację MQTT w **Ustawienia → Urządzenia i usługi**. Przygotuj osobne konto MQTT dla rekuperatora (nie konto administratora). Zapisz adres IP brokera, port (zwykle 1883 bez TLS), użytkownika i hasło. [Pomoc MQTT](https://www.home-assistant.io/integrations/mqtt/).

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
2. Wyszukaj **Rekuperator reQ**. Alternatywnie skorzystaj z przycisku My Home Assistant powyżej lub opcji **Dodaj z linku** (`https://github.com/siwekpio/req-rekuperator`, typ **Integracja**). W przypadku własnego repozytorium postępuj zgodnie z komunikatami HA dotyczącymi połączenia GitHub.
3. Otwórz stronę Rekuperator reQ, kliknij **Zainstaluj**, wybierz dostępne stabilne wydanie i potwierdź. Uruchom ponownie Home Assistant.

Integracja została przyjęta do katalogu społecznościowego 28.11.2026. Nie trzeba instalować osobnego HACS w Home Assistant 2026.11. Integracja jest projektem społecznościowym, nie jest oficjalnie weryfikowana ani wspierana przez Home Assistant. [Dokumentacja Marketplace](https://www.home-assistant.io/integrations/marketplace/).

**Alternatywa — instalacja ręczna**

Pobierz i rozpakuj paczkę instalacyjną z [Releases](https://github.com/siwekpio/req-rekuperator/releases), jeśli jeszcze tego nie zrobiłeś. Skopiuj cały folder `custom_components/req_rekuperator` do `/config/custom_components/req_rekuperator` i uruchom ponownie Home Assistant. Wybierz jedną metodę instalacji, nie mieszaj plików różnych wersji.

**Konfiguracja integracji (obie metody)**

Otwórz **Ustawienia → Urządzenia i usługi → Dodaj integrację**, wyszukaj **Rekuperator reQ** i podaj prywatny adres IPv4 modułu lub jego MAC. Możesz podać sam MAC, jeśli lokalne HTTP nie działa. Sprawdź, czy encje pokazują rzeczywiste odczyty. Jeżeli integracja jest już skonfigurowana, zachowaj istniejące wpisy — nie dodawaj urządzeń ponownie.

### 4. Dodaj panel i wykresy

Włącz tryb zaawansowany w profilu HA, jeśli opcja zasobów nie jest widoczna. W **Ustawienia → Panele → Zasoby** dodaj zasób typu **Moduł JavaScript**:

```text
/req-rekuperator/rekuperator-js.js?v=0.3.0
```

Jeżeli zasoby są zarządzane w YAML, dodaj ten sam URL do istniejącej konfiguracji zasobów. Nie twórz duplikatów.

Utwórz panel z dwiema zakładkami (Sterowanie i Wykresy). W edytorze YAML panelu użyj przykładu [examples/dashboard.yaml](examples/dashboard.yaml). Nie nadpisuj istniejącego panelu bez kopii. Karty to `custom:req-rekuperator-card` i `custom:req-rekuperator-charts`. Przy kilku urządzeniach ustaw `entry_id` odpowiedniego wpisu w obu kartach. Recorder musi rejestrować odpowiednie encje, aby wykresy miały historię.

### Historia długoterminowa

Na karcie Wykresy dostępne są zakresy 1, 3, 7, 14, 30, 90, 180 i 365 dni oraz Od–do (maksymalnie 366 dni jednorazowo; do wcześniejszych okresów służą strzałki). Krótkie zakresy zachowują szczegółową historię i dotychczasowe próbkowanie. Dla zakresów dłuższych niż 7 dni pobieramy historię stanów z ostatnich 7 dni (z ograniczonym odczytem poprzedniego stanu), a starsze wartości liczbowe z godzinowych statystyk Home Assistant. W krótkim, starszym zakresie zachowujemy dostępną szczegółową historię i uzupełniamy jej starszy początek statystykami, jeśli są dostępne. Średnie godzinowe są oznaczone w podpowiedziach; brakujące godziny pozostają przerwami. Brak danych nie jest zerem. Bypass, nagrzewnica, postój i czujniki bez statystyk (np. sprawność) mają tylko dostępną szczegółową historię; brak stanów oznacza brak danych, nie wyłączenie. Dane bieżące w górnych kafelkach nie są wartościami historycznymi. Krótkie okna historii po dotknięciu czujnika zachowują poprzednie zakresy godzinowe.

Od 0.2.1 sprawność jest obliczana tylko przy potwierdzonym włączeniu centrali i dodatnich rzeczywistych przepływach obu strumieni, z zachowaniem wcześniejszych warunków temperatury, bypassu i grzałki. Przy postoju wyświetla się „—”. Na trzech domyślnych wykresach szare tło „Rek. wyłączony” oznacza wyłącznie zapisane w Recorder okresy OFF istniejącej encji zasilania. Legendą można ukryć tło; nie przywraca to nieprawidłowej sprawności. Starsze błędne wartości sprawności są pomijane podczas prezentacji tylko tam, gdzie zachowała się historia OFF, bez modyfikowania bazy. Brak historii zasilania nie jest dowodem postoju; starsze pomiary mogą pozostać niezweryfikowane. Temperatury i pozostałe pomiary pozostają rzeczywistymi odczytami.

### Alarmy, komunikaty i historia (0.3.0)

Pasek stanu pokazuje bieżący kod błędu i komunikatu z centrali; oba mogą wystąpić równocześnie. W **Ustawienia → Rekuperator → Alarmy i komunikaty** dostępny jest odczyt dziennika urządzenia (do 15 wpisów zgodnie z dokumentacją API), automatycznie po rozwinięciu sekcji lub przez przycisk odświeżenia. Czas zdarzenia jest czasem zegara centrali, nie czasem HA; rok dwucyfrowy prezentujemy jako 20xx. Brak odpowiedzi albo odpowiedź bez liczby wpisów nie oznacza pustego dziennika. W razie błędu odczytu ostatnia zachowana odpowiedź jest oznaczona osobno. Nie kasujemy historii i nie generujemy alarmów z progów temperatury/CO₂. Kody i krótkie opisy są informacyjne; nieznane kody pozostają liczbowe. Opisy sprawdzono w materiałach dwóch wersji aplikacji, nie potwierdzono każdego kodu fizycznie. W HA udostępniane są dwa nowe sensory: **Kod błędu** i **Kod komunikatu** (0 = brak aktywnego kodu, unknown/unavailable ≠ 0). Można na nich oprzeć własne automatyzacje, bez automatycznych powiadomień domyślnych. Odczyt historii wymaga obsługi MQTT przez urządzenie i broker; nie jest wymagany do działania pozostałych funkcji.

Kliknij aktywny kod na pasku stanu lub w ustawieniach, albo wpis dziennika, aby zobaczyć opis, możliwe przyczyny i zalecenia dla użytkownika oraz rozwijane informacje dla instalatora. Bieżące szczegóły pokazują dostępne pomiary z chwili otwarcia okna (nie z chwili zdarzenia); historia nie zawiera bieżących pomiarów. Teksty diagnostyczne są po polsku, informacyjne, nie stanowią pewnej diagnozy. Dwa sensory kodów udostępniają przy dodatnim aktywnym kodzie atrybuty `reqnet_description`, `reqnet_cause`, `reqnet_user_advice`, `reqnet_installer_advice`; przy 0 lub braku aktualnych danych atrybuty znikają. Nieznane kody mają ogólne zalecenia. Bez nowych komend i encji.


Na telefonie wybór okresu znajduje się w rozwijanej liście. Ikona informacji pokazuje opis źródeł danych; ostrzeżenia o brakujących danych pozostają widoczne. Ikona pełnego ekranu powiększa wykres w obrębie dostępnego okna HA i ukrywa kafelki bieżących odczytów, zachowując wybór zakresu, legendę i zoom. Wyjście tą samą ikoną lub Escape na komputerze. Na bardzo niskim ekranie może być potrzebne przewijanie.

Nie trzeba zmieniać `purge_keep_days`, tworzyć własnej bazy ani korzystać z chmury producenta. Historia istnieje tylko od czasu, gdy HA ją zaczął rejestrować; nie ma importu danych REQNET. Przy błędzie statystyk nadal pokazujemy dostępną historię, z komunikatem. [Statystyki długoterminowe Home Assistant](https://www.home-assistant.io/docs/configuration/long-term-statistics/).

## Aktualizacja i rozwiązywanie problemów

Zrób backup. Jeśli integracją zarządza Marketplace, wybierz aktualizację w **Ustawienia → Aktualizacje**; w instalacji ręcznej podmień cały katalog integracji. Uruchom HA ponownie i zaktualizuj istniejący zasób JavaScript. Nie usuwaj wpisów integracji ani historii. [Aktualizacja i powrót do poprzedniej wersji](docs/INSTALACJA_I_AKTUALIZACJA.md).

- **Brak odczytów?** Sprawdź broker, konto MQTT, adres MAC modułu i logi HA.
- **Brak wykresów?** Sprawdź Recorder, zakres czasu i właściwy wpis urządzenia.
- **Brak modelu?** Sprawdź aktualność MQTT i opcjonalną diagnostykę HTTP. Kod 6 jest powiązany z modelem reQ V.400 HRV; inne kody oraz nieznany typ montażu pozostają nieustalone. Sprzeczne kody MQTT/HTTP są pokazane jako niezgodność.
- **Starsza wersja karty po aktualizacji?** Sprawdź w ustawieniach karty numer wersji oraz istniejący zasób `/req-rekuperator/rekuperator-js.js?v=0.3.0` (bez duplikatu). Otwórz na swojej instancji HA `/req-rekuperator/rekuperator-js.js?diag=0.3.0a` i sprawdź nagłówek wersji pliku. Sprawdź też panel w oknie prywatnym; jeśli tam jest nowa wersja, odśwież zwykłą sesję (Ctrl+F5 na PC), a na Androidzie zamknij i otwórz aplikację lub odśwież frontend. Jeśli problem trwa, zgłoś go; nie usuwaj integracji ani danych Recorder.
- **Niepewny wynik polecenia?** Sprawdź stan centrali. Nie ponawiaj automatycznie. Nie steruj jednocześnie z kilku instancji.

Nie wszystkie modele, wersje firmware i polecenia zostały osobno zweryfikowane. Jeśli chcesz pomóc w rozwoju zgodności, [zgłoś model](docs/ZGLOSZENIE_MODELU.md). Nie udostępniaj IP, MAC, numerów seryjnych, haseł ani tokenów.

## Konfiguracja filtrów

Otwórz **Ustawienia → Rekuperator → Filtry**. Sekcja automatycznie pobiera cykl i próg przez MQTT przy uruchomieniu, co 10 minut i przy rozwinięciu (z ograniczeniem częstotliwości). Pola pokazują odczytane nastawy. Cienki pasek informuje o pozostałym czasie, nie o zabrudzeniu; czerwony znacznik oznacza odczytany próg. Wyświetlany procent pozostałego czasu jest obcinany do liczby całkowitej; długość paska i położenie znacznika nie są zaokrąglane. Brak świeżego odczytu oznacza brak danych lub jawnie nieaktualne wartości, bez domyślnych nastaw YAML.

Zmień wartości i kliknij **Zapisz ustawienia**, aby wysłać oba parametry do centrali. Zapis jest potwierdzany tylko świeżym odczytem obu parametrów. Zmiana z innego klienta wykryta w odczycie blokuje zapis starych zmian. Lokalna walidacja dopuszcza cykl 1–365 dni i próg 0–(cykl minus 1); nie jest to potwierdzony zakres firmware. Zmiana cyklu może wpłynąć na licznik pozostałych dni. Przy niepewnym wyniku sprawdź stan centrali; nie ponawiaj automatycznie. Brak aktualnych danych blokuje zapis. Po fizycznej wymianie użyj **Reset filtrów po wymianie** w tej samej sekcji i potwierdź. Przycisk nie znajduje się już na głównym ekranie karty. Istniejąca encja resetu HA zachowana.

Starsze klucze YAML `filter_auto_config`, `filter_cycle_days` i `filter_warning_days` są ignorowane; nie trzeba ich usuwać, ale nie zmieniają już działania wskaźnika. Nie zmieniaj konfiguracji brokera. Obsługa zapisu wymaga zgodnej wersji urządzenia; zgodność wszystkich modeli nie jest potwierdzona.

## Alarmy i komunikaty

Otwórz Ustawienia → Rekuperator → Alarmy i komunikaty. Kliknij bieżący kod lub wpis historii, aby zobaczyć opis, możliwe przyczyny i zalecenia dla użytkownika oraz instalatora. Dwa sensory kodów udostępniają atrybuty diagnostyczne do automatyzacji. Historia centrali jest tylko do odczytu i zależy od firmware i routingu MQTT; nieznane kody i braki danych są jawne. Bez automatycznych powiadomień i kasowania błędów.

**Historia Home Assistant:**oddzielna od dziennika centrali. Odczyt stanów dwóch istniejących sensorów kodów przez REST History z Recorder, na żądanie, zakres 1/7/30 dni (domyślnie 7). Zakończenie po zaobserwowanym 0; zmiana dodatniego kodu oznacza zmianę kodu, nie pewne ustąpienie awarii. Unknown/unavailable lub nieprawidłowa wartość przerywa obserwację, bez potwierdzania ustąpienia. Pierwszy kod w zakresie lub po luce ma nieustalony początek; czas trwania tylko dla okresów o znanych granicach obserwacji. Godziny według HA, prezentacja w strefie przeglądarki. Dane są migawką odczytu, nie dziennikiem na żywo. Historia dostępna także przy niedostępnym MQTT; błędy źródeł jawne. Kliknięcie okresu otwiera zatwierdzone szczegóły bez bieżących pomiarów. Brak własnej bazy, zmian retencji, nowych encji i poleceń. Brak gwarancji kompletności: Recorder musi zapisywać oba sensory, retencja ogranicza historię; HA nie zna zdarzeń, których nie odebrał, a przerwy niezapisane przez Recorder nie zawsze można wykryć. Nie ma agregacji kodów w statystyki długoterminowe. Limit lokalny 20 000 stanów na encję/odczyt (przekroczenie zgłasza niedostępność, nie ucina historii), 25 okresów na stronę, 25 s timeout na źródło.

## Wsparcie i licencja

Jeżeli integracja jest dla Ciebie przydatna i chcesz wesprzeć jej dalszy rozwój, możesz to zrobić przez [GitHub Sponsors](https://github.com/sponsors/siwekpio). Wsparcie jest całkowicie dobrowolne; wszystkie funkcje integracji pozostają bezpłatne.

[Błędy i propozycje](https://github.com/siwekpio/req-rekuperator/issues) · [Bezpieczeństwo](SECURITY.md) · [Historia zmian](CHANGELOG.md) · [Protokół REQNET](docs/PROTOCÓŁ_REQNET.md)

Kod i własna dokumentacja: [GNU GPL v3 (GPL-3.0-only)](LICENSE). Grafiki i nazwa: [osobne zasady](BRANDING.md). [Zakres licencji](LICENSING.md).
