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

Obliczana sprawność: `(nawiew – czerpnia)/(wywiew – czerpnia) × 100%` tylko przy potwierdzonym włączeniu `[0]=1`, dodatnich rzeczywistych przepływach `[3]` i `[4]` (od 0.2.1), prawidłowych temperaturach, zamkniętym bypassie `[39]=0/2`, nieaktywnej grzałce `[72]=0`, bezwzględnej różnicy temperatur co najmniej 3°C i wyniku 0–100%. Brak wartości nie jest automatycznie zerem. Nieznany stan zasilania oznacza niedostępny przełącznik, nie OFF.

## Bezpieczeństwo potwierdzeń

Polecenia publikowane jednokrotnie z `retain=false` i QoS0. Integracja weryfikuje obserwowany stan przez nową ramkę MQTT w ciągu 24 s; połączenie pomiędzy poleceniem a zmianą stanu nie jest kryptograficznym ani protokolarnym ACK. Przy wyniku `niepewne` nie ponawiać polecenia bez sprawdzenia stanu.

Źródło techniczne: https://portal.inprax.pl/REQNET/OpisyAPI_REQNET?ID_TYPU=9 (dokumentacja producenta, informacyjnie; brak oficjalnego wsparcia projektu Rekuperator reQ).

## Dodatkowy broker MQTT — kontekst dokumentacyjny

Zgodnie z udostępnionym opisem API producenta moduł WiFi REQNET obsługuje funkcję `ChangeAdditionalBrokerConfiguration` (dostępna od wersji modułu WiFi `0`). Pola: `MQTT_ADDITIONAL_BROKER_ADDRESS`, `MQTT_ADDITIONAL_BROKER_PORT`, `MQTT_ADDITIONAL_BROKER_USER`, `MQTT_ADDITIONAL_BROKER_PASSWORD`. Wywołanie HTTP: `/API/RunFunction?name=ChangeAdditionalBrokerConfiguration` z parametrami; MQTT topic `<MAC>/ChangeAdditionalBrokerConfiguration` z JSON. Wynik: `ChangeAdditionalBrokerConfigurationResult` oraz `Message`. Podanie pustych wartości wyłącza dodatkowe połączenie MQTT. Ten endpoint **zmienia konfigurację**, ale nie jest wywoływany przez integrację. Procedura pierwszej konfiguracji i zagrożenia bezpieczeństwa: [PIERWSZA_KONFIGURACJA_MQTT.md](PIERWSZA_KONFIGURACJA_MQTT.md).

## Rozszerzenie od 0.2.0

Odczyt identyfikacji: `[15]` kod modelu, `[1]` skonfigurowana maksymalna wydajność, opcjonalnie `[86]` montaż (1 L, 2 R; 0 nieustalone), `[90–91]` firmware, `[93]` API Wi-Fi. Kod 6 odpowiada reQ V.400 HRV na zweryfikowanym egzemplarzu; pozostałe kody bez automatycznej nazwy. HTTP `API` uzupełnia brakujące pola, nie rozstrzyga sprzecznych kodów modelu.

Odczyt konfiguracji: `{MAC}/GetWorkParameters` (pusty payload) → `{MAC}/GetWorkParametersResult`. Tylko `[42]` próg ostrzegawczy i `[43]` cykl filtrów; wymagane co najmniej 44 elementy, całkowite wartości, cykl >0 i 0≤próg≤cykl. Odczyt co 600 s, ważność 1200 s, wymagana świeża ramka pracy; ignorujemy retained. Przy otwarciu sekcji Filtry można zlecić dodatkowy odczyt, nie częściej niż co 5 s. Nie podstawiamy konfiguracji YAML. Ostatnie znane dane są jawnie nieaktualne przy utracie ważności. Obsługa MQTT sprawdzona na symulacji i potwierdzona przez użytkownika na jednym fizycznym urządzeniu (90/10 dni).

