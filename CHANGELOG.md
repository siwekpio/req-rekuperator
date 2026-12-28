# Changelog

## 0.4.1 — poprawki interfejsu, etykiet i ustawień trybów

- **Pasek trybów pracy (pełna szerokość):** poprawiony układ CSS Grid dla 1–4 widocznych przycisków (każdy przycisk równej szerokości, rozciągnięty na 100% szerokości paska) oraz czyste zawijanie na wąskich ekranach dla 5–6 przycisków.
- **Dynamiczne etykiety przycisków (PC i Android WebView):** domyślnie pełne nazwy (`Automatyczny`, `Przewietrzanie`, `Oczyszczanie`), skracane warunkowo (`Auto`, `Przewietrz.`, `Oczyszcz.`) dopiero wtedy, gdy zmierzony tekst nie mieści się w przycisku. Pomiar przez `getBoundingClientRect()`, `Range.getBoundingClientRect()` oraz `Canvas` z pełnym opisem czcionki, z zabezpieczeniem `overflow: hidden` i ponawianiem po zmianie rozmiaru / załadowaniu czcionek.
- **Usunięta zbędna linijka statusu trybu:** ukrycie przycisków `Automatyczny` lub `Ręczny` nie generuje zastępczego wiersza `Tryb: Tryb ręczny [Automatyczny] [Ręczny]`, a dla trybów czasowych (`Przewietrzanie`, `Oczyszczanie`, `Kominek`, `Urlop`) usunięto nadmiarowy wiersz `Tryb: <nazwa> [Zakończ tryb]` (aktywny tryb jest już widoczny w pasku statusu i liczniku). Wiersz pozostaje wyłącznie dla ochrony przed zamarzaniem i szybkiego grzania/chłodzenia.
- **Uproszczone wspólne okno ustawień trybu:** jeden przycisk `Zapisz` (zapisuje zmieniony czas domyślny w HA oraz sekwencyjnie zmienione współczynniki w centrali), etykieta `Wydajność` (i `Nadciśnienie kominka` dla Kominka), usunięte presety czasów z okna ustawień (zachowane w oknie uruchamiania trybu), usunięte redundantne opisy. Przywracanie wartości początkowych pozostawia okno otwarte i pokazuje wynik na miejscu; anulowanie potwierdzenia wraca do edytora. Przy wyłączonym zapisie widoczna jest informacja o wymaganych warunkach pracy centrali.
- **Wyrównanie kart trybów na PC:** przyciski `Konfiguruj` w oknie `Ustawienia → Rekuperator → Tryby pracy` są wyrównane do jednej dolnej krawędzi.
- **Testy i wersjonowanie:** ujednolicenie wersji do `0.4.1`, aktualizacja testów przeglądarkowych i nowy test regresyjny `tests/browser_041_test.py`.

English: Full-width mode bar layout (CSS Grid for 1–4 buttons, clean wrapping for 5–6); conditional measured button labels (`Auto`, `Przewietrz.`, `Oczyszcz.`) safe for Android WebView with explicit Canvas font fallback and `overflow: hidden`; removed redundant status row for hidden `Auto`/`Manual` buttons and timed modes (`Tryb: <name> [Zakończ tryb]`), keeping it only for frost protection and fast heating/cooling; unified simplified mode editor with a single `Save` action, `Wydajność` label, live write-readiness hint, and restore-defaults keeping the dialog open; aligned `Konfiguruj` buttons on PC; updated browser tests and new `tests/browser_041_test.py`.

## 0.4.0 — stabilne wydanie

- Trwały licznik Urlopu z odtwarzaniem po restarcie Home Assistant i pojedynczą próbą zakończenia bez automatycznych ponowień.
- Ustawienia trybów, profile PC/Android, historia Home Assistant oraz poprawki panelu, wykresów i diagnostyki.
- Zaktualizowano polską i angielską dokumentację oraz rzeczywiste zrzuty ekranu.

## 0.3.0 — alarmy, komunikaty i historia / alarms, messages and history

- oddzielna historia HA z Recorder (1/7/30 dni), zaobserwowane początki, zakończenia i czas trwania, jawne luki, szczegóły po ustąpieniu. / Separate Recorder alarm history with observed boundaries and explicit gaps.
- klikane szczegóły 26 opisanych kodów, ogólne informacje dla nieznanych, zalecenia użytkownika/instalatora, odczyty bieżące przy otwarciu, atrybuty sensorów. / Clickable details, Polish guidance, current snapshots and sensor attributes.
- Bieżące kody błędów i komunikatów, niezależne pola oraz dwa sensory HA. Znane opisy informacyjne, nieznane kody liczbowe.
- Rozwijana sekcja Alarmy i komunikaty: odczyt GetTheListOfMessages przez MQTT, rozróżnienie pustego dziennika, braku liczby wierszy i błędu odczytu. Bez kasowania i sterowania.
- Zawiera poprawki lokalnej 0.2.1 (niepublikowanej osobno), legenda „Rek. wyłączony”, adres zasobu `?v=0.3.0`.

English: current error and message codes, two HA sensors, read-only on-demand device log with explicit missing/empty handling. Includes local 0.2.1 fixes, renamed OFF overlay and full version cache key.

