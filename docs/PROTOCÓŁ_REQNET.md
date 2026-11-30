# Protokół REQNET — potwierdzony zakres mapowania w Rekuperator reQ

Wartości tablicy `CurrentWorkParametersResult.Values[]` są indeksowane od zera. To zakres własnej implementacji oraz odczytów użytkownika, **nie pełna specyfikacja wszystkich modeli**.

| Indeks | Interpretacja |
|---|---|
| 0 | Zasilanie (0/1) |
| 3 / 4 | Rzeczywisty nawiew / wywiew (m³/h) |
| 5 / 6 | Ręczne nastawy nawiewu / wywiewu (m³/h) |
| 7 / 8 | Wilgotność (%) / CO₂ (ppm) |
| 10 | Tryb pracy (m.in. 3 urlop, 4 przewietrzanie, 8 ręczny, 9 inteligentny) |
| 11 / 12 | Pozostałe minuty / sekundy przewietrzania w trybie 4 |
| 39 | Stan bypassu (0/1 ręczny, 2/3 auto) |
| 55–58 | Czerpnia, wyrzutnia, nawiew, wywiew (°C) |
| 65 / 66 | Procentowa praca wentylatorów, **nie** m³/h |
| 67 | Temperatura komfortu (°C) |
| 72 | Grzałka wstępna (0/1) |
| 81 / 82 | Moc wentylatorów (W) |
| 83 | Dni do wymiany filtrów |

Ponadto `CurrentTemperaturesResult` daje `IntakeTemp`, `LauncherTemp`, `SupplyTemp`, `ExtractTemp`.

## Tematy

- Odczyt: `{MAC}/CurrentWorkParameters` → `{MAC}/CurrentWorkParametersResult`.
- Temperatury: `{MAC}/CurrentTemperatures` → `{MAC}/CurrentTemperaturesResult`.
- Sterowanie obejmuje `TurnOn`, `TurnOff`, `AutomaticMode`, `TurnOnHoliday`, `TurnOnAiring`, `ManualMode`, `SetByPassMode`, `SetComfortTemperature`, `ReplaceFilters`.

Obliczana sprawność: `(nawiew – czerpnia)/(wywiew – czerpnia) × 100%` tylko przy odpowiednich danych, bez aktywnej grzałki lub otwartego bypassu, różnicy temperatur co najmniej 3°C i wyniku 0–100%. Brak wartości nie jest automatycznie zerem.

## Bezpieczeństwo potwierdzeń

Polecenia publikowane jednokrotnie z `retain=false` i QoS0. Integracja weryfikuje obserwowany stan przez nową ramkę MQTT w ciągu 24 s; połączenie pomiędzy poleceniem a zmianą stanu nie jest kryptograficznym ani protokolarnym ACK. Przy wyniku `niepewne` nie ponawiać polecenia bez sprawdzenia stanu.

Źródło techniczne: https://portal.inprax.pl/REQNET/OpisyAPI_REQNET?ID_TYPU=9 (dokumentacja producenta, informacyjnie; brak oficjalnego wsparcia projektu Rekuperator reQ).

## Dodatkowy broker MQTT — kontekst dokumentacyjny

Zgodnie z udostępnionym opisem API producenta moduł WiFi REQNET obsługuje funkcję `ChangeAdditionalBrokerConfiguration` (dostępna od wersji modułu WiFi `0`). Pola: `MQTT_ADDITIONAL_BROKER_ADDRESS`, `MQTT_ADDITIONAL_BROKER_PORT`, `MQTT_ADDITIONAL_BROKER_USER`, `MQTT_ADDITIONAL_BROKER_PASSWORD`. Wywołanie HTTP: `/API/RunFunction?name=ChangeAdditionalBrokerConfiguration` z parametrami; MQTT topic `<MAC>/ChangeAdditionalBrokerConfiguration` z JSON. Wynik: `ChangeAdditionalBrokerConfigurationResult` oraz `Message`. Podanie pustych wartości wyłącza dodatkowe połączenie MQTT. Ten endpoint **zmienia konfigurację**, ale nie jest wywoływany przez integrację. Procedura pierwszej konfiguracji i zagrożenia bezpieczeństwa: [PIERWSZA_KONFIGURACJA_MQTT.md](PIERWSZA_KONFIGURACJA_MQTT.md).

## Rozszerzenie od 0.2.0

Odczyt identyfikacji: `[15]` kod modelu, `[1]` skonfigurowana maksymalna wydajność, opcjonalnie `[86]` montaż (1 L, 2 R; 0 nieustalone), `[90–91]` firmware, `[93]` API Wi-Fi. Kod 6 odpowiada reQ V.400 HRV na zweryfikowanym egzemplarzu; pozostałe kody bez automatycznej nazwy. HTTP `API` uzupełnia brakujące pola, nie rozstrzyga sprzecznych kodów modelu.

Odczyt konfiguracji: `{MAC}/GetWorkParameters` (pusty payload) → `{MAC}/GetWorkParametersResult`. Tylko `[42]` próg ostrzegawczy i `[43]` cykl filtrów; wymagane co najmniej 44 elementy, całkowite wartości, cykl >0 i 0≤próg≤cykl. Odczyt co 600 s, ważność 1200 s, wymagana świeża ramka pracy; ignorujemy retained. Przy otwarciu sekcji Filtry można zlecić dodatkowy odczyt, nie częściej niż co 5 s. Nie podstawiamy konfiguracji YAML. Ostatnie znane dane są jawnie nieaktualne przy utracie ważności. Obsługa MQTT sprawdzona lokalnie na symulacji; fizyczny odczyt 90/10 potwierdzono wcześniej przez HTTP.

Zapis `SetFiltersParameters`: jednorazowy JSON `{"daysbefore": 10, "messagefrequency": 90}`, QoS0, retain=false. Przykład MQTT producenta ma spację w kluczu `daysbefore `; wybrano wariant bez spacji zgodny z nazwą parametru HTTP i dosłownym fragmentem JSON w starszej aplikacji. Nie jest to jeszcze fizyczna walidacja MQTT. Oba parametry wysyłane razem, wymagana świeża konfiguracja i zgodność z wartościami bazowymi edytora. Lokalna walidacja zapisu: 1–365 dni, 0≤próg<cykl, całkowite; nie jest to ustalony zakres firmware. Po publikacji wyłącznie odczyty `GetWorkParameters`, do 24 s, co 3 s; świeży nie-retained wynik musi zgadzać się dla obu pól. Nie ma identyfikatora korelacji, więc potwierdzamy zaobserwowany stan, nie przyczynowość. Nie używamy `SetFiltersParametersResult` jako samodzielnego ACK. Nie ponawiamy zapisu i nie wywołujemy resetu automatycznie. Wpływ zmiany cyklu na licznik pozostaje do fizycznego sprawdzenia. Pozostałe polecenia nadal potwierdzane zgodnie z dotychczasowym mechanizmem.