Zapis `SetFiltersParameters`: jednorazowy JSON `{"daysbefore": 10, "messagefrequency": 90}`, QoS0, retain=false. Przykład MQTT producenta ma spację w kluczu `daysbefore `; wybrano wariant bez spacji zgodny z nazwą parametru HTTP i dosłownym fragmentem JSON w starszej aplikacji. Zapis MQTT potwierdzony przez użytkownika na jednym fizycznym urządzeniu (90/10 → 95/15, potem powrót do 90/10). Oba parametry wysyłane razem, wymagana świeża konfiguracja i zgodność z wartościami bazowymi edytora. Lokalna walidacja zapisu: 1–365 dni, 0≤próg<cykl, całkowite; nie jest to ustalony zakres firmware. Po publikacji wyłącznie odczyty `GetWorkParameters`, do 24 s, co 3 s; świeży nie-retained wynik musi zgadzać się dla obu pól. Nie ma identyfikatora korelacji, więc potwierdzamy zaobserwowany stan, nie przyczynowość. Nie używamy `SetFiltersParametersResult` jako samodzielnego ACK. Nie ponawiamy zapisu i nie wywołujemy resetu automatycznie. W jednym potwierdzonym przypadku 90 → 95 dni licznik pozostał na 78 dniach; nie uogólniać na wszystkie modele i wartości. Pozostałe polecenia nadal potwierdzane zgodnie z dotychczasowym mechanizmem.


## Alarmy i dziennik (0.3.0)

- `[40]` kod błędu, `[41]` kod komunikatu: niezależne wartości całkowite nieujemne, 0 to brak aktywnego kodu, nieprawidłowa lub nieaktualna wartość to brak danych. Nie przypisujemy kategorii z historycznych zasobów aplikacji zamiast pola centrali. 26 krótkich opisów oparto na ponownym odczycie nazw w dwóch wersjach aplikacji; nie są potwierdzone fizycznie dla każdego modelu. Kody 15, 17, 19, 30 i inne nieopisane pozostają liczbowe. Nie generujemy własnych alarmów na podstawie progów.
- Odczyt na żądanie: `{MAC}/GetTheListOfMessages` (pusty payload, QoS 0, retain=false), odpowiedź `{MAC}/GetTheListOfMessagesResult`. Subskrypcja przed publikacją. Max 15 wierszy, `Rows` 0–15, każdy wiersz `[kod,godzina,minuta,dzień,miesiąc,rok]`. Walidacja pełnej struktury, dat i kodów. Odpowiedź true bez Rows i wpisów ma status nieokreślony, nie udowodnione zero. Błędna ramka nie zastępuje poprzedniego dziennika. Czas bez strefy, dwucyfrowy rok 20xx to konwencja prezentacji, surowy rok zachowany. Wiersze w kolejności z urządzenia; bez zgadywania typu historycznego zdarzenia.
- Ograniczenie lokalne: 5 s pomiędzy zapytaniami, 5 s na subskrypcję/publikację, 10 s na odpowiedź; pojedyncze żądanie, bez automatycznego ponawiania. Ignorowanie retained i odpowiedzi poza oczekiwaniem. Brak identyfikatora korelacyjnego: nie można rozróżnić odpowiedzi innego klienta w tym samym oknie. Odczyt nie zmienia timestampu pracy, nie potwierdza komend i nie ma wpływu na bieżącą dostępność. Zapis/kasowanie niewdrożone. MQTT historii jeszcze niepotwierdzony fizycznie.


## Szczegóły diagnostyczne (0.3.0)

Kliknij aktywny kod na pasku stanu lub w ustawieniach, albo wpis dziennika, aby zobaczyć opis, możliwe przyczyny i zalecenia dla użytkownika oraz rozwijane informacje dla instalatora. Bieżące szczegóły pokazują dostępne pomiary z chwili otwarcia okna (nie z chwili zdarzenia); historia nie zawiera bieżących pomiarów. Teksty diagnostyczne są po polsku, informacyjne, nie stanowią pewnej diagnozy. Dwa sensory kodów udostępniają przy dodatnim aktywnym kodzie atrybuty `reqnet_description`, `reqnet_cause`, `reqnet_user_advice`, `reqnet_installer_advice`; przy 0 lub braku aktualnych danych atrybuty znikają. Nieznane kody mają ogólne zalecenia. Bez nowych komend i encji.
Nie zmieniono parsera ramek ani kategorii historycznej. Słownik informacyjny zatwierdzony przez użytkownika, nie algorytm firmware.

## Historia HA (0.3.0) — prezentacja, bez zmian protokołu