## 0.2.1 (lokalna, nieopublikowana / local, unpublished) — korekta sprawności podczas postoju / heat recovery efficiency during stops

- Sprawność tylko przy potwierdzonym włączeniu i dodatnich rzeczywistych przepływach nawiewu i wywiewu. Brak danych lub postój to brak wartości, nie 0%.
- Szare oznaczenie „Postój” w trzech domyślnych wykresach, na podstawie zachowanej historii istniejącej encji zasilania; legenda pozwala ukryć oznaczenie. Historyczna sprawność maskowana tylko w potwierdzonych okresach OFF, także przy krótkich postojach; nie zmieniamy Recorder. Nieznany stan zasilania nie jest OFF.
- Zachowane pomiary temperatur, wilgotności, CO₂, przepływu i mocy; bez zmian komend, identyfikatorów encji, filtrów i statystyk długoterminowych.

English: Efficiency requires confirmed power ON and both actual airflows positive; unknown or stopped means no efficiency value. Grey stop overlay in all three default charts uses existing switch history, with a legend toggle. Historical efficiency is masked only in confirmed OFF periods, without changing Recorder. Unknown power is not OFF; other measurements, control commands and entity IDs are unchanged.

## 0.2.0 — identyfikacja, filtry i historia / device identification, filters and history

- Identyfikacja MQTT/HTTP, model reQ V.400 HRV dla zweryfikowanego kodu 6; nieznane i sprzeczne kody bez zgadywania nazw.
- Rozszerzone informacje o urządzeniu, wydajność nominalna i skonfigurowana, opcjonalne dane montażu i wersji oprogramowania.
- Odczyt i zapis cyklu oraz progu filtrów przez MQTT z kontrolą świeżego odczytu. Rozwijana sekcja Filtry w domyślnej zakładce Rekuperator; reset przeniesiony z głównego ekranu karty, czerwony znacznik progu, bez YAML override/fallback. Identyfikatory encji zachowane.
- Instrukcje Marketplace PL/EN, cache karty i dobrowolne wsparcie GitHub Sponsors.
- Procent filtrów obcinany do liczby całkowitej (bez zmiany paska/znacznika).
- Trzy wykresy: zakresy do 365 dni i własne daty do 366 dni; starsze średnie godzinowe HA łączone z dostępną szczegółową historią, jawne braki danych, bez własnej bazy i bez chmury.

- Kompaktowy wybór okresu na telefonie, większe strzałki, opis źródeł pod ikoną informacji i pełnoekranowy wykres z zachowaniem zakresu i zoomu.

English: MQTT/HTTP device identification with conservative model mapping, expanded device information, automatic filter readback and state-confirmed configuration writes in a dedicated accordion, with filter reset moved out of the main card, updated bilingual Marketplace and cache guidance, and voluntary sponsorship links. Existing control mechanisms and entity IDs retained. Remaining filter percentage is rounded down. Charts use local hourly statistics for older readings, retain detailed history for recent periods, and support ranges up to one year without cloud or an extra database. Compact mobile range selector, larger arrows, collapsible source information and full-screen charts with retained range and zoom.

## 0.1.14 — zgodność katalogu Marketplace / Marketplace catalog compatibility

- Przeniesiono dokumenty BRANDING PL/EN z `brand/` do katalogu komponentu; grafiki i warunki licencji pozostają identyczne.
- Dodano lokalny test zawartości `brand/` i rygorystyczną kontrolę ostrzeżeń BRAND_IMAGES w CI.
- Zaktualizowano oznaczenia wersji i odnośniki licencyjne. Bez zmian funkcjonalnych.

English: Moved branding documents out of `brand/` into the component directory, retaining artwork and license terms; added local brand directory tests and strict BRAND_IMAGES validation in CI; updated version labels and licensing links. No functional changes.

## 0.1.13 — dokumentacja Marketplace / Marketplace documentation

- Marketplace jako zalecana metoda instalacji i aktualizacji; przycisk My Home Assistant w README PL/EN.
- Zachowano instalację ręczną, instrukcję MQTT i wskazówki powrotu z kopii zapasowej.
- Zaktualizowano oznaczenia wersji integracji i kart. Bez zmian funkcjonalnych.

English: Marketplace installation and update guidance, My Home Assistant links in both READMEs, manual installation and MQTT instructions retained, version labels updated; no functional changes.

## 0.1.12 — pierwsze wydanie na GPL v3 / first GPL v3 release

- Monitorowanie i sterowanie rekuperatorem przez MQTT, panel i wykresy historii.
- Poprawiony odczyt nastawy temperatury komfortu, odporność na błędne dane MQTT i uruchamianie integracji.
- Instrukcje PL/EN, konfiguracja MQTT i rzeczywiste zrzuty ekranu.
- Kod na GPL-3.0-only, osobne zasady grafiki i marki.

English: MQTT monitoring and control, dashboard and history charts; improved comfort setpoint reading, handling of invalid MQTT values and setup robustness; bilingual documentation and real screenshots; GPL-3.0-only code with separate branding terms.
