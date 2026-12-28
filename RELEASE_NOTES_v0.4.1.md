# Rekuperator reQ 0.4.1 — informacje o wydaniu

Wersja **0.4.1** to wydanie poprawkowe po `0.4.0`, wprowadzające od podstaw i prawidłowo komplet poprawek interfejsu, układu przycisków, etykiet mobilnych oraz okna ustawień trybów pracy. Backend Python, obsługa MQTT, encje, trwały licznik Urlopu i dane Recorder pozostają zgodne z `0.4.0`.

## Najważniejsze poprawki

- **Pełna szerokość paska trybów pracy:** przy 1–4 widocznych przyciskach pasek używa układu CSS Grid o równych kolumnach, dzięki czemu przyciski zawsze wypełniają 100% dostępnej szerokości. Dla 5–6 przycisków układ rozciąga się na szerokich ekranach i estetycznie zawija na wąskich.
- **Warunkowe etykiety przycisków na PC i Androidzie:** domyślnie wyświetlane są pełne nazwy (`Automatyczny`, `Przewietrzanie`, `Oczyszczanie`). Skróty (`Auto`, `Przewietrz.`, `Oczyszcz.`) pojawiają się wyłącznie wtedy, gdy rzeczywista zmierzona szerokość tekstu nie mieści się w przycisku. Pomiar łączy `getBoundingClientRect()`, `Range.getBoundingClientRect()` oraz `Canvas` z pełnym opisem czcionki (odporne na zachowanie Android WebView), a `overflow: hidden` zapobiega wychodzeniu tekstu poza obrys.
- **Usunięcie zbędnej linijki `Tryb: <nazwa> [Zakończ tryb]`:** zarówno wyłączenie przycisków `Automatyczny` / `Ręczny`, jak i aktywacja trybów czasowych (`Przewietrzanie`, `Oczyszczanie`, `Kominek`, `Urlop`) nie wyświetlają już dodatkowego wiersza pod paskiem statusu (aktywny tryb i pozostały czas są już widoczne w pasku statusu i liczniku). Wiersz pojawia się wyłącznie dla ochrony przed zamarzaniem oraz trybów szybkiego grzania/chłodzenia.
- **Uproszczone wspólne okno ustawień trybu:** usunięto zbędne presety czasów z okna ustawień (pozostały w oknie uruchamiania trybu `Oczyszczanie`/`Kominek`/`Przewietrzanie`), osobne przyciski zapisu czasu i współczynnika oraz redundantne opisy. Przycisk **`Zapisz`** zapisuje zmieniony czas domyślny w HA oraz sekwencyjnie zmienione współczynniki w centrali (z potwierdzeniem świeżym odczytem, bez automatycznych ponowień). Etykieta pola współczynnika to teraz **`Wydajność`** (dla Kominka dodatkowo **`Nadciśnienie kominka`**).
- **Bezpieczna obsługa niedostępnego zapisu i resetu:** gdy centrala nie spełnia warunków bezpiecznego zapisu, przyciski `Zapisz` i `Przywróć wartości początkowe` są nieaktywne, a obok wyświetlana jest jasna informacja o wymaganych warunkach. Przywracanie wartości początkowych pozostawia okno otwarte i prezentuje wynik na miejscu; anulowanie potwierdzenia wraca do edytora.
- **Wyrównanie kart trybów na PC:** wszystkie przyciski `Konfiguruj` w sekcji `Ustawienia → Rekuperator → Tryby pracy` są wyrównane do jednej dolnej krawędzi.

## Bezpieczeństwo i zgodność

- Integracja jest niezależnym projektem społecznościowym; nie jest tworzona, sponsorowana, zatwierdzona ani oficjalnie wspierana przez producenta urządzeń REQNET.
- Niepotwierdzone polecenia sterujące nigdy nie są ponawiane automatycznie.
- Nie wprowadzono sterowania dodatkowym ogrzewaniem, chłodzeniem ani funkcjami serwisowymi.
- Potwierdzona zgodność sprzętowa pozostaje jak w `0.4.0`: `reQ V.400 HRV L` (`DeviceType=6`, firmware `9.25`, API Wi-Fi `113`).

## Aktualizacja

1. Wykonaj pełną kopię zapasową Home Assistant.
2. Podmień cały katalog `custom_components/req_rekuperator` (lub zaktualizuj przez Marketplace po publikacji wydania).
3. Uruchom ponownie Home Assistant.
4. Zaktualizuj istniejący zasób JavaScript do `/req-rekuperator/rekuperator-js.js?v=0.4.1` i odśwież panel na PC oraz Androidzie. Nie twórz duplikatu zasobu i nie usuwaj istniejącego wpisu integracji.