**Historia Home Assistant:** oddzielna od dziennika centrali. Odczyt stanów dwóch istniejących sensorów kodów przez REST History z Recorder, na żądanie, zakres 1/7/30 dni (domyślnie 7). Zakończenie po zaobserwowanym 0; zmiana dodatniego kodu oznacza zmianę kodu, nie pewne ustąpienie awarii. Unknown/unavailable lub nieprawidłowa wartość przerywa obserwację, bez potwierdzania ustąpienia. Pierwszy kod w zakresie lub po luce ma nieustalony początek; czas trwania tylko dla okresów o znanych granicach obserwacji. Godziny według HA, prezentacja w strefie przeglądarki. Dane są migawką odczytu, nie dziennikiem na żywo. Historia dostępna także przy niedostępnym MQTT; błędy źródeł jawne. Kliknięcie okresu otwiera zatwierdzone szczegóły bez bieżących pomiarów. Brak własnej bazy, zmian retencji, nowych encji i poleceń. Brak gwarancji kompletności: Recorder musi zapisywać oba sensory, retencja ogranicza historię; HA nie zna zdarzeń, których nie odebrał, a przerwy niezapisane przez Recorder nie zawsze można wykryć. Nie ma agregacji kodów w statystyki długoterminowe. Limit lokalny 20 000 stanów na encję/odczyt (przekroczenie zgłasza niedostępność, nie ucina historii), 25 okresów na stronę, 25 s timeout na źródło.


## 0.4.0 RC1 — nowe funkcje (kandydat)

Publiczna i stabilna baza 0.3.0 FINAL nadal obowiązuje do odbioru RC1. Nowe sterowanie opisano jako kandydat, nie potwierdzenie fizyczne. Wymagane osobne zatwierdzenie publikacji.

| Indeks Values[] | Znaczenie i dowód |
|---:|---|
| 10 | 3 urlop, 4 przewietrzanie, 5 oczyszczanie, 6 kominek (D/K) |
| 11/12 | minuty/sekundy funkcji nadrzędnej (D; F przewietrzanie, dla 5/6 do sprawdzenia) |
| 14 | dni urlopu (D; F aktywny stan do sprawdzenia) |
| 18/19/20/21 | współczynniki urlopu/przewietrzania/oczyszczania/kominka (D/F) |
| 92 | nadciśnienie kominka, procent redukcji wywiewu względem nawiewu wg D; F odczyt 30 |
| 73 | ochrona przed zamarzaniem (D/F, 0/1), niezależna od [72] i [41] |
| 74 | ochrona przed wykraplaniem (D; aktywny stan niepotwierdzony, nie dodano encji) |
| 29/31,45/47 | status/ustawienia nagrzewnicy i chłodnicy, nie dowód fizycznej obecności |

Zakresy UI F: 5–95 min co 5; urlop 1–30 dni; wydajność 30–100% co 5 dla przewietrzania/oczyszczania/kominka, 20–100% co 5 dla urlopu; nadciśnienie 10–50% co 5. Nowe polecenia: `TurnOnCleaning` / `TurnOnFireplace` z JSON `time`, `TurnOnHoliday` z `days`, `TurnOffAiring`, `TurnOffCleaning`, `TurnOffFireplace`, `TurnOffHoliday` pusty payload, `ConfigurationForTemporaryWorkModes` z pojedynczym kluczem `factorfortheventilation`, `factorforthecleaning`, `factorforthefireplace`, `factorfortheholiday`, `factorforthehypertension`. Pisownia FirePlace w przykładzie MQTT sprzeczna z HTTP i DEX; wybrano `Fireplace`, bez alternatywnego ponowienia. Fizyczna zgodność nowych komend niepotwierdzona. Ograniczenia: profil kod6/9.25/113 bez konfliktu, start/zapis ON, bez błędu, tryb 8/9, [13]=0, zakończenie tylko aktualny tryb. Współczynniki: sprawdzić bazę i niezmienność pozostałych znanych pól. Stan potwierdzany świeżą ramką, bez ponawiania mutacji. Stare usługi/encje zachowane. Brak nowych poleceń dla peryferiów i szybkiego grzania/chłodzenia. Odczyt mocy grzałki nieustalony. Szczegóły w raporcie RC1 i kodzie kandydata.

