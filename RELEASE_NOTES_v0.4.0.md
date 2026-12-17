# Rekuperator reQ 0.4.0 — informacje o wydaniu

Wersja 0.4.0 rozszerza niezależną integrację Rekuperator reQ o obsługę trybów czasowych, rozbudowane ustawienia, historię Home Assistant oraz usprawnienia panelu i wykresów. Integracja komunikuje się lokalnie przez MQTT.

## Najważniejsze zmiany

- **Tryby czasowe:** przewietrzanie, oczyszczanie, kominek i Urlop — wybór czasu, zakończenie trybu oraz odczyt i zapis współczynników w zbadanym profilu urządzenia.
- **Trwały licznik Urlopu:** dzień oznacza 24 godziny od chwili zaobserwowanego przez integrację początku. Odliczanie jest przechowywane przez Home Assistant i wznawiane po restarcie. Po terminie wykonywana jest jedna próba zakończenia; niepotwierdzone polecenie nie jest ponawiane automatycznie.
- **Ustawienia trybów:** wspólne okno czasu i współczynników; czasy są lokalną preferencją Home Assistant, a współczynniki są zapisywane pojedynczo w centrali po potwierdzeniu świeżym odczytem.
- **Profile PC i Android:** niezależna widoczność przycisków oraz wybór profilu klienta.
- **Historia Home Assistant:** filtrowanie kategorii, grupowanie krótkich przerw, widok szczegółowy i czytelne podsumowania czasu. Dane Recorder nie są modyfikowane.
- **Panel i wykresy:** poprawki układu, odstępów, obsługi urządzenia wyłączonego i prezentacji danych.
- **Diagnostyka:** rozbudowane informacje o alarmach i komunikatach centrali oraz informacje o urządzeniu.

## Bezpieczeństwo i ograniczenia

- Integracja jest niezależnym projektem społecznościowym. Nie jest tworzona, sponsorowana, zatwierdzona ani oficjalnie wspierana przez producenta urządzeń REQNET. Nazwy handlowe producenta służą wyłącznie wskazaniu protokołu i kompatybilności.
- Nowe funkcje sterowania i zapisu zostały odebrane przez użytkownika na fizycznym urządzeniu. Nie oznacza to potwierdzenia zgodności ze wszystkimi modelami ani konfiguracjami.
- Integracja nie steruje dodatkowym ogrzewaniem ani chłodzeniem. Nie należy uruchamiać funkcji wymagających wyposażenia, którego instalacja nie posiada.
- Niepotwierdzone polecenia sterujące nie są ponawiane automatycznie.
- Wartości przywracania ustawień są wartościami początkowo odczytanymi w badanym urządzeniu, a nie deklaracją ustawień fabrycznych wszystkich modeli.

## Aktualizacja

1. Wykonaj pełną kopię zapasową Home Assistant.
2. Zaktualizuj integrację przez HACS lub zainstaluj ręcznie zgodnie z [instrukcją aktualizacji i cofnięcia zmian](docs/INSTALACJA_I_AKTUALIZACJA.md).
3. Uruchom ponownie Home Assistant.
4. Zaktualizuj istniejący zasób JavaScript do `/req-rekuperator/rekuperator-js.js?v=0.4.0` i odśwież panel. Nie twórz drugiego zasobu i nie usuwaj istniejącego wpisu integracji.


## Zrzuty ekranu

README zawiera rzeczywiste zrzuty ekranu panelu i wykresów z PC oraz Androida, przekazane przez użytkownika.
