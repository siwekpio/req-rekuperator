# Rekuperator reQ v0.2.1

Poprawka stabilnego wydania 0.2.0: sprawność odzysku ciepła jest obliczana wyłącznie przy włączonej centrali i dodatnich rzeczywistych przepływach obu strumieni, z zachowaniem dotychczasowych warunków. Podczas postoju brak wartości („—”), a nie 0%.

Trzy domyślne wykresy mają szare oznaczenie „Postój” według dostępnej historii encji zasilania, z możliwością ukrycia w legendzie. Historyczne wartości sprawności w potwierdzonych okresach OFF są maskowane podczas wyświetlania, bez zmian w Recorder. Brak historii nie oznacza wyłączenia. Pozostałe pomiary, komendy, encje i dotychczasowe funkcje wykresów pozostają bez zmian.

Przed aktualizacją wykonaj backup HA. Uruchom ponownie HA i ustaw istniejący zasób `/req-rekuperator/rekuperator-js.js?v=0201`. Nie usuwaj wpisów integracji. [Aktualizacja i rollback](docs/INSTALACJA_I_AKTUALIZACJA.md).

English: A maintenance release correcting calculated heat recovery efficiency when the unit is stopped. Requires confirmed power ON and positive actual airflow on both sides. Adds a grey stopped-period overlay to all three default charts with a legend toggle. Historical efficiency is masked only during recorded OFF intervals, without changing Recorder; missing history is not OFF. Other measurements, commands, entity IDs and chart features are unchanged. Back up HA first, restart and update the existing resource to `?v=0201`. [Update and rollback](docs/INSTALLATION.en.md).
