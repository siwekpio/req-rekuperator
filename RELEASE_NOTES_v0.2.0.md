# Rekuperator reQ v0.2.0

Identyfikacja modelu przez MQTT i HTTP, rozszerzone informacje o urządzeniu oraz odczyt konfiguracji filtrów przez MQTT. Rozwijana sekcja Filtry w domyślnej zakładce Rekuperator: automatyczny odczyt, edycja i zapis cyklu oraz progu, dyskretny czerwony znacznik, reset przeniesiony z głównego ekranu. Brak fallbacku YAML. Obsługiwane nazwy handlowe tylko dla zweryfikowanego kodu 6; nieznane kody pozostają widoczne. Nowe polecenie SetFiltersParameters wymaga świeżego odczytu obu nastaw; nie ponawiamy zapisu automatycznie. Aktualizacja instrukcji Marketplace i GitHub Sponsors.

Wykresy długoterminowe: do 365 dni, własny zakres do 366 dni. Średnie godzinowe HA uzupełniają starszą historię, a dostępne stany Recorder zachowują szczegółowość; nie rekonstruujemy starszych stanów bypassu ani grzałki. Procent filtrów obcinany w dół, bez zmiany paska.

Na telefonie zakres wybierany z listy; większe strzałki, opis źródeł pod ikoną informacji, tryb pełnoekranowy bez zmiany danych ani zoomu.

Przed aktualizacją wykonaj pełny backup HA. Po aktualizacji uruchom ponownie HA i ustaw istniejący zasób na `/req-rekuperator/rekuperator-js.js?v=0200`. Nie usuwaj wpisów integracji. [Instalacja, aktualizacja i rollback](docs/INSTALACJA_I_AKTUALIZACJA.md).

English: MQTT/HTTP metadata, conservative model recognition, automatic filter readback and confirmed configuration writes, filter reset moved into the Filters accordion, updated Marketplace instructions and GitHub Sponsors. Hourly HA statistics complement older chart history, with date ranges up to a year; missing states remain unknown. Filter percentage is rounded down. Compact mobile range selector and full-screen charts preserve the selected range and zoom. Back up HA first, restart and update the existing JavaScript resource to `?v=0200`. [Update and rollback](docs/INSTALLATION.en.md).