## 0.4.0 RC2 — korekta prezentacji, bez zmian protokołu
Backend i mapowanie identyczne z RC1. [73] pozostaje niezależną encją, ale bez domyślnego tła na wykresach. Jawny OFF wycina odcinki tła grzałki i bypassu w granicach udokumentowanej historii zasilania; podpowiedzi pomijają te stany w OFF. Brak danych nie jest OFF. Nie zmieniamy encji ani Recorder. Główna karta przy OFF ukrywa bieżące komunikaty eksploatacyjne i licznik, zachowuje błędy; historia i diagnostyka pozostają surowe.

## 0.4.0 RC3 — prezentacja bez zmian protokołu
Podgląd kominka wylicza teoretyczny nawiew z raportowanej maksymalnej wydajności i współczynnika [21], a wywiew jako nawiew pomniejszony o [92]. Brak poprawnych danych lub konflikt identyfikacji oznacza brak obliczeń. To nie pomiar, nie prognoza rzeczywistego przepływu ani pomiar ciśnienia. Edytowany współczynnik pochodzi z lokalnego formularza, drugi z odczytu centrali. Zapis nadal pojedynczy, z dotychczasową walidacją i potwierdzaniem. Bez nowych komend, encji, zmian surowej telemetrii i grupowania historii. Kategorie historycznych wpisów centrali nadal nieustalone.

## 0.4.0 — czas Urlopu i konfiguracja (wdrożenie końcowe)

- Tryb Urlop: kod `[10]=3`; licznik dni centrali `[14]` jest obserwowany, ale w fizycznej próbie użytkownika 1 dzień uruchomiony w aplikacji o 11:00 zmienił się z 1 na 0 o północy, a Urlop pozostał aktywny także po upływie 24 godzin. Ręczne `TurnOffHoliday` przywróciło tryb ręczny. Wniosek dla integracji: `[14]` nie jest precyzyjnym licznikiem 24-godzinnym i nie może wyznaczać terminu zakończenia.
- RC4 przechowuje własny czas rozpoczęcia (UTC) i wybraną liczbę dni w pamięci trwałej Home Assistant. Jeden dzień to dokładnie 86 400 sekund od chwili, w której integracja wykryje przejście `[10]` z 8/9 do 3 i ma świeżą ramkę z `[14]` 1–30. Dotyczy także startu z oficjalnej aplikacji, jeśli integracja obserwuje zmianę. Start z karty przekazuje wybrany czas bezpośrednio.
- Po upływie czasu integracja wysyła pojedyncze `TurnOffHoliday` i oczekuje na świeżą ramkę pokazującą wyjście z trybu 3. Brak potwierdzenia nie powoduje ponowienia. Polecenie nie zmienia `[0]` (zasilania). Gdy inna komenda jest w toku lub dane/profil nie pozwalają potwierdzić stanu, automatyczne polecenie nie jest wysyłane.
- Jeżeli integracja uruchamia się po raz pierwszy już podczas Urlopu bez zapisanego czasu, początek jest nieznany. Nie wolno wyliczać go z `[14]` ani zgadywać; karta pokazuje brak znanego początku, a automatyczne zakończenie nie jest planowane. Po restarcie HA zachowany rekord jest wznawiany po świeżym odczycie trybu 3.
- UI: pełne dni, a poniżej 24 h `HH:MM:SS`; domyślny czas lokalnej preferencji Urlopu 7 dni. Zapisane preferencje użytkownika pozostają nienaruszone.
- Czasy trybów są lokalnymi preferencjami karty HA. Współczynniki `[18–21]` i `[92]` pozostają nastawami centrali, zapisywanymi pojedynczo. Przywracanie wartości początkowych wykonuje oddzielne zapisy po jednym współczynniku, z potwierdzeniem każdego; po pierwszym braku potwierdzenia przerywa sekwencję.
- Testy lokalne z atrapami HA/MQTT przeszły. Użytkownik potwierdził wykonanie testu fizycznego timera Urlopu na rzeczywistym urządzeniu i prawidłowe działanie funkcji. Jest to potwierdzenie użytkownika dla badanego egzemplarza, nie potwierdzenie producenta ani dowód działania na wszystkich modelach.

## 0.4.0 — finalne poprawki prezentacji

Odstępy kafelków i format czasu grup historii (godz./min/s); nie zmieniają protokołu, danych, algorytmu ani granic okresów. Backend identyczny z RC3. Nowe komendy zostały odebrane fizycznie przez użytkownika na badanym urządzeniu; nie oznacza to potwierdzenia producenta ani zgodności wszystkich modeli.
