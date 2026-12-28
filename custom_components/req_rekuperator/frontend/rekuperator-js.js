/* Copyright (c) 2026 siwekpio; SPDX-License-Identifier: GPL-3.0-only */
/* Rekuperator reQ integration frontend 0.4.1. */
/* Build: 0.4.1 — full-width mode bar, measured Android WebView labels, clean hidden-mode behavior, unified mode editor. */
/* Generated from approved diagnostic guidance; keep in sync with alarm_details.py. */
const REQ_ALARM_DETAILS = {"1":{"label":"Czujnik temperatury nawiewu","description":"Centrala sygnalizuje nieprawidłowy pomiar temperatury w kanale doprowadzającym powietrze do pomieszczeń.","cause":"Możliwe uszkodzenie czujnika lub jego połączeń. Odczyt powyżej 55°C może być związany ze zwarciem, a poniżej −35°C z odłączeniem czujnika lub przerwą w obwodzie.","user_advice":"Zapisz kod i odczyty, zgłoś problem do serwisu REQNET. Nie rozłączaj czujników ani nie otwieraj części elektrycznej.","installer_advice":"Zweryfikuj czujnik, przewody, połączenia i wejście pomiarowe zgodnie z dokumentacją serwisową danego modelu."},"2":{"label":"Czujnik temperatury wywiewu","description":"Centrala sygnalizuje nieprawidłowy pomiar temperatury w kanale odprowadzającym powietrze z pomieszczeń.","cause":"Możliwe uszkodzenie czujnika lub jego połączeń. Odczyt powyżej 55°C może być związany ze zwarciem, a poniżej −35°C z odłączeniem czujnika lub przerwą w obwodzie.","user_advice":"Zapisz kod i odczyty, zgłoś problem do serwisu REQNET. Nie rozłączaj czujników ani nie otwieraj części elektrycznej.","installer_advice":"Zweryfikuj czujnik, przewody, połączenia i wejście pomiarowe zgodnie z dokumentacją serwisową danego modelu."},"3":{"label":"Czujnik temperatury czerpni","description":"Centrala sygnalizuje nieprawidłowy pomiar temperatury w kanale doprowadzającym powietrze z zewnątrz.","cause":"Możliwe uszkodzenie czujnika lub jego połączeń. Odczyt powyżej 55°C może być związany ze zwarciem, a poniżej −35°C z odłączeniem czujnika lub przerwą w obwodzie.","user_advice":"Zapisz kod i odczyty, zgłoś problem do serwisu REQNET. Nie rozłączaj czujników ani nie otwieraj części elektrycznej.","installer_advice":"Zweryfikuj czujnik, przewody, połączenia i wejście pomiarowe zgodnie z dokumentacją serwisową danego modelu."},"4":{"label":"Czujnik temperatury wyrzutni","description":"Centrala sygnalizuje nieprawidłowy pomiar temperatury w kanale odprowadzającym powietrze na zewnątrz.","cause":"Możliwe uszkodzenie czujnika lub jego połączeń. Odczyt powyżej 55°C może być związany ze zwarciem, a poniżej −35°C z odłączeniem czujnika lub przerwą w obwodzie.","user_advice":"Zapisz kod i odczyty, zgłoś problem do serwisu REQNET. Nie rozłączaj czujników ani nie otwieraj części elektrycznej.","installer_advice":"Zweryfikuj czujnik, przewody, połączenia i wejście pomiarowe zgodnie z dokumentacją serwisową danego modelu."},"5":{"label":"Czujnik temperatury za nagrzewnicą lub chłodnicą","description":"Nieprawidłowy odczyt temperatury za urządzeniem kanałowym.","cause":"Możliwe uszkodzenie czujnika lub jego połączeń. Odczyt powyżej 55°C może być związany ze zwarciem, a poniżej −35°C z odłączeniem czujnika lub przerwą w obwodzie. Przyczyną może być również niezgodność konfiguracji wyposażenia z rzeczywistą instalacją.","user_advice":"Ustal, czy instalacja rzeczywiście posiada wyposażenie w postaci nagrzewnicy lub chłodnicy kanałowej. Jeżeli go nie ma, poproś instalatora o weryfikację konfiguracji. Nie wyłączaj aktywnego wyposażenia ani ochrony urządzenia w celu usunięcia komunikatu.","installer_advice":"Sprawdź połączenie oraz sprawność czujnika; wymień uszkodzony element zgodnie z instrukcją. Zweryfikuj konfigurację peryferiów względem faktycznego wyposażenia; korektę wykonuj tylko po potwierdzeniu."},"6":{"label":"Czujnik GWC","description":"Centrala zgłasza problem z kanałowym czujnikiem temperatury związanym z gruntowym wymiennikiem ciepła.","cause":"Możliwe uszkodzenie czujnika lub jego połączeń. Odczyt powyżej 55°C może być związany ze zwarciem, a poniżej −35°C z odłączeniem czujnika lub przerwą w obwodzie. Przyczyną może być również niezgodność konfiguracji wyposażenia z rzeczywistą instalacją.","user_advice":"Ustal, czy instalacja rzeczywiście posiada wyposażenie w postaci gruntowego wymiennika ciepła (GWC). Jeżeli go nie ma, poproś instalatora o weryfikację konfiguracji. Nie wyłączaj aktywnego wyposażenia ani ochrony urządzenia w celu usunięcia komunikatu.","installer_advice":"Sprawdź połączenie oraz sprawność czujnika; wymień uszkodzony element zgodnie z instrukcją. Zweryfikuj konfigurację peryferiów względem faktycznego wyposażenia; korektę wykonuj tylko po potwierdzeniu."},"7":{"label":"Przegrzanie za nagrzewnicą","description":"Centrala zgłasza nadmierną temperaturę za nagrzewnicą wtórną.","cause":"Nieprawidłowość może wystąpić, gdy temperatura powietrza za aktywną nagrzewnicą wtórną przekracza 55°C. Dokładna przyczyna przegrzania wymaga diagnostyki.","user_advice":"Nie wymuszaj pracy nagrzewnicy ani nie obchodź zabezpieczeń. Skontaktuj się z instalatorem lub serwisem; przy oznakach przegrzania postępuj zgodnie z instrukcją bezpieczeństwa urządzenia.","installer_advice":"Zweryfikuj odczyt temperatury, przepływ i działanie nagrzewnicy oraz jej zabezpieczeń według instrukcji serwisowej."},"8":{"label":"Niska temperatura za chłodnicą","description":"Centrala sygnalizuje zbyt niską temperaturę powietrza za aktywną chłodnicą.","cause":"Nieprawidłowość może wystąpić przy temperaturze powietrza za aktywną chłodnicą poniżej 18°C. Dokładna przyczyna nadmiernego schłodzenia wymaga diagnostyki.","user_advice":"Nie zmieniaj nastaw zabezpieczeń w celu usunięcia komunikatu. Jeśli występuje nadal, skontaktuj się z instalatorem.","installer_advice":"Sprawdź poprawność pomiaru temperatury oraz pracę chłodnicy i sterowania zgodnie z instrukcją."},"9":{"label":"Niska temperatura wywiewu","description":"Powietrze odbierane z pomieszczeń ma temperaturę uznaną przez centralę za zbyt niską.","cause":"Możliwe przyczyny to niska temperatura w budynku lub miejscu montażu centrali oraz straty ciepła w kanałach. Zabezpieczenie może zadziałać przy temperaturze wywiewu poniżej około 15°C i czerpni poniżej 5°C lub przy temperaturze wywiewu poniżej 10°C. Progi ochrony przed wychłodzeniem mogą zależeć od nastaw centrali.","user_advice":"Sprawdź temperaturę w pomieszczeniach i w miejscu montażu centrali. Utrzymuj temperaturę wymaganą przez instrukcję urządzenia. Jeśli problem nie ustępuje, zgłoś go instalatorowi.","installer_advice":"Sprawdź izolację kanałów, warunki montażu i odczyty czujników; zweryfikuj konfigurację ochrony przed wychłodzeniem bez samowolnej zmiany progów."},"10":{"label":"Ochrona przed wykraplaniem","description":"Centrala informuje o ochronie wymiennika przed nadmierną wilgotnością; maksymalny przepływ może zostać ograniczony.","cause":"Ochrona może zadziałać przy wilgotności powyżej 70% i temperaturze czerpni poniżej 0°C. Takie warunki sprzyjają wykraplaniu wilgoci w wymienniku.","user_advice":"Obserwuj pracę urządzenia i warunki wilgotnościowe. Sama aktywacja ochrony nie przesądza o awarii. Nie wyłączaj zabezpieczenia; przy utrzymującym się problemie skonsultuj się z instalatorem.","installer_advice":"Zweryfikuj odczyty czujników, warunki instalacji oraz funkcję ochronną według dokumentacji producenta."},"11":{"label":"Ochrona przed zamarzaniem","description":"Centrala informuje o zabezpieczeniu wymiennika przed szronem i lodem, które mogą ograniczać przepływ powietrza.","cause":"Ujemna temperatura czerpni sprzyja zamarzaniu wilgoci w wymienniku. Z działaniem ochrony mogą wiązać się temperatura wyrzutni poniżej 4°C lub temperatura nawiewu niższa od temperatury wywiewu o ponad 5°C. Same odczyty nie przesądzają o aktywacji zabezpieczenia.","user_advice":"W czasie mrozu działanie ochrony może być normalne. Pozostaw zabezpieczenie aktywne. Jeśli komunikat utrzymuje się w nietypowych warunkach lub urządzenie przestaje prawidłowo pracować, zgłoś to instalatorowi.","installer_advice":"Sprawdź rzeczywiste odczyty czterech temperatur i działanie funkcji przeciwzamrożeniowej zgodnie z instrukcją."},"12":{"label":"Czujnik wilgotności","description":"Centrala zgłasza nieprawidłowość pomiaru wilgotności w kanale wywiewnym.","cause":"Możliwe uszkodzenie czujnika lub jego połączeń. Odczyt wilgotności powyżej 100% może wskazywać na zwarcie, a bardzo niski odczyt (poniżej 5%) na odłączenie czujnika. Pojedynczy odczyt nie wystarcza do ustalenia przyczyny.","user_advice":"Zapisz kod i odczyt wilgotności; skontaktuj się z serwisem.","installer_advice":"Zweryfikuj czujnik, przewody, złącza i zgodność odczytu z pomiarem kontrolnym."},"13":{"label":"Czujnik CO₂","description":"Centrala zgłasza problem z czujnikiem stężenia CO₂ w wywiewie.","cause":"Możliwe uszkodzenie czujnika, zwarcie lub przerwa w jego obwodzie. Wysokie stężenie CO₂ może być rzeczywistym pomiarem i samo w sobie nie świadczy o uszkodzeniu czujnika.","user_advice":"Sprawdź kod oraz aktualny odczyt. Jeśli CO₂ jest wysokie, zapewnij bezpieczne przewietrzenie pomieszczeń. Zgłoś błąd do serwisu.","installer_advice":"Porównaj odczyt z niezależnym pomiarem i zweryfikuj czujnik oraz połączenia zgodnie z instrukcją."},"14":{"label":"Czujnik ciśnienia nawiewu nr 1","description":"Nieprawidłowy pomiar czujnika ciśnienia nr 1 po stronie nawiewu.","cause":"Możliwe odłączenie lub uszkodzenie czujnika, brak oczekiwanej różnicy ciśnień lub wynik pomiaru poza zakresem. Dokładna przyczyna wymaga diagnostyki.","user_advice":"Zgłoś kod serwisowi. Nie rozłączaj przewodów pomiarowych i nie reguluj czujnika samodzielnie.","installer_advice":"Zweryfikuj obwód czujnika, połączenia pneumatyczne (jeśli występują) oraz poprawność pomiaru zgodnie z instrukcją."},"16":{"label":"Czujnik ciśnienia wywiewu nr 1","description":"Nieprawidłowy pomiar czujnika ciśnienia nr 1 po stronie wywiewu.","cause":"Możliwe odłączenie lub uszkodzenie czujnika, brak oczekiwanej różnicy ciśnień lub wynik pomiaru poza zakresem. Dokładna przyczyna wymaga diagnostyki.","user_advice":"Zgłoś kod serwisowi. Nie rozłączaj przewodów pomiarowych i nie reguluj czujnika samodzielnie.","installer_advice":"Zweryfikuj obwód czujnika, połączenia pneumatyczne (jeśli występują) oraz poprawność pomiaru zgodnie z instrukcją."},"18":{"label":"Wysokie ciśnienie nawiewu","description":"Centrala zgłasza podwyższone opory przepływu po stronie nawiewu.","cause":"Ciśnienie powyżej 300 Pa może wiązać się ze zwiększonymi oporami przepływu powietrza. Możliwe przyczyny to zabrudzone filtry, niedrożne kanały lub kratki, nieprawidłowe nastawy anemostatów albo zanieczyszczony wymiennik lub wentylator.","user_advice":"Sprawdź filtry i wymień zużyte zgodnie z instrukcją. Obejrzyj dostępne z zewnątrz kratki czerpni i wyrzutni pod kątem zabrudzeń lub oblodzenia. Nie zmieniaj wyregulowanych nastaw anemostatów. Jeśli komunikat nie ustępuje, poproś instalatora o sprawdzenie instalacji.","installer_advice":"Sprawdź drożność kanałów i elementów nawiewno-wywiewnych, nastawy i zbilansowanie instalacji oraz stan wymiennika i wentylatorów. Czyszczenie i regulację wykonuj według instrukcji po zabezpieczeniu urządzenia."},"20":{"label":"Wysokie ciśnienie wywiewu","description":"Centrala zgłasza podwyższone opory przepływu po stronie wywiewu.","cause":"Ciśnienie powyżej 300 Pa może wiązać się ze zwiększonymi oporami przepływu powietrza. Możliwe przyczyny to zabrudzone filtry, niedrożne kanały lub kratki, nieprawidłowe nastawy anemostatów albo zanieczyszczony wymiennik lub wentylator.","user_advice":"Sprawdź filtry i wymień zużyte zgodnie z instrukcją. Obejrzyj dostępne z zewnątrz kratki czerpni i wyrzutni pod kątem zabrudzeń lub oblodzenia. Sprawdź również stan filtrów przy anemostatach wywiewnych, jeżeli są zainstalowane. Nie zmieniaj wyregulowanych nastaw anemostatów. Jeśli komunikat nie ustępuje, poproś instalatora o sprawdzenie instalacji.","installer_advice":"Sprawdź drożność kanałów i elementów nawiewno-wywiewnych, nastawy i zbilansowanie instalacji oraz stan wymiennika i wentylatorów. Czyszczenie i regulację wykonuj według instrukcji po zabezpieczeniu urządzenia."},"21":{"label":"Nadmierne ciśnienie nawiewu","description":"Centrala zgłasza nadmierne opory przepływu po stronie nawiewu.","cause":"Ciśnienie powyżej 500 Pa może wiązać się ze zwiększonymi oporami przepływu powietrza. Możliwe przyczyny to zabrudzone filtry, niedrożne kanały lub kratki, nieprawidłowe nastawy anemostatów albo zanieczyszczony wymiennik lub wentylator.","user_advice":"Sprawdź filtry i wymień zużyte zgodnie z instrukcją. Obejrzyj dostępne z zewnątrz kratki czerpni i wyrzutni pod kątem zabrudzeń lub oblodzenia. Nie zmieniaj wyregulowanych nastaw anemostatów. Jeśli alarm występuje, skontaktuj się z instalatorem lub serwisem.","installer_advice":"Sprawdź drożność kanałów i elementów nawiewno-wywiewnych, nastawy i zbilansowanie instalacji oraz stan wymiennika i wentylatorów. Czyszczenie i regulację wykonuj według instrukcji po zabezpieczeniu urządzenia."},"22":{"label":"Nadmierne ciśnienie wywiewu","description":"Centrala zgłasza nadmierne opory przepływu po stronie wywiewu.","cause":"Ciśnienie powyżej 500 Pa może wiązać się ze zwiększonymi oporami przepływu powietrza. Możliwe przyczyny to zabrudzone filtry, niedrożne kanały lub kratki, nieprawidłowe nastawy anemostatów albo zanieczyszczony wymiennik lub wentylator.","user_advice":"Sprawdź filtry i wymień zużyte zgodnie z instrukcją. Obejrzyj dostępne z zewnątrz kratki czerpni i wyrzutni pod kątem zabrudzeń lub oblodzenia. Sprawdź również stan filtrów przy anemostatach wywiewnych, jeżeli są zainstalowane. Nie zmieniaj wyregulowanych nastaw anemostatów. Jeśli alarm występuje, skontaktuj się z instalatorem lub serwisem.","installer_advice":"Sprawdź drożność kanałów i elementów nawiewno-wywiewnych, nastawy i zbilansowanie instalacji oraz stan wymiennika i wentylatorów. Czyszczenie i regulację wykonuj według instrukcji po zabezpieczeniu urządzenia."},"23":{"label":"Wentylator nawiewny","description":"Centrala zgłasza nieprawidłowość pracy strony nawiewnej; nie oznacza to automatycznie uszkodzenia samego silnika.","cause":"Możliwe przyczyny to niedomknięta pokrywa, ograniczony przepływ powietrza lub nieprawidłowa praca wentylatora. Z błędem może wiązać się brak ciśnienia w kanale nawiewnym.","user_advice":"Sprawdź, czy pokrywa jest domknięta zgodnie z instrukcją, stan filtrów oraz dostępne kratki zewnętrzne. Nie uruchamiaj urządzenia z otwartą pokrywą. Jeśli błąd się utrzymuje, zgłoś go serwisowi.","installer_advice":"Zweryfikuj domknięcie pokrywy, drożność instalacji, odczyt ciśnienia, wymiennik, wentylator i jego sterowanie zgodnie z dokumentacją serwisową."},"24":{"label":"Wentylator wywiewny","description":"Centrala zgłasza nieprawidłowość dotyczącą wentylatora wywiewnego.","cause":"Możliwe nieprawidłowości przepływu powietrza, pomiaru ciśnienia lub pracy wentylatora. Dokładna przyczyna oraz obwód wymagający sprawdzenia nie są ustalone.","user_advice":"Sprawdź domknięcie pokrywy, filtry (także przy anemostatach wywiewnych, jeśli są) oraz dostępne kratki zewnętrzne. Przy utrzymującym się błędzie skontaktuj się z serwisem.","installer_advice":"Zidentyfikuj właściwy obwód na podstawie dokumentacji modelu i kodu. Sprawdź pokrywę, przepływy, pomiary ciśnienia, stan instalacji i wentylatorów; nie przyjmuj, że przyczyna z kodu 23 dotyczy także kodu 24."},"25":{"label":"Nagrzewnica wstępna","description":"Centrala zgłasza problem związany z nagrzewnicą wstępną.","cause":"Dokładna przyczyna nie jest ustalona. Konieczna jest weryfikacja pracy nagrzewnicy wstępnej, pomiarów temperatury oraz zabezpieczeń.","user_advice":"Nie wymuszaj załączenia grzałki i nie obchodź zabezpieczeń. Zgłoś błąd do serwisu REQNET.","installer_advice":"Sprawdź działanie nagrzewnicy, pomiar temperatury i zabezpieczenia zgodnie z dokumentacją serwisową."},"26":{"label":"Zbliża się wymiana filtrów","description":"Zbliża się termin planowej wymiany filtrów według licznika centrali.","cause":"Licznik czasu do planowej wymiany filtrów osiągnął okres przypomnienia. Komunikat nie jest pomiarem zabrudzenia filtrów.","user_advice":"Przygotuj komplet filtrów odpowiedni dla modelu. Po rzeczywistej wymianie użyj istniejącej funkcji resetu licznika.","installer_advice":"Dobierz właściwe filtry i w razie potrzeby pomóż użytkownikowi przy wymianie."},"27":{"label":"Wymiana filtrów","description":"Według licznika centrali upłynął zaplanowany termin wymiany filtrów.","cause":"Upłynął zaplanowany czas eksploatacji filtrów. Komunikat nie potwierdza ich faktycznego stopnia zabrudzenia.","user_advice":"Wymień filtry na odpowiednie dla urządzenia zgodnie z instrukcją. Dopiero po wymianie zresetuj licznik w sekcji Filtry.","installer_advice":"Dobierz odpowiednie filtry i sprawdź stan instalacji, jeśli problem przepływu utrzymuje się po wymianie."},"28":{"label":"Napęd bypassu","description":"Centrala informuje o nieprawidłowości związanej z działaniem siłownika bypassu.","cause":"Nieprawidłowe działanie bypassu może objawiać się różnicą temperatur czerpni i nawiewu powyżej 5°C po 5 minutach od jego włączenia lub różnicą temperatur wywiewu i nawiewu powyżej 10°C po 5 minutach od wyłączenia. Same różnice temperatur nie potwierdzają uszkodzenia napędu.","user_advice":"Zapisz kod, tryb bypassu i temperatury. Nie wymuszaj ruchu siłownika ani wielokrotnie nie wysyłaj poleceń. Zgłoś problem serwisowi.","installer_advice":"Zweryfikuj położenie, napęd i mechanikę bypassu oraz pomiary temperatur, uwzględniając ograniczenia ochronne centrali."},"29":{"label":"Pokrywa centrali otwarta","description":"Centrala zgłasza otwartą lub niedomkniętą pokrywę.","cause":"Sygnał krańcówki wskazuje na otwartą lub niedomkniętą pokrywę. Jeżeli pokrywa jest prawidłowo domknięta, możliwa jest nieprawidłowość czujnika lub jego połączeń.","user_advice":"Domknij pokrywę w sposób przewidziany instrukcją urządzenia. Nie obchodź krańcówki. Jeżeli komunikat pozostaje, zgłoś problem serwisowi.","installer_advice":"Sprawdź mechanizm domknięcia oraz czujnik/krańcówkę zgodnie z instrukcją serwisową."}};
const REQ_UNKNOWN_ALARM = {"label":"Nieznany kod","description":"Centrala zgłosiła kod o nieustalonym znaczeniu.","cause":"Przyczyna nieustalona.","user_advice":"Zapisz kod, model i wersję firmware; jeśli problem się utrzymuje, skontaktuj się z serwisem.","installer_advice":"Ustal znaczenie kodu w dokumentacji producenta właściwej dla danego modelu i firmware."};
/* Public REQNET adapter. No fixed MAC, entity names or direct MQTT calls. */

// Resolve sibling Lovelace views using the CURRENT dashboard route.
// Older example paths from 0.1.0 are intentionally normalized, so copying
// the sample dashboard with a different URL does not lead to /home/overview.
function reqNavigationTarget(view, configuredPath) {
  const path = (window.location.pathname || '/').replace(/\/+$/, '') || '/';
  const segments = path.split('/').filter(Boolean);
  // Lovelace routes have dashboard slug followed by view slug (or index).
  // A bare dashboard URL has no view segment.
  const inView = segments.length >= 2;
  const base = inView ? '/' + segments.slice(0, -1).join('/') : path;
  const raw = typeof configuredPath === 'string' ? configuredPath.trim() : '';
  // Preserve explicit paths to other destinations. Only the paths from the
  // old sample dashboards are interpreted as the current dashboard's views.
  const samplePath = /^\/panel-(?:req-public|rekuperator)\/(?:sterowanie|wykresy|wykresy-rekuperatora)\/?$/.test(raw);
  if (raw.startsWith('/') && !samplePath) return raw;
  const slug = raw && !raw.startsWith('/') ? raw.replace(/^\/+|\/+$/g, '') : view;
  return (base === '/' ? '' : base) + '/' + slug;
}
function reqNavigateToSibling(view, configuredPath) {
  const target = reqNavigationTarget(view, configuredPath);
  if (window.location.pathname !== target) {
    window.history.pushState({}, '', target);
    window.dispatchEvent(new Event('location-changed'));
  }
}

const REQ_COMPAT_KEYS = Object.freeze({
  'sensor.rekuperator_temperatura_czerpnia':'temperatura_czerpnia',
  'sensor.rekuperator_temperatura_nawiew':'temperatura_nawiew',
  'sensor.rekuperator_temperatura_wywiew':'temperatura_wywiew',
  'sensor.rekuperator_temperatura_wyrzutnia':'temperatura_wyrzutnia',
  'sensor.rekuperator_wilgotnosc':'wilgotnosc',
  'sensor.rekuperator_co2':'co2',
  'sensor.rekuperator_aktualny_tryb':'aktualny_tryb',
  'sensor.rekuperator_stan_bypassu':'stan_bypassu',
  'sensor.rekuperator_temperatura_komfortu':'temperatura_komfortu',
  'sensor.rekuperator_moc_wentylatora_nawiewnego':'moc_wentylatora_nawiewnego',
  'sensor.rekuperator_moc_wentylatora_wywiewnego':'moc_wentylatora_wywiewnego',
  'sensor.rekuperator_predkosc_nawiewu':'predkosc_nawiewu',
  'sensor.rekuperator_predkosc_wywiewu':'predkosc_wywiewu',
  'sensor.rekuperator_sumaryczny_pobor_mocy':'sumaryczny_pobor_mocy',
  'sensor.rekuperator_sprawnosc':'sprawnosc',
  'sensor.rekuperator_diagnostyka':'diagnostyka',
  'sensor.rekuperator_status_komunikat':'status_komunikat',
  'sensor.rekuperator_dni_do_wymiany_filtrow':'dni_do_wymiany_filtrow',
  'number.rekuperator_ustaw_temp_komfortu':'ustaw_temp_komfortu',
  'number.rekuperator_zadany_nawiew_reczny':'zadany_nawiew_reczny',
  'number.rekuperator_zadany_wyciag_reczny':'zadany_wyciag_reczny',
  'switch.rekuperator_zasilanie':'zasilanie',
  'button.rekuperator_aktywuj_tryb_inteligentny':'aktywuj_tryb_inteligentny',
  'button.rekuperator_aktywuj_urlop':'aktywuj_urlop',
  'binary_sensor.rekuperator_grzalka_wstepna':'grzalka_wstepna',
  'binary_sensor.rekuperator_ochrona_przed_zamarzaniem':'ochrona_przed_zamarzaniem'
});
const ReqAdapter = {
  select(hass, requested) {
    const entries = Object.entries(hass?.states || {}).filter(([, st]) =>
      st?.attributes?.reqnet_entry_id && st?.attributes?.reqnet_key);
    const ids = [...new Set(entries.map(([, st]) => st.attributes.reqnet_entry_id))];
    const id = requested || (ids.length === 1 ? ids[0] : null);
    const selected = entries.filter(([, st]) => st.attributes.reqnet_entry_id === id);
    const diagnostics = selected.find(([, st]) => st.attributes.reqnet_key === 'diagnostyka');
    const registryMap = diagnostics?.[1]?.attributes?.reqnet_entity_map;
    // A registry map (even empty) is authoritative; don't resurrect a removed
    // or disabled entity from an old state. Legacy backends still work online.
    const byKey = registryMap && typeof registryMap === 'object' && !Array.isArray(registryMap)
      ? Object.fromEntries(Object.entries(registryMap).filter(([, entity]) =>
          typeof entity === 'string' && /^[a-z_]+\.[a-z0-9_]+$/.test(entity)))
      : Object.fromEntries(selected.map(([entity, st]) => [st.attributes.reqnet_key, entity]));
    const aliases = Object.fromEntries(Object.entries(REQ_COMPAT_KEYS).map(
      ([legacy, key]) => [legacy, byKey[key] || null]));
    return {entryId: id, aliases, byKey, ready: !!id && !!byKey['zasilanie'] && !!byKey['temperatura_czerpnia']};
  },
  resolve(id, selection) {
    return Object.prototype.hasOwnProperty.call(selection?.aliases || {}, id)
      ? selection.aliases[id] : id;
  },
  wrap(hass, selection) {
    const states = new Proxy(hass.states, {
      get(target, key) {
        if (typeof key === 'string' && Object.prototype.hasOwnProperty.call(selection.aliases, key)) {
          return target[selection.aliases[key]];
        }
        return target[key];
      },
      has(target, key) {return typeof key === 'string' && key in selection.aliases
        ? !!selection.aliases[key] : key in target;}
    });
    return Object.assign(Object.create(hass), {states});
  }
};


// Reconstruct observed episodes from Recorder, never from inferred thresholds.
// First state / states after an unavailable gap do not prove an onset.
function reqAlarmEpisodes(raw, start, end, key, currentState) {
  if(!Array.isArray(raw)||raw.length>20000)throw new Error('Nieprawidłowa lub zbyt duża historia');
  const codeOf=v=>typeof v==='string'&&/^\d+$/.test(v)&&Number.isSafeInteger(Number(v))?Number(v):null;
  const events=raw.map(r=>{
    const t=Date.parse(r?.last_changed||r?.last_updated);
    if(!Number.isFinite(t)||typeof r?.state!=='string')throw new Error('Nieprawidłowy wpis historii');
    return {t,code:codeOf(r.state)};
  }).filter(r=>r.t<=end).sort((a,b)=>a.t-b.t);
  // Use only the most recent boundary sample (HA may return a state before start).
  const before=events.filter(r=>r.t<=start).at(-1);
  const points=[...(before?[{...before,t:start}]:[]),...events.filter(r=>r.t>start)];
  let previous=null, active=null, clearBridge=false;const episodes=[];
  for(const {t,code} of points){
    if(code===previous)continue;
    if(active){
      active.end=code===null?null:t;
      active.gap=code===null?t:null;
      active.status=code===null?'gap':code===0?'cleared':'changed';
      clearBridge=active.status==='cleared';episodes.push(active);active=null;
    }
    if(code>0){active={code,key,start:t,startKnown:previous!==null&&t>start,end:null,gap:null,status:'open',joinPrevious:previous===0&&clearBridge};clearBridge=false;}
    if(code===null)clearBridge=false;
    previous=code;
  }
  if(active){
    // Current entity at request start is a cross-check, not an invented transition.
    if(codeOf(currentState)!==active.code)active.status='uncertain';
    episodes.push(active);
  }
  return {episodes,samples:points.length,first:points[0]?.t??null};
}

// Presentation only; never join across a different code, unknown, or source.
function reqGroupAlarmEpisodes(rows, gapSeconds) {
  const groups=[];
  for(const key of ['error_code','message_code']) {
    let last=null;
    for(const e of rows.filter(x=>x.key===key).sort((a,b)=>a.start-b.start)) {
      const prev=last?.at(-1);
      if(gapSeconds>0&&prev&&prev.code===e.code&&prev.status==='cleared'&&e.joinPrevious&&e.startKnown&&Number.isFinite(prev.end)&&e.start>=prev.end&&e.start-prev.end<=gapSeconds*1000)last.push(e);
      else {last=[e];groups.push(last);}
    }
  }
  return groups.sort((a,b)=>b.at(-1).start-a.at(-1).start);
}
const REQ_MODE_UI={airing:['Przewietrzanie','Przewietrz.',5,95,5,'min'],cleaning:['Oczyszczanie','Oczyszcz.',5,95,5,'min'],fireplace:['Kominek','Kominek',5,95,5,'min'],holiday:['Urlop','Urlop',1,30,1,'dni']};
const REQ_FACTOR_UI={factorfortheventilation:['Przewietrzanie',30,100],factorforthecleaning:['Oczyszczanie',30,100],factorforthefireplace:['Kominek',30,100],factorfortheholiday:['Urlop',20,100],factorforthehypertension:['Nadciśnienie kominka',10,50]};
const REQ_MODE_DEFAULTS={
  airing:{duration:15,factors:{factorfortheventilation:100}},
  cleaning:{duration:15,factors:{factorforthecleaning:80}},
  fireplace:{duration:15,factors:{factorforthefireplace:100,factorforthehypertension:30}},
  holiday:{duration:7,factors:{factorfortheholiday:25}}
};
const REQ_BUTTON_UI={auto:'Automatyczny',manual:'Ręczny',airing:'Przewietrzanie',holiday:'Urlop',cleaning:'Oczyszczanie',fireplace:'Kominek',power:'Zasilanie',bypass:'Bypass',comfort:'Temperatura komfortu'};


(()=>{
/* Rekuperator reQ — karta sterowania wykorzystująca encje Home Assistant. */
class RekuperatorCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({mode:'open'});
    this._config={}; this._hass=null; this._modal=null; this._draft={}; this._busy=false;
    this._settingsTab='rekuperator'; this._deviceInfoExpanded=false; this._alarmsExpanded=false; this._alarmReadError=''; this._haAlarmDays=7; this._haAlarmPage=0; this._haAlarmResult=null; this._haAlarmRequest=0; this._haAlarmFilter='all';this._haAlarmGrouped=true;this._haAlarmGap=10;this._prefsBusy=false;this._prefsNotice='';this._clientProfile=null;this._cardSettingsTab='general';this._alarmHistoryTab='ha';this._historyOptionsOpen=false;this._modeSettingsExpanded=false;this._groupOpen=null;this._groupPage=0;
    this._filtersExpanded=false; this._filterDraft=null; this._filterResetConfirm=false; this._filterNotice=''; this._filterNoticeError=false; this._modeEditorNotice=''; this._modeEditorNoticeError=false;
    this._modeLabelObserver=null; this._modeLabelRaf=null; this._modeFontsHooked=false; this._measuringLabels=false;
    this._simulation={enabled:false,bypass:false,heater:false}; this._rendered=false; this._lastError=null; this._clock=null; this._historyRequest=0;

    this.shadowRoot.addEventListener('pointerdown',e=>{this._backdropDown=e.target.classList?.contains('overlay');});
    this.shadowRoot.addEventListener('click',e=>{if(e.target.classList?.contains('overlay')&&this._backdropDown){this._dismissDialog();return;}const b=e.target.closest('[data-action]');if(b)this._act(b.dataset.action,b);});
    this.shadowRoot.addEventListener('keydown',e=>{if(e.key==='Escape'&&this._modal){e.preventDefault();e.stopPropagation();this._dismissDialog();return;}if((e.key==='Enter'||e.key===' ')&&e.target.matches('.metric-tap')){e.preventDefault();this._act('history',e.target);}});
    this.shadowRoot.addEventListener('input',e=>{if(e.target.matches('[data-filter-input]'))this._setFilterInput(e.target);else if(e.target.matches('[data-draft]'))this._setDraftFromInput(e.target);});
    this.shadowRoot.addEventListener('change',e=>{if(e.target.matches('[data-filter-input]'))this._setFilterInput(e.target);else if(e.target.matches('[data-draft]'))this._setDraftFromInput(e.target);});
  }
  connectedCallback(){this._startClock();if(this._rendered)this._scheduleModeLabels();}
  disconnectedCallback(){this._haAlarmRequest++;this._haAlarmResult=null;if(this._clock){clearInterval(this._clock);this._clock=null; this._historyRequest++;}if(this._modeLabelObserver){this._modeLabelObserver.disconnect();this._modeLabelObserver=null;}if(this._modeLabelRaf){cancelAnimationFrame(this._modeLabelRaf);this._modeLabelRaf=null;}}
  _startClock(){if(!this._clock)this._clock=setInterval(()=>this._updateCountdown(),1000);}
  _setDraftFromInput(el){
    const key=el?.dataset?.draft;
    if(!key)return;
    this._draft[key]=String(el.value);
    this._syncControl(key);
  }
  _bounds(min,max,step){
    const lo=Number(min),hi=Number(max),inc=Number(step);
    return {min:Number.isFinite(lo)?lo:0,max:Number.isFinite(hi)&&hi>=lo?hi:100,step:Number.isFinite(inc)&&inc>0?inc:1};
  }
  _snap(value,min,max,step){
    const b=this._bounds(min,max,step);
    const n=Number(value);
    const safe=Number.isFinite(n)?n:b.min;
    const steps=Math.round((Math.min(b.max,Math.max(b.min,safe))-b.min)/b.step);
    return Number(Math.min(b.max,b.min+steps*b.step).toFixed(5));
  }
  _syncControl(key){
    const controls=this.shadowRoot.querySelectorAll('[data-control]');
    for(const wrap of controls){
      if(wrap.dataset.control!==key)continue;
      const input=wrap.querySelector('input[type="range"]');
      if(!input)continue;
      const min=Number(input.min),max=Number(input.max),step=Number(input.step);
      const v=this._snap(this._draft[key],min,max,step);
      this._draft[key]=String(v);
      input.value=String(v);
      input.style.setProperty('--percent',String((v-min)/(max-min||1)*100)+'%');
      const value=wrap.querySelector('[data-display]');
      if(value)value.textContent=v.toLocaleString('pl-PL',{maximumFractionDigits:2});
      const minus=wrap.querySelector('[data-delta="-1"]');
      const plus=wrap.querySelector('[data-delta="1"]');
      if(minus)minus.disabled=v<=min;
      if(plus)plus.disabled=v+step>max+1e-6;
    }
    if(key==='factor'||key.startsWith('factorforthe'))this._updateFireplacePreview();
  }
  _touchNumber(label,key,value,min,max,step=1,unit=''){
    const b=this._bounds(min,max,step);
    const current=this._snap(value,b.min,b.max,b.step);
    this._draft[key]=String(current);
    const progress=(current-b.min)/(b.max-b.min||1)*100;
    return `<div class="field touch-field" data-control="${this._esc(key)}"><div class="touch-label"><label for="range-${this._esc(key)}">${this._esc(label)}</label><span class="value-unit">${this._esc(unit)}</span></div><div class="touch-row"><button type="button" class="step-btn" data-action="adjust" data-key="${this._esc(key)}" data-delta="-1" aria-label="Zmniejsz ${this._esc(label)}" ${current<=b.min?'disabled':''}>−</button><output for="range-${this._esc(key)}" class="touch-value"><span data-display>${current.toLocaleString('pl-PL',{maximumFractionDigits:2})}</span><small>${this._esc(unit)}</small></output><button type="button" class="step-btn" data-action="adjust" data-key="${this._esc(key)}" data-delta="1" aria-label="Zwiększ ${this._esc(label)}" ${current+b.step>b.max?'disabled':''}>+</button></div><input id="range-${this._esc(key)}" type="range" data-draft="${this._esc(key)}" min="${b.min}" max="${b.max}" step="${b.step}" value="${current}" style="--percent:${progress}%" aria-label="${this._esc(label)}"/><div class="range-limits"><span>${b.min.toLocaleString('pl-PL')} ${this._esc(unit)}</span><span>${b.max.toLocaleString('pl-PL')} ${this._esc(unit)}</span></div></div>`;
  }
  setConfig(config) { this._haAlarmRequest++;this._haAlarmResult=null;this._config={chart_path:'wykresy',airing_default_minutes:15,co2_good_max:800,co2_warning_max:1200,humidity_low:40,humidity_high:60,power_reference_w:200,power_good_max:40,power_warning_max:100,animation_min_seconds:0.8,animation_max_seconds:4.2,flow_max_m3h:370,message_entity:'sensor.rekuperator_status_komunikat',error_entity:'',...config}; this._rendered=false; this._render(); }
  set hass(hass) {
    const oldIdentity=this._haAlarmIdentity(), oldEntry=this._resolvedEntryId;
    this._reqSelection = ReqAdapter.select(hass, this._config.entry_id);
    if(oldIdentity!==this._haAlarmIdentity()){this._haAlarmRequest++;this._haAlarmResult=null;this._haAlarmPage=0;}
    this._resolvedEntryId = this._reqSelection.entryId;
    if(oldEntry!==this._resolvedEntryId){this._clientProfile=null;this._prefsNotice='';if(oldEntry&&this._modal)this._close();}
    this._hass = ReqAdapter.wrap(hass, this._reqSelection);
    if(!this._rendered) this._render(); else this._update();
  }
  _cardPrefs(){const p=this._diagnostics()?.attributes?.reqnet_card_preferences;return p?.version===1&&Number.isSafeInteger(p.revision)?p:null;}
  _profileOverride(){
    if(this._clientProfile)return this._clientProfile;
    try{const p=localStorage.getItem('req040-profile-'+this._resolvedEntryId);if(['pc','android','auto'].includes(p))return p;}catch(e){}
    return 'auto';
  }
  _profile(){const p=this._profileOverride();return p==='auto'?(/Android|iPhone|iPad/i.test(navigator.userAgent)?'android':'pc'):p;}
  _modeProfileReady(){return this._diagnostics()?.attributes?.reqnet_known_mode_profile===true;}
  _modeFactorWriteReady(){
    const a=this._diagnostics()?.attributes||{}, error=a.reqnet_alarm_codes?.error_code?.code;
    return this._isOn()&&!this._commOffline()&&this._modeProfileReady()&&
      ['Tryb ręczny','Tryb inteligentny'].includes(this._mode())&&error===0&&
      a.reqnet_peripherals?.parallel_mode===0;
  }
  _buttonVisible(key){
    if(['cleaning','fireplace'].includes(key)&&!this._modeProfileReady())return false;
    const v=this._cardPrefs()?.[this._profile()]?.[key];return typeof v==='boolean'?v:!['cleaning','fireplace'].includes(key);
  }
  _defaultDuration(mode){const raw=this._cardPrefs()?.durations?.[mode]??(mode==='airing'?this._config.airing_default_minutes:REQ_MODE_DEFAULTS[mode]?.duration??15);const [, ,min,max,step]=REQ_MODE_UI[mode];return this._snap(Number.isFinite(Number(raw))?Number(raw):15,min,max,step);}
  _actualEntity(id){return ReqAdapter.resolve(id,this._reqSelection);} 
  getCardSize(){return 8;}
  getGridOptions(){return {columns:12,rows:8,min_columns:3,min_rows:5};}
  _state(id){return this._hass?.states?.[id]?.state;}
  _valid(id){const s=this._state(id);return s!==undefined&&!['unknown','unavailable','none',''].includes(String(s).toLowerCase());}
  _value(id, fallback='—'){return this._valid(id)?this._state(id):fallback;}
  _fmt(id, unit='', digits=0){if(id==='sensor.rekuperator_sprawnosc' && !this._isOn())return '—';const v=this._state(id);if(!this._valid(id))return '—';const n=Number(v);return (Number.isFinite(n)?n.toLocaleString('pl-PL',{minimumFractionDigits:digits,maximumFractionDigits:digits}):v)+(unit?' '+unit:'');}
  _esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
  _mode(){return this._value('sensor.rekuperator_aktualny_tryb','Nieznany');}
  _isOn(){return this._state('switch.rekuperator_zasilanie')==='on';}
  _diagnostics(){
    const entity=this._reqSelection?.byKey?.diagnostyka;
    return entity ? this._hass?.states?.[entity] || null : null;
  }
  _commOffline(){
    const diag=this._diagnostics();
    return !!diag && diag.state==='Brak odpowiedzi';
  }
  _formatTime(value){
    if(!value)return 'brak odczytu';
    const date=new Date(value);
    return Number.isNaN(date.getTime())?'brak odczytu':date.toLocaleString('pl-PL',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'});
  }
  _readout(label,id,color,flow){return `<div class="readout ${flow||''}" style="--tone:${color}"><div class="read-label">${label}</div><div class="read-value metric-tap" data-action="history" data-entity="${id}" tabindex="0" role="button" title="Pokaż historię temperatury" data-value="${id}">${this._esc(this._fmt(id,'°C',1))}</div>${flow?`<div class="read-sub" data-value="${flow}">${this._esc(this._fmt(flow,'m³/h'))}</div>`:''}</div>`;}
  _svg(){return `<svg class="air-svg" viewBox="0 0 1000 470" preserveAspectRatio="xMidYMid meet" aria-label="Schemat odzysku ciepła i przepływu powietrza" role="img">
    <defs><linearGradient id="hex" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#223741"/><stop offset=".55" stop-color="#101d27"/><stop offset="1" stop-color="#29463e"/></linearGradient><filter id="glow"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
    <path class="duct intake" d="M25 115 H285 Q306 115 324 132 L500 235 L675 130 Q690 115 714 115 H975"/>
    <path class="duct extract" d="M25 360 H286 Q308 360 325 343 L500 235 L675 345 Q692 360 714 360 H975"/>
    <path class="duct exhaust" d="M500 235 L675 130 Q690 115 714 115 H975"/>
    <path class="duct supply" d="M500 235 L675 345 Q692 360 714 360 H975"/>
    <g class="heat-exchanger"><path d="M418 52 H582 Q601 52 612 71 L718 217 Q729 235 718 253 L612 400 Q601 418 582 418 H418 Q399 418 388 400 L282 253 Q271 235 282 217 L388 71 Q399 52 418 52Z" fill="url(#hex)" stroke="#4d6b69" stroke-width="5"/><path d="M426 90 H574 L677 235 L574 380 H426 L323 235Z" fill="#101a20" stroke="#49656a" stroke-width="2"/><path d="M425 90 L575 380 M575 90 L425 380 M323 235 H677" stroke="#3d5a5d" stroke-width="8" opacity=".65"/><path d="M426 90 H574 L677 235 L574 380 H426 L323 235Z" fill="none" stroke="#77928b" stroke-width="2" opacity=".5"/></g>
    <path class="flow intake" d="M25 115 H285 Q306 115 324 132 L500 235"/><path class="flow exhaust" d="M500 235 L675 130 Q690 115 714 115 H975"/><path class="flow extract" d="M25 360 H286 Q308 360 325 343 L500 235"/><path class="flow supply" d="M500 235 L675 345 Q692 360 714 360 H975"/>
    <!-- Obejście bypassu: tor czerpnia → nawiew, równoległy do górnego i prawego obrysu wymiennika (odsunięcie ok. 20 jednostek SVG). -->
    <g class="bypass-indicator" data-bypass-indicator opacity="0" aria-label="Bypass otwarty">
      <path class="bypass-halo" d="M25 115 H270 C310 115 339 109 371 58 Q386 30 416 30 H584 Q610 30 627 55 L738 210 Q755 235 738 260 L702 315 C689 337 700 360 740 360 H975"/>
      <path class="bypass-flow" d="M25 115 H270 C310 115 339 109 371 58 Q386 30 416 30 H584 Q610 30 627 55 L738 210 Q755 235 738 260 L702 315 C689 337 700 360 740 360 H975"/>
      <rect x="439" y="-9" width="122" height="27" rx="13" class="bypass-pill"/>
      <text x="500" y="9" class="indicator-text" text-anchor="middle">BYPASS OTWARTY</text>
    </g>
    <g class="heater-indicator" data-heater-indicator opacity="0" transform="translate(-610 -245)" aria-label="Nagrzewnica wstępna aktywna (czerpnia)">
      <circle cx="785" cy="360" r="24" class="heater-halo"/>
      <path class="heater-wave" d="M775 342 C769 348 769 354 775 360 C781 366 781 372 775 378"/>
      <path class="heater-wave" d="M785 340 C779 347 779 354 785 361 C791 368 791 375 785 382"/>
      <path class="heater-wave" d="M795 342 C789 348 789 354 795 360 C801 366 801 372 795 378"/>
    </g>
    <circle cx="500" cy="235" r="11" fill="#d8e4c5" filter="url(#glow)"/>
    <g class="arrow"><path d="M964 104 L978 115 L964 126" stroke="#b98bb9"/><path d="M964 349 L978 360 L964 371" stroke="#82d28b"/></g>
  </svg>`;}
  _render(){if(!this._hass)return;this._rendered=true;this.shadowRoot.innerHTML=`<style>
:host{display:block;width:100%;min-width:0}*{box-sizing:border-box}ha-card{border:0;overflow:hidden;background:radial-gradient(ellipse at 50% 35%,#18262c 0%,#10171c 57%,#0b1015 100%);color:#f2f7fa;min-height:min(850px,calc(100dvh - 70px));height:auto;border-radius:18px;padding:clamp(12px,2vw,26px);font-family:inherit;container-type:inline-size;position:relative}.wrap{min-height:inherit;display:flex;flex-direction:column;gap:clamp(12px,2vh,22px)}.top{display:flex;gap:12px;align-items:center;justify-content:space-between}.modes{display:flex;gap:8px;flex-wrap:wrap}.btn{appearance:none;border:1px solid #33444b;border-radius:12px;background:#1a272e;color:#d9e6eb;font:inherit;padding:11px 15px;cursor:pointer;transition:background .2s,border-color .2s,transform .2s;min-height:44px}.btn:hover{background:#263c44}.btn:active{transform:scale(.98)}.btn.active{background:#20423a;border-color:#8dcbb1;color:#e8fff3}.btn:disabled{opacity:.5;cursor:not-allowed}.power{font-size:23px;width:50px;height:50px;padding:0;border-radius:50%;color:#e9c4b6}.power.on{background:#214e35;border-color:#6ac28a;color:#a5f6c1}.status{display:flex;gap:9px;align-items:center;font-size:12px;color:#a5bac3;flex-wrap:wrap}.dot{width:8px;height:8px;border-radius:50%;background:#b35f55}.dot.on{background:#6bd8a0;box-shadow:0 0 10px #6bd8a0}.main{flex:1;display:grid;grid-template-columns:minmax(135px,1fr) minmax(250px,2.4fr) minmax(135px,1fr);align-items:center;gap:8px;min-height:300px}.side{display:flex;flex-direction:column;justify-content:space-around;align-self:stretch;gap:16px}.side.right{text-align:right}.readout{border-left:3px solid var(--tone);padding:5px 10px}.right .readout{border-left:0;border-right:3px solid var(--tone)}.read-label{color:var(--tone);font-size:clamp(14px,1.7vw,23px);margin-bottom:4px}.read-value{font-size:clamp(24px,3.3vw,48px);font-weight:750;white-space:nowrap;font-variant-numeric:tabular-nums}.read-sub{font-size:clamp(14px,2vw,25px);color:#a8bac6;white-space:nowrap}.visual{min-width:0;position:relative}.air-svg{display:block;width:100%;overflow:visible}.duct{fill:none;stroke-width:11;stroke-linecap:round;opacity:.75}.intake{stroke:#5b9ec5}.extract{stroke:#f7a345}.exhaust{stroke:#b481b6}.supply{stroke:#77c87a}.flow{fill:none;stroke-width:5;stroke-dasharray:3 21;stroke-linecap:round;animation:travel 2s linear infinite;filter:drop-shadow(0 0 4px currentColor)}.flow.intake{color:#6bc4f5}.flow.extract{color:#ffb258}.flow.exhaust{color:#e6a7e2}.flow.supply{color:#8be993}.arrow path{fill:none;stroke-width:8;stroke-linecap:round;stroke-linejoin:round}@keyframes travel{to{stroke-dashoffset:-48}}.off .flow{animation-play-state:paused;opacity:.13}.off .heat-exchanger{opacity:.35}.tiles{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}.tile{min-width:0;border:1px solid #314149;border-radius:15px;background:linear-gradient(145deg,#18242b,#101a20);padding:clamp(12px,1.6vw,20px);display:flex;flex-direction:column;justify-content:space-between;gap:13px}.tile-label{font-size:clamp(12px,1.3vw,17px);color:#a9bec8}.tile-value{font-size:clamp(21px,2.3vw,32px);font-weight:700;overflow-wrap:anywhere}.tile-foot{border-top:1px solid #304047;padding-top:10px;font-size:clamp(12px,1.1vw,15px);color:#d1e0e5;display:flex;justify-content:space-between;gap:8px;align-items:center}.tile .btn{padding:7px 10px;font-size:13px;min-height:38px}.good{color:#84d4a3}.warn{color:#efb46d}.actions{display:flex;gap:10px;justify-content:flex-end}.actions .btn{min-width:100px}.overlay{position:fixed;inset:0;z-index:10000;background:#000a;display:flex;align-items:center;justify-content:center;padding:18px}.dialog{background:#17242b;border:1px solid #45606b;border-radius:18px;box-shadow:0 25px 80px #000b;color:#f3f7fa;width:min(460px,100%);max-height:90dvh;overflow:auto;padding:24px}.dialog h2{font-size:22px;margin:0 0 16px}.dialog p{color:#b6c8d1}.field{display:grid;gap:8px;margin:15px 0}.field label{font-size:14px;color:#d3e1e7}.field input,.field select{width:100%;accent-color:#79c7a6}.field input[type=number],.field select{padding:12px;background:#0e1b22;border:1px solid #516671;border-radius:10px;color:white;font:inherit}.dialog-actions{display:flex;gap:10px;justify-content:flex-end;flex-wrap:wrap;margin-top:22px}.primary{background:#236d51;border-color:#4ab98a}.error{color:#ffb6a8;font-size:13px;margin-top:10px}.muted{color:#9eb3bd}.loading{opacity:.65;pointer-events:none}
@container (max-width:820px){ha-card{min-height:0}.main{grid-template-columns:1fr 1fr;gap:14px}.visual{grid-column:1/-1;grid-row:1}.side{grid-row:2;gap:12px}.tiles{grid-template-columns:repeat(2,minmax(0,1fr))}.read-value{font-size:clamp(23px,4.5vw,38px)}.read-label{font-size:clamp(13px,2.8vw,19px)}.read-sub{font-size:clamp(13px,2.8vw,20px)}}
@container (max-width:480px){ha-card{padding:12px;border-radius:12px}.top{align-items:flex-start}.modes{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));flex:1}.modes .btn{padding:9px 5px;font-size:12px}.power{width:46px;height:46px;flex-shrink:0}.main{min-height:0}.visual{margin:0 -5px}.readout{padding:4px 7px}.read-value{font-size:clamp(20px,6vw,29px)}.read-sub{font-size:clamp(12px,3.5vw,17px)}.tiles{gap:8px}.tile{padding:11px;gap:8px}.tile-value{font-size:22px}.tile-foot{align-items:flex-start;flex-direction:column}.actions{justify-content:stretch}.actions .btn{flex:1}}
    /* Awaryjne breakpointy szerokości ekranu dla starszych mobilnych WebView.
       Główna responsywność nadal opiera się na @container. */
    @media screen and (max-width:850px){
      ha-card{min-height:0}
      .main{grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:14px;min-height:0}
      .visual{grid-column:1/-1;grid-row:1}
      .side{grid-row:2;gap:12px}
      .tiles{grid-template-columns:repeat(2,minmax(0,1fr))}
      .read-value{font-size:clamp(23px,4.5vw,38px)}
      .read-label{font-size:clamp(13px,2.8vw,19px)}
      .read-sub{font-size:clamp(13px,2.8vw,20px)}
    }
    @media screen and (max-width:520px){
      ha-card{padding:12px;border-radius:12px}
      .top{align-items:flex-start}
      .modes{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));flex:1}
      .modes .btn{padding:9px 5px;font-size:12px}
      .power{width:46px;height:46px;flex-shrink:0}
      .visual{margin:0 -5px}
      .readout{padding:4px 7px}
      .read-value{font-size:clamp(20px,6vw,29px)}
      .read-sub{font-size:clamp(12px,3.5vw,17px)}
      .tiles{gap:8px}
      .tile{padding:11px;gap:8px}
      .air-countdown{top:-2px;left:50%;max-width:96%;font-size:12px;padding:6px 10px}
      .tile-value{font-size:22px}
      .tile-foot{align-items:flex-start;flex-direction:column}
      .actions{justify-content:stretch}
      .actions .btn{flex:1}
    }
    @media(prefers-reduced-motion:reduce){.flow{animation:none}.btn{transition:none}}

/* v1.2: wspólna linia rozdzielająca we wszystkich kafelkach na PC. */
.tiles{align-items:stretch}
.tile{display:grid;grid-template-rows:minmax(0,1fr) auto;justify-content:stretch;gap:0}
.tile-foot{min-height:58px;align-self:end}
/* Status oparty na realnie dostępnych encjach, a nie domniemanych kodach alarmów. */
.status{min-height:34px;display:flex;gap:9px;align-items:center;padding:7px 10px;border:1px solid transparent;border-radius:10px;font-size:13px;line-height:1.4;transition:background .2s,border-color .2s}
.status .dot{flex:0 0 9px;height:9px}
.status.info{color:#b9d6df}
.status.warn{background:#3c2e1d;border-color:#a8763a;color:#ffdfac}
.status.warn .dot{background:#f8bb64;box-shadow:0 0 9px #f8bb6466}
.status.error{background:#482326;border-color:#b9545d;color:#ffd3d5}
.status.error .dot{background:#ff727b;box-shadow:0 0 9px #ff727b77}
.status-msg{flex:1;min-width:0;overflow-wrap:anywhere}
.sim-launch{border:1px solid #537783;background:#20343c;color:#d9f7fa;border-radius:8px;font:inherit;padding:5px 8px;cursor:pointer;min-height:30px;white-space:nowrap}
.sim-launch:hover{background:#31505a}
.simulation-active .heat-exchanger{opacity:1}
.simulation-mark{position:absolute;z-index:2;top:0;right:0;background:#52391c;color:#ffe3b9;padding:4px 7px;border-radius:7px;font-size:11px;font-weight:800;letter-spacing:.03em}
.simulation-mark[hidden]{display:none}
.simulation-choice{display:grid;grid-template-columns:1fr 1fr;gap:9px;margin:12px 0}
.simulation-choice button{min-height:48px;padding:9px;border-radius:11px;background:#1c3139;color:#eaf7fa;border:1px solid #49616c;font:inherit;cursor:pointer}
.simulation-choice button.selected{background:#235345;border-color:#78d4ae;color:#fff}
.simulation-note{margin:0 0 10px;color:#ffd695;font-size:13px}
@container (max-width:480px){.sim-launch{padding:4px 6px;font-size:11px}.status-msg{flex-basis:55%}}
.air-countdown{position:absolute;z-index:2;top:0;left:50%;transform:translateX(-50%);white-space:nowrap;max-width:min(96%,460px);overflow:hidden;text-overflow:ellipsis;background:#20483d;border:1px solid #72bd9e;border-radius:12px;color:#e0fff1;font-size:clamp(12px,1.4vw,17px);font-weight:650;padding:7px 13px;box-shadow:0 6px 20px #0005}.air-countdown[hidden]{display:none!important}
.alarm-link{font:inherit;color:inherit;background:none;border:0;text-align:left;padding:2px 0;cursor:pointer;text-decoration:underline;text-underline-offset:3px;overflow-wrap:anywhere}.alarm-link:focus-visible{outline:2px solid currentColor;outline-offset:3px}.alarm-detail p{margin:5px 0 14px;line-height:1.5;overflow-wrap:anywhere}.alarm-detail summary{cursor:pointer;padding:10px 0;font-weight:600}.alarm-detail .settings-item{gap:10px}.alarm-detail h3{margin:10px 0 4px;font-size:1em}.status-close{background:transparent;color:inherit;border:1px solid currentColor;border-radius:8px;min-width:30px;min-height:30px;cursor:pointer;opacity:.9}
.power svg{display:block;width:24px;height:24px}
.label-short{display:none}

@container (max-width:600px){
ha-card{min-height:0!important;height:auto;border-radius:10px;padding:9px!important}
.wrap{gap:8px!important;min-height:0!important}
.top{gap:6px;align-items:center}
.modes{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px;flex:1;min-width:0}
.modes .btn{font-size:12px;min-height:38px;line-height:1.15;padding:5px 2px;border-radius:9px;white-space:nowrap}
.label-full{display:inline}.label-short{display:none}
.power{height:39px;width:39px;flex:0 0 39px;border-radius:50%;min-height:39px}
.power svg{height:20px;width:20px}
.status{padding:5px 7px;min-height:31px;font-size:11px;gap:6px}
.status .dot{height:7px;flex-basis:7px}
.main{min-height:0!important;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px 9px;align-items:stretch}
.main>.side{display:contents}
.main>.left>.readout:first-child{grid-column:1;grid-row:1}
.main>.right>.readout:first-child{grid-column:2;grid-row:1}
.main>.visual{grid-column:1/-1;grid-row:2;width:100%;margin:0;max-width:none}
.main>.left>.readout:last-child{grid-column:1;grid-row:3}
.main>.right>.readout:last-child{grid-column:2;grid-row:3}
.readout{padding:2px 6px;border-width:2px;min-width:0}
.read-label{font-size:12px;margin:0 0 2px}
.read-value{font-size:clamp(20px,6.2vw,25px);line-height:1.18}
.read-sub{font-size:clamp(11px,3.5vw,14px);line-height:1.35;margin-top:2px}
.air-svg{width:100%;max-height:195px}
.tiles{grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;align-items:stretch}
.tile{padding:9px;border-radius:11px;display:grid;grid-template-rows:minmax(0,1fr) auto;gap:4px;min-width:0}
.tile-label{font-size:12px;line-height:1.2}
.tile-value{font-size:clamp(18px,5.5vw,23px);line-height:1.15;margin-top:4px}
.tile-foot{font-size:11px;min-height:0;align-self:end;gap:5px;display:flex;flex-direction:column;align-items:stretch;padding-top:6px}
.tile .btn{font-size:11px;min-height:30px;padding:5px 7px;border-radius:8px;line-height:1.1}
.tile:last-child .tile-foot{display:grid;grid-template-columns:1fr 1fr;gap:5px}
.tile:last-child .tile-foot .btn{min-width:0;padding:4px 3px}
.tile-foot span{overflow-wrap:anywhere}
.overlay{padding:10px}
.dialog{padding:18px;max-height:85dvh}
}
@media screen and (max-width:600px){
ha-card{min-height:0!important;height:auto;border-radius:10px;padding:9px!important}
.wrap{gap:8px!important;min-height:0!important}
.top{gap:6px;align-items:center}
.modes{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px;flex:1;min-width:0}
.modes .btn{font-size:12px;min-height:38px;line-height:1.15;padding:5px 2px;border-radius:9px;white-space:nowrap}
.label-full{display:inline}.label-short{display:none}
.power{height:39px;width:39px;flex:0 0 39px;border-radius:50%;min-height:39px}
.power svg{height:20px;width:20px}
.status{padding:5px 7px;min-height:31px;font-size:11px;gap:6px}
.status .dot{height:7px;flex-basis:7px}
.main{min-height:0!important;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px 9px;align-items:stretch}
.main>.side{display:contents}
.main>.left>.readout:first-child{grid-column:1;grid-row:1}
.main>.right>.readout:first-child{grid-column:2;grid-row:1}
.main>.visual{grid-column:1/-1;grid-row:2;width:100%;margin:0;max-width:none}
.main>.left>.readout:last-child{grid-column:1;grid-row:3}
.main>.right>.readout:last-child{grid-column:2;grid-row:3}
.readout{padding:2px 6px;border-width:2px;min-width:0}
.read-label{font-size:12px;margin:0 0 2px}
.read-value{font-size:clamp(20px,6.2vw,25px);line-height:1.18}
.read-sub{font-size:clamp(11px,3.5vw,14px);line-height:1.35;margin-top:2px}
.air-svg{width:100%;max-height:195px}
.tiles{grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;align-items:stretch}
.tile{padding:9px;border-radius:11px;display:grid;grid-template-rows:minmax(0,1fr) auto;gap:4px;min-width:0}
.tile-label{font-size:12px;line-height:1.2}
.tile-value{font-size:clamp(18px,5.5vw,23px);line-height:1.15;margin-top:4px}
.tile-foot{font-size:11px;min-height:0;align-self:end;gap:5px;display:flex;flex-direction:column;align-items:stretch;padding-top:6px}
.tile .btn{font-size:11px;min-height:30px;padding:5px 7px;border-radius:8px;line-height:1.1}
.tile:last-child .tile-foot{display:grid;grid-template-columns:1fr 1fr;gap:5px}
.tile:last-child .tile-foot .btn{min-width:0;padding:4px 3px}
.tile-foot span{overflow-wrap:anywhere}
.overlay{padding:10px}
.dialog{padding:18px;max-height:85dvh}
}

/* v1.3: stabilne położenie ON/OFF oraz obsługa dotykowa formularzy. */
.top{display:grid;grid-template-columns:minmax(0,1fr) 52px;gap:12px;align-items:center}
.modes{min-width:0;justify-content:flex-start}
.power{justify-self:center;align-self:center;display:flex;align-items:center;justify-content:center;margin:0;width:50px;height:50px;min-height:50px;min-width:50px;flex:none;line-height:1;padding:0;position:static;transform:none}
.power svg{display:block;flex:none;stroke-linecap:round;stroke-linejoin:round;width:25px;height:25px;margin:0}
.power:active{transform:scale(.97)}
.dialog{width:min(510px,100%);padding:clamp(16px,3vw,24px)}
.touch-field{margin:20px 0 18px;gap:10px}
.touch-label{display:flex;justify-content:space-between;align-items:center;gap:12px}
.touch-label label{font-weight:650;font-size:15px}
.touch-label .value-unit{color:#90aab6;font-size:13px}
.touch-row{display:grid;grid-template-columns:58px minmax(0,1fr) 58px;align-items:center;gap:10px}
.step-btn{display:flex;align-items:center;justify-content:center;height:58px;min-width:0;border:1px solid #557a7c;background:#233942;color:#e5f9fb;border-radius:14px;font-family:inherit;font-size:30px;font-weight:700;line-height:1;touch-action:manipulation;cursor:pointer;user-select:none;-webkit-tap-highlight-color:transparent}
.step-btn:active:not(:disabled){background:#2c5b58}
.step-btn:disabled{opacity:.25;cursor:default}
.touch-value{min-width:0;background:#101e25;border:1px solid #3a5560;border-radius:14px;height:58px;display:flex;align-items:center;justify-content:center;gap:7px;white-space:nowrap;font-size:27px;font-weight:750;font-variant-numeric:tabular-nums}
.touch-value small{font-size:13px;font-weight:500;color:#9cb5c1}
.touch-field input[type="range"]{-webkit-appearance:none;appearance:none;width:100%;height:9px;border-radius:20px;outline:none;cursor:pointer;touch-action:pan-y;margin:10px 0 0;border:0;background:linear-gradient(90deg,#73d5aa 0%,#73d5aa var(--percent),#344d58 var(--percent),#344d58 100%)}
.touch-field input[type="range"]::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;width:30px;height:30px;border-radius:50%;background:#d8fff0;border:4px solid #338868;box-shadow:0 1px 10px #0008;cursor:grab}
.touch-field input[type="range"]::-moz-range-thumb{width:23px;height:23px;border-radius:50%;background:#d8fff0;border:4px solid #338868;box-shadow:0 1px 10px #0008;cursor:grab}
.range-limits{display:flex;justify-content:space-between;color:#829eaa;font-size:12px}
.presets{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
.preset-btn{flex:1;min-width:72px;min-height:44px;padding:8px 10px!important}
.match-btn{width:100%;min-height:46px;font-size:13px;white-space:normal}
.choice-grid{display:grid;gap:10px;margin:18px 0 12px}
.choice-btn{display:flex;align-items:center;justify-content:center;text-align:center;min-height:55px;border-radius:12px;background:#1c3038;border:1px solid #3e5864;color:#e1eff1;font-family:inherit;font-size:16px;font-weight:600;line-height:1.3;cursor:pointer;touch-action:manipulation;padding:12px}
.choice-btn.selected{background:#245b47;border-color:#87d0a6;color:#edfff7;box-shadow:inset 0 0 0 1px #60b78b}
.dialog-actions .btn{min-height:46px;flex:1}
@container (max-width:600px){.top{grid-template-columns:minmax(0,1fr) 44px;gap:6px}.power{height:44px;width:44px;min-height:44px;min-width:44px}.power svg{width:23px;height:23px}.dialog{padding:16px}.touch-row{grid-template-columns:54px minmax(0,1fr) 54px;gap:7px}.step-btn,.touch-value{height:55px}.step-btn{font-size:27px}.touch-value{font-size:25px}}
@media screen and (max-width:600px){.top{grid-template-columns:minmax(0,1fr) 44px;gap:6px}.power{height:44px;width:44px;min-height:44px;min-width:44px}.power svg{width:23px;height:23px}.dialog{padding:16px}.touch-row{grid-template-columns:54px minmax(0,1fr) 54px;gap:7px}.step-btn,.touch-value{height:55px}.step-btn{font-size:27px}.touch-value{font-size:25px}}

/* v1.5: kafelek filtrów podzielony na dwie funkcjonalne sekcje. */
.tile-filters .filter-top{display:flex;align-items:center;justify-content:space-between;gap:10px;min-width:0;padding-bottom:10px}
.tile-filters .filter-top .btn{flex-shrink:0}
.tile-chart-foot{display:flex;justify-content:space-between;align-items:center;gap:8px}
.tile-chart-foot .chart-label{display:inline-flex;align-items:center;gap:7px;font-weight:600;white-space:nowrap}
.tile-chart-foot svg{width:22px;height:22px;color:#91c8e1;flex-shrink:0}
@container (max-width:600px){
 .tile-filters .filter-top{align-items:flex-start;flex-direction:column;gap:5px;padding-bottom:6px}
 .tile-filters .filter-top .btn{align-self:stretch;min-width:0}
 .tile-filters .tile-chart-foot{display:flex!important;flex-direction:row;align-items:center;min-width:0}
 .tile-chart-foot .chart-label{font-size:11px;gap:4px}
 .tile-chart-foot svg{width:17px;height:17px}
 .tile-chart-foot .btn{min-width:0}
}
@media screen and (max-width:600px){
 .tile-filters .filter-top{align-items:flex-start;flex-direction:column;gap:5px;padding-bottom:6px}
 .tile-filters .filter-top .btn{align-self:stretch;min-width:0}
 .tile-filters .tile-chart-foot{display:flex!important;flex-direction:row;align-items:center;min-width:0}
 .tile-chart-foot .chart-label{font-size:11px;gap:4px}
 .tile-chart-foot svg{width:17px;height:17px}
}

/* v1.6: spójne ikony SVG i identyczne sekcje kafelków w widoku mobilnym. */
.tile-label{display:flex;align-items:center;gap:7px}
.metric-icon{width:21px;height:21px;flex:0 0 21px;vertical-align:middle}
.tile:nth-child(1) .metric-icon{color:#84d4a3}
.tile:nth-child(2) .metric-icon{color:#f4b36b}
.tile:nth-child(3) .metric-icon{color:#7bbff1}
.tile:nth-child(4) .filter-top .metric-icon{color:#85c9b5}
.tile-chart-foot .metric-icon{color:#91c8e1}
@container (max-width:600px){
  .tiles{grid-auto-rows:1fr;align-items:stretch;gap:7px}
  .tile{grid-template-rows:minmax(105px,1fr) minmax(78px,auto);min-height:192px;gap:0}
  .tile>div:first-child,.tile .filter-top{min-height:0}
  .tile-label{font-size:12px;gap:5px;min-height:20px}
  .metric-icon{width:17px;height:17px;flex-basis:17px}
  .tile-value{margin-top:5px}
  .tile-foot{min-height:0;align-self:stretch;justify-content:space-between;display:flex;flex-direction:column;gap:7px;padding-top:8px}
  .tile-foot .btn{width:100%;min-height:32px}
  .tile-filters .filter-top{display:flex;flex-direction:column;justify-content:space-between;align-items:stretch;gap:6px;padding-bottom:8px}
  .tile-filters .filter-top .btn{width:100%;min-height:32px}
  .tile-filters .tile-chart-foot{display:flex!important;flex-direction:column;align-items:stretch;justify-content:space-between;gap:6px}
  .tile-chart-foot .chart-label{font-size:12px;gap:5px}
  .tile-chart-foot .btn{width:100%;min-height:32px}
}
@media screen and (max-width:600px){
  .tiles{grid-auto-rows:1fr;align-items:stretch;gap:7px}
  .tile{grid-template-rows:minmax(105px,1fr) minmax(78px,auto);min-height:192px;gap:0}
  .tile-label{font-size:12px;gap:5px;min-height:20px}
  .metric-icon{width:17px;height:17px;flex-basis:17px}
  .tile-foot{min-height:0;align-self:stretch;justify-content:space-between;display:flex;flex-direction:column;gap:7px;padding-top:8px}
  .tile-foot .btn{width:100%;min-height:32px}
  .tile-filters .filter-top{display:flex;flex-direction:column;justify-content:space-between;align-items:stretch;gap:6px;padding-bottom:8px}
  .tile-filters .filter-top .btn{width:100%;min-height:32px}
  .tile-filters .tile-chart-foot{display:flex!important;flex-direction:column;align-items:stretch;justify-content:space-between;gap:6px}
  .tile-chart-foot .chart-label{font-size:12px;gap:5px}
  .tile-chart-foot .btn{width:100%;min-height:32px}
}

/* v1.7: dwa spójne, zwarte rzędy na małym ekranie */
.tile-filters .filter-top{display:block;min-width:0;padding-bottom:8px}
.tile-filters .filter-metrics{display:flex;justify-content:space-between;align-items:center;gap:8px;min-width:0}
.tile-filters .filter-metrics .btn{width:auto;min-width:0;flex:0 0 auto;white-space:nowrap}
@container (max-width:600px){
  .wrap{gap:8px}
  .tiles{grid-auto-rows:auto;gap:7px;align-items:stretch}
  .tile{min-height:0;grid-template-rows:68px 53px;padding:8px;gap:0}
  .tile>div:first-child,.tile .filter-top{min-height:0}
  .tile-label{font-size:11px;line-height:1.1;min-height:16px;gap:4px}
  .tile-value{font-size:clamp(17px,5vw,22px);margin-top:2px;line-height:1.15}
  .tile-foot{min-height:0;display:flex;flex-direction:column;justify-content:space-between;align-items:stretch;gap:3px;padding-top:6px;font-size:10px}
  .tile .btn{min-height:29px;padding:4px 6px;font-size:10px}
  .tile-foot .btn{width:100%;min-height:29px}
  .tile-filters .filter-top{display:block;padding-bottom:6px}
  .tile-filters .filter-metrics{display:flex;align-items:center;justify-content:space-between;gap:5px;margin-top:4px}
  .tile-filters .filter-metrics .tile-value{white-space:nowrap;margin:0}
  .tile-filters .filter-metrics .btn{width:auto;min-height:31px;padding:5px 6px;flex:0 0 auto;font-size:9px}
  .tile-filters .tile-chart-foot{display:flex!important;flex-direction:row;align-items:center;justify-content:space-between;gap:4px;padding-top:6px}
  .tile-chart-foot .chart-label{font-size:10px;gap:3px}
  .tile-chart-foot .btn{width:auto;min-width:0;min-height:29px;padding:4px 6px}
}
@media screen and (max-width:600px){
  .wrap{gap:8px}
  .tiles{grid-auto-rows:auto;gap:7px;align-items:stretch}
  .tile{min-height:0;grid-template-rows:68px 53px;padding:8px;gap:0}
  .tile>div:first-child,.tile .filter-top{min-height:0}
  .tile-label{font-size:11px;line-height:1.1;min-height:16px;gap:4px}
  .tile-value{font-size:clamp(17px,5vw,22px);margin-top:2px;line-height:1.15}
  .tile-foot{min-height:0;display:flex;flex-direction:column;justify-content:space-between;align-items:stretch;gap:3px;padding-top:6px;font-size:10px}
  .tile .btn{min-height:29px;padding:4px 6px;font-size:10px}
  .tile-foot .btn{width:100%;min-height:29px}
  .tile-filters .filter-top{display:block;padding-bottom:6px}
  .tile-filters .filter-metrics{display:flex;align-items:center;justify-content:space-between;gap:5px;margin-top:4px}
  .tile-filters .filter-metrics .tile-value{white-space:nowrap;margin:0}
  .tile-filters .filter-metrics .btn{width:auto;min-height:31px;padding:5px 6px;flex:0 0 auto;font-size:9px}
  .tile-filters .tile-chart-foot{display:flex!important;flex-direction:row;align-items:center;justify-content:space-between;gap:4px;padding-top:6px}
  .tile-chart-foot .chart-label{font-size:10px;gap:3px}
  .tile-chart-foot .btn{width:auto;min-width:0;min-height:29px;padding:4px 6px}
}
/* v2.0: animacje są sterowane rzeczywistym przepływem; bez odczytu pozostają zatrzymane. */
.air-svg .flow{animation-duration:var(--flow-duration,2s);transition:opacity .25s}
.air-svg .flow.intake,.air-svg .flow.supply{animation-duration:var(--supply-duration,2s)}
.air-svg .flow.extract,.air-svg .flow.exhaust{animation-duration:var(--extract-duration,2s)}
.visual.no-supply .flow.intake,.visual.no-supply .flow.supply,.visual.no-extract .flow.extract,.visual.no-extract .flow.exhaust{animation-play-state:paused;opacity:.16}
.visual.off .flow{animation-play-state:paused;opacity:.13}
/* Gdy bypass otwarty, nawiew plynie animowanym obejściem wymiennika.
   Dolny tor wywiewu pozostaje bez zmian. Statyczny obrys kanalu nadal widoczny. */
.visual.bypass-open .air-svg .flow.intake,.visual.bypass-open .air-svg .flow.supply{animation-play-state:paused;opacity:.08}
.bypass-indicator,.heater-indicator{transition:opacity .3s ease;pointer-events:none}
.bypass-halo{fill:none;stroke:#4faece;stroke-width:10;opacity:.24;stroke-linecap:round}
@keyframes bypass-travel{to{stroke-dashoffset:-42}}
.bypass-flow{fill:none;stroke:#9fe6ff;stroke-width:4.5;stroke-dasharray:4 17;stroke-linecap:round;animation:bypass-travel var(--supply-duration,2s) linear infinite}
.bypass-pill{fill:#143643cc;stroke:#59c3e4;stroke-width:1.8}
.indicator-text{fill:#d8f7ff;font-weight:700;font-size:12px;font-family:inherit;letter-spacing:.3px}
.heater-halo{fill:#d51f1f2c;stroke:#ff5a5a;stroke-width:3;filter:drop-shadow(0 0 10px #ff5a5a)}
.heater-wave{fill:none;stroke:#ff5a5a;stroke-width:4.5;stroke-linecap:round;filter:drop-shadow(0 0 5px #ff6b6b)}
.visual.no-supply:not(.simulation-active) .bypass-flow,.visual.off:not(.simulation-active) .bypass-flow{animation-play-state:paused}
@media(prefers-reduced-motion:reduce){.air-svg .flow,.air-svg .bypass-flow{animation:none!important}}

/* v2.6 — dynamiczne wskazniki, bez powiekszania kafelkow */
.metric-tap{cursor:pointer;border-radius:6px;outline-offset:3px;touch-action:manipulation}
.metric-tap:hover{text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:5px}
.metric-tap:focus-visible{outline:2px solid #8ddbd0}
.metric-meter{height:3px;width:100%;background:#2a3940;border-radius:4px;overflow:hidden;margin-top:4px}
.metric-meter span{display:block;width:0;height:100%;border-radius:4px;background:#76d3a2;transition:width .45s ease,background .35s ease}
.metric-meter.no-data{opacity:.2}
.tile-value[data-level=warning],.filter-metrics [data-level=warning]{color:#f2bc6a}
.tile-value[data-level=critical],.filter-metrics [data-level=critical]{color:#ff7979}
.tile-value[data-level=good],.filter-metrics [data-level=good]{color:#8cdeb4}
/* 0.1.4: pasek filtrów jak w pozostałych kafelkach; bez wpływu na reset licznika. */
.tile-filters .filter-meter{margin-top:7px;min-height:3px}
@container (max-width:600px){.tile-filters .filter-meter{margin-top:5px}}
@media screen and (max-width:600px){.tile-filters .filter-meter{margin-top:5px}}
.history-caption{font-size:12px;color:#b5c8d0;margin:4px 0 10px}
.history-chart{width:100%;display:block;border:1px solid #314954;border-radius:12px;background:#0f1c23}
.history-controls{display:flex;gap:7px;flex-wrap:wrap;margin:12px 0}
.history-controls .btn{min-width:55px;font-size:13px;padding:7px 9px}
.history-controls .selected{background:#214c42;border-color:#76c6ae}
.history-note{font-size:13px;color:#c5d3db;margin:14px 0}
@media(prefers-reduced-motion:reduce){.metric-meter span{transition:none}}
/* v2.8: mobilny licznik bez obcinania, w osobnym wierszu nad SVG */
.countdown-mobile{display:none}
@container (max-width:600px){
  .visual .air-countdown{position:relative;top:auto;left:auto;right:auto;transform:none;display:table;max-width:100%;width:max-content;margin:0 auto 5px auto;white-space:nowrap;overflow:visible;text-overflow:clip;padding:6px 10px;font-size:clamp(11px,3.3vw,14px);line-height:1.2;box-shadow:0 2px 12px #0004}
  .air-countdown .countdown-desktop{display:none}
  .air-countdown .countdown-mobile{display:inline}
}
@media screen and (max-width:600px){
  .visual .air-countdown{position:relative;top:auto;left:auto;right:auto;transform:none;display:table;max-width:100%;width:max-content;margin:0 auto 5px auto;white-space:nowrap;overflow:visible;text-overflow:clip;padding:6px 10px;font-size:clamp(11px,3.3vw,14px);line-height:1.2;box-shadow:0 2px 12px #0004}
  .air-countdown .countdown-desktop{display:none}
  .air-countdown .countdown-mobile{display:inline}
}

/* 0.1.1: separate chart link and settings button, also in narrow mobile tiles. */
.tile-chart-foot .chart-launch{appearance:none;display:inline-flex;align-items:center;gap:7px;min-width:0;padding:6px 2px;border:0;border-radius:8px;background:transparent;color:#d5e5eb;font:inherit;font-weight:650;cursor:pointer;white-space:nowrap;touch-action:manipulation}
.tile-chart-foot .chart-launch:hover{color:#90d2f2}
.tile-chart-foot .chart-launch:focus-visible,.tile-chart-foot .settings-gear:focus-visible{outline:2px solid #90d2f2;outline-offset:2px}
.tile-chart-foot .chart-launch .metric-icon{width:21px;height:21px;flex:0 0 21px}
.tile-chart-foot .settings-gear{display:inline-flex;align-items:center;justify-content:center;flex:0 0 42px;width:42px!important;min-width:42px!important;height:40px;min-height:40px!important;padding:7px!important;touch-action:manipulation}
.tile-chart-foot .settings-gear svg{display:block;width:24px;height:24px;flex:none;color:#e8f3f7;stroke-width:1.65;filter:none;overflow:visible}
.settings-section{border:1px solid #3a5661;border-radius:12px;padding:13px 14px;margin:12px 0;background:#102029}
 .settings-grid{display:grid;gap:7px;margin-top:12px}.settings-item{display:flex;align-items:baseline;justify-content:space-between;gap:12px;font-size:13px;padding:4px 0;border-bottom:1px solid #29404a}.settings-item span:first-child{color:#b6c8d0}.settings-item strong{text-align:right;max-width:60%;overflow-wrap:anywhere;color:#eff7fb}.settings-muted{font-size:12px;color:#a9bfcc;line-height:1.4}.settings-warn{color:#f2bf70}.settings-section h3{font-size:16px;margin:0 0 8px;color:#eaf6f8}
.settings-section p{font-size:13px;line-height:1.5;margin:6px 0 10px}
.settings-section .btn{width:100%;text-align:center;min-height:43px}
@container (max-width:600px){.tile-filters .tile-chart-foot{display:flex!important;flex-direction:row!important;align-items:center!important;justify-content:space-between!important;gap:5px!important}.tile-chart-foot .chart-launch{font-size:11px;gap:4px;min-height:36px}.tile-chart-foot .chart-launch .metric-icon{width:17px;height:17px;flex-basis:17px}.tile-chart-foot .settings-gear{width:40px!important;min-width:40px!important;flex-basis:40px!important;height:38px;min-height:38px!important}}
@media screen and (max-width:600px){.tile-filters .tile-chart-foot{display:flex!important;flex-direction:row!important;align-items:center!important;justify-content:space-between!important;gap:5px!important}.tile-chart-foot .chart-launch{font-size:11px;gap:4px;min-height:36px}.tile-chart-foot .settings-gear{width:40px!important;min-width:40px!important;flex-basis:40px!important;height:38px;min-height:38px!important}}

/* 0.1.4: potwierdzone sterowanie, pasek filtrów i wyśrodkowany licznik przewietrzania */
.dialog.settings-dialog{width:min(490px,100%);max-height:min(86dvh,780px);padding:20px}
.settings-tabs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:4px 0 16px}
.settings-tabs .settings-tab{min-width:0;min-height:43px;padding:10px 8px;background:#1a2930;border:1px solid #344c56;color:#cadce4;border-radius:10px;font:inherit;font-weight:600;cursor:pointer}
.settings-tabs .settings-tab[aria-selected="true"]{color:#e9f7ff;background:#204052;border-color:#5597b7}
.settings-tabs .settings-tab:focus-visible,.settings-accordion:focus-visible{outline:2px solid #94cdf0;outline-offset:2px}
.settings-dialog .settings-section{margin:0;padding:15px 16px}
.settings-dialog .settings-section h3{margin:0 0 10px}
.settings-dialog .settings-section p{margin:8px 0 14px}
.settings-accordion{display:flex;width:100%;min-height:46px;align-items:center;justify-content:space-between;gap:14px;background:#142b35;border:1px solid #466471;border-radius:10px;color:#e5f2f8;padding:10px 13px;font:inherit;font-weight:600;text-align:left;cursor:pointer}
.settings-accordion:hover{background:#1a3540}
.settings-accordion svg{width:18px;height:18px;flex:0 0 18px;transition:transform .2s}
.settings-accordion[aria-expanded="true"] svg{transform:rotate(180deg)}
.settings-accordion-content{margin-top:8px;padding:4px 4px 0}
.settings-accordion-content .settings-grid{margin:0}
.settings-dialog .settings-item{font-size:13px;line-height:1.45;padding:7px 0;align-items:center}
.settings-dialog .settings-item strong{max-width:48%;font-variant-numeric:tabular-nums}
@container (max-width:480px){.dialog.settings-dialog{padding:16px}.settings-dialog .settings-section{padding:12px}.settings-dialog .settings-item{font-size:12px}}
/* RC2: filters live inside the device settings, with a discreet but readable threshold marker. */
.settings-filter-accordion{margin-top:10px}
.settings-filters-body{padding:12px 4px 4px;display:grid;gap:12px}
.settings-filters-body [hidden],#settings-filters[hidden]{display:none!important}
.filter-summary{display:flex;align-items:flex-end;justify-content:space-between;gap:8px}
.filter-summary small{display:block;color:#b6c8d0;font-size:12px;margin-bottom:4px}
.filter-summary strong{font-size:24px;line-height:1.2;font-variant-numeric:tabular-nums;color:#eff7fb}
.filter-summary [data-filter-percent]{color:#6dd69d}
.settings-filter-progress{height:8px;background:#29404a;border-radius:5px;position:relative;margin:2px 1px;isolation:isolate}
.settings-filter-progress>span{display:block;height:100%;width:0;border-radius:5px;background:#6dd69d}
.settings-filter-progress .filter-threshold-marker{display:block;position:absolute;top:-3px;height:14px;width:3px;border-radius:2px;transform:translateX(-50%);background:#ff5252;box-shadow:0 0 0 1px #152731,0 0 3px #ff7c70;z-index:1}
.settings-filter-progress.no-data{opacity:.6}
.filter-config-source{font-size:12px;color:#a9bfcc;line-height:1.4}
.filter-config-source[data-fresh="true"]{color:#6dd69d}
.filter-config-source[data-fresh="false"]{color:#f2bf70}
.filter-edit-label{display:block;font-size:13px;color:#b6c8d0;margin-bottom:6px}
.filter-edit-row{display:grid;grid-template-columns:44px minmax(0,1fr) 44px;gap:8px;align-items:center}
.filter-edit-row .btn{padding:4px;font-size:20px}
.filter-edit-row input{width:100%;min-width:0;padding:9px 6px;min-height:44px;color:#e9f7ff;background:#142b35;border:1px solid #466471;border-radius:10px;font:inherit;font-size:18px;text-align:center;font-variant-numeric:tabular-nums}
.filter-edit-row input:disabled{opacity:.6}
.filter-edit-row input:focus-visible{outline:2px solid #94cdf0;outline-offset:1px}
.filter-edit-row input::-webkit-inner-spin-button,.filter-edit-row input::-webkit-outer-spin-button{-webkit-appearance:none;margin:0}
.filter-edit-row input[type=number]{appearance:textfield;-moz-appearance:textfield}
.ha-alarm-event{border:1px solid #29404a;border-radius:10px;padding:10px;margin:8px 0;overflow-wrap:anywhere}.ha-alarm-event .settings-item{font-size:13px}
.filter-config-divider{border-top:1px solid #29404a;margin:0}
.filter-reset-btn{border-color:#8d4545!important;color:#ff9b9b!important}
.filter-reset-confirm{border:1px solid #795044;border-radius:10px;padding:10px;display:grid;gap:8px;font-size:13px}
.filter-reset-confirm .filter-confirm-actions{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.filter-config-notice{font-size:12px;line-height:1.4;color:#6dd69d;overflow-wrap:anywhere}
.filter-config-notice[data-error="true"]{color:#ff9b9b}
/* Jednolity licznik MQTT; na telefonie pomiędzy czerpnią i wyrzutnią, bez nowego wiersza. */
.air-countdown-mobile{display:none}
.air-countdown-mobile[hidden]{display:none!important}
@container (max-width:600px){
  .main{position:relative}
  .visual .air-countdown{display:none!important}
  .air-countdown-mobile:not([hidden]){display:flex;position:absolute;z-index:5;top:0;left:50%;transform:translateX(-50%);width:min(108px,32%);max-width:108px;min-height:53px;justify-content:center;align-items:center;flex-direction:column;gap:1px;padding:4px 3px;border:1px solid #72bd9e;border-radius:12px;background:#20483d;color:#e0fff1;font-weight:700;box-shadow:0 3px 10px #0006;text-align:center;pointer-events:none}
  .air-countdown-mobile .airing-short-label{font-size:clamp(8px,2.25vw,10px);line-height:1.15;letter-spacing:-.1px}
  .air-countdown-mobile strong{font-size:clamp(14px,4.2vw,19px);line-height:1.15;font-variant-numeric:tabular-nums}
  .main>.left>.readout:first-child,.main>.right>.readout:first-child{min-height:57px;max-width:calc(100% - 54px)}
  .main>.left>.readout:first-child{justify-self:start}
  .main>.right>.readout:first-child{justify-self:end}
}
@media screen and (max-width:600px){
  .main{position:relative}
  .visual .air-countdown{display:none!important}
  .air-countdown-mobile:not([hidden]){display:flex;position:absolute;z-index:5;top:0;left:50%;transform:translateX(-50%);width:min(108px,32%);max-width:108px;min-height:53px;justify-content:center;align-items:center;flex-direction:column;gap:1px;padding:4px 3px;border:1px solid #72bd9e;border-radius:12px;background:#20483d;color:#e0fff1;font-weight:700;box-shadow:0 3px 10px #0006;text-align:center;pointer-events:none}
  .air-countdown-mobile .airing-short-label{font-size:clamp(8px,2.25vw,10px);line-height:1.15;letter-spacing:-.1px}
  .air-countdown-mobile strong{font-size:clamp(14px,4.2vw,19px);line-height:1.15;font-variant-numeric:tabular-nums}
  .main>.left>.readout:first-child,.main>.right>.readout:first-child{min-height:57px;max-width:calc(100% - 54px)}
  .main>.left>.readout:first-child{justify-self:start}
  .main>.right>.readout:first-child{justify-self:end}
}

[hidden].req040-hidden,.req040-mode-status[hidden]{display:none!important}
.top.req040-no-power{grid-template-columns:minmax(0,1fr)}
.modes.req040-grid{display:grid;grid-template-columns:repeat(var(--mode-cols,4),minmax(0,1fr));gap:4px;flex:1;min-width:0;width:100%}
.modes.req040-custom{display:grid;grid-template-columns:repeat(var(--mode-cols,6),minmax(0,1fr));gap:4px;flex:1;min-width:0;width:100%}
.modes .btn:not([hidden]){display:flex;align-items:center;justify-content:center;min-width:0;width:100%;overflow:hidden;text-overflow:clip;white-space:nowrap}
@container (max-width:560px){.modes.req040-custom{display:flex;flex-wrap:wrap;gap:4px}.modes.req040-custom .btn:not([hidden]){flex:1 1 calc(33.333% - 4px);min-width:0;width:auto}}
@media screen and (max-width:560px){.modes.req040-custom{display:flex;flex-wrap:wrap;gap:4px}.modes.req040-custom .btn:not([hidden]){flex:1 1 calc(33.333% - 4px);min-width:0;width:auto}}
@container (max-width:420px){.modes .btn{font-size:clamp(10.5px,3vw,12px);padding:5px 2px}}
@media screen and (max-width:420px){.modes .btn{font-size:clamp(10.5px,3vw,12px);padding:5px 2px}}
.req040-mode-status{display:flex;flex-wrap:wrap;gap:7px;align-items:center;font-size:12px;color:#b9d1db}
.req040-mode-status .btn{min-height:36px;padding:5px 9px}
.req040-pref-grid{display:grid;grid-template-columns:minmax(0,1fr) 64px 78px;gap:5px;align-items:center;font-size:12px}
.req040-pref-grid .btn{padding:5px;min-height:36px;font-size:12px}
.req040-mode-list{display:grid;gap:7px;margin:10px 0}
.req040-mode-list .btn{min-height:36px;padding:6px 9px}
.req040-group details{margin-top:8px}.req040-group summary{cursor:pointer;color:#a6cde5}.req040-group details .settings-item{font-size:11px}

/* 0.4.0: dialog shell, compact settings and readable controls */
.dialog{display:flex;flex-direction:column;overflow:hidden;max-height:86dvh;gap:8px}
.req042-dialog-head{display:flex;align-items:flex-start;justify-content:space-between;gap:8px;flex-shrink:0}
.req042-dialog-head h2{margin:0;min-width:0}
.req042-x{flex:0 0 34px;width:34px;height:34px;border:1px solid #405762;border-radius:8px;background:#1a2930;color:#e5f2f8;font-size:23px;cursor:pointer;line-height:1}
.req042-scroll{min-height:0;overflow:auto;overscroll-behavior:contain;scrollbar-gutter:stable;padding:2px;flex:0 1 auto}
.dialog .dialog-actions,.dialog .settings-tabs{flex-shrink:0;margin:6px 0 0}
.dialog.req042-settings{width:min(920px,100%);max-height:90dvh}
.dialog.alarm-detail{width:min(620px,100%)}
.req042-settings .settings-section{display:grid;gap:8px}
.req042-settings .settings-filter-accordion{margin-top:0}
.req042-settings .settings-tabs{margin-bottom:6px}
.req042-tabs,.req042-settings .history-controls{display:flex;flex-direction:row;flex-wrap:wrap;gap:5px;margin:6px 0}
.req042-tabs .btn,.req042-settings .history-controls .btn{flex:1 1 0;min-width:0;min-height:36px;font-size:12px;padding:6px 4px;white-space:normal}
.req042-settings [data-history-tab]{display:grid;gap:7px;min-width:0}
.req042-history-options{justify-self:end;font-size:12px;min-height:34px;padding:5px 10px}
.req042-group-summary{font-size:12px;color:#b9cdd5;margin:5px 0!important}
.req042-group-expanded[hidden],.req042-readonly[hidden],.req042-settings [hidden]{display:none!important}
.req042-settings .ha-alarm-event{padding:9px;margin:6px 0;overflow-wrap:anywhere}
.req042-settings .ha-alarm-event summary{font-size:12px;color:#bdcdd5;cursor:pointer;margin-top:5px}
.req042-settings .ha-alarm-event [data-action="ha-alarm-group-toggle"]{min-height:34px;font-size:12px;padding:5px 8px}
.req042-pref-grid{grid-template-columns:minmax(0,1fr) 82px;gap:6px 10px;font-size:14px}
.req042-mode-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.req042-mode-card{padding:12px;border:1px solid #354b57;border-radius:10px;display:grid;grid-template-rows:auto 1fr auto;gap:7px;align-content:stretch;min-width:0;height:100%}
.req042-mode-card>[data-action="mode-edit"]{width:100%;align-self:end}
.req042-mode-card h3{margin:0!important}
.tile .req042-metric-foot{display:flex;flex-direction:row;align-items:stretch;min-height:58px;gap:0;align-self:stretch}
.tile .req042-metric-control{display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;gap:3px;flex:1;min-width:0;width:100%;min-height:50px;padding:5px 4px;font-size:clamp(11px,1.1vw,15px);white-space:normal;overflow-wrap:anywhere;line-height:1.2}
.tile .req042-metric-control strong{font-size:clamp(14px,1.5vw,21px);line-height:1.2}
.tile .req042-readonly{background:none;border:1px solid transparent;color:#cadce4}
.tile .req042-metric-control[data-action="bypass"] strong,.tile [data-readonly="bypass"] strong{font-size:clamp(12px,1.2vw,17px)}
@media (max-width:600px){.dialog.req042-settings{width:100%;padding:12px;max-height:90dvh}.req042-scroll{scrollbar-gutter:auto}.req042-mode-grid{grid-template-columns:1fr}.req042-settings .settings-section{padding:9px}.req042-settings .history-controls .btn,.req042-tabs .btn{font-size:11px;padding:6px 3px}.tile .req042-metric-control{font-size:11px}.tile .req042-metric-control strong{font-size:16px}.tile .req042-metric-control[data-action="bypass"] strong,.tile [data-readonly="bypass"] strong{font-size:12px}}

/* 0.4.0: unified tile feet and compact settings. */
.tile .tile-foot{border-top:0;padding-top:0;min-height:58px;align-self:stretch}
/* Final: breathing room without restoring divider lines. */
.tile{row-gap:8px}
.tile.tile-filters .filter-top{display:block;padding:0;min-width:0}
.tile.tile-filters .filter-metrics{display:block;margin:0}
.tile.tile-filters .filter-metrics .tile-value{margin:0}
.tile.tile-filters .filter-meter{margin-top:4px}
.tile.tile-filters .tile-chart-foot{align-items:stretch!important;gap:6px!important;padding-top:0;min-height:58px}
.tile.tile-filters .tile-chart-foot .chart-launch{flex:1;justify-content:center;align-items:center;flex-direction:row;background:#192a32;border:1px solid #344952;border-radius:10px;font-size:clamp(11px,1.1vw,15px);padding:5px 4px;min-width:0;min-height:50px}
.tile.tile-filters .tile-chart-foot .settings-gear{height:auto;align-self:stretch;min-height:50px!important}
.req043-history-head{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
.req042-settings .req043-history-head .btn{width:auto;min-height:40px;padding:8px 12px}
.req043-history-options{border:1px solid #354b57;border-radius:9px;padding:8px;display:grid;gap:5px}
.req043-history-options .history-controls{margin:0}
.req043-history-options label{font-size:12px;color:#b9cdd5}
.req042-settings .req043-error{color:#ff8585!important}
.req042-settings .req043-message{color:#f2bf70!important}
.req043-card-tabs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;margin-bottom:12px}
.req043-card-tabs .btn{white-space:normal;overflow-wrap:anywhere;line-height:1.3}
.req043-vis-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(48px,80px) minmax(60px,80px);gap:6px;align-items:center}
.req043-vis-grid .btn{min-height:36px;padding:5px;line-height:1.2}
.req043-flow{border:1px solid #354b57;border-radius:10px;padding:12px;margin:12px 0;color:#d5e5eb;font-size:13px}
.req043-flow-row{display:flex;justify-content:space-between;gap:8px;margin:7px 0 4px}
.req043-flow-bar{height:7px;border-radius:6px;background:#344d58;overflow:hidden}
.req043-flow-bar span{display:block;height:100%;border-radius:6px;background:#76d3a2}
.req043-flow-bar.extract span{background:#efaa7d}
@media (max-width:600px){.tile.tile-filters .filter-metrics .tile-value{margin-top:2px}.req043-card-tabs .btn{font-size:12px;padding:6px 4px}.req043-vis-grid{font-size:12px}.tile.tile-filters .tile-chart-foot .chart-launch{font-size:11px;gap:3px}.tile.tile-filters .tile-chart-foot .settings-gear{flex-basis:36px!important;min-width:36px!important;width:36px!important}}
@container (max-width:600px){.tile.tile-filters .filter-metrics .tile-value{margin-top:2px}}
/* 0.4.1: pełne etykiety domyślnie; skrót wyłącznie wtedy, gdy zmierzony tekst nie mieści się w przycisku. */
.modes .label-full{display:inline;white-space:nowrap}
.modes .label-short{display:none;white-space:nowrap}
.modes .btn.label-compact .label-full{display:none}
.modes .btn.label-compact .label-short{display:inline}
.req041-reset-row{display:grid;gap:6px}
.req041-write-hint{margin:0;font-size:12px;line-height:1.4;color:#f2bf70}
@container (max-width:600px){.tile{row-gap:4px;grid-template-rows:53px 53px}}
@media screen and (max-width:600px){.tile{row-gap:4px;grid-template-rows:53px 53px}}
.req043-mode-factor{display:grid;gap:6px;margin:12px 0}
.req043-mode-factor h3{margin:0;font-size:15px}
.req043-mode-factor .field{margin:8px 0}
</style><ha-card><div class="wrap"><div class="top"><div class="modes"><button class="btn" data-action="auto"><span class="label-full">Automatyczny</span><span class="label-short">Auto</span></button><button class="btn" data-action="manual"><span class="label-full">Ręczny</span><span class="label-short">Ręczny</span></button><button class="btn" data-action="airing"><span class="label-full">Przewietrzanie</span><span class="label-short">Przewietrz.</span></button><button class="btn" data-action="holiday"><span class="label-full">Urlop</span><span class="label-short">Urlop</span></button><button class="btn req040-hidden" data-action="cleaning" hidden><span class="label-full">Oczyszczanie</span><span class="label-short">Oczyszcz.</span></button><button class="btn req040-hidden" data-action="fireplace" hidden><span class="label-full">Kominek</span><span class="label-short">Kominek</span></button></div><button class="btn power" data-action="power" aria-label="Włącz lub wyłącz rekuperator"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2v10"/><path d="M6.4 5.4a9 9 0 1 0 11.2 0"/></svg></button></div><div class="status info" role="status" aria-live="polite" aria-atomic="true"><span class="dot"></span><span class="status-msg" data-status>Oczekiwanie na dane…</span><button class="status-close" title="Zamknij komunikat" aria-label="Zamknij komunikat" data-action="clear-error" hidden>×</button></div><div class="req040-mode-status" data-mode-summary hidden></div><div class="main"><div class="side left">${this._readout('Czerpnia','sensor.rekuperator_temperatura_czerpnia','#83b6e0')}${this._readout('Wywiew','sensor.rekuperator_temperatura_wywiew','#efaa7d','sensor.rekuperator_predkosc_wywiewu')}</div><div class="visual"><div class="simulation-mark" data-sim-mark hidden>SYMULACJA — BYPASS / GRZAŁKA</div><div class="air-countdown" data-air-countdown hidden></div>${this._svg()}</div><div class="air-countdown-mobile" data-air-countdown-mobile hidden aria-live="off"></div><div class="side right">${this._readout('Wyrzutnia','sensor.rekuperator_temperatura_wyrzutnia','#c297c1')}${this._readout('Nawiew','sensor.rekuperator_temperatura_nawiew','#89d5a0','sensor.rekuperator_predkosc_nawiewu')}</div></div><div class="tiles"><div class="tile"><div><div class="tile-label"><svg class="metric-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 3.2c-7.4.1-13.3 2.1-16.1 7-2.1 3.7-1.2 7.7 1.8 9.2 3.2 1.7 7.6.3 10-3 2.1-2.9 3.5-7.3 4.3-13.2Z"/><path d="M4 21c2.7-4.1 6.5-7.1 12-10"/></svg> CO₂</div><div class="tile-value metric-tap" data-action="history" data-entity="sensor.rekuperator_co2" data-value="sensor.rekuperator_co2" role="button" tabindex="0" title="Pokaż historię CO₂"></div><div class="metric-meter" data-meter="co2"><span></span></div></div><div class="tile-foot req042-metric-foot" data-control-foot="bypass"><button type="button" class="btn req042-metric-control" data-action="bypass"><span>Bypass</span><strong data-bypass>—</strong></button><div class="req042-metric-control req042-readonly" data-readonly="bypass" hidden><span>Bypass</span><strong data-bypass>—</strong></div></div></div><div class="tile"><div><div class="tile-label"><svg class="metric-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m13 2-8 11h6l-1 9 9-12h-6l1-8Z"/></svg> Moc wentylatorów</div><div class="tile-value metric-tap" data-action="history" data-entity="sensor.rekuperator_sumaryczny_pobor_mocy" data-value="sensor.rekuperator_sumaryczny_pobor_mocy" role="button" tabindex="0" title="Pokaż historię mocy wentylatorów"></div><div class="metric-meter" data-meter="power"><span></span></div></div><div class="tile-foot req042-metric-foot"><div class="req042-metric-control req042-readonly"><span>Sprawność</span><strong data-value="sensor.rekuperator_sprawnosc">—</strong></div></div></div><div class="tile"><div><div class="tile-label"><svg class="metric-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2C9 7.1 5 11.2 5 15.5a7 7 0 0 0 14 0C19 11.2 15 7.1 12 2Z"/><path d="M9 17a3.3 3.3 0 0 0 3 2"/></svg> Wilgotność</div><div class="tile-value metric-tap" data-action="history" data-entity="sensor.rekuperator_wilgotnosc" data-value="sensor.rekuperator_wilgotnosc" role="button" tabindex="0" title="Pokaż historię wilgotności"></div><div class="metric-meter" data-meter="humidity"><span></span></div></div><div class="tile-foot req042-metric-foot" data-control-foot="comfort"><button type="button" class="btn req042-metric-control" data-action="comfort"><span>Temperatura komfortu</span><strong data-value="sensor.rekuperator_temperatura_komfortu">—</strong></button><div class="req042-metric-control req042-readonly" data-readonly="comfort" hidden><span>Temperatura komfortu</span><strong data-value="sensor.rekuperator_temperatura_komfortu">—</strong></div></div></div><div class="tile tile-filters"><div class="filter-top"><div><div class="tile-label"><svg class="metric-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h16v4l-6.5 6.5V20l-3 1v-6.5L4 8V4Z"/><path d="M8 8h8"/></svg> Filtry</div><div class="filter-metrics"><div class="tile-value"><span data-value="sensor.rekuperator_dni_do_wymiany_filtrow" data-filter-days>—</span> dni</div></div><div class="metric-meter filter-meter no-data" data-meter="filters" role="progressbar" aria-label="Pozostałe dni do wymiany filtrów" aria-valuemin="0" aria-valuetext="Brak danych"><span></span></div></div></div><div class="tile-foot tile-chart-foot"><button type="button" class="btn chart-label chart-launch" data-action="charts" aria-label="Otwórz wykresy" title="Otwórz wykresy"><svg class="metric-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3v18h18"/><path d="M6 16l5-5 4 3 5-7"/><path d="M16 7h4v4"/></svg> Wykresy</button><button type="button" class="btn settings-gear" data-action="settings" title="Ustawienia karty i rekuperatora" aria-label="Ustawienia karty i rekuperatora"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.24,4.33 L9.89,4.13 L9.97,2.00 L14.03,2.00 L14.11,4.13 L14.76,4.33 L15.47,4.63 L16.08,4.94 L17.63,3.49 L20.51,6.37 L19.06,7.93 L19.37,8.53 L19.67,9.24 L19.87,9.89 L22.00,9.97 L22.00,14.03 L19.87,14.11 L19.67,14.76 L19.37,15.47 L19.06,16.07 L20.51,17.63 L17.63,20.51 L16.08,19.06 L15.47,19.37 L14.76,19.67 L14.11,19.87 L14.03,22.00 L9.97,22.00 L9.89,19.87 L9.24,19.67 L8.53,19.37 L7.93,19.06 L6.37,20.51 L3.49,17.63 L4.94,16.07 L4.63,15.47 L4.33,14.76 L4.13,14.11 L2.00,14.03 L2.00,9.97 L4.13,9.89 L4.33,9.24 L4.63,8.53 L4.94,7.92 L3.49,6.37 L6.37,3.49 L7.92,4.94 L8.53,4.63Z"/><circle cx="12" cy="12" r="3.35"/></svg></button></div></div></div></div><div id="modal-root"></div></ha-card>`;
    this._update();}
  _diagnosticState(id) {
    // Oddzielna encja opcjonalna: bez niej nie twierdzimy, że znamy błędy producenta.
    if (!id || !this._valid(id)) return null;
    const state=String(this._state(id)).trim();
    if (!state || /^(0|ok|none|no errors|brak|brak błędów|false|off|normal|nie|-|—)$/i.test(state) || /^🟢?\s*System działa prawidłowo$/i.test(state) || /^System jest wyłączony$/i.test(state) || /^Urządzenie (?:włączone|wyłączone)$/i.test(state)) return null;
    return state;
  }
  _updateAirVisual() {
    const visual=this.shadowRoot.querySelector('.visual');
    if(!visual)return;
    const on=this._isOn();
    const supply=this._valid('sensor.rekuperator_predkosc_nawiewu')?Number(this._state('sensor.rekuperator_predkosc_nawiewu')):NaN;
    const extract=this._valid('sensor.rekuperator_predkosc_wywiewu')?Number(this._state('sensor.rekuperator_predkosc_wywiewu')):NaN;
    const maxFlow=Math.max(1,Number(this._config.flow_max_m3h)||370);
    const minSeconds=Math.max(.3,Number(this._config.animation_min_seconds)||.8);
    const maxSeconds=Math.max(minSeconds,Number(this._config.animation_max_seconds)||4.2);
    const duration=(rate)=>{
      const ratio=Math.max(0,Math.min(1,rate/maxFlow));
      return (maxSeconds-(maxSeconds-minSeconds)*ratio).toFixed(2)+'s';
    };
    const supplyActive=on&&Number.isFinite(supply)&&supply>0;
    const extractActive=on&&Number.isFinite(extract)&&extract>0;
    visual.classList.toggle('no-supply',!supplyActive);
    visual.classList.toggle('no-extract',!extractActive);
    const sd=duration(supplyActive?supply:0),ed=duration(extractActive?extract:0);
    if(visual.style.getPropertyValue('--supply-duration')!==sd)visual.style.setProperty('--supply-duration',sd);
    if(visual.style.getPropertyValue('--extract-duration')!==ed)visual.style.setProperty('--extract-duration',ed);
    const bypassState=String(this._state('sensor.rekuperator_stan_bypassu')||'');
    const bypassOpen=this._simulation.enabled ? this._simulation.bypass : (on&&/^Otwarty/.test(bypassState));
    const heaterOn=this._simulation.enabled ? this._simulation.heater : (on&&this._state('binary_sensor.rekuperator_grzalka_wstepna')==='on');
    const bypass=visual.querySelector('[data-bypass-indicator]');
    const heater=visual.querySelector('[data-heater-indicator]');
    visual.classList.toggle('bypass-open',bypassOpen);
    if(bypass)bypass.setAttribute('opacity',bypassOpen?'1':'0');
    if(heater)heater.setAttribute('opacity',heaterOn?'1':'0');
    visual.classList.toggle('simulation-active',this._simulation.enabled);
    const watermark=visual.querySelector('[data-sim-mark]'); if(watermark)watermark.hidden=!this._simulation.enabled;
    visual.setAttribute('aria-label',`Nawiew: ${supplyActive?supply+' m³/h':'brak ruchu lub danych'}, wywiew: ${extractActive?extract+' m³/h':'brak ruchu lub danych'}, bypass: ${bypassState||'brak danych'}, grzałka: ${heaterOn?'włączona':'wyłączona lub brak danych'}`);
  }
  _filterSettings(){
    const diagnostic=this._diagnostics();
    const config=diagnostic?.attributes?.reqnet_filter_config;
    const last=diagnostic?.attributes?.reqnet_filter_config_last_known;
    const validInt=(v,min)=>typeof v==='number'&&Number.isSafeInteger(v)&&v>=min;
    const valid=c=>validInt(c?.cycle_days,1)&&validInt(c?.warning_days,0)&&c.warning_days<=c.cycle_days;
    if(diagnostic?.state==='Połączono'&&valid(config)){
      return {cycle:config.cycle_days,warning:config.warning_days,fresh:true};
    }
    const old=valid(last)?last:valid(config)?config:null;
    // Legacy YAML options are accepted but never substitute for device settings.
    return {cycle:old?.cycle_days??null,warning:old?.warning_days??null,fresh:false};
  }
  _statusInfo() {
    const mode=this._mode();
    const off=this._state('switch.rekuperator_zasilanie')==='off';
    const base=off?'Rekuperator wyłączony':this._isOn()?`Urządzenie włączone · ${mode}`:'Stan zasilania nieznany';
    // Najwyższy priorytet: jawnie skonfigurowana encja błędów albo błąd usługi HA.
    const diagnostic=this._diagnosticState(this._config.error_entity);
    if(diagnostic) return {level:'error',text:`Alarm rekuperatora: ${diagnostic}`,clear:false};
    if(this._lastError) return {level:'error',text:`Błąd sterowania: ${this._lastError}`,clear:true};
    if(this._commOffline()){
      const last=this._diagnostics()?.attributes?.reqnet_last_mqtt_response;
      return {level:'warn',text:`Brak aktualnej odpowiedzi MQTT z rekuperatora · Ostatni odczyt: ${this._formatTime(last)}. Sterowanie jest wstrzymane.`,clear:false};
    }
    const codes=this._alarmCodes();
    const active=codes.filter(x=>x.code!==null&&x.code>0&&(!off||x.key==='error_code'));
    if(active.length)return {level:active.some(x=>x.key==='error_code')?'error':'warn',text:active.map(x=>`${x.title} ${x.code}: ${x.label}`).join(' · '),clear:false,active,off};
    if(this._diagnostics()?.attributes?.reqnet_alarm_codes && codes.some(x=>x.code===null))return {level:'warn',text:'Brak części danych alarmów i komunikatów',clear:false};
    // Preserve legacy explicitly mapped external message entities.
    const message=this._diagnosticState(this._config.message_entity);
    if(message){
      const level=/(alarm|awaria|błąd|error|fault|failure)/i.test(message)?'error':/(ostrzeż|warning|uwaga|filtr|filter|brak odczytu)/i.test(message)?'warn':'info';
      if(!off||level==='error')return {level,text:message,clear:false};
    }
    if(this._config.error_entity && !this._valid(this._config.error_entity)) return {level:'warn',text:'Brak odczytu sensora alarmów — sprawdź konfigurację diagnostyki',clear:false};
    if(off)return {level:'info',text:base,clear:false};
    const essential=['sensor.rekuperator_temperatura_czerpnia','sensor.rekuperator_temperatura_nawiew','sensor.rekuperator_aktualny_tryb'];
    if (essential.some(id=>!this._valid(id))) return {level:'warn',text:'Brak części odczytów z rekuperatora — sprawdź MQTT',clear:false};
    const days=Number(this._state('sensor.rekuperator_dni_do_wymiany_filtrow'));
    const threshold=this._filterSettings().warning;
    if(this._valid('sensor.rekuperator_dni_do_wymiany_filtrow') && Number.isFinite(days) && (days<=0 || (this._filterSettings().fresh&&Number.isFinite(threshold)&&days<=threshold))){
      return {level:'warn',text:days<=0?'Filtry: termin wymiany minął':`Filtry: do wymiany pozostało ${days} dni`,clear:false};
    }
    if (this._state('binary_sensor.rekuperator_grzalka_wstepna')==='on') {
      return {level:'info',text:`${base} · Grzałka aktywna`,clear:false};
    }
    const bypass=this._state('sensor.rekuperator_stan_bypassu')||'';
    if (String(bypass).includes('Ręcznie')) return {level:'info',text:`${base} · Bypass w trybie ręcznym`,clear:false};
    return {level:'info',text:base,clear:false};
  }
  _update(){
    if(!this._rendered)return;
    for(const el of this.shadowRoot.querySelectorAll('[data-value]')){
      const id=el.dataset.value;
      // data-value is also used by modal choice/preset buttons; never overwrite button labels.
      if(!id || !/^(sensor|number|input_number)\./.test(id))continue;
      const unit=({sensor_rekuperator_co2:'ppm',sensor_rekuperator_sumaryczny_pobor_mocy:'W',sensor_rekuperator_sprawnosc:'%',sensor_rekuperator_wilgotnosc:'%',sensor_rekuperator_temperatura_komfortu:'°C',sensor_rekuperator_predkosc_nawiewu:'m³/h',sensor_rekuperator_predkosc_wywiewu:'m³/h'})[id.replaceAll('.','_')]||'';
      const temp=id.includes('temperatura_')&&!id.includes('komfortu');
      el.textContent=this._fmt(id,unit||(temp?'°C':''),temp?1:0);
    }
    const mode=this._mode();
    const active={'Tryb inteligentny':'auto','Tryb ręczny':'manual','Przewietrzanie':'airing','Urlop':'holiday','Oczyszczanie':'cleaning','Kominek':'fireplace'}[mode];
    for(const el of this.shadowRoot.querySelectorAll('.modes .btn')){
      el.classList.toggle('active',this._isOn()&&el.dataset.action===active);
      el.setAttribute('aria-pressed',String(this._isOn()&&el.dataset.action===active));
    }
    const on=this._isOn();
    this.shadowRoot.querySelector('.power').classList.toggle('on',on);
    const offline=this._commOffline();
    for(const btn of this.shadowRoot.querySelectorAll('.modes .btn, .power, .tile-foot [data-action="bypass"], .tile-foot [data-action="comfort"]')){
      const powerButton=btn.classList.contains('power');
      btn.disabled=offline||(!on&&!powerButton);
      btn.title=offline?'Brak aktualnego połączenia MQTT — sterowanie niedostępne':(!on&&!powerButton?'Włącz rekuperator, aby użyć sterowania':'');
    }
    this._updateVisibility(active);
    this.shadowRoot.querySelector('.visual').classList.toggle('off',!on);
    this._updateAirVisual();
    const status=this._simulation.enabled && !this._commOffline() ? {level:'warn',text:'SYMULACJA WYGLĄDU — wartości i sterowanie urządzenia pozostają rzeczywiste',clear:false} : this._statusInfo();
    const statusEl=this.shadowRoot.querySelector('.status');
    statusEl.className=`status ${status.level}`;
    statusEl.querySelector('.dot').classList.toggle('on',status.level==='info'&&on);
    const statusMsg=statusEl.querySelector('[data-status]');
    if(status.active){
      const html=(status.off?'Rekuperator wyłączony · ':'')+status.active.map(x=>`<button type="button" class="alarm-link" data-action="alarm-detail" data-alarm-key="${x.key}">${this._esc(`${x.title} ${x.code}: ${x.label}`)}</button>`).join(' · ');
      if(statusMsg.innerHTML!==html)statusMsg.innerHTML=html;
    }else if(statusMsg.textContent!==status.text||statusMsg.children.length)statusMsg.textContent=status.text;
    statusEl.querySelector('.status-close').hidden=!status.clear;
    this._updateModeSummary(mode,active,status,on,offline);
    for(const el of this.shadowRoot.querySelectorAll('[data-bypass]'))el.textContent=this._value('sensor.rekuperator_stan_bypassu');
    this._updateIndicators();
    this._updateCountdown();
    if(this._modal==='settings'){this._updateSettingsDiagnostics();this._updateFilterPanel();this._updateAlarmPanel();this._updateModeSettings();}
    if(this._modal==='mode-save-all'&&!this._busy){this._updateModeEditorControls();}
  }
  _updateVisibility(active){
    const root=this.shadowRoot;
    for(const key of Object.keys(REQ_BUTTON_UI)){
      const b=root.querySelector(`.wrap [data-action="${key}"]`);if(!b)continue;
      b.classList.add('req040-hidden');b.hidden=!this._buttonVisible(key);
      const info=root.querySelector(`[data-readonly="${key}"]`);if(info)info.hidden=!b.hidden;
    }
    const modes=root.querySelector('.modes');
    if(modes){
      const count=[...modes.querySelectorAll('.btn')].filter(x=>!x.hidden).length;
      if(count>0)modes.style.setProperty('--mode-cols',String(count));
      modes.classList.toggle('req040-grid',count<=4);
      modes.classList.toggle('req040-custom',count>4);
      if(!this._modeLabelObserver&&typeof ResizeObserver!=='undefined'){
        this._modeLabelObserver=new ResizeObserver(()=>this._scheduleModeLabels());
        this._modeLabelObserver.observe(modes);
        for(const button of modes.querySelectorAll('.btn'))this._modeLabelObserver.observe(button);
      }
      if(!this._modeFontsHooked&&document.fonts&&document.fonts.ready){
        this._modeFontsHooked=true;
        document.fonts.ready.then(()=>this._scheduleModeLabels()).catch(()=>{});
      }
      this._updateModeLabels();
      this._scheduleModeLabels();
    }
    root.querySelector('.top').classList.toggle('req040-no-power',!this._buttonVisible('power'));
  }
  _scheduleModeLabels(){
    if(this._modeLabelRaf||typeof requestAnimationFrame!=='function')return;
    this._modeLabelRaf=requestAnimationFrame(()=>{this._modeLabelRaf=null;this._updateModeLabels();});
  }
  _measureModeLabelWidth(el,style,text){
    let width=0;
    try{
      const rect=el.getBoundingClientRect();
      if(Number.isFinite(rect?.width)&&rect.width>width)width=rect.width;
    }catch(_){}
    try{
      const range=document.createRange();
      range.selectNodeContents(el);
      const rect=range.getBoundingClientRect();
      if(Number.isFinite(rect?.width)&&rect.width>width)width=rect.width;
      range.detach?.();
    }catch(_){}
    try{
      // Nigdy nie polegaj na skrócie style.font — w Android WebView bywa pusty.
      const font=[style.fontStyle||'normal',style.fontVariant||'normal',style.fontWeight||'400',style.fontSize||'12px',style.fontFamily||'sans-serif'].join(' ');
      if(!this._labelMeasureCanvas)this._labelMeasureCanvas=document.createElement('canvas');
      const ctx=this._labelMeasureCanvas.getContext('2d');
      if(ctx){
        ctx.font=font;
        const measured=ctx.measureText(text).width;
        if(Number.isFinite(measured)&&measured>width)width=measured;
      }
    }catch(_){}
    if(!(width>0)&&el.scrollWidth>0)width=el.scrollWidth;
    return width;
  }
  _updateModeLabels(){
    if(this._measuringLabels)return;
    const modes=this.shadowRoot?.querySelector('.modes');if(!modes)return;
    this._measuringLabels=true;
    let needsRetry=false;
    try{
      for(const btn of modes.querySelectorAll('.btn')){
        if(btn.hidden)continue;
        const full=btn.querySelector('.label-full'),short=btn.querySelector('.label-short');
        if(!full||!short)continue;
        const fullText=(full.textContent||'').trim(),shortText=(short.textContent||'').trim();
        if(!fullText||fullText===shortText){btn.classList.remove('label-compact');continue;}
        if(btn.clientWidth<=0){needsRetry=true;continue;}
        const hadCompact=btn.classList.contains('label-compact');
        if(hadCompact)btn.classList.remove('label-compact');
        const style=getComputedStyle(btn);
        const available=btn.clientWidth-(parseFloat(style.paddingLeft)||0)-(parseFloat(style.paddingRight)||0)-2;
        const needed=this._measureModeLabelWidth(full,style,fullText);
        const compact=needed>available;
        if(compact!==hadCompact){btn.classList.toggle('label-compact',compact);}
        else if(compact){btn.classList.add('label-compact');}
        if(compact)btn.setAttribute('aria-label',fullText);
        else btn.removeAttribute('aria-label');
      }
    }finally{
      this._measuringLabels=false;
    }
    if(needsRetry)this._scheduleModeLabels();
  }
  _updateModeSummary(mode,active,status,on,offline){
    const el=this.shadowRoot.querySelector('[data-mode-summary]');if(!el)return;
    const protect=this._state(this._reqSelection?.byKey?.ochrona_przed_zamarzaniem)==='on';
    const otherTemp=['Szybkie grzanie','Szybkie chłodzenie'].includes(mode);
    // Zbędny wiersz „Tryb: <nazwa> [Zakończ tryb]” dla trybów podstawowych i czasowych został usunięty.
    const show=on&&!offline&&(protect||otherTemp);
    el.hidden=!show;if(!show)return;
    let html=otherTemp?`<span>Tryb: <strong>${this._esc(mode)}</strong></span>`:'';
    if(protect)html+=`<span>${html?'· ':''}Ochrona przed zamarzaniem</span>`;
    if(el.innerHTML!==html)el.innerHTML=html;
  }
  _updateIndicators(){
    const read=(id)=>this._valid(id)?Number(this._state(id)):NaN;
    const set=(key,id,max,color,level)=>{
      const meter=this.shadowRoot.querySelector(`[data-meter="${key}"]`);
      const value=this.shadowRoot.querySelector(`.tile-value[data-value="${id}"]`);
      const n=read(id),valid=Number.isFinite(n);
      if(meter){meter.classList.toggle('no-data',!valid);meter.querySelector('span').style.width=(valid?Math.min(100,Math.max(0,n/Math.max(1,max)*100)):0)+'%';meter.querySelector('span').style.background=color;}
      if(value){value.dataset.level=valid?level:'unknown';value.title=valid?`${n.toLocaleString('pl-PL')} — dotknij, aby zobaczyć historię`:'Brak danych — dotknij, aby zobaczyć historię';}
    };
    const co2=read('sensor.rekuperator_co2');
    const good=Number(this._config.co2_good_max)||800,warn=Number(this._config.co2_warning_max)||1200;
    const co2level=co2<good?'good':co2<warn?'warning':'critical';
    set('co2','sensor.rekuperator_co2',Math.max(1600,warn*1.3),co2level==='good'?'#6dd69d':co2level==='warning'?'#f2bb63':'#f37b7b',co2level);
    const power=read('sensor.rekuperator_sumaryczny_pobor_mocy');
    const pref=Math.max(1,Number(this._config.power_reference_w)||200);
    // Kolor mocy jest progiem wizualnym, nie diagnozą awarii centrali.
    const powerGood=Number(this._config.power_good_max??40);
    const powerWarning=Number(this._config.power_warning_max??100);
    const powerLevel=power<powerGood?'good':power<=powerWarning?'warning':'critical';
    const powerColor=powerLevel==='good'?'#6dd69d':powerLevel==='warning'?'#f4ba67':'#f37b7b';
    set('power','sensor.rekuperator_sumaryczny_pobor_mocy',pref,powerColor,powerLevel);
    const humidity=read('sensor.rekuperator_wilgotnosc');
    const low=Number(this._config.humidity_low??40),high=Number(this._config.humidity_high??60);
    const humlevel=humidity<low||humidity>high?'warning':'good';
    set('humidity','sensor.rekuperator_wilgotnosc',100,humlevel==='good'?'#72c7e9':'#eab66b',humlevel);
    const days=read('sensor.rekuperator_dni_do_wymiany_filtrow');
    const filter=this.shadowRoot.querySelector('[data-filter-days]');
    const dv=this.shadowRoot.querySelector('.tile-filters .tile-value');
    const settings=this._filterSettings();
    const fl=days<=0?'critical':!settings.fresh?'unknown':days<=settings.warning?'warning':'good';
    if(filter){filter.dataset.level=Number.isFinite(days)?fl:'unknown';filter.title=Number.isFinite(days)?(days<=0?'Termin wymiany filtrów minął':`Do wymiany filtrów: ${days} dni`):'Brak odczytu filtra';}
    if(dv)dv.dataset.level=Number.isFinite(days)?fl:'unknown';
    // Proporcja pozostałych dni, nie pomiar zabrudzenia; tylko aktualny cykl centrali.
    const filterMeter=this.shadowRoot.querySelector('[data-meter="filters"]');
    const filterCycle=settings.cycle;
    const filterKnown=Number.isFinite(days)&&settings.fresh;
    const remainingRatio=filterKnown?Math.min(100,Math.max(0,days/filterCycle*100)):0;
    if(filterMeter){
      filterMeter.classList.toggle('no-data',!filterKnown);
      filterMeter.querySelector('span').style.width=`${remainingRatio}%`;
      filterMeter.querySelector('span').style.background=fl==='critical'?'#ff7979':fl==='warning'?'#f2bc6a':'#6dd69d';
      if(filterKnown){
        filterMeter.setAttribute('aria-valuemax',String(filterCycle));
        filterMeter.setAttribute('aria-valuenow',String(Math.min(filterCycle,Math.max(0,days))));
        filterMeter.setAttribute('aria-valuetext',`${days} dni do wymiany filtrów (cykl ${filterCycle} dni)`);
      }else{
        filterMeter.removeAttribute('aria-valuenow');
        filterMeter.removeAttribute('aria-valuemax');
        filterMeter.setAttribute('aria-valuetext','Brak aktualnych danych');
      }
      filterMeter.title=filterKnown?`${days} z ${filterCycle} dni do wymiany filtrów`:'Brak aktualnych danych o filtrach';
    }
  }
  async _showHistory(entity,hours=6){
    const known={
      'sensor.rekuperator_co2':['CO₂','ppm','#87d8b3'],
      'sensor.rekuperator_sumaryczny_pobor_mocy':['Moc wentylatorów','W','#e7b66b'],
      'sensor.rekuperator_wilgotnosc':['Wilgotność','%','#77c5ee'],
      'sensor.rekuperator_temperatura_czerpnia':['Czerpnia','°C','#83b6e0'],
      'sensor.rekuperator_temperatura_wywiew':['Wywiew','°C','#efaa7d'],
      'sensor.rekuperator_temperatura_wyrzutnia':['Wyrzutnia','°C','#c297c1'],
      'sensor.rekuperator_temperatura_nawiew':['Nawiew','°C','#89d5a0']
    };
    if(!known[entity])return;
    const [label,unit,color]=known[entity];
    const request=++this._historyRequest;
    this._historyEntity=entity;
    this._historyHours=hours;
    const choices=[3,6,12,24].map(h=>`<button class="btn ${hours===h?'selected':''}" data-action="history-range" data-hours="${h}">${h} h</button>`).join('');
    this._show(`Historia: ${label}`,`<div class="history-caption">Ostatnie ${hours} godzin · ${this._esc(unit)} · dotknij zakresu, aby zmienić okres</div><div class="history-controls">${choices}</div><div data-history-output class="history-note">Pobieranie historii z Home Assistant…</div>`,'Zamknij','close');
    const output=this.shadowRoot.querySelector('[data-history-output]');
    try{
      if(typeof this._hass?.callApi!=='function')throw new Error('Brak dostępu do historii Home Assistant');
      const start=new Date(Date.now()-hours*3600000).toISOString();
      const actual=this._actualEntity(entity);
      if(!actual){output.textContent='Nie znaleziono encji historii. Sprawdź konfigurację urządzenia.';return;}
      const query=`history/period/${encodeURIComponent(start)}?filter_entity_id=${encodeURIComponent(actual)}&minimal_response&no_attributes`;
      const response=await this._hass.callApi('GET',query);
      if(request!==this._historyRequest||!output?.isConnected||this._historyEntity!==entity)return;
      const raw=Array.isArray(response?.[0])?response[0]:[];
      const points=raw.map(r=>({time:Date.parse(r.last_changed||r.last_updated),value:Number(r.state)})).filter(p=>Number.isFinite(p.time)&&Number.isFinite(p.value)).sort((a,b)=>a.time-b.time);
      if(!points.length){output.textContent='Brak zapisanej historii dla tego sensora w wybranym okresie. Sprawdź, czy encja jest zapisywana przez Recorder.';return;}
      const end=Date.now(),begin=end-hours*3600000;
      // Uśrednianie do przedziałów czasowych; każda próbka to nadal rzeczywisty odczyt HA.
      // Odrzucamy pojedyncze błędne zera dla czujników, które nie powinny wskazywać 0
      // (nie filtrujemy zer w poborze mocy, bo wyłączenie wentylatorów jest prawidłowe).
      const isCo2=entity==='sensor.rekuperator_co2';
      const isHum=entity==='sensor.rekuperator_wilgotnosc';
      const valid=points.filter(p=>p.time>=begin&&p.time<=end&&(!isCo2||p.value>=250)&&(!isHum||(p.value>=1&&p.value<=100)));
      if(!valid.length){output.textContent='Brak wiarygodnych próbek do pokazania w wybranym zakresie.';return;}
      const bucketMinutes=hours<=3?2:hours<=6?4:hours<=12?8:15;
      const interval=bucketMinutes*60000;
      const groups=new Map();
      for(const point of valid){
        const index=Math.floor((point.time-begin)/interval);
        const arr=groups.get(index)||[];arr.push(point.value);groups.set(index,arr);
      }
      const averaged=[...groups.entries()].sort((a,b)=>a[0]-b[0]).map(([idx,values])=>({
        time:begin+(idx+0.5)*interval,
        value:values.reduce((sum,v)=>sum+v,0)/values.length
      }));
      const min=Math.min(...averaged.map(p=>p.value)),max=Math.max(...averaged.map(p=>p.value));
      const pad=(max-min||Math.max(1,Math.abs(max)*.05))*.14;
      const lo=min-pad,hi=max+pad;
      const x=p=>36+((p.time-begin)/(end-begin))*344;
      const y=p=>152-((p.value-lo)/(hi-lo))*124;
      const path=averaged.map((p,i)=>`${i?'L':'M'}${Math.min(380,Math.max(36,x(p))).toFixed(1)},${y(p).toFixed(1)}`).join(' ');
      const format=v=>Number(v).toLocaleString('pl-PL',{maximumFractionDigits:1});
      output.innerHTML=`<svg class="history-chart" viewBox="0 0 400 186" role="img" aria-label="Uśredniony wykres ${this._esc(label)} z ostatnich ${hours} godzin"><path d="M36 28H380 M36 90H380 M36 152H380" stroke="#314450" stroke-width="1"/><text x="6" y="32" font-size="11" fill="#b6c7d0">${format(hi)}</text><text x="6" y="153" font-size="11" fill="#b6c7d0">${format(lo)}</text><path d="${path}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><text x="36" y="174" font-size="11" fill="#b6c7d0">${new Date(begin).toLocaleTimeString('pl-PL',{hour:'2-digit',minute:'2-digit'})}</text><text x="380" y="174" text-anchor="end" font-size="11" fill="#b6c7d0">Teraz</text></svg><div class="history-caption">Zakres średnich: ${format(min)}–${format(max)} ${this._esc(unit)} · Interwał: ${bucketMinutes} min · Próbek: ${valid.length} · Punktów: ${averaged.length}</div>`;
    }catch(e){if(request===this._historyRequest&&output?.isConnected)output.textContent='Nie udało się pobrać historii. Sprawdź dostęp do Recorder i uprawnienia użytkownika.';}
  }
  _updateCountdown(){
    const outputs=[this.shadowRoot.querySelector('[data-air-countdown]'),
                   this.shadowRoot.querySelector('[data-air-countdown-mobile]')].filter(Boolean);
    if(!outputs.length)return;
    const hide=()=>{for(const el of outputs){el.hidden=true;el.textContent='';el.removeAttribute('aria-label');}};
    const mode=this._mode();
    if(this._commOffline()||(!this._isOn()&&mode!=='Urlop')) {hide();return;}
    let full='', mobileLabel='', mobileValue='';
    if(mode==='Urlop'){
      const timer=this._diagnostics()?.attributes?.reqnet_holiday_timer;
      if(timer?.known===true&&typeof timer.ends_at==='string'){
        const end=Date.parse(timer.ends_at);
        if(!Number.isFinite(end)){hide();return;}
        const remaining=Math.max(0,Math.ceil((end-Date.now())/1000));
        if(timer.auto_stop_attempted){
          const result=timer.auto_stop_result;
          full=result==='not_sent'?'Urlop · upłynął czas, ale nie wysłano zakończenia — sprawdź centralę':
            result==='unconfirmed'?'Urlop · zakończenie wysłane, brak potwierdzenia':
            'Urlop · kończenie trybu…';
          mobileLabel='Urlop';mobileValue=result==='not_sent'?'sprawdź':result==='unconfirmed'?'sprawdź':'…';
        }else if(remaining===0){
          full='Urlop · kończenie trybu…';mobileLabel='Urlop';mobileValue='…';
        }else if(remaining>=86400){
          const days=Math.ceil(remaining/86400), mod10=days%10, mod100=days%100;
          const noun=days===1?'dzień':(mod10>=2&&mod10<=4&&(mod100<12||mod100>14)?'dni':'dni');
          full=`Urlop · pozostało ${days} ${noun}`;mobileLabel='Urlop';mobileValue=`${days} ${noun}`;
        }else{
          const h=String(Math.floor(remaining/3600)).padStart(2,'0');
          const m=String(Math.floor((remaining%3600)/60)).padStart(2,'0');
          const sec=String(remaining%60).padStart(2,'0');
          full=`Urlop · pozostało ${h}:${m}:${sec}`;mobileLabel='Urlop';mobileValue=`${h}:${m}:${sec}`;
        }
      }else{
        full='Urlop · czas rozpoczęcia nieznany — automatyczne zakończenie niedostępne';
        mobileLabel='Urlop';mobileValue='czas ?';
      }
    }else if(['Przewietrzanie','Oczyszczanie','Kominek'].includes(mode)){
      const entityId=mode==='Przewietrzanie'?this._reqSelection?.byKey?.przewietrzanie_pozostalo_sekund:this._reqSelection?.byKey?.tryb_nadrzedny_pozostalo_sekund;
      const entity=entityId&&this._hass?.states?.[entityId];
      const remainingAtSample=Number(entity?.state);
      const timestamp=Date.parse(entity?.attributes?.reqnet_sample_utc||'');
      if(!entity||!Number.isFinite(remainingAtSample)||remainingAtSample<0||!Number.isFinite(timestamp)) {hide();return;}
      const elapsed=(Date.now()-timestamp)/1000;
      if(elapsed < -10 || elapsed > 150){hide();return;}
      const remaining=Math.max(0,Math.ceil(remainingAtSample-Math.max(0,elapsed)));
      if(!remaining){hide();return;}
      const mm=String(Math.floor(remaining/60)).padStart(2,'0');
      const ss=String(remaining%60).padStart(2,'0');
      full=`${mode} · pozostało ok. ${mm}:${ss}`;mobileLabel=mode;mobileValue=`${mm}:${ss}`;
    }else{hide();return;}
    const pc=outputs[0],mobile=outputs[1];
    if(pc){pc.textContent=full;pc.hidden=false;pc.setAttribute('aria-label',full);}
    if(mobile){mobile.innerHTML=`<span class="airing-short-label">${this._esc(mobileLabel)}</span><strong>${this._esc(mobileValue)}</strong>`;mobile.setAttribute('aria-label',full);mobile.hidden=false;}
  }
  async _call(domain,service,data={}){
    if(this._busy)return;
    if(!this._reqSelection?.ready || !this._resolvedEntryId){this._error('Nie znaleziono urządzenia integracji reQ. Sprawdź entry_id.');return;}
    if(this._commOffline()){this._error('Brak odpowiedzi MQTT — polecenie nie zostało wysłane.');return;}
    if(data.entity_id){data={...data,entity_id:this._actualEntity(data.entity_id)};
      if(!data.entity_id){this._error('Nie znaleziono encji sterującej');return;}}
    this._busy=true;
    const confirmButton=this.shadowRoot.querySelector('.dialog .btn.primary');
    if(confirmButton){confirmButton.disabled=true;confirmButton.dataset.originalLabel=confirmButton.textContent;confirmButton.textContent='Oczekiwanie na centralę…';}
    try{
      await this._hass.callService(domain,service,data);
      // The countdown follows device telemetry, never an optimistic local timer.
      // After service publish, the next CurrentWorkParametersResult provides its value.
      this._lastError=null;this._close();this._update();
    }catch(e){this._error(e?.message||String(e));}
    finally{
      this._busy=false;
      if(confirmButton?.isConnected){confirmButton.disabled=false;confirmButton.textContent=confirmButton.dataset.originalLabel||'Zatwierdź';}
    }
  }
  _error(msg){this._lastError=String(msg);const el=this.shadowRoot.querySelector('.dialog .error');if(el)el.textContent=msg;else console.error('Rekuperator:',msg);this._update();}
  _dismissDialog(){
    if(this._modal==='alarm-detail'){this._act('alarm-detail-close');return;}
    this._act('close');
  }
  _close(){this._haAlarmRequest++;if(this._haAlarmResult?.loading)this._haAlarmResult=null;this._historyRequest++;this._historyEntity=null;this._modal=null;this._draft={};this.shadowRoot.querySelector('#modal-root').innerHTML='';}
  _show(title,body,confirmLabel='Zatwierdź',confirmAction='confirm'){this._modal=confirmAction;this.shadowRoot.querySelector('#modal-root').innerHTML=`<div class="overlay"><section class="dialog" role="dialog" aria-modal="true" aria-label="${this._esc(title)}"><header class="req042-dialog-head"><h2>${this._esc(title)}</h2><button type="button" class="req042-x" data-action="dismiss-dialog" aria-label="Zamknij">×</button></header><div class="req042-scroll">${body}<div class="error" role="alert"></div></div><div class="dialog-actions"><button class="btn" data-action="close">Anuluj</button><button class="btn primary" data-action="${confirmAction}">${this._esc(confirmLabel)}</button></div></section></div>`;this.shadowRoot.querySelector('.req042-x')?.focus({preventScroll:true});}
  _checkNumber(key,min,max,step=1){const n=Number(this._draft[key]);if(!Number.isFinite(n)||this._draft[key]===''||n<min||n>max||Math.abs((n-min)/step-Math.round((n-min)/step))>1e-6){this._error(`Nieprawidłowa wartość: ${key}. Dozwolone ${min}–${max}, krok ${step}.`);return null;}return n;}
  _filterSectionHtml(){
    const field=(key,label,min,max)=>`<div><label class="filter-edit-label" for="filter-${key}">${label} (dni)</label><div class="filter-edit-row"><button type="button" class="btn" data-action="filter-step" data-key="${key}" data-delta="-1" aria-label="Zmniejsz: ${label}">−</button><input id="filter-${key}" data-filter-input="${key}" type="number" inputmode="numeric" min="${min}" max="${max}" step="1"/><button type="button" class="btn" data-action="filter-step" data-key="${key}" data-delta="1" aria-label="Zwiększ: ${label}">+</button></div></div>`;
    return `<button type="button" class="settings-accordion settings-filter-accordion" data-action="settings-filters-toggle" aria-expanded="${this._filtersExpanded}" aria-controls="settings-filters"><span>Filtry</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button><div id="settings-filters" class="settings-accordion-content" ${this._filtersExpanded?'':'hidden'}><div class="settings-filters-body"><div class="filter-summary"><div><small>Pozostało do wymiany</small><strong data-filter-remaining>—</strong></div><strong data-filter-percent>—</strong></div><div class="settings-filter-progress no-data" role="progressbar" aria-label="Pozostały czas do wymiany filtrów" aria-valuemin="0" aria-valuetext="Brak danych"><span></span><i class="filter-threshold-marker" data-filter-threshold hidden></i></div><div class="filter-config-source" data-filter-source role="status">Oczekiwanie na dane z rekuperatora</div><div class="filter-config-divider"></div>${field('cycle','Cykl wymiany filtrów',1,365)}${field('warning','Próg ostrzegawczy',0,364)}<div class="settings-warn settings-muted" data-filter-draft-status hidden></div><button type="button" class="btn primary" data-action="filter-save" disabled>Zapisz ustawienia</button><button type="button" class="btn" data-action="filter-cancel" hidden>Anuluj zmiany</button><div class="filter-config-divider"></div><div class="settings-muted">Po fizycznej wymianie filtrów zresetuj licznik pozostałych dni.</div><button type="button" class="btn filter-reset-btn" data-action="filters">Reset filtrów po wymianie</button><div class="filter-reset-confirm" data-filter-reset-confirm hidden><strong>Czy filtry zostały wymienione?</strong><div class="filter-confirm-actions"><button type="button" class="btn" data-action="filters-cancel">Anuluj</button><button type="button" class="btn filter-reset-btn" data-action="filters-confirm">Potwierdź</button></div></div><div class="filter-config-notice" data-filter-notice role="status" hidden></div></div></div>`;
  }
  _filterDraftDirty(){
    const d=this._filterDraft;
    return !!d&&(d.cycle!==String(d.baseCycle??'')||d.warning!==String(d.baseWarning??''));
  }
  _filterWriteState(){
    const config=this._filterSettings(), d=this._filterDraft;
    const dirty=this._filterDraftDirty();
    const cycle=Number(d?.cycle), warning=Number(d?.warning);
    // These are local safety limits, not a verified controller/firmware range.
    const valid=!!d&&/^\d+$/.test(d.cycle)&&/^\d+$/.test(d.warning)&&Number.isSafeInteger(cycle)&&Number.isSafeInteger(warning)&&cycle>=1&&cycle<=365&&warning>=0&&warning<cycle;
    const conflict=dirty&&config.fresh&&(d.baseCycle!==config.cycle||d.baseWarning!==config.warning);
    const ready=config.fresh&&!!this._reqSelection?.ready&&!!this._resolvedEntryId&&!this._busy&&this._diagnostics()?.attributes?.reqnet_last_command_status!=='oczekiwanie';
    return {config,cycle,warning,dirty,valid,conflict,ready};
  }
  _setFilterInput(input){
    const key=input.dataset.filterInput;
    if(!['cycle','warning'].includes(key)||!this._filterDraft||!this._filterWriteState().ready)return;
    this._filterDraft[key]=String(input.value);
    this._filterNotice='';
    this._updateFilterPanel();
  }
  _updateFilterPanel(){
    const panel=this.shadowRoot.querySelector('#settings-filters');
    if(!panel||!this._filtersExpanded)return;
    const config=this._filterSettings();
    if(!this._filterDraftDirty()&&!this._busy){
      this._filterDraft={cycle:String(config.cycle??''),warning:String(config.warning??''),baseCycle:config.cycle,baseWarning:config.warning};
    }
    const state=this._filterWriteState(), q=selector=>panel.querySelector(selector);
    const days=this._valid('sensor.rekuperator_dni_do_wymiany_filtrow')?Number(this._state('sensor.rekuperator_dni_do_wymiany_filtrow')):NaN;
    const known=Number.isFinite(days)&&config.fresh;
    const percent=known?Math.min(100,Math.max(0,days/config.cycle*100)):0;
    const color=days<=0?'#ff7979':days<=config.warning?'#f2bc6a':'#6dd69d';
    q('[data-filter-remaining]').textContent=Number.isFinite(days)?`${days.toLocaleString('pl-PL',{maximumFractionDigits:0})} dni`:'—';
    q('[data-filter-percent]').textContent=known?`${Math.floor(Math.min(100,Math.max(0,days*100/config.cycle)))}%`:'—';
    q('[data-filter-percent]').style.color=known?color:'#a9bfcc';
    const meter=q('.settings-filter-progress'), marker=q('[data-filter-threshold]');
    meter.classList.toggle('no-data',!known);
    meter.querySelector('span').style.width=`${percent}%`;
    meter.querySelector('span').style.background=known?color:'#29404a';
    marker.hidden=!config.fresh;
    if(config.fresh){marker.style.left=`clamp(1.5px, ${config.warning/config.cycle*100}%, calc(100% - 1.5px))`;marker.title=`Próg ostrzegawczy: ${config.warning} dni`;}
    if(known){meter.setAttribute('aria-valuemax',String(config.cycle));meter.setAttribute('aria-valuenow',String(Math.min(config.cycle,Math.max(0,days))));meter.setAttribute('aria-valuetext',`${days} dni do wymiany; próg ${config.warning} dni`);}
    else{meter.removeAttribute('aria-valuemax');meter.removeAttribute('aria-valuenow');meter.setAttribute('aria-valuetext','Brak aktualnych danych');}
    const source=q('[data-filter-source]');
    source.dataset.fresh=String(config.fresh);
    source.textContent=config.fresh?'Aktualne dane z rekuperatora':config.cycle!==null?'Ostatnie znane ustawienia — dane nieaktualne':'Brak danych konfiguracji filtrów — oczekiwanie na MQTT';
    for(const key of ['cycle','warning']){
      const input=q(`[data-filter-input="${key}"]`), value=this._filterDraft?.[key]??'';
      if(input.value!==value)input.value=value;
      input.disabled=!state.ready;
      const min=key==='cycle'?1:0,max=key==='cycle'?365:364,n=Number(value);
      for(const b of panel.querySelectorAll(`[data-action="filter-step"][data-key="${key}"]`)){
        b.disabled=!state.ready||value===''||!Number.isSafeInteger(n)||(b.dataset.delta==='-1'?n<=min:n>=max);
      }
    }
    const draftStatus=q('[data-filter-draft-status]');
    draftStatus.hidden=!state.dirty;
    draftStatus.textContent=state.conflict?'Konfiguracja zmieniła się w centrali. Anuluj zmiany i rozpocznij edycję ponownie.':!state.valid?'Wpisz całkowity cykl 1–365 dni oraz próg od 0 do cyklu minus 1 (lokalny zakres zapisu).':state.cycle!==this._filterDraft?.baseCycle?'Niezapisane zmiany. Zmiana cyklu może wpłynąć na pozostałą liczbę dni.':'Niezapisane zmiany';
    const save=q('[data-action="filter-save"]');
    save.disabled=!state.ready||!state.dirty||!state.valid||state.conflict;
    save.textContent=this._busy?'Oczekiwanie na centralę…':'Zapisz ustawienia';
    const cancel=q('[data-action="filter-cancel"]');cancel.hidden=!state.dirty;cancel.disabled=this._busy;
    const resetReady=state.ready&&Number.isFinite(days)&&!state.dirty;
    if(!resetReady)this._filterResetConfirm=false;
    const reset=q('[data-action="filters"]');reset.disabled=!resetReady;reset.hidden=this._filterResetConfirm;
    q('[data-filter-reset-confirm]').hidden=!this._filterResetConfirm;
    q('[data-action="filters-confirm"]').disabled=!resetReady;
    const notice=q('[data-filter-notice]');notice.hidden=!this._filterNotice;notice.textContent=this._filterNotice;notice.dataset.error=String(this._filterNoticeError);
  }
  async _requestFilterRead(){
    if(!this._reqSelection?.ready||!this._resolvedEntryId)return;
    try{await this._hass.callService('req_rekuperator','refresh_filter_config',{entry_id:this._resolvedEntryId});}
    catch(e){if(this._modal==='settings'&&this._filtersExpanded){this._filterNotice='Nie udało się zlecić odczytu konfiguracji filtrów.';this._filterNoticeError=true;this._updateFilterPanel();}}
  }
  async _filterCommand(service,params){
    if(!this._filterWriteState().ready||this._busy)return;
    this._busy=true;this._filterResetConfirm=false;this._filterNotice='Oczekiwanie na potwierdzenie z centrali…';this._filterNoticeError=false;this._updateFilterPanel();
    try{
      await this._hass.callService('req_rekuperator',service,{entry_id:this._resolvedEntryId,...params});
      // HA service succeeds only after the backend's fresh readback check.
      // Never synthesize the new configuration or remaining days locally.
      this._filterDraft=null;this._filterNotice=service==='set_filter_config'?'Odczyt centrali potwierdził ustawienia.':'Odczyt centrali potwierdził wzrost licznika filtrów.';this._lastError=null;
    }catch(e){this._filterNotice=e?.message||String(e);this._filterNoticeError=true;this._lastError=this._filterNotice;}
    finally{this._busy=false;this._update();}
  }
  _alarmCodes(){
    const diag=this._diagnostics();
    const values=diag?.state==='Połączono'?diag.attributes?.reqnet_alarm_codes:null;
    return [['error_code','Błąd'],['message_code','Komunikat']].map(([key,title])=>{
      const item=values?.[key], code=Number.isSafeInteger(item?.code)&&item.code>=0?item.code:null;
      return {key,title,code,label:code===null?'Brak danych':code===0?'Brak aktywnego kodu':typeof item.label==='string'?item.label:'Nieznany kod'};
    });
  }
  _alarmContext(code){
    const temps=[['Czerpnia','temperatura_czerpnia','°C'],['Nawiew','temperatura_nawiew','°C'],['Wywiew','temperatura_wywiew','°C'],['Wyrzutnia','temperatura_wyrzutnia','°C']];
    const flows=[['Nawiew','predkosc_nawiewu','m³/h'],['Wywiew','predkosc_wywiewu','m³/h'],['Moc wentylatora nawiewnego','moc_wentylatora_nawiewnego','W'],['Moc wentylatora wywiewnego','moc_wentylatora_wywiewnego','W']];
    const humidity=['Wilgotność','wilgotnosc','%'];
    let specs=({1:[temps[1]],2:[temps[2]],3:[temps[0]],4:[temps[3]],9:[temps[2],temps[0]],10:[humidity,temps[0]],11:temps,12:[humidity],13:[['CO₂','co2','ppm']],25:[temps[0]],26:[['Dni do wymiany','dni_do_wymiany_filtrow','dni']],27:[['Dni do wymiany','dni_do_wymiany_filtrow','dni']],28:temps})[code]||([]);
    if(code>=18&&code<=24&&code!==19)specs=flows;
    const rows=specs.map(([label,key,unit])=>[label,this._fmt('sensor.rekuperator_'+key,unit,unit==='°C'?1:0)]);
    if([11,25].includes(code)){const state=this._state('binary_sensor.rekuperator_grzalka_wstepna');rows.push(['Nagrzewnica wstępna',state==='on'?'Aktywna':state==='off'?'Nieaktywna':'—']);const protection=this._state(this._reqSelection?.byKey?.ochrona_przed_zamarzaniem);if(code===11&&protection!==undefined)rows.push(['Stan ochrony [73]',protection==='on'?'Aktywna':protection==='off'?'Nieaktywna':'—']);}
    if([26,27].includes(code)){const f=this._filterSettings();rows.push(['Cykl wymiany',f.fresh?`${f.cycle} dni`:'—']);}
    if(code===28)rows.push(['Bypass',this._value('sensor.rekuperator_stan_bypassu')]);
    return rows;
  }
  _showAlarmDetails(item,historic=false){
    if(!Number.isSafeInteger(item?.code)||item.code<0||(!historic&&item.code===0))return;
    const back=this._modal==='settings';
    const detail=REQ_ALARM_DETAILS[item.code]||REQ_UNKNOWN_ALARM;
    const title=historic?`${item.key==='error_code'?'Błąd':item.key==='message_code'?'Komunikat':'Kod'} ${item.code} — ${item.code===0?'Nieustalony wpis':detail.label}`:`${item.title} ${item.code} — ${detail.label}`;
    const fields=[['Opis problemu','description'],['Możliwe przyczyny / warunki','cause'],['Zalecenia dla użytkownika','user_advice']];
    const context=historic?[]:this._alarmContext(item.code);
    const time=historic&&item.key?`<p class="settings-muted">Historia Home Assistant — czas obserwacji HA, nie zegar centrali.</p>${this._haAlarmTimes(item)}`:historic?`<p class="settings-muted">Czas zdarzenia wg zegara centrali: ${this._esc(String(item.device_time??'—').replace('T',' '))}. Kategoria historyczna nieustalona.</p>`:'<p class="settings-muted">Kod zgłoszony przez centralę w chwili otwarcia. Możliwe przyczyny nie są pewną diagnozą.</p>';
    const reads=context.length?`<h3>Odczyty w chwili otwarcia okna</h3><p class="settings-muted">Bieżące wartości, nie pomiar z chwili wystąpienia błędu.</p>${context.map(([label,value])=>`<div class="settings-item"><span>${this._esc(label)}</span><strong>${this._esc(value)}</strong></div>`).join('')}`:'';
    this._modal='alarm-detail';this._alarmReturnSettings=back;
    this.shadowRoot.querySelector('#modal-root').innerHTML=`<div class="overlay"><section class="dialog settings-dialog alarm-detail" role="dialog" aria-modal="true" aria-label="${this._esc(title)}"><header class="req042-dialog-head"><h2>${this._esc(title)}</h2><button type="button" class="req042-x" data-action="dismiss-dialog" aria-label="Zamknij">×</button></header><div class="req042-scroll">${time}${fields.map(([label,key])=>`<h3>${label}</h3><p>${this._esc(detail[key])}</p>`).join('')}${reads}<details><summary>Informacje dla instalatora</summary><p>${this._esc(detail.installer_advice)}</p></details></div><div class="dialog-actions"><button type="button" class="btn primary" data-action="alarm-detail-close">${back?'Wróć':'Zamknij'}</button></div></section></div>`;
    this.shadowRoot.querySelector('[data-action="alarm-detail-close"]').focus();
  }
  _alarmSectionHtml(){
    return `<button type="button" class="settings-accordion settings-filter-accordion" data-action="settings-alarms-toggle" aria-expanded="${this._alarmsExpanded}" aria-controls="settings-alarms"><span>Alarmy i komunikaty</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button><div id="settings-alarms" class="settings-accordion-content" ${this._alarmsExpanded?'':'hidden'}><div class="settings-filters-body"><div data-alarm-current></div><div class="req042-tabs"><button class="btn" data-action="alarm-history-tab" data-tab="device">Historia centrali</button><button class="btn" data-action="alarm-history-tab" data-tab="ha">Historia HA</button></div><section data-history-tab="device"><strong>Historia centrali</strong><div data-alarm-history role="status"></div><button type="button" class="btn" data-action="refresh-message-history">Odśwież historię</button></section><section data-history-tab="ha"><strong>Historia Home Assistant</strong><p class="settings-muted">Zdarzenia zaobserwowane przez HA. Dostępność zależy od Recorder i jego retencji. Przerwa danych nie oznacza ustąpienia.</p><div class="req043-history-head"><span class="settings-muted" data-ha-options-summary></span><button type="button" class="btn" data-action="ha-options-toggle" aria-expanded="${this._historyOptionsOpen}" aria-controls="ha-history-options">⚙ Ustawienia historii</button></div><div id="ha-history-options" class="req043-history-options" ${this._historyOptionsOpen?'':'hidden'}><label>Okres</label><div class="history-controls" data-ha-alarm-ranges>${[1,7,30].map(d=>`<button type="button" class="btn ${this._haAlarmDays===d?'primary':''}" data-action="ha-alarm-range" data-days="${d}" aria-pressed="${this._haAlarmDays===d}">${d} ${d===1?'dzień':'dni'}</button>`).join('')}</div><label>Kategoria</label><div class="history-controls" data-ha-filter-controls>${[['all','Wszystko'],['error_code','Błędy'],['message_code','Komunikaty']].map(([v,l])=>`<button type="button" class="btn" data-action="ha-alarm-filter" data-filter="${v}">${l}</button>`).join('')}</div><label>Widok</label><div class="history-controls"><button class="btn" data-action="ha-alarm-view" data-view="group">Grupowany</button><button class="btn" data-action="ha-alarm-view" data-view="detail">Szczegółowy</button></div><div data-ha-gap-label>Przerwa grupowania</div><div class="history-controls" data-ha-gap-controls>${[5,10,30,60].map(g=>`<button class="btn" data-action="ha-alarm-gap" data-gap="${g}">${g} s</button>`).join('')}</div></div><div data-ha-alarm-history aria-live="polite"></div><button type="button" class="btn" data-action="ha-alarm-refresh">Odśwież historię HA</button></section></div></div>`;
  }
  _updateAlarmPanel(){
    const panel=this.shadowRoot.querySelector('#settings-alarms');if(!panel)return;
    const diag=this._diagnostics(), attr=diag?.attributes||{}, status=attr.reqnet_message_history_status;
    const live=this._alarmCodes();
    const currentHtml=live.map(x=>`<div class="settings-item"><span>${this._esc(x.title)}</span><strong class="${x.code>0?(x.key==='error_code'?'req043-error':'req043-message'):''}">${x.code>0?`<button type="button" class="alarm-link" data-action="alarm-detail" data-alarm-key="${x.key}">${this._esc(`${x.code} — ${x.label}`)}</button>`:this._esc(x.code===null?x.label:'Brak (0)')}</strong></div>`).join('');
    const currentEl=panel.querySelector('[data-alarm-current]');if(currentEl.innerHTML!==currentHtml)currentEl.innerHTML=currentHtml;
    const result=attr.reqnet_message_history, rows=Array.isArray(result?.rows)?result.rows.slice(0,15):[];
    const received=status==='received';
    const prefix=this._alarmReadError?'Nie udało się zlecić odczytu.':!diag||diag.state!=='Połączono'?'Brak aktualnego połączenia MQTT.':status==='pending'?'Oczekiwanie na odpowiedź centrali…':status==='timeout'?'Brak odpowiedzi na odczyt historii.':status==='invalid'?'Nieprawidłowa odpowiedź lub błąd odczytu.':received?'':'Historia jeszcze nieodczytana.';
    let body=prefix?`<p class="settings-muted settings-warn">${this._esc(prefix)}</p>`:'';
    if(result&&['complete','unspecified'].includes(result.kind)){
      body+=`<p class="settings-muted">${received&&diag?.state==='Połączono'?'Odczyt':'Ostatni zachowany odczyt'}: ${this._esc(this._formatTime(attr.reqnet_message_history_utc))}. Czas zdarzeń wg zegara centrali (rok 2-cyfrowy: 20xx).</p>`;
      if(result.kind==='unspecified')body+='<p class="settings-muted">Centrala nie zwróciła liczby ani wpisów. Nie potwierdzono pustego dziennika.</p>';
      else if(!rows.length)body+='<p class="settings-muted">Brak wpisów (Rows = 0).</p>';
      else body+=rows.map((row,i)=>`<div class="settings-item"><span>${this._esc(String(row?.device_time??'—').replace('T',' '))}</span><strong><button type="button" class="alarm-link" data-action="alarm-history-detail" data-row="${i}">${this._esc(row?.code??'—')} — ${this._esc(row?.label??'Nieznany kod')}</button></strong></div>`).join('');
    }
    const historyEl=panel.querySelector('[data-alarm-history]');if(historyEl.innerHTML!==body)historyEl.innerHTML=body;
    for(const tab of panel.querySelectorAll('[data-history-tab]'))tab.hidden=tab.dataset.historyTab!==this._alarmHistoryTab;
    for(const button of panel.querySelectorAll('[data-action="alarm-history-tab"]')){const active=button.dataset.tab===this._alarmHistoryTab;button.classList.toggle('primary',active);button.setAttribute('aria-pressed',String(active));}
    this._updateHaAlarmPanel(panel);
    panel.querySelector('[data-action="refresh-message-history"]').disabled=!this._reqSelection?.ready||!this._resolvedEntryId||diag?.state!=='Połączono'||status==='pending';
  }
  _haAlarmIdentity(){
    const s=this._reqSelection;return JSON.stringify([s?.entryId,s?.byKey?.error_code,s?.byKey?.message_code]);
  }
  _haAlarmTime(t){return Number.isFinite(t)?new Date(t).toLocaleString('pl-PL'):'—';}
  _haAlarmDuration(sec){
    if(!Number.isFinite(sec)||sec<0)return '—';
    sec=Math.floor(sec);
    return `${Math.floor(sec/3600)} godz. ${Math.floor(sec%3600/60)} min ${sec%60} s`;
  }
  _haAlarmTimes(e){
    const status={cleared:'Ustąpienie (kod 0)',changed:'Zmiana na inny kod',gap:'Przerwa danych — dalszy stan nieznany',open:'Aktywny na koniec odczytu',uncertain:'Dalszy stan nieustalony'}[e.status];
    let duration='Nieustalony';
    if(e.startKnown&&Number.isFinite(e.end)){
      const sec=Math.max(0,Math.floor((e.end-e.start)/1000));duration=this._haAlarmDuration(sec);
    }
    const rows=[[e.startKnown?'Wystąpienie (HA)':'Pierwsza obserwacja w zakresie',this._haAlarmTime(e.start)],['Zakończenie obserwacji',Number.isFinite(e.end)?this._haAlarmTime(e.end):Number.isFinite(e.gap)?`${this._haAlarmTime(e.gap)} (przerwa)`:'—'],['Czas trwania',duration],['Stan',status]];
    return rows.map(([l,v])=>`<div class="settings-item"><span>${this._esc(l)}</span><strong>${this._esc(v)}</strong></div>`).join('');
  }
  _groupDetails(group,link){
    const pages=Math.ceil(group.length/25);this._groupPage=Math.min(Math.max(0,this._groupPage),pages-1);
    const body=group.slice().reverse().slice(this._groupPage*25,this._groupPage*25+25).map(e=>`<div class="ha-alarm-child">${link(e)}${this._haAlarmTimes(e)}</div>`).join('');
    return `<div class="settings-muted">Okresy grupy · strona ${this._groupPage+1}/${pages}</div>${body}${pages>1?`<div class="history-controls"><button class="btn" data-action="ha-alarm-group-page" data-delta="-1" ${this._groupPage===0?'disabled':''}>Poprzednie</button><button class="btn" data-action="ha-alarm-group-page" data-delta="1" ${this._groupPage>=pages-1?'disabled':''}>Następne</button></div>`:''}`;
  }
  _updateHaAlarmPanel(panel){
    const out=panel.querySelector('[data-ha-alarm-history]');if(!out)return;
    const r=this._haAlarmResult;
    let html='<p class="settings-muted">Historia HA jeszcze nieodczytana.</p>';
    if(r?.loading)html='<p class="settings-muted">Pobieranie historii Recorder…</p>';
    else if(r){
      html=`<p class="settings-muted">Zakres: ${this._esc(this._haAlarmTime(r.start))} – ${this._esc(this._haAlarmTime(r.end))}. Czasy obserwacji w strefie przeglądarki.</p>`;
      for(const src of r.sources){
        const name=src.key==='error_code'?'Błędy':'Komunikaty';
        if(src.error)html+=`<p class="settings-muted settings-warn">${name}: historia niedostępna (brak encji, błąd lub limit odpowiedzi).</p>`;
        else if(!src.samples)html+=`<p class="settings-muted settings-warn">${name}: brak zapisanych stanów. Nie potwierdza to braku zdarzeń.</p>`;
        else if(src.first>r.start)html+=`<p class="settings-muted">${name}: pierwsze dostępne dane ${this._esc(this._haAlarmTime(src.first))}.</p>`;
      }
      if(!r.rows.length&&r.sources.some(x=>x.samples))html+='<p class="settings-muted">Brak dodatnich kodów w dostępnych danych.</p>';
      const filtered=r.rows.filter(e=>this._haAlarmFilter==='all'||e.key===this._haAlarmFilter);
      const groups=this._haAlarmGrouped?reqGroupAlarmEpisodes(filtered,this._haAlarmGap):filtered.map(e=>[e]);
      const count=groups.length,pages=Math.max(1,Math.ceil(count/25));this._haAlarmPage=Math.min(this._haAlarmPage,pages-1);
      if(count)html+=`<p class="settings-muted">Zaobserwowane okresy: ${filtered.length}${this._haAlarmGrouped?` · Grupy: ${count} (przerwy do ${this._haAlarmGap} s)`:''} · Strona ${this._haAlarmPage+1}/${pages}</p>`;
      else if(r.rows.length)html+='<p class="settings-muted">Brak wpisów w wybranej kategorii.</p>';
      const indices=new Map(r.rows.map((e,i)=>[e,i]));
      const link=e=>`<button type="button" class="alarm-link ${e.key==='error_code'?'req043-error':'req043-message'}" data-action="ha-alarm-detail" data-row="${indices.get(e)}">${this._esc(`${e.key==='error_code'?'Błąd':'Komunikat'} ${e.code} — ${(REQ_ALARM_DETAILS[e.code]||REQ_UNKNOWN_ALARM).label}`)}</button>`;
      html+=groups.slice(this._haAlarmPage*25,this._haAlarmPage*25+25).map(group=>{
        const first=group[0],last=group.at(-1);
        if(group.length===1)return `<div class="ha-alarm-event">${link(first)}${this._haAlarmGrouped?`<details><summary>${this._esc(this._haAlarmTime(first.start))} · ${first.status==='cleared'?'kod 0':first.status==='open'?'aktywny':'stan niepewny'}</summary>${this._haAlarmTimes(first)}</details>`:this._haAlarmTimes(first)}</div>`;
        const known=group.every(e=>e.startKnown&&Number.isFinite(e.end));
        const active=known?Math.floor(group.reduce((sum,e)=>sum+e.end-e.start,0)/1000):null;
        const span=first.startKnown&&Number.isFinite(last.end)?Math.floor((last.end-first.start)/1000):null;
        return `<div class="ha-alarm-event req040-group"><strong class="${first.key==='error_code'?'req043-error':'req043-message'}">${this._esc(`${first.key==='error_code'?'Błąd':'Komunikat'} ${first.code} — ${(REQ_ALARM_DETAILS[first.code]||REQ_UNKNOWN_ALARM).label}`)}</strong><p class="req042-group-summary">${this._esc(this._haAlarmTime(first.start))} – ${this._esc(this._haAlarmTime(last.end))} · ${group.length} okresów · ${span===null?'czas nieustalony':this._haAlarmDuration(span)+' rozpiętości'}</p><div class="req042-group-expanded" ${this._groupOpen===indices.get(first)?'':'hidden'}><div class="settings-item"><span>Okresy / krótkie przerwy</span><strong>${group.length} / ${group.length-1}</strong></div><div class="settings-item"><span>Pierwsza obserwacja</span><strong>${this._esc(this._haAlarmTime(first.start))}</strong></div><div class="settings-item"><span>Ostatnie zakończenie</span><strong>${this._esc(this._haAlarmTime(last.end))}</strong></div><div class="settings-item"><span>Rozpiętość / suma aktywności</span><strong>${this._haAlarmDuration(span)} / ${this._haAlarmDuration(active)}</strong></div><p class="settings-muted">Grupa obserwacji, nie ciągła awaria. Ostatni okres: ${last.status==='cleared'?'zaobserwowano 0':last.status==='open'?'aktywny na koniec odczytu':'stan niepewny lub zmieniony'}.</p></div><button class="btn" data-action="ha-alarm-group-toggle" data-group="${indices.get(first)}" aria-expanded="${this._groupOpen===indices.get(first)}">${this._groupOpen===indices.get(first)?'Zwiń':'Pokaż'} ${group.length} okresów</button>${this._groupOpen===indices.get(first)?this._groupDetails(group,link):''}</div>`;
      }).join('');
      if(pages>1)html+=`<div class="history-controls"><button type="button" class="btn" data-action="ha-alarm-page" data-delta="-1" ${this._haAlarmPage===0?'disabled':''}>Poprzednie</button><button type="button" class="btn" data-action="ha-alarm-page" data-delta="1" ${this._haAlarmPage+1>=pages?'disabled':''}>Następne</button></div>`;
    }
    if(out._req040Html!==html){out.innerHTML=html;out._req040Html=html;}
    for(const b of panel.querySelectorAll('[data-action="ha-alarm-filter"],[data-action="ha-alarm-view"],[data-action="ha-alarm-gap"]')){
      const active=b.dataset.filter===this._haAlarmFilter||b.dataset.view===(this._haAlarmGrouped?'group':'detail')||Number(b.dataset.gap)===this._haAlarmGap;
      b.classList.toggle('primary',active);b.setAttribute('aria-pressed',String(active));
    }
    panel.querySelector('[data-ha-gap-controls]').hidden=!this._haAlarmGrouped;panel.querySelector('[data-ha-gap-label]').hidden=!this._haAlarmGrouped;panel.querySelector('#ha-history-options').hidden=!this._historyOptionsOpen;
    const opt=panel.querySelector('[data-action="ha-options-toggle"]');opt.textContent=`⚙ Ustawienia historii ${this._historyOptionsOpen?'▴':'▾'}`;panel.querySelector('[data-ha-options-summary]').textContent=`${this._haAlarmDays} ${this._haAlarmDays===1?'dzień':'dni'} · ${{all:'Wszystko',error_code:'Błędy',message_code:'Komunikaty'}[this._haAlarmFilter]} · ${this._haAlarmGrouped?'Grupowany · '+this._haAlarmGap+' s':'Szczegółowy'}`;opt.setAttribute('aria-expanded',String(this._historyOptionsOpen));
    panel.querySelector('[data-action="ha-alarm-refresh"]').disabled=!!r?.loading||!this._reqSelection?.entryId;
    for(const b of panel.querySelectorAll('[data-action="ha-alarm-range"]')){const active=Number(b.dataset.days)===this._haAlarmDays;b.classList.toggle('primary',active);b.setAttribute('aria-pressed',String(active));}
  }
  async _requestHaAlarmHistory(){
    const req=++this._haAlarmRequest, identity=this._haAlarmIdentity(), hass=this._hass, selection=this._reqSelection;
    const end=Date.now(),start=end-this._haAlarmDays*86400000;
    this._haAlarmPage=0;this._groupOpen=null;this._groupPage=0;this._haAlarmResult={loading:true};this._updateAlarmPanel();
    const sources=await Promise.all(['error_code','message_code'].map(async key=>{
      try{
        const id=selection?.byKey?.[key],state=hass?.states?.[id];
        if(!selection?.entryId||!/^sensor\.[a-z0-9_]+$/.test(id||'')||state?.attributes?.reqnet_entry_id!==selection.entryId||state?.attributes?.reqnet_key!==key||typeof hass.callApi!=='function')throw new Error('Brak encji');
        const current=state.state;
        const path=`history/period/${encodeURIComponent(new Date(start).toISOString())}?filter_entity_id=${encodeURIComponent(id)}&end_time=${encodeURIComponent(new Date(end).toISOString())}&minimal_response&no_attributes`;
        let timer;const data=await Promise.race([hass.callApi('GET',path),new Promise((_,reject)=>{timer=setTimeout(()=>reject(new Error('timeout')),25000)})]).finally(()=>clearTimeout(timer));
        if(!Array.isArray(data)||data.length>1||data.length&&!Array.isArray(data[0])||data[0]?.some(x=>x?.entity_id&&x.entity_id!==id))throw new Error('Błąd historii');
        return {key,...reqAlarmEpisodes(data[0]||[],start,end,key,current)};
      }catch(e){return {key,error:true,episodes:[]};}
    }));
    if(req!==this._haAlarmRequest||identity!==this._haAlarmIdentity()||!this.isConnected)return;
    this._haAlarmResult={start,end,sources,rows:sources.flatMap(x=>x.episodes).sort((a,b)=>b.start-a.start)};
    this._updateAlarmPanel();
  }
  async _requestAlarmHistory(){
    if(!this._reqSelection?.ready||!this._resolvedEntryId||this._diagnostics()?.state!=='Połączono')return;
    this._alarmReadError='';
    try{await this._hass.callService('req_rekuperator','refresh_message_history',{entry_id:this._resolvedEntryId});}
    catch(e){this._alarmReadError='read';this._updateAlarmPanel();}
  }
  _settingsDiagnosticsHtml(){
    const diagnostic=this._diagnostics();
    if(!diagnostic)return '<p class="settings-warn">Oczekiwanie na dane diagnostyczne integracji.</p>';
    const attr=diagnostic.attributes||{};
    const api=attr.reqnet_api_info||{};
    const cell=(label,value)=>`<div class="settings-item"><span>${this._esc(label)}</span><strong>${this._esc(value ?? '—')}</strong></div>`;
    const signal=api.WIFISignalStrength;
    const signalText=signal!==null&&signal!==undefined&&signal!==''?`${signal} / 6`:'—';
    // Older diagnostic entities may lack the new normalized metadata attribute.
    // In that case show only the raw legacy HTTP code; never infer a model here.
    const rawDeviceType=api.DeviceType;
    const validDeviceType=typeof rawDeviceType==='number'
      ? Number.isSafeInteger(rawDeviceType)&&rawDeviceType>=0
      : typeof rawDeviceType==='string'&&/^\d{1,10}$/.test(rawDeviceType.trim());
    const deviceType=attr.reqnet_api_last_success&&!attr.reqnet_api_error&&validDeviceType
      ? String(rawDeviceType).trim():'Brak danych';
    const meta=attr.reqnet_device_metadata;
    const conflict=meta?.source==='conflict';
    const code=meta?(conflict?`MQTT: ${meta.mqtt_code} / HTTP: ${meta.http_code}`:(meta.code??'Brak danych')):deviceType;
    const model=conflict?'Niezgodne dane MQTT/HTTP':meta?.model??'Nieustalony';
    const source=conflict?'Niezgodność':meta?(meta.source??'Brak danych'):(deviceType==='Brak danych'?'Brak danych':'HTTP');
    const flow=v=>typeof v==='number'&&Number.isFinite(v)&&v>0?`${v} m³/h`:'—';
    const body=[
      cell('Model rekuperatora',model),
      cell('Połączenie MQTT',diagnostic.state==='Połączono'?'Połączono':'Brak odpowiedzi'),
      cell('Typ urządzenia (DeviceType)',code),
      cell('Źródło identyfikacji',source),
      cell('Typ wymiennika wg modelu',meta?.exchanger??'Nieustalony'),
      cell('Typ montażu',meta?.mount??'Nieustalony'),
      cell('Wydajność nominalna',flow(meta?.nominal_airflow)),
      cell('Maksymalna wydajność',flow(meta?.max_airflow)),
      cell('Ostatnia odpowiedź MQTT',this._formatTime(attr.reqnet_last_mqtt_response)),
      cell('Adres IP',attr.reqnet_api_host||api.WIFIIP||'—'),
      cell('Adres MAC',attr.reqnet_mac||'—'),
      cell('Firmware centrali',meta?meta.firmware:api.RecuperatorSoftwareVersion),
      cell('Wersja API modułu Wi-Fi',meta?meta.wifi_api:api.APIVersion),
      cell('Sygnał Wi-Fi',signalText),
    ];
    return `<div class="settings-grid">${body.join('')}</div>`;
  }
  _updateSettingsDiagnostics(){
    const el=this.shadowRoot.querySelector('[data-settings-diagnostics]');
    if(el){const per=this._diagnostics()?.attributes?.reqnet_peripherals;const extra=per?`<p class="settings-muted">Nagrzewnica / chłodnica kanałowa — surowe pola [45]/[47]: ${this._esc(per.heater_config_raw??'—')} / ${this._esc(per.cooler_config_raw??'—')}. Nie potwierdzają fizycznej obecności. Bez sterowania wyposażeniem.</p>`:'';const html=this._settingsDiagnosticsHtml()+extra;if(el.innerHTML!==html)el.innerHTML=html;}
  }
  _visibilitySettings(){
    const p=this._cardPrefs(),tab=this._cardSettingsTab;
    const tabs=`<div class="req043-card-tabs" aria-label="Ustawienia karty">${[['general','Ogólne'],['visibility','Widoczność przycisków sterujących'],['profile','Profil tego klienta'],['simulation','Test wizualizacji']].map(([v,l])=>`<button class="btn ${tab===v?'primary':''}" aria-pressed="${tab===v}" data-action="card-settings-tab" data-tab="${v}">${l}</button>`).join('')}</div>`;
    if(tab==='general')return `${tabs}<p>Wersja karty: <strong>0.4.1</strong></p>`;
    if(tab==='profile')return `${tabs}<h3>Profil tego klienta</h3><div class="req042-tabs">${[['auto','Automatyczny'],['pc','PC'],['android','Android']].map(([v,l])=>`<button class="btn ${this._profileOverride()===v?'primary':''}" data-action="profile-select" data-profile="${v}" aria-pressed="${this._profileOverride()===v}">${l}</button>`).join('')}</div><p class="settings-muted">Aktywny profil: ${this._profile()==='pc'?'PC':'Android'}. Wybór lokalny, niezależny od edycji widoczności.</p>`;
    if(tab==='simulation')return `${tabs}<p>Sprawdź wygląd bypassu i grzałki bez zmiany parametrów urządzenia.</p><button type="button" class="btn" data-action="simulation">${this._simulation.enabled?'Zakończ test wizualizacji':'Test wizualizacji'}</button>`;
    if(!p)return tabs+'<p class="settings-muted">Konfiguracja widoczności wymaga backendu 0.4.0.</p>';
    const cell=(profile,key)=>{const v=p[profile]?.[key]===true;return `<button class="btn ${v?'primary':''}" data-action="pref-toggle" data-profile="${profile}" data-key="${key}" data-revision="${p.revision}" data-current="${v}" aria-pressed="${v}" aria-label="${REQ_BUTTON_UI[key]} ${profile}" ${this._prefsBusy?'disabled':''}>${v?'Tak':'Nie'}</button>`;};
    return `${tabs}<h3>Widoczność przycisków sterujących</h3><p class="settings-muted">Ustawienia wspólne dla tej centrali. Bypass i temperatura komfortu: wyłączenie sterowania pozostawia odczyt. Nowe tryby wymagają zgodnego profilu urządzenia.</p><div class="req043-vis-grid"><strong>Przycisk</strong><strong>PC</strong><strong>Android</strong>${Object.entries(REQ_BUTTON_UI).map(([k,l])=>`<span>${l}</span>${cell('pc',k)}${cell('android',k)}`).join('')}</div><p class="settings-muted">Grzanie i chłodzenie: poza aktywnym sterowaniem.</p><p data-pref-notice class="settings-muted" role="status">${this._esc(this._prefsNotice)}</p>`;
  }
  _fireplacePreviewHtml(){
    return `<section class="req043-flow" data-fireplace-preview aria-live="polite"></section>`;
  }
  _updateFireplacePreview(){
    const el=this.shadowRoot.querySelector('[data-fireplace-preview]');if(!el)return;
    const a=this._diagnostics()?.attributes||{}, f=a.reqnet_mode_configuration||{}, meta=a.reqnet_device_metadata;
    const max=meta?.max_airflow;
    const efficiency=this._draft.mode==='fireplace'?Number(this._draft.factorforthefireplace):f.factorforthefireplace;
    const pressure=this._draft.mode==='fireplace'?Number(this._draft.factorforthehypertension):f.factorforthehypertension;
    if(!this._modeProfileReady()||meta?.source==='conflict'||typeof max!=='number'||!Number.isFinite(max)||max<=0||!Number.isInteger(efficiency)||efficiency<30||efficiency>100||!Number.isInteger(pressure)||pressure<10||pressure>50){el.textContent='Teoretyczne nastawy przepływów — brak potwierdzonych danych do obliczeń.';return;}
    const supply=max*efficiency/100, extract=supply*(1-pressure/100);
    const row=(label,value,percent,cls)=>`<div class="req043-flow-row"><span>${label}</span><strong>${Math.round(value)} m³/h</strong></div><div class="req043-flow-bar ${cls}" aria-hidden="true"><span style="width:${percent}%"></span></div>`;
    el.innerHTML=`<strong>Teoretyczne nastawy przepływów</strong>${row('Nawiew',supply,efficiency,'')}${row('Wywiew',extract,efficiency*(1-pressure/100),'extract')}<div class="req043-flow-row"><span>Różnica przepływów</span><strong>${Math.round(supply-extract)} m³/h</strong></div><p class="settings-muted">Maksymalna wydajność centrali: ${max} m³/h. Wartości z bieżącego formularza. To obliczenia, nie pomiar przepływu ani ciśnienia. Zapis dotyczy jednej edytowanej nastawy.</p>`;
  }
  _modeSettings(){
    const p=this._cardPrefs();if(!p)return '';
    const factors=this._diagnostics()?.attributes?.reqnet_mode_configuration;
    const keys={airing:'factorfortheventilation',cleaning:'factorforthecleaning',fireplace:'factorforthefireplace',holiday:'factorfortheholiday'};
    const summary=(key)=>Number.isInteger(factors?.[key])?`${factors[key]}%`:'—';
    return `<button type="button" class="settings-accordion" data-action="mode-settings-toggle" aria-expanded="${this._modeSettingsExpanded}"><span>Tryby pracy</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button><section class="req040-mode-list req040-hidden" ${this._modeSettingsExpanded?'':'hidden'}><p class="settings-muted">Każdy tryb ma jedno okno konfiguracji: czas domyślny zapisuje się lokalnie w HA, współczynniki osobno w centrali. Zapis współczynników wymaga włączonej centrali w trybie ręcznym lub inteligentnym, bez błędu i bez trybu współpracującego.</p><div class="req042-mode-grid">${Object.entries(REQ_MODE_UI).map(([k,v])=>`<div class="req042-mode-card"><h3>${v[0]}</h3><p class="settings-muted">${k==='holiday'?'Domyślnie':'Czas domyślny'}: <strong>${this._defaultDuration(k)} ${k==='holiday'?(this._defaultDuration(k)===1?'dzień':'dni'):v[5]}</strong>${k==='fireplace'?`<br>Wydajność: <strong>${summary(keys[k])}</strong><br>Nadciśnienie: <strong>${summary('factorforthehypertension')}</strong>`:`<br>Wydajność: <strong>${summary(keys[k])}</strong>`}</p><button class="btn" data-action="mode-edit" data-mode="${k}">Konfiguruj</button></div>`).join('')}</div></section>`;
  }
  _modeWriteHintText(){
    return 'Zapis możliwy po włączeniu centrali, w trybie ręcznym lub inteligentnym, przy świeżych danych, bez błędu i bez trybu współpracującego.';
  }
  _updateModeEditorControls(){
    const ready=this._modeFactorWriteReady(),hintText=this._modeWriteHintText();
    const save=this.shadowRoot.querySelector('[data-action="mode-save-all"]');
    if(save){save.disabled=!ready;save.title=ready?'':hintText;}
    const reset=this.shadowRoot.querySelector('[data-action="mode-reset"]');
    if(reset){reset.disabled=!ready;reset.title=ready?'':hintText;}
    const hint=this.shadowRoot.querySelector('[data-mode-write-hint]');
    if(hint)hint.hidden=ready;
  }
  _showModeEditor(mode){
    const p=this._cardPrefs(),factors=this._diagnostics()?.attributes?.reqnet_mode_configuration||{};
    if(!p||!Object.hasOwn(REQ_MODE_UI,mode))return;
    const [label,,min,max,step,unit]=REQ_MODE_UI[mode],defaults=REQ_MODE_DEFAULTS[mode];
    this._draft={mode,revision:p.revision,duration:String(this._defaultDuration(mode))};
    let body=`${this._touchNumber(mode==='holiday'?'Domyślny czas urlopu':'Domyślny czas','duration',this._draft.duration,min,max,step,unit)}<div class="filter-config-divider"></div>`;
    for(const key of Object.keys(defaults.factors)){
      const [factorLabel,lo,hi]=REQ_FACTOR_UI[key],current=factors[key];
      const fieldLabel=key==='factorforthehypertension'?factorLabel:'Wydajność';
      if(Number.isInteger(current)){
        this._draft[key]=String(current);this._draft[`expected_${key}`]=current;
        body+=`<section class="req043-mode-factor">${this._touchNumber(fieldLabel,key,current,lo,hi,5,'%')}</section>`;
      }else{
        this._draft[key]='';this._draft[`expected_${key}`]=null;
        body+=`<section class="req043-mode-factor"><h3>${fieldLabel}</h3><p class="settings-muted">Brak prawidłowego odczytu współczynnika. Zapis niedostępny.</p></section>`;
      }
    }
    if(mode==='fireplace')body+=this._fireplacePreviewHtml();
    const noticeColor=this._modeEditorNotice?(this._modeEditorNoticeError?' style="color:#ff9b9b"':' style="color:#9ecdb8"'):'';
    body+=`<div class="filter-config-divider"></div><div class="req041-reset-row"><button type="button" class="btn filter-reset-btn" data-action="mode-reset">Przywróć wartości początkowe</button><p class="req041-write-hint" data-mode-write-hint>${this._modeWriteHintText()}</p></div><p class="settings-muted" data-mode-editor-notice role="status"${noticeColor}>${this._esc(this._modeEditorNotice)}</p>`;
    this._show(`Ustawienia trybu — ${label}`,body,'Zapisz','mode-save-all');
    this._updateModeEditorControls();
    this._updateFireplacePreview();
  }
  _setModeEditorNotice(message,error=false){
    this._modeEditorNotice=String(message||'');
    this._modeEditorNoticeError=!!error;
    const el=this.shadowRoot.querySelector('[data-mode-editor-notice]');
    if(el){el.textContent=this._modeEditorNotice;el.style.color=error?'#ff9b9b':'#9ecdb8';}
  }
  async _saveModeEditorAll(){
    if(this._busy)return;
    const mode=this._draft.mode,p=this._cardPrefs(),defaults=REQ_MODE_DEFAULTS[mode];
    if(!p||!defaults||!Object.hasOwn(REQ_MODE_UI,mode))return;
    const [,,min,max,step]=REQ_MODE_UI[mode],duration=this._checkNumber('duration',min,max,step);
    if(duration===null)return;
    if(!this._modeFactorWriteReady()){
      this._setModeEditorNotice('Zapis niedostępny. '+this._modeWriteHintText(),true);
      this._updateModeEditorControls();return;
    }
    const entries=[];
    for(const key of Object.keys(defaults.factors)){
      const [,lo,hi]=REQ_FACTOR_UI[key],value=this._checkNumber(key,lo,hi,5),expected=this._draft[`expected_${key}`];
      if(value===null)return;
      if(!Number.isInteger(expected)){this._setModeEditorNotice('Brak aktualnej wartości bazowej współczynnika. Odśwież dane przed zapisem.',true);return;}
      entries.push({key,value,expected});
    }
    const durationChanged=p.durations?.[mode]!==duration;
    const changedFactors=entries.filter(item=>item.value!==item.expected);
    if(!durationChanged&&!changedFactors.length){
      this._setModeEditorNotice('Brak zmian do zapisania.');return;
    }
    const entryId=this._resolvedEntryId,revision=p.revision;
    this._busy=true;for(const b of this.shadowRoot.querySelectorAll('.dialog button'))b.disabled=true;
    try{
      if(durationChanged){
        this._setModeEditorNotice('Zapisywanie czasu domyślnego w Home Assistant…');
        await this._hass.callService('req_rekuperator','set_card_preference',{entry_id:entryId,profile:'durations',key:mode,value:duration,revision});
        const until=Date.now()+8000;let saved=null;
        while(this._resolvedEntryId===entryId&&Date.now()<until){
          const current=this._cardPrefs();
          if(current?.revision>revision&&current?.durations?.[mode]===duration){saved=current;break;}
          if(current?.revision>revision&&current?.durations?.[mode]!==duration)throw new Error('Konflikt ustawień czasu — odczytano inną wartość.');
          await new Promise(resolve=>setTimeout(resolve,150));
        }
        if(!saved)throw new Error('Brak potwierdzenia zapisu czasu w HA. Współczynniki nie zostały wysłane.');
        this._draft.revision=saved.revision;
      }
      for(const item of changedFactors){
        if(!this._modeFactorWriteReady())throw new Error('Warunki zapisu centrali przestały być spełnione. Dalsze współczynniki nie zostały wysłane.');
        const factorName=item.key==='factorforthehypertension'?'Nadciśnienie kominka':'Wydajność';
        this._setModeEditorNotice(`Zapisywanie: ${factorName} (${item.value}%)…`);
        await this._hass.callService('req_rekuperator','set_mode_factor',{entry_id:entryId,key:item.key,value:item.value,expected:item.expected});
        this._draft[`expected_${item.key}`]=item.value;this._draft[item.key]=String(item.value);
      }
      this._setModeEditorNotice(durationChanged&&changedFactors.length?'Zapisano czas w HA i współczynniki w centrali.':durationChanged?'Czas domyślny zapisany w Home Assistant.':'Współczynniki zapisane i potwierdzone przez centralę.');
      if(mode==='fireplace')this._updateFireplacePreview();
    }catch(e){this._setModeEditorNotice('Zapis przerwany: '+(e?.message||String(e))+' Nie ponawiaj automatycznie niepotwierdzonego polecenia; sprawdź odczyty centrali.',true);}
    finally{
      this._busy=false;
      for(const b of this.shadowRoot.querySelectorAll('.dialog button'))b.disabled=false;
      this._updateModeEditorControls();
      this._update();
    }
  }
  async _restoreModeDefaultsInEditor(){
    if(this._busy)return;
    const mode=this._draft.mode,defaults=REQ_MODE_DEFAULTS[mode];if(!defaults)return;
    if(!this._modeFactorWriteReady()){
      this._modeEditorNotice='Przywracanie niedostępne — sprawdź warunki zapisu centrali.';
      this._modeEditorNoticeError=true;
      this._showModeEditor(mode);return;
    }
    const entryId=this._resolvedEntryId,p=this._cardPrefs();
    this._busy=true;
    for(const b of this.shadowRoot.querySelectorAll('.dialog button'))b.disabled=true;
    try{
      await this._hass.callService('req_rekuperator','restore_mode_defaults',{entry_id:entryId,mode,revision:p?.revision});
      const until=Date.now()+12000;let confirmed=false;
      while(this._resolvedEntryId===entryId&&Date.now()<until){
        const current=this._cardPrefs(),f=this._diagnostics()?.attributes?.reqnet_mode_configuration||{};
        const durationOk=current?.durations?.[mode]===defaults.duration;
        const factorsOk=Object.entries(defaults.factors).every(([key,value])=>f[key]===value);
        if(durationOk&&factorsOk){confirmed=true;break;}
        await new Promise(resolve=>setTimeout(resolve,200));
      }
      if(!confirmed)throw new Error('Nie uzyskano pełnego potwierdzenia wartości początkowych. Sprawdź odczyty przed kolejną próbą.');
      this._modeEditorNotice='Wartości początkowe przywrócone i potwierdzone.';
      this._modeEditorNoticeError=false;
    }catch(e){
      this._modeEditorNotice='Przywracanie niepotwierdzone: '+(e?.message||String(e));
      this._modeEditorNoticeError=true;
    }finally{
      this._busy=false;
      this._showModeEditor(mode);
    }
  }
  async _savePreference(profile,key,value,revision){
    if(this._prefsBusy||!this._resolvedEntryId||!this._cardPrefs())return;
    const entryId=this._resolvedEntryId;this._prefsBusy=true;this._prefsNotice='Zapisywanie preferencji…';
    if(this._modal==='settings')this._updateModeSettings();
    try{
      await this._hass.callService('req_rekuperator','set_card_preference',{entry_id:entryId,profile,key,value,revision});
      // Do not invent a successful write: wait for diagnostic state readback.
      this._prefsNotice='Oczekiwanie na odczyt zapisanych ustawień…';
      const until=Date.now()+8000;
      while(this._resolvedEntryId===entryId&&Date.now()<until){
        const p=this._cardPrefs();if(p?.revision>revision&&p?.[profile]?.[key]===value){this._prefsNotice='Zapis potwierdzony przez HA.';break;}
        if(p?.revision>revision&&p?.[profile]?.[key]!==value){this._prefsNotice='Konflikt ustawień — odczytano inną wartość.';break;}
        await new Promise(resolve=>setTimeout(resolve,150));
      }
      if(this._prefsNotice.startsWith('Oczekiwanie'))this._prefsNotice='Brak potwierdzenia zapisu. Otwórz ustawienia ponownie.';
    }catch(e){this._prefsNotice='Nie zapisano: '+(e?.message||String(e));}
    finally{this._prefsBusy=false;if(this._resolvedEntryId===entryId&&this._modal==='settings')this._updateModeSettings();this._update();}
  }
  _updateModeSettings(){
    for(const [selector,render] of [['[data-mode-settings]',()=>this._modeSettings()],['[data-visibility-settings]',()=>this._visibilitySettings()]]){
      const el=this.shadowRoot.querySelector(selector);if(!el)continue;const html=render();if(el._req040Html!==html){const scroll=el.closest('.req042-scroll'),top=scroll?.scrollTop||0;const focused=this.shadowRoot.activeElement;const key=focused&&el.contains(focused)?focused.dataset.key:null, profile=focused?.dataset?.profile;el.innerHTML=html;el._req040Html=html;if(key){const next=[...el.querySelectorAll('[data-key]')].find(x=>x.dataset.key===key&&x.dataset.profile===profile);if(next&&!next.disabled)next.focus({preventScroll:true});}if(scroll)scroll.scrollTop=top;}

    }
  }
  _showSettings(){
    this._modal='settings';
    const tab=this._settingsTab==='karta'?'karta':'rekuperator';
    const label=this._simulation.enabled?'Zakończ test wizualizacji':'Test wizualizacji';
    const section=tab==='karta'
      ? `<section class="settings-section" id="settings-karta" role="tabpanel" aria-labelledby="settings-tab-karta"><div data-visibility-settings></div></section>`
      : `<section class="settings-section" id="settings-rekuperator" role="tabpanel" aria-labelledby="settings-tab-rekuperator"><button type="button" class="settings-accordion" data-action="settings-info-toggle" aria-expanded="${this._deviceInfoExpanded?'true':'false'}" aria-controls="settings-info"><span>Informacje o urządzeniu</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button><div id="settings-info" class="settings-accordion-content" ${this._deviceInfoExpanded?'':'hidden'}><div data-settings-diagnostics></div></div>${this._filterSectionHtml()}<div data-mode-settings></div>${this._alarmSectionHtml()}</section>`;
    this.shadowRoot.querySelector('#modal-root').innerHTML=`<div class="overlay"><section class="dialog settings-dialog req042-settings" role="dialog" aria-modal="true" aria-label="Ustawienia karty i rekuperatora"><header class="req042-dialog-head"><h2>Ustawienia</h2><button class="req042-x" type="button" data-action="dismiss-dialog" aria-label="Zamknij">×</button></header><div class="settings-tabs" role="tablist" aria-label="Ustawienia"><button type="button" class="settings-tab" id="settings-tab-rekuperator" role="tab" aria-selected="${tab==='rekuperator'}" aria-controls="settings-rekuperator" data-action="settings-tab" data-settings-tab="rekuperator">Rekuperator</button><button type="button" class="settings-tab" id="settings-tab-karta" role="tab" aria-selected="${tab==='karta'}" aria-controls="settings-karta" data-action="settings-tab" data-settings-tab="karta">Karta</button></div><div class="req042-scroll">${section}</div><div class="dialog-actions"><button type="button" class="btn primary" data-action="close">Zamknij</button></div></section></div>`;
    this._updateSettingsDiagnostics();
    this._updateFilterPanel();
    this._updateAlarmPanel();
    this._updateModeSettings();
    this.shadowRoot.querySelector('.req042-x')?.focus({preventScroll:true});
  }
  _showSimulation(){
    const button=(key,value,label)=>`<button type="button" data-action="sim-set" data-sim-key="${key}" data-sim-value="${value}" class="${String(this._simulation[key])===value?'selected':''}" aria-pressed="${String(this._simulation[key])===value}">${label}</button>`;
    this._show('Test wizualizacji',`<p class="simulation-note">TYLKO PODGLĄD — nie wysyła żadnych poleceń do rekuperatora. Odczyty pozostają prawdziwe.</p><div class="field"><label>Bypass (podgląd)</label><div class="simulation-choice">${button('bypass','false','Zamknięty')}${button('bypass','true','Otwarty')}</div></div><div class="field"><label>Grzałka (podgląd)</label><div class="simulation-choice">${button('heater','false','Wyłączona')}${button('heater','true','Włączona')}</div></div>`,'Zamknij podgląd','close');
  }
  _act(action,button){
    if(action==='alarm-history-tab'&&this._modal==='settings'&&this._alarmsExpanded){const tab=button?.dataset?.tab;if(['device','ha'].includes(tab)){this._alarmHistoryTab=tab;this._updateAlarmPanel();}return;}
    if(action==='ha-options-toggle'&&this._modal==='settings'&&this._alarmsExpanded){this._historyOptionsOpen=!this._historyOptionsOpen;this._updateAlarmPanel();return;}
    if(action==='dismiss-dialog'){this._dismissDialog();return;}
    if(['ha-alarm-range','ha-alarm-refresh','ha-alarm-page','ha-alarm-detail','ha-alarm-filter','ha-alarm-view','ha-alarm-gap','ha-alarm-group-toggle','ha-alarm-group-page'].includes(action)){
      if(this._modal!=='settings'||this._settingsTab!=='rekuperator'||!this._alarmsExpanded)return;
      if(action==='ha-alarm-range'){const days=Number(button?.dataset?.days);if([1,7,30].includes(days)){this._haAlarmDays=days;this._requestHaAlarmHistory();}}
      else if(action==='ha-alarm-refresh'){this._requestHaAlarmHistory();}
      else if(action==='ha-alarm-filter'){if(['all','error_code','message_code'].includes(button.dataset.filter)){this._haAlarmFilter=button.dataset.filter;this._haAlarmPage=0;this._groupOpen=null;this._groupPage=0;this._updateAlarmPanel();}}
      else if(action==='ha-alarm-view'){this._haAlarmGrouped=button.dataset.view==='group';this._haAlarmPage=0;this._groupOpen=null;this._groupPage=0;this._updateAlarmPanel();}
      else if(action==='ha-alarm-gap'){const g=Number(button.dataset.gap);if([5,10,30,60].includes(g)){this._haAlarmGap=g;this._haAlarmPage=0;this._groupOpen=null;this._groupPage=0;this._updateAlarmPanel();}}
      else if(action==='ha-alarm-group-toggle'){const g=Number(button.dataset.group);this._groupOpen=this._groupOpen===g?null:g;this._groupPage=0;this._updateAlarmPanel();}
      else if(action==='ha-alarm-group-page'){const d=Number(button.dataset.delta);if([-1,1].includes(d)){this._groupPage=Math.max(0,this._groupPage+d);this._updateAlarmPanel();}}
      else if(action==='ha-alarm-page'){const d=Number(button?.dataset?.delta);if([-1,1].includes(d)){this._haAlarmPage=Math.max(0,this._haAlarmPage+d);this._updateAlarmPanel();}}
      else{const i=Number(button?.dataset?.row),e=this._haAlarmResult?.rows?.[i];if(Number.isInteger(i)&&i>=0&&e)this._showAlarmDetails(e,true);}
      return;
    }
    if(action==='alarm-detail'){
      if(this._modal&&this._modal!=='settings')return;
      const item=this._alarmCodes().find(x=>x.key===button?.dataset?.alarmKey);
      if(item?.code>0&&!this._commOffline())this._showAlarmDetails(item);return;
    }
    if(action==='alarm-history-detail'){
      if(this._modal!=='settings'||!this._alarmsExpanded)return;
      const i=Number(button?.dataset?.row), rows=this._diagnostics()?.attributes?.reqnet_message_history?.rows;
      if(Number.isInteger(i)&&i>=0&&i<15&&Array.isArray(rows)&&rows[i])this._showAlarmDetails(rows[i],true);return;
    }
    if(action==='alarm-detail-close'){
      if(this._modal!=='alarm-detail')return;
      if(this._alarmReturnSettings)this._showSettings();else this._close();return;
    }
    if(action==='settings'){
      this._settingsTab='rekuperator';this._historyOptionsOpen=false;this._deviceInfoExpanded=false;this._alarmsExpanded=false;this._alarmReadError='';this._filtersExpanded=false;this._filterDraft=null;this._filterResetConfirm=false;this._filterNotice='';this._filterNoticeError=false;this._showSettings();return;
    }
    if(action==='settings-alarms-toggle'){
      if(this._modal!=='settings'||this._settingsTab!=='rekuperator')return;
      this._alarmsExpanded=!this._alarmsExpanded;this._showSettings();
      if(this._alarmsExpanded){this._requestAlarmHistory();this._requestHaAlarmHistory();}return;
    }
    if(action==='refresh-message-history'){
      if(this._modal==='settings'&&this._settingsTab==='rekuperator'&&this._alarmsExpanded)this._requestAlarmHistory();return;
    }
    if(action==='settings-filters-toggle'){
      if(this._settingsTab!=='rekuperator')return;
      this._filtersExpanded=!this._filtersExpanded;this._filterResetConfirm=false;this._showSettings();
      if(this._filtersExpanded)this._requestFilterRead();return;
    }
    if(['filter-step','filter-save','filter-cancel','filters','filters-cancel','filters-confirm'].includes(action)){
      if(this._modal!=='settings'||this._settingsTab!=='rekuperator'||!this._filtersExpanded)return;
      const state=this._filterWriteState();
      if(action==='filter-cancel'&&!this._busy){this._filterDraft=null;this._filterNotice='';this._filterResetConfirm=false;this._updateFilterPanel();return;}
      if(action==='filters-cancel'){this._filterResetConfirm=false;this._updateFilterPanel();return;}
      if(!state.ready)return;
      if(action==='filter-step'){
        const key=button?.dataset?.key,delta=Number(button?.dataset?.delta);
        if(!['cycle','warning'].includes(key)||![-1,1].includes(delta)||!this._filterDraft)return;
        const old=this._filterDraft[key],n=Number(old)+delta;
        if(old===''||!Number.isSafeInteger(n)||n<(key==='cycle'?1:0)||n>(key==='cycle'?365:364))return;
        this._filterDraft[key]=String(n);this._filterNotice='';this._updateFilterPanel();return;
      }
      if(action==='filter-save'){
        if(state.dirty&&state.valid&&!state.conflict)this._filterCommand('set_filter_config',{cycle_days:state.cycle,warning_days:state.warning,expected_cycle_days:this._filterDraft.baseCycle,expected_warning_days:this._filterDraft.baseWarning});return;
      }
      if(state.dirty||!this._valid('sensor.rekuperator_dni_do_wymiany_filtrow')||!Number.isFinite(Number(this._state('sensor.rekuperator_dni_do_wymiany_filtrow'))))return;
      if(action==='filters'){this._filterResetConfirm=true;this._updateFilterPanel();return;}
      if(action==='filters-confirm'&&this._filterResetConfirm)this._filterCommand('replace_filters',{});return;
    }
    if(action==='settings-tab'){
      const tab=button?.dataset?.settingsTab;
      if(tab!=='karta'&&tab!=='rekuperator')return;
      this._settingsTab=tab;this._showSettings();return;
    }
    if(action==='settings-info-toggle'){
      if(this._settingsTab!=='rekuperator')return;
      this._deviceInfoExpanded=!this._deviceInfoExpanded;
      this._showSettings();return;
    }
    if(action==='history'){this._showHistory(button?.dataset?.entity,6);return;}
    if(action==='history-range'){if(this._historyEntity){this._showHistory(this._historyEntity,Number(button?.dataset?.hours)||6);}return;}
    if(action==='simulation'){
      if(this._simulation.enabled){this._simulation={enabled:false,bypass:false,heater:false};this._close();this._update();}
      else{this._simulation={enabled:true,bypass:false,heater:false};this._update();this._showSimulation();}
      return;
    }
    if(action==='sim-set'){
      const key=button?.dataset?.simKey;
      if(!['bypass','heater'].includes(key))return;
      this._simulation[key]=button.dataset.simValue==='true';
      this._update();this._showSimulation();return;
    }
    if(action==='adjust'){
      const key=button?.dataset?.key;
      const wrap=[...this.shadowRoot.querySelectorAll('[data-control]')].find(w=>w.dataset.control===key);
      const range=wrap?.querySelector('input[type="range"]');
      if(!range)return;
      const increment=Number(button.dataset.delta)*Number(range.step);
      this._draft[key]=String(this._snap(Number(this._draft[key])+increment,Number(range.min),Number(range.max),Number(range.step)));
      this._syncControl(key);return;
    }
    if(action==='match-flow'){this._draft.extract=String(this._draft.supply);this._syncControl('extract');return;}
    if(action==='preset-time'){
      const n=Number(button?.dataset?.value);
      const wrap=[...this.shadowRoot.querySelectorAll('[data-control]')].find(w=>w.dataset.control==='minutes');
      const r=wrap?.querySelector('input[type="range"]');
      if(!r||!Number.isFinite(n))return;
      this._draft.minutes=String(this._snap(n,Number(r.min),Number(r.max),Number(r.step)));
      this._syncControl('minutes');return;
    }
    if(action==='mode-preset-time'){
      const n=Number(button?.dataset?.value),wrap=[...this.shadowRoot.querySelectorAll('[data-control]')].find(w=>w.dataset.control==='duration');
      const r=wrap?.querySelector('input[type="range"]');if(!r||!Number.isFinite(n))return;
      this._draft.duration=String(this._snap(n,Number(r.min),Number(r.max),Number(r.step)));this._syncControl('duration');return;
    }
    if(action==='choose-bypass'){
      const mode=button?.dataset?.value;
      if(!['0','1','2'].includes(mode))return;
      this._draft.bypass=mode;
      for(const b of this.shadowRoot.querySelectorAll('.choice-btn')){
        const active=b.dataset.value===mode;
        b.classList.toggle('selected',active);b.setAttribute('aria-pressed',String(active));
      }
      return;
    }
    if(action==='clear-error'){this._lastError=null;this._update();return;}if(action==='close'){if(this._modal==='mode-reset-confirm'&&!this._busy){this._showModeEditor(this._draft.mode);return;}if(['duration-save','factor-save','mode-save-all'].includes(this._modal)&&!this._busy){this._showSettings();return;}this._close();return;}if(action==='charts'){
      // Nawigacja w obrębie dashboardu; docelową ścieżkę określa chart_path.
      // Wykresy to subview tego samego dashboardu — aplikacja Android nie otwiera zewnętrznej przeglądarki.
      reqNavigateToSibling('wykresy', this._config.chart_path);
      return;
    }
    if(action==='mode-settings-toggle'&&this._modal==='settings'){this._modeSettingsExpanded=!this._modeSettingsExpanded;this._updateModeSettings();return;}
    if(action==='card-settings-tab'&&this._modal==='settings'){const t=button?.dataset?.tab;if(['general','visibility','profile','simulation'].includes(t)){this._cardSettingsTab=t;this._updateModeSettings();}return;}
    if(action==='profile-select'&&this._modal==='settings'){
      const p=button?.dataset?.profile;if(!['auto','pc','android'].includes(p))return;this._clientProfile=p;
      try{localStorage.setItem('req040-profile-'+this._resolvedEntryId,p);}catch(e){}
      this._update();return;
    }
    if(action==='pref-toggle'&&this._modal==='settings'){
      const p=this._cardPrefs(),profile=button?.dataset?.profile,key=button?.dataset?.key;
      if(p&&['pc','android'].includes(profile)&&Object.hasOwn(REQ_BUTTON_UI,key))this._savePreference(profile,key,button.dataset.current!=='true',Number(button.dataset.revision));return;
    }
    if(action==='mode-edit'&&this._modal==='settings'){
      const mode=button?.dataset?.mode;if(!Object.hasOwn(REQ_MODE_UI,mode))return;
      this._modeEditorNotice='';this._modeEditorNoticeError=false;this._showModeEditor(mode);return;
    }
    if(action==='mode-save-all'&&this._modal==='mode-save-all'){this._saveModeEditorAll();return;}
    if(action==='mode-reset'&&this._modal==='mode-save-all'){
      if(!this._modeFactorWriteReady()){this._setModeEditorNotice(this._modeWriteHintText(),true);this._updateModeEditorControls();return;}
      const mode=this._draft.mode,defaults=REQ_MODE_DEFAULTS[mode];if(!defaults)return;
      const summary=Object.entries(defaults.factors).map(([key,value])=>`<li>${this._esc(key==='factorforthehypertension'?'Nadciśnienie kominka':'Wydajność')}: ${value}%</li>`).join('');
      this._show('Przywrócić wartości początkowe?',`<p>Przywrócony zostanie domyślny czas (${defaults.duration} ${mode==='holiday'?'dni':'min'}) zapisany w HA oraz nastawy centrali:</p><ul>${summary}</ul><p>Każdy współczynnik zostanie wysłany osobno i musi być potwierdzony świeżym odczytem. Przy pierwszym braku potwierdzenia dalsze zapisy zostaną przerwane — bez automatycznego ponawiania.</p>`,'Przywróć','mode-reset-confirm');return;
    }
    if(action==='mode-reset-confirm'&&this._modal==='mode-reset-confirm'){this._restoreModeDefaultsInEditor();return;}
    if(action==='duration-edit'&&this._modal==='settings'){
      const m=button?.dataset?.mode,p=this._cardPrefs();if(!p||!Object.hasOwn(REQ_MODE_UI,m))return;
      const [label,,min,max,step,unit]=REQ_MODE_UI[m];this._draft={mode:m,revision:p.revision};
      this._show('Domyślny czas — '+label,this._touchNumber(label,'duration',this._defaultDuration(m),min,max,step,unit),'Zapisz w HA','duration-save');return;
    }
    if(action==='duration-save'&&this._modal==='duration-save'){
      const m=this._draft.mode;if(!Object.hasOwn(REQ_MODE_UI,m))return;const [,,min,max,step]=REQ_MODE_UI[m];const v=this._checkNumber('duration',min,max,step);if(v===null)return;
      const rev=this._draft.revision;this._showSettings();this._savePreference('durations',m,v,rev);return;
    }
    if(action==='factor-edit'&&this._modal==='settings'){
      const key=button?.dataset?.key, v=this._diagnostics()?.attributes?.reqnet_mode_configuration?.[key];
      if(!this._modeProfileReady()||!Object.hasOwn(REQ_FACTOR_UI,key)||!Number.isInteger(v))return;
      const [label,min,max]=REQ_FACTOR_UI[key];this._draft={factorKey:key,expected:v};
      this._show('Współczynnik — '+label,`<p>Aktualnie ${v}%. Zapis zmieni jeden współczynnik centrali. ${key==='factorforthehypertension'||key==='factorforthefireplace'?'Zmiana wpływa na bilans powietrza; tylko dla zweryfikowanej instalacji.':''}</p>${this._touchNumber(label,'factor',v,min,max,5,'%')}${['factorforthehypertension','factorforthefireplace'].includes(key)?this._fireplacePreviewHtml():''}`,'Wyślij nastawę','factor-save');this._updateFireplacePreview();return;
    }
    const commandActions=new Set(['cleaning','fireplace','new-mode-confirm','stop-mode','stop-mode-confirm','factor-save','mode-save-all','mode-reset','mode-reset-confirm','power','auto','holiday','manual','airing','comfort','bypass',
      'power-confirm','auto-confirm','holiday-confirm','manual-confirm','airing-confirm','comfort-confirm','bypass-confirm']);
    if(commandActions.has(action)&&this._commOffline()){
      this._error('Brak aktualnych danych MQTT — sterowanie nie jest dostępne.');return;
    }
    if(action==='power'){this._show(this._isOn()?'Wyłączyć rekuperator?' :'Włączyć rekuperator?','<p>Potwierdź zmianę zasilania urządzenia.</p>','Potwierdź','power-confirm');return;}
    if(action==='auto'){this._show('Tryb automatyczny','<p>Uruchomić tryb inteligentny rekuperatora?</p>','Uruchom','auto-confirm');return;}
    if(action==='factor-save'&&this._modal==='factor-save'){
      const key=this._draft.factorKey;if(!Object.hasOwn(REQ_FACTOR_UI,key))return;const [,min,max]=REQ_FACTOR_UI[key];const v=this._checkNumber('factor',min,max,5);if(v===null)return;
      this._call('req_rekuperator','set_mode_factor',{entry_id:this._resolvedEntryId,key,value:v,expected:this._draft.expected});return;
    }
    if(action==='stop-mode'){
      const m=button?.dataset?.mode;if(!Object.hasOwn(REQ_MODE_UI,m)||!this._modeProfileReady())return;
      this._draft={mode:m};this._show('Zakończ '+REQ_MODE_UI[m][0],'<p>Centrala samodzielnie wybierze dalszy tryb pracy. Nie wyłączamy zasilania.</p>','Zakończ','stop-mode-confirm');return;
    }
    if(action==='stop-mode-confirm'&&this._modal==='stop-mode-confirm'){
      this._call('req_rekuperator','stop_temporary_mode',{entry_id:this._resolvedEntryId,mode:this._draft.mode});return;
    }
    if(['cleaning','fireplace','holiday'].includes(action)&&this._modeProfileReady()){
      const [label,,min,max,step,unit]=REQ_MODE_UI[action];this._draft={mode:action};
      const presets=action==='holiday'?'':`<div class="presets">${[5,10,15,30,60].filter(v=>v>=min&&v<=max).map(v=>`<button type="button" class="btn preset-btn" data-action="mode-preset-time" data-value="${v}">${v} min</button>`).join('')}</div>`;
      this._show(label,`${action==='fireplace'?'<p>Funkcja zmienia bilans wentylacji. Uruchom tylko jeśli instalacja jest do tego przystosowana.</p>':''}${this._touchNumber('Czas pracy','duration',this._defaultDuration(action),min,max,step,unit)}${presets}`,'Uruchom','new-mode-confirm');return;
    }
    if(action==='new-mode-confirm'&&this._modal==='new-mode-confirm'){
      const m=this._draft.mode;if(!Object.hasOwn(REQ_MODE_UI,m))return;const [,,min,max,step]=REQ_MODE_UI[m];const v=this._checkNumber('duration',min,max,step);if(v===null)return;
      this._call('req_rekuperator','temporary_mode',{entry_id:this._resolvedEntryId,mode:m,duration:v});return;
    }
    if(action==='holiday'){this._show('Tryb urlopowy' ,'<p>Włączyć tryb urlopowy?</p>','Włącz','holiday-confirm');return;}
    if(action==='manual'){const supply=Number(this._value('number.rekuperator_zadany_nawiew_reczny',150));const extract=Number(this._value('number.rekuperator_zadany_wyciag_reczny',150));this._draft={supply:String(Number.isFinite(supply)?supply:150),extract:String(Number.isFinite(extract)?extract:150)};this._show('Tryb ręczny',`<p>Nastawy zostaną wysłane dopiero po zatwierdzeniu. Nawiew i wywiew ustawiasz suwakiem lub przyciskami. Żadna zmiana nie zostanie wysłana, dopóki nie klikniesz „Wyślij nastawy”.</p>${this._touchNumber('Nawiew','supply',this._draft.supply,80,370,10,'m³/h')}${this._touchNumber('Wywiew','extract',this._draft.extract,80,370,10,'m³/h')}<button type="button" class="btn match-btn" data-action="match-flow">↔ Ustaw taką samą wydajność nawiewu i wywiewu</button>`,'Wyślij nastawy','manual-confirm');return;}
    if(action==='airing'){const n=this._cardPrefs()?this._defaultDuration('airing'):Number(this._config.airing_default_minutes??15);this._draft={minutes:String(Number.isFinite(n)?n:15)};const min=5,max=95,step=this._cardPrefs()?5:1;this._draft.airMin=min;this._draft.airMax=max;this._draft.airStep=step;this._show('Przewietrzanie',`${this._touchNumber('Czas przewietrzania','minutes',this._draft.minutes,min,max,step,'min')}<div class="presets">${[5,10,15,30,60].filter(v=>v>=min&&v<=max&&Math.abs((v-min)/step-Math.round((v-min)/step))<1e-6).map(v=>`<button type="button" class="btn preset-btn" data-action="preset-time" data-value="${v}">${v} min</button>`).join('')}</div>`,'Uruchom','airing-confirm');return;}
    if(action==='comfort'){const entity=this._hass.states['number.rekuperator_ustaw_temp_komfortu'];const n=Number(this._value('number.rekuperator_ustaw_temp_komfortu',22));this._draft={comfort:String(Number.isFinite(n)?n:22)};this._show('Temperatura komfortu',this._touchNumber('Temperatura komfortu','comfort',this._draft.comfort,Number(entity?.attributes?.min??10),Number(entity?.attributes?.max??35),Number(entity?.attributes?.step??1),'°C'),'Ustaw','comfort-confirm');return;}
    if(action==='bypass'){this._draft={bypass:'2'};this._show('Sterowanie bypassem','<p>Wybierz sposób pracy przepustnicy. Polecenie wyśle się dopiero po zatwierdzeniu.</p><div class="choice-grid"><button type="button" class="choice-btn selected" data-action="choose-bypass" data-value="2" aria-pressed="true">Automatyczny</button><button type="button" class="choice-btn" data-action="choose-bypass" data-value="1" aria-pressed="false">Otwarty ręcznie</button><button type="button" class="choice-btn" data-action="choose-bypass" data-value="0" aria-pressed="false">Zamknięty ręcznie</button></div>','Wyślij','bypass-confirm');return;}
    if(action==='power-confirm'){this._call('switch',this._isOn()?'turn_off':'turn_on',{entity_id:'switch.rekuperator_zasilanie'});return;}
    if(action==='auto-confirm'){this._call('button','press',{entity_id:'button.rekuperator_aktywuj_tryb_inteligentny'});return;}
    if(action==='holiday-confirm'){this._call('button','press',{entity_id:'button.rekuperator_aktywuj_urlop'});return;}
    if(action==='manual-confirm'){const a=this._checkNumber('supply',80,370,10),b=this._checkNumber('extract',80,370,10);if(a===null||b===null)return;this._call('req_rekuperator','manual_airflow',{entry_id:this._resolvedEntryId,supply:a,extract:b});return;}
    if(action==='airing-confirm'){const n=this._checkNumber('minutes',this._draft.airMin,this._draft.airMax,this._draft.airStep);if(n===null)return;this._call('req_rekuperator','airing',{entry_id:this._resolvedEntryId,minutes:n});return;}
    if(action==='comfort-confirm'){const ent=this._hass.states['number.rekuperator_ustaw_temp_komfortu'];const n=this._checkNumber('comfort',Number(ent?.attributes?.min??10),Number(ent?.attributes?.max??35),Number(ent?.attributes?.step??1));if(n===null)return;this._call('number','set_value',{entity_id:'number.rekuperator_ustaw_temp_komfortu',value:n});return;}
    if(action==='bypass-confirm'){const mode=Number(this._draft.bypass);if(![0,1,2].includes(mode))return;this._call('req_rekuperator','bypass',{entry_id:this._resolvedEntryId,mode});return;}
  }
}
if(!customElements.get('req-rekuperator-card'))customElements.define('req-rekuperator-card',RekuperatorCard);
window.customCards=window.customCards||[];window.customCards.push({type:'req-rekuperator-card',name:'Rekuperator reQ — sterowanie',description:'Responsywny panel rekuperatora z animowanym wymiennikiem'});

})();

(()=>{
/*
 * Rekuperator reQ 0.4.1 — wykresy Canvas (zintegrowane)
 * Chart rendering is self-contained and does not use external charting libraries.
 * History source: Home Assistant Recorder REST API.
 * Live refresh of today's range; preserve zoom/pan while refreshing.
 * Responsive chart height, compact single-line mobile metrics and dismissible tooltip.
 * Exact Recorder state-transition overlays (no inferred/backdated bypass operation).
 */

const VERSION = '0.4.1';
const RANGE_OPTIONS = ['1 dzień', '3 dni', '7 dni', '14 dni', '30 dni', '90 dni', '180 dni', '365 dni', 'Od–do'];
const RANGE_DAYS = { '1 dzień': 1, '3 dni': 3, '7 dni': 7, '14 dni': 14, '30 dni': 30, '90 dni': 90, '180 dni': 180, '365 dni': 365 };
const REQ_HOUR = 3600000;
const REQ_DAY = 24 * REQ_HOUR;
const REQ_MAX_CHART_DAYS = 366;

const DEFAULT_CHARTS = [
  {
    id: 'temperatures',
    title: 'Temperatury i sprawność odzysku',
    leftAxis: { label: 'Temperatura', unit: '°C', min: null, max: null },
    rightAxis: { label: 'Sprawność', unit: '%', min: 0, max: 100 },
    series: [
      { entity: 'sensor.rekuperator_stan_bypassu', name: 'Bypass (otwarty)', color: '#00d2d3', type: 'area', axis: 'none', transform: 'includes-open', aggregation: 'max', opacity: 0.20, unit: '' },
      { entity: 'binary_sensor.rekuperator_grzalka_wstepna', name: 'Grzałka', color: '#ff6b6b', type: 'area', axis: 'none', transform: 'is-on', aggregation: 'max', opacity: 0.27, unit: '' },
      { entity: 'switch.rekuperator_zasilanie', name: 'Rek. wyłączony', color: '#a0a0a0', type: 'area', axis: 'none', transform: 'is-off', aggregation: 'max', opacity: 0.18, unit: '' },
      { entity: 'sensor.rekuperator_temperatura_czerpnia', name: 'Czerpnia', color: '#00a8ff', axis: 'left', unit: '°C', aggregation: 'avg' },
      { entity: 'sensor.rekuperator_temperatura_nawiew', name: 'Nawiew', color: '#e1b12c', axis: 'left', unit: '°C', aggregation: 'avg' },
      { entity: 'sensor.rekuperator_temperatura_wywiew', name: 'Wywiew', color: '#e84118', axis: 'left', unit: '°C', aggregation: 'avg' },
      { entity: 'sensor.rekuperator_temperatura_wyrzutnia', name: 'Wyrzutnia', color: '#4cd137', axis: 'left', unit: '°C', aggregation: 'avg' },
      { entity: 'sensor.rekuperator_sprawnosc', name: 'Sprawność', color: '#9c88ff', axis: 'right', unit: '%', aggregation: 'avg', min: 0, max: 100, connectGaps: true }
    ]
  },
  {
    id: 'air-quality',
    title: 'Jakość powietrza — CO₂ i wilgotność',
    leftAxis: { label: 'CO₂', unit: 'ppm', min: null, max: null },
    rightAxis: { label: 'Wilgotność', unit: '%', min: 0, max: 100 },
    series: [
      { entity: 'sensor.rekuperator_stan_bypassu', name: 'Bypass (otwarty)', color: '#00d2d3', type: 'area', axis: 'none', transform: 'includes-open', aggregation: 'max', opacity: 0.20, unit: '' },
      { entity: 'binary_sensor.rekuperator_grzalka_wstepna', name: 'Grzałka', color: '#ff6b6b', type: 'area', axis: 'none', transform: 'is-on', aggregation: 'max', opacity: 0.27, unit: '' },
      { entity: 'switch.rekuperator_zasilanie', name: 'Rek. wyłączony', color: '#a0a0a0', type: 'area', axis: 'none', transform: 'is-off', aggregation: 'max', opacity: 0.18, unit: '' },
      { entity: 'sensor.rekuperator_co2', name: 'Stężenie CO₂', color: '#e84118', axis: 'left', unit: 'ppm', aggregation: 'avg', min: 250 },
      { entity: 'sensor.rekuperator_wilgotnosc', name: 'Wilgotność', color: '#00a8ff', axis: 'right', unit: '%', aggregation: 'avg', min: 1, max: 100 }
    ]
  },
  {
    id: 'airflow-power',
    title: 'Wydajność wentylacji i pobór mocy',
    leftAxis: { label: 'Przepływ', unit: 'm³/h', min: 0, max: null },
    rightAxis: { label: 'Moc wentylatorów', unit: 'W', min: 0, max: null },
    series: [
      { entity: 'sensor.rekuperator_stan_bypassu', name: 'Bypass (otwarty)', color: '#00d2d3', type: 'area', axis: 'none', transform: 'includes-open', aggregation: 'max', opacity: 0.20, unit: '' },
      { entity: 'binary_sensor.rekuperator_grzalka_wstepna', name: 'Grzałka', color: '#ff6b6b', type: 'area', axis: 'none', transform: 'is-on', aggregation: 'max', opacity: 0.27, unit: '' },
      { entity: 'switch.rekuperator_zasilanie', name: 'Rek. wyłączony', color: '#a0a0a0', type: 'area', axis: 'none', transform: 'is-off', aggregation: 'max', opacity: 0.18, unit: '' },
      { entity: 'sensor.rekuperator_predkosc_nawiewu', name: 'Nawiew', color: '#fbc531', axis: 'left', unit: 'm³/h', aggregation: 'avg', min: 0 },
      { entity: 'sensor.rekuperator_predkosc_wywiewu', name: 'Wywiew', color: '#4cd137', axis: 'left', unit: 'm³/h', aggregation: 'avg', min: 0 },
      { entity: 'sensor.rekuperator_sumaryczny_pobor_mocy', name: 'Moc wentylatorów', color: '#9c88ff', axis: 'right', unit: 'W', aggregation: 'avg', min: 0 }
    ]
  }
];

class RekuperatorCharts extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._hass = null;
    this._config = null;
    this._chartIndex = 0;
    this._range = '1 dzień';
    this._offset = 0;
    this._viewport = null;
    this._plot = null;
    this._chartData = new Map();
    this._smoothedCache = new WeakMap();
    this._loading = false;
    this._requestId = 0;
    this._visible = new Set();
    this._pointers = new Map();
    this._gesture = null;
    this._resizeObserver = null;
    this._pollTimer = null;
    this._intersectionObserver = null;
    this._elementInView = true;
    this._visibilityHandler = () => this._pollTick();
    this._outsidePointerHandler = event => {
      // A tap outside the plot closes an open mobile tooltip; never steal plot gestures.
      const plot = this.shadowRoot.querySelector('canvas');
      if (plot && !event.composedPath().includes(plot) && this._tooltipAnchor) this._hideTooltip();
    };
    this._resizeHandler = () => this._scheduleLayout();
    this._layoutFrame = null;
    this._lastAttemptAt = 0;
    this._tooltipAnchor = null;
    this._rendered = false;
    this._fullScreen = false;
  }

  setConfig(config) {
    if (!config) throw new Error('Wymagana konfiguracja integracji REQNET.');
    this._exitFullScreen(false);
    const chartDefinitions = Array.isArray(config.charts) && config.charts.length ? config.charts : DEFAULT_CHARTS;
    this._sourceCharts = chartDefinitions.map((chart, i) => this._normalizeChart(chart, i));
    this._requestId++;
    this._chartData.clear();
    this._currentData = null;
    this._visible.clear();
    this._config = { ...config, charts: this._sourceCharts };
    this._chartIndex = 0;
    this._range = RANGE_OPTIONS.includes(config.default_range) ? config.default_range : '1 dzień';
    this._customRange = null;
    this._cursorTime = null;
    this._offset = 0;
    this._viewport = null;
    this._reqSignature = null;
    this._renderShell();
    if (this._hass) this.hass = this._hass;
  }

  set hass(value) {
    const first = !this._hass;
    this._hass = value;
    if (!this._config) return;
    const selection = ReqAdapter.select(value, this._config.entry_id);
    const signature = JSON.stringify([selection.entryId, selection.aliases]);
    if (signature !== this._reqSignature) {
      this._reqSignature = signature;
      this._reqSelection = selection;
      this._visible.clear();this._chartData.clear();this._currentData = null;
      this._requestId++;
      this._config.charts = this._sourceCharts.map(chart => ({...chart,series:chart.series.filter(series=>!series.optional||!!ReqAdapter.resolve(series.entity,selection)).map(series =>
        ({...series, entity: ReqAdapter.resolve(series.entity, selection) || 'sensor.reqnet_missing'}))}));
      this._loadChart();
    } else if (first && selection.ready) this._loadChart();
    else this._updateMetrics();
    this._draw();
  }

  get hass() { return this._hass; }

  connectedCallback() {
    if (this._config && !this._rendered) this._renderShell();
    if (this._hass && this._config) this._loadChart();
    this._resizeObserver = typeof ResizeObserver !== 'undefined'
      ? new ResizeObserver(entries => {
          if (entries.some(entry => entry.target.classList.contains('canvas-wrap'))) this._draw();
          this._scheduleLayout();
        }) : null;
    if (this._resizeObserver) {
      for (const selector of ['.canvas-wrap', '.metrics', '.toolbar', '.legend']) {
        const element = this.shadowRoot.querySelector(selector);
        if (element) this._resizeObserver.observe(element);
      }
    }
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', this._visibilityHandler);
      document.addEventListener('pointerdown', this._outsidePointerHandler, { passive: true });
    }
    window.addEventListener('resize', this._resizeHandler);
    window.visualViewport?.addEventListener('resize', this._resizeHandler);
    if (typeof IntersectionObserver !== 'undefined') {
      this._intersectionObserver = new IntersectionObserver(entries => {
        const visible = entries.some(entry => entry.isIntersecting);
        const wasVisible = this._elementInView;
        this._elementInView = visible;
        if (visible && !wasVisible) this._pollTick();
      }, { threshold: 0.01 });
      this._intersectionObserver.observe(this);
    }
    // Lightweight check each minute; REST is called only for live ranges that are due.
    if (this._pollTimer) window.clearInterval(this._pollTimer);
    this._pollTimer = window.setInterval(() => this._pollTick(), 60 * 1000);
    this._scheduleLayout();
  }

  disconnectedCallback() {
    this._exitFullScreen(false);
    this._resizeObserver?.disconnect();
    this._intersectionObserver?.disconnect();
    if (this._pollTimer) window.clearInterval(this._pollTimer);
    this._pollTimer = null;
    if (typeof document !== 'undefined') {
      document.removeEventListener('visibilitychange', this._visibilityHandler);
      document.removeEventListener('pointerdown', this._outsidePointerHandler);
    }
    window.removeEventListener('resize', this._resizeHandler);
    window.visualViewport?.removeEventListener('resize', this._resizeHandler);
    if (this._layoutFrame != null) window.cancelAnimationFrame?.(this._layoutFrame);
    this._layoutFrame = null;
    this._requestId++;
  }

  _pollTick() {
    if (!this.isConnected || !this._config || !this._hass || this._loading) return;
    if (typeof document !== 'undefined' && document.hidden) return;
    if (!this._elementInView) return;
    const now = Date.now();
    const bounds = this._rangeBounds();
    // Do not poll completed historical periods; range changes are loaded on demand.
    if (now < bounds.start.getTime() || now >= bounds.end.getTime()) return;
    const interval = this._range === '1 dzień' ? 60 * 1000 :
      bounds.end - bounds.start > 7 * REQ_DAY ? 30 * 60000 : 5 * 60000;
    const samePeriod = this._currentData
      && this._currentData.chartId === this._activeChart()?.id
      && this._currentData.bounds.start.getTime() === bounds.start.getTime()
      && this._currentData.bounds.end.getTime() === bounds.end.getTime();
    if (!samePeriod || now - Math.max(this._currentData.cachedAt, this._lastAttemptAt) >= interval) {
      this._loadChart(true);
    }
  }

  _scheduleLayout() {
    if (!this.isConnected || this._layoutFrame != null) return;
    this._layoutFrame = window.requestAnimationFrame(() => {
      this._layoutFrame = null;
      this._fitChartHeight();
    });
  }

  _fitChartHeight() {
    const wrap = this.shadowRoot.querySelector('.canvas-wrap');
    const legend = this.shadowRoot.querySelector('.legend');
    if (!wrap) return;
    const top = wrap.getBoundingClientRect().top;
    if (!Number.isFinite(top) || top < 0) return;
    const viewportHeight = window.visualViewport?.height || window.innerHeight;
    if (!Number.isFinite(viewportHeight) || viewportHeight <= 0) return;
    const legendHeight = legend?.getBoundingClientRect().height || 0;
    // Legend, card padding, safe viewport bottom. Never let the plot be too small.
    const available = viewportHeight - top - legendHeight - 46;
    const target = Math.max(this._fullScreen ? 220 : 300, Math.min(1600, Math.floor(available + (this._fullScreen ? 26 : 0))));
    if (Math.abs(wrap.getBoundingClientRect().height - target) > 1) {
      wrap.style.height = `${target}px`;
    }
  }

  getCardSize() { return 8; }

  _normalizeChart(chart, index) {
    if (!chart || !Array.isArray(chart.series) || !chart.series.length) {
      throw new Error(`Rekuperator Charts: wykres ${index + 1} nie ma serii.`);
    }
    return {
      id: String(chart.id || `chart-${index + 1}`),
      title: String(chart.title || `Wykres ${index + 1}`),
      leftAxis: { label: 'Wartość', unit: '', min: null, max: null, ...(chart.leftAxis || {}) },
      rightAxis: chart.rightAxis ? { label: 'Wartość', unit: '', min: null, max: null, ...chart.rightAxis } : null,
      series: chart.series.map(series => ({
        entity: String(series.entity || ''),
        name: String(series.entity) === 'sensor.rekuperator_stan_bypassu' ? 'Bypass' : String(series.name || series.entity || 'Seria'),
        color: String(series.color || '#8ab4f8'),
        type: series.type === 'area' ? 'area' : 'line',
        axis: series.axis || 'left',
        unit: String(series.unit || ''),
        transform: series.transform || null,
        aggregation: series.aggregation === 'max' ? 'max' : 'avg',
        opacity: Number.isFinite(Number(series.opacity)) ? Number(series.opacity) : 0.18,
        min: series.min == null ? null : Number(series.min),
        max: series.max == null ? null : Number(series.max),
        connectGaps: Boolean(series.connectGaps),
        optional: series.optional===true
      }))
    };
  }

  _renderShell() {
    
    this.shadowRoot.innerHTML = `
      <style>
        :host{display:block;color:var(--primary-text-color,#eaf0f5);font-family:var(--paper-font-body1_-_font-family,Roboto,"Arial",sans-serif);--rc-bg:var(--ha-card-background,var(--card-background-color,#17232d));--rc-panel:rgba(255,255,255,.045);--rc-line:rgba(180,205,220,.13);--rc-muted:var(--secondary-text-color,#a9bac6);}
        *{box-sizing:border-box}.card{display:block;background:var(--rc-bg);border:1px solid var(--rc-line);border-radius:18px;padding:clamp(12px,2.2vw,22px);box-shadow:0 8px 28px rgba(0,0,0,.16);overflow:hidden}
        .heading,.chart-title{display:none}.eyebrow,.main-title,.version{display:none}
        .chart-top{display:flex;align-items:center;justify-content:flex-start;gap:7px;margin:12px 0 14px;min-width:0}.tabs{display:flex;flex:1 1 auto;gap:7px;margin:0;overflow-x:auto;scrollbar-width:thin;padding-bottom:2px;min-width:0}.back-control{flex:0 0 auto;display:inline-flex;align-items:center;justify-content:center;width:38px;height:36px;border:1px solid var(--rc-line);background:var(--rc-panel);color:var(--primary-text-color,#eaf0f5);border-radius:10px;font:inherit;font-size:12px;font-weight:650;font-size:19px;padding:0;min-height:36px;cursor:pointer;white-space:nowrap}.back-control:focus-visible{outline:2px solid var(--primary-color,#00a8ff);outline-offset:2px}.tab,.control,.range{border:1px solid var(--rc-line);background:var(--rc-panel);color:var(--primary-text-color,#eaf0f5);border-radius:10px;font:inherit;cursor:pointer;min-height:36px;white-space:nowrap}.tab{padding:8px 13px;font-size:12px;font-weight:650}.tab[aria-pressed=true],.range[aria-pressed=true]{background:rgba(62,146,205,.2);border-color:rgba(72,166,231,.55);color:var(--primary-text-color,#fff)}
        .metrics{display:grid;grid-template-columns:repeat(auto-fit,minmax(172px,1fr));gap:6px;margin:2px 0 8px}.metric{display:flex;align-items:center;justify-content:space-between;gap:8px;min-width:0;padding:7px 9px;border:1px solid var(--rc-line);border-radius:9px;background:var(--rc-panel)}.metric-label{font-size:14px;color:var(--rc-muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.metric-value{font-size:clamp(15px,1.8vw,18px);font-weight:700;white-space:nowrap;font-variant-numeric:tabular-nums}.metric-value small{font-size:1em;color:var(--rc-muted);font-weight:500;margin-left:2px}
        .toolbar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:9px;margin:10px 0}.ranges,.nav-controls,.zoom-controls{display:flex;gap:6px;align-items:center}.range,.control{padding:7px 10px;font-size:11px;font-weight:650;min-height:34px}.control:disabled{opacity:.35;cursor:default}.control.primary{background:rgba(50,140,200,.18);border-color:rgba(72,166,231,.45)}.range{padding:7px 9px}.ranges{flex-wrap:wrap;min-width:0;max-width:100%}.history-source{font-size:11px;color:var(--rc-muted);line-height:1.4;margin:3px 2px 8px}.history-source[hidden]{display:none}
        .date-range{display:flex;gap:6px;align-items:center;flex-wrap:wrap}.date-range[hidden]{display:none}.date-range label{font-size:10px;color:var(--rc-muted);display:flex;gap:4px;align-items:center}.date-range input{background:var(--rc-panel);color:var(--primary-text-color);border:1px solid var(--rc-line);border-radius:8px;padding:6px;min-height:32px}.period-box{display:flex;flex:1;min-width:205px;flex-direction:column;align-items:center;gap:3px}.period{font-size:clamp(13px,1.45vw,16px);font-weight:700;color:var(--primary-text-color,#eaf0f5);font-variant-numeric:tabular-nums;text-align:center}.freshness{font-size:10px;color:var(--rc-muted);min-height:12px;white-space:nowrap}.freshness:empty{visibility:hidden}.status{font-size:12px;color:var(--rc-muted);padding:9px 2px;min-height:30px}.status.error{color:#ff9b9b}.retry{margin:0 0 8px 2px}.status[hidden],.retry[hidden]{display:none}.legend{display:flex;flex-wrap:wrap;gap:8px 14px;margin:10px 2px 0}.legend-item{display:inline-flex;align-items:center;gap:6px;border:0;padding:2px 0;background:none;color:var(--primary-text-color,#eaf0f5);font-size:11px;cursor:pointer;opacity:1}.legend-item[aria-pressed=false]{opacity:.38}.swatch{width:17px;height:3px;border-radius:5px;display:inline-block}.swatch.area{height:9px;border-radius:3px;opacity:.8}
        .canvas-wrap{position:relative;width:100%;height:420px;min-height:300px;border:1px solid var(--rc-line);border-radius:13px;background:linear-gradient(180deg,rgba(255,255,255,.018),rgba(0,0,0,.035));overflow:hidden}.plot{display:block;width:100%;height:100%;touch-action:none;cursor:crosshair;outline:none}.tooltip{position:absolute;z-index:3;pointer-events:none;display:none;max-width:calc(100% - 16px);padding:9px 11px;background:rgba(9,18,25,.94);border:1px solid rgba(180,210,225,.24);border-radius:10px;box-shadow:0 6px 22px rgba(0,0,0,.32);font-size:11px;color:#f2f7fa;white-space:nowrap}.tooltip-time{color:#aebfca;margin-bottom:5px}.tip-row{display:flex;justify-content:space-between;gap:16px;margin:2px 0}.tip-name{display:flex;gap:6px;align-items:center}.tip-dot{width:7px;height:7px;border-radius:50%;display:inline-block}.gesture-note{display:none}
        @media(max-width:700px){.card{padding:10px;border-radius:14px}.chart-top{flex-wrap:nowrap;gap:5px;margin:4px 0 8px}.tabs{flex:1 1 auto;gap:5px}.back-control{width:36px;height:34px;min-height:34px;font-size:19px}.tab{padding:8px 10px;min-height:34px}.metrics{grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}.metric{padding:8px 5px;display:flex;flex-direction:row;align-items:center;justify-content:space-between;gap:3px;min-height:37px}.metric-label{min-width:0;flex:1 1 auto;font-size:clamp(10.5px,3vw,12px);line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.metric-value{flex:0 0 auto;font-size:clamp(12px,3.5vw,17px);line-height:1.2;align-self:center}.metric-value small{font-size:1em;margin-left:1px}.toolbar{align-items:flex-start;margin-bottom:4px}.ranges{width:100%;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:5px}.range{min-width:0;padding:6px 3px;font-size:10px}.nav-controls{flex:1}.zoom-controls{margin-left:auto}.date-range{width:100%;order:2}.date-range input{max-width:125px;min-width:0}.period-box{flex-basis:100%;order:3;min-width:0;padding-left:2px;display:flex;flex-direction:row;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:3px 8px}.period{text-align:left;font-size:clamp(12px,3.35vw,16px);flex:0 1 auto}.freshness{font-size:clamp(9px,2.2vw,10px);min-height:0;white-space:nowrap;margin-left:auto}.canvas-wrap{height:380px;min-height:300px}.tooltip{font-size:10px;padding:8px 9px}.tip-row{gap:10px}.legend{gap:7px 11px}.legend-item{font-size:10px}.gesture-note{display:block}.version{display:none}}
        @media(max-width:375px){.tabs{gap:4px}.tab{font-size:11px;padding:8px 5px}}
        @media(max-width:335px){.tab{font-size:10px;padding:8px 3px}}
        @media(max-width:355px){.metrics{gap:4px}.metric{padding:7px 3px;gap:2px}.metric-label{letter-spacing:-.12px}.metric-value{font-size:clamp(11.5px,3.5vw,17px)}}
        @media(prefers-reduced-motion:no-preference){.tab,.control,.range,.legend-item{transition:background .15s,border-color .15s,opacity .15s}}
        .range-select{display:none;min-width:0;color:var(--primary-text-color,#eaf0f5);background:var(--rc-bg);border:1px solid var(--rc-line);border-radius:10px;padding:6px 8px;font:inherit;font-size:12px;font-weight:650;min-height:36px;max-width:100%}.range-select option{background:var(--rc-bg);color:var(--primary-text-color,#eaf0f5)}
        .control.icon-control{display:inline-flex;align-items:center;justify-content:center;min-width:34px;padding:5px 7px}.control.icon-control svg{width:20px;height:20px;flex:none;stroke:currentColor;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.control[data-action=older],.control[data-action=newer]{min-width:38px;font-size:23px;line-height:1;padding:3px 8px}.reset-icon{display:none}.history-warning{font-size:11px;color:var(--rc-muted);margin:3px 2px 6px;line-height:1.4}.history-warning[hidden],.control[hidden]{display:none}.control:focus-visible,.range-select:focus-visible{outline:2px solid var(--primary-color,#00a8ff);outline-offset:2px}
        .chart-fullscreen{position:fixed;inset:0;margin:0;width:100%;height:100%;max-width:none;max-height:none;border:0;padding:0;background:var(--rc-bg);color:inherit;overflow:auto;overscroll-behavior:contain}.chart-fullscreen::backdrop{background:var(--rc-bg)}.chart-fullscreen .card{min-height:100%;border:0;border-radius:0;box-shadow:none;padding:max(8px,env(safe-area-inset-top)) max(8px,env(safe-area-inset-right)) max(8px,env(safe-area-inset-bottom)) max(8px,env(safe-area-inset-left))}.chart-fullscreen .metrics,.chart-fullscreen .back-control{display:none}.chart-fullscreen .chart-top{margin:0 0 4px}.chart-fullscreen .toolbar{margin:5px 0}.chart-fullscreen .canvas-wrap{min-height:220px}.chart-fullscreen .legend{margin-top:5px}.chart-fullscreen .fullscreen-enter,.fullscreen-exit{display:none}.chart-fullscreen .fullscreen-exit{display:inline}.chart-fullscreen .history-source{margin-bottom:4px}
        @media(max-width:700px),(max-width:950px) and (max-height:500px){.toolbar{gap:5px;align-items:center}.ranges{display:none}.range-select{display:block;flex:1 1 80px;width:80px;min-width:70px;max-width:180px}.nav-controls{flex:0 0 auto;gap:4px}.nav-controls .control{padding:5px 7px;min-height:36px}.control[data-action=older],.control[data-action=newer]{min-width:32px;font-size:24px}.zoom-controls{gap:4px;flex:0 0 auto;margin-left:auto;order:1}.zoom-controls .control{min-width:31px;padding:4px 6px}.reset-text{display:none}.reset-icon{display:inline;font-size:19px;line-height:1}.period-box{order:2;flex:1 1 100%}.date-range{order:3}.history-source{margin:2px 0 5px}.control.icon-control{min-height:36px}.chart-fullscreen .period-box{flex-basis:100%}}
      </style>
      <ha-card class="card">
        
        <div class="chart-top"><button type="button" class="back-control" data-action="back-to-control" title="Powrót do sterowania" aria-label="Wróć do sterowania">←</button><div class="tabs" role="tablist" aria-label="Rodzaj wykresu"></div></div>
        <div class="metrics"></div>
        <div class="toolbar">
          <div class="ranges" aria-label="Zakres czasu"></div><select class="range-select" aria-label="Zakres czasu"></select>
          <div class="date-range" hidden>
            <label>Od <input type="date" class="date-start"></label>
            <label>Do <input type="date" class="date-end"></label>
            <button class="control primary" data-action="apply-dates">Pokaż</button>
          </div>
          <div class="nav-controls">
            <button class="control" data-action="older" title="Starszy zakres" aria-label="Starszy zakres">‹</button>
            <button class="control" data-action="newer" title="Nowszy zakres" aria-label="Nowszy zakres">›</button>
            <button class="control primary" data-action="now">Teraz</button>
          </div>
          <div class="period-box"><div class="period"></div><div class="freshness" aria-live="polite"></div></div>
          <div class="zoom-controls">
            <button class="control" data-action="zoom-out" title="Oddal" aria-label="Oddal">−</button>
            <button class="control" data-action="zoom-in" title="Przybliż" aria-label="Przybliż">+</button>
            <button class="control" data-action="zoom-reset" title="Reset zoom" aria-label="Reset zoom"><span class="reset-text">Reset zoom</span><span class="reset-icon" aria-hidden="true">↺</span></button>
            <button class="control icon-control" data-action="history-info" title="Źródła danych wykresu" aria-label="Źródła danych wykresu" aria-controls="req-history-source" aria-expanded="false" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/></svg></button>
            <button class="control icon-control" data-action="fullscreen" title="Pełny ekran" aria-label="Pełny ekran" aria-pressed="false"><svg class="fullscreen-enter" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/></svg><svg class="fullscreen-exit" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8h5V3m13 5h-5V3M8 21v-5H3m13 5v-5h5"/></svg></button>
          </div>
        </div>
        <div id="req-history-source" class="history-source" hidden></div><div class="history-warning" role="status" hidden></div><div class="status" role="status">Oczekiwanie na Home Assistant…</div>
        <button class="control retry" data-action="retry" hidden>Ponów pobieranie</button>
        <div class="canvas-wrap"><canvas class="plot" aria-label="Wykres historii czujników"></canvas><div class="tooltip"></div></div>
        <div class="legend"></div>
      </ha-card><dialog class="chart-fullscreen" aria-label="Wykres — pełny ekran"></dialog>`;
    this._renderControls();
    this._bindEvents();
    if (this._resizeObserver) {
      this._resizeObserver.disconnect();
      const wrap = this.shadowRoot.querySelector('.canvas-wrap');
      if (wrap) this._resizeObserver.observe(wrap);
    }
    this._rendered = true;
    this._updateMetrics();
    this._scheduleLayout();
    this._draw();
  }

  _renderControls() {
    const tabs = this.shadowRoot.querySelector('.tabs');
    tabs.replaceChildren();
    this._config.charts.forEach((chart, i) => {
      const button = document.createElement('button');
      button.className = 'tab'; button.type = 'button'; button.dataset.chart = String(i);
      button.textContent = ['Temperatury', 'Jakość powietrza', 'Przepływ i moc'][i] || chart.title;
      button.setAttribute('aria-pressed', String(i === this._chartIndex));
      tabs.append(button);
    });
    const ranges = this.shadowRoot.querySelector('.ranges');
    ranges.replaceChildren();
    RANGE_OPTIONS.forEach(range => {
      const button = document.createElement('button');
      button.className = 'range'; button.type = 'button'; button.dataset.range = range; button.textContent = range;
      button.setAttribute('aria-pressed', String(range === this._range));
      ranges.append(button);
    });
    const select = this.shadowRoot.querySelector('.range-select');
    select.replaceChildren(...RANGE_OPTIONS.map(range => new Option(range, range)));
    const startInput = this.shadowRoot.querySelector('.date-start');
    const endInput = this.shadowRoot.querySelector('.date-end');
    const today = new Date();
    const iso = d => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
    if (startInput && !startInput.value) startInput.value = iso(new Date(today.getFullYear(), today.getMonth(), today.getDate()-6));
    if (endInput && !endInput.value) endInput.value = iso(today);
    this._updateActiveControls();
  }

  _selectRange(range) {
    if (!RANGE_OPTIONS.includes(range)) return;
    this._range = range; this._offset = 0; this._viewport = null;
    if (range !== 'Od–do') { this._customRange = null; this._loadChart(); }
    this._updateActiveControls();
  }

  _enterFullScreen() {
    const dialog = this.shadowRoot.querySelector('.chart-fullscreen');
    const card = this.shadowRoot.querySelector('.card');
    if (!dialog || !card || this._fullScreen || !this.isConnected) return;
    // The existing chart is moved, not cloned: data, zoom and event handlers stay intact.
    if (typeof dialog.showModal !== 'function') { this._setStatus('Tryb pełnoekranowy nie jest obsługiwany w tej przeglądarce.', true); return; }
    this._hideTooltip(); this._gesture = null; this._pointers.clear();
    try {
      dialog.append(card); dialog.showModal(); this._fullScreen = true;
    } catch (_) {
      this.shadowRoot.insertBefore(card, dialog);
      this._setStatus('Nie udało się otworzyć pełnego ekranu.', true); return;
    }
    this._updateFullScreenControl(); this._scheduleLayout(); this._draw();
    card.querySelector('[data-action="fullscreen"]')?.focus({preventScroll:true});
  }

  _exitFullScreen(restoreFocus = true) {
    const dialog = this.shadowRoot.querySelector('.chart-fullscreen');
    if (!dialog || !this._fullScreen) return;
    this._fullScreen = false;
    this._hideTooltip(); this._gesture = null; this._pointers.clear();
    const card = dialog.querySelector('.card');
    if (dialog.open) dialog.close();
    if (card) this.shadowRoot.insertBefore(card, dialog);
    this._updateFullScreenControl(); this._scheduleLayout(); this._draw();
    if (restoreFocus) card?.querySelector('[data-action="fullscreen"]')?.focus({preventScroll:true});
  }

  _updateFullScreenControl() {
    const button = this.shadowRoot.querySelector('[data-action="fullscreen"]');
    if (!button) return;
    const label = this._fullScreen ? 'Zamknij pełny ekran' : 'Pełny ekran';
    button.title = label; button.setAttribute('aria-label', label);
    button.setAttribute('aria-pressed', String(this._fullScreen));
  }

  _bindEvents() {
    const dialog = this.shadowRoot.querySelector('.chart-fullscreen');
    dialog.addEventListener('cancel', event => { event.preventDefault(); this._exitFullScreen(); });
    dialog.addEventListener('close', () => { if (!dialog.open && this._fullScreen) this._exitFullScreen(); });
    if (!this._eventsBound) {
      this._eventsBound = true;
      this.shadowRoot.addEventListener('change', event => { if (event.target.matches('.range-select')) this._selectRange(event.target.value); });
      this.shadowRoot.addEventListener('click', event => {
        const button = event.target.closest('button');
        if (!button) return;
        if (button.dataset.chart != null) {
          const next = Number(button.dataset.chart);
          if (Number.isInteger(next) && next >= 0 && next < this._config.charts.length) {
            this._chartIndex = next; this._visible.clear(); this._viewport = null; this._renderControls(); this._loadChart();
          }
          return;
        }
        if (button.dataset.range) {
          this._selectRange(button.dataset.range);
          return;
        }
        if (button.dataset.series) {
          const id = button.dataset.series;
          if (this._visible.has(id)) this._visible.delete(id); else this._visible.add(id);
          button.setAttribute('aria-pressed', String(!this._visible.has(id)));
          this._draw(); return;
        }
        switch (button.dataset.action) {
          case 'back-to-control': {
            // Ten sam mechanizm nawigacji HA co przycisk przejscia do wykresow.
            reqNavigateToSibling('sterowanie', this._config?.back_path);
            break;
          }
          case 'fullscreen': this._fullScreen ? this._exitFullScreen() : this._enterFullScreen(); break;
          case 'history-info': {
            const source=this.shadowRoot.querySelector('.history-source');
            source.hidden=!source.hidden; button.setAttribute('aria-expanded', String(!source.hidden));
            this._scheduleLayout(); break;
          }
          case 'retry': this._loadChart(true); break;
          case 'apply-dates': {
            const from = this.shadowRoot.querySelector('.date-start')?.value;
            const to = this.shadowRoot.querySelector('.date-end')?.value;
            if (!from || !to || from > to) { this._setStatus('Wybierz poprawny zakres dat — data „Od” nie może być późniejsza niż „Do”.', true); break; }
            const start = new Date(`${from}T00:00:00`);
            const end = new Date(`${to}T00:00:00`); end.setDate(end.getDate()+1);
            if (!Number.isFinite(+start) || !Number.isFinite(+end) || this._calendarDays(start,end) > REQ_MAX_CHART_DAYS) {
              this._setStatus('Wybierz maksymalnie 366 dni w jednym zakresie.', true); break;
            }
            this._customRange = { start, end }; this._offset = 0; this._viewport = null; this._loadChart(); break;
          }
          case 'older': this._offset += 1; this._viewport = null; this._updateActiveControls(); this._loadChart(); break;
          case 'newer': if (this._offset > 0) { this._offset -= 1; this._viewport = null; this._updateActiveControls(); this._loadChart(); } break;
          case 'now': this._offset = 0; this._range = '1 dzień'; this._customRange = null; this._viewport = null; this._renderControls(); this._loadChart(); break;
          case 'zoom-in': this._zoomAt(0.5, 0.72); break;
          case 'zoom-out': this._zoomAt(0.5, 1.38); break;
          case 'zoom-reset': this._viewport = null; this._draw(); break;
        }
      });
    }
    const canvas = this.shadowRoot.querySelector('canvas');
    if (!canvas || canvas === this._boundCanvas) return;
    this._boundCanvas = canvas;
    canvas.addEventListener('pointerdown', event => this._pointerDown(event));
    canvas.addEventListener('pointermove', event => this._pointerMove(event));
    canvas.addEventListener('pointerup', event => this._pointerUp(event));
    canvas.addEventListener('pointercancel', event => this._pointerUp(event));
    canvas.addEventListener('pointerleave', event => { if (event.pointerType === 'mouse' && !this._gesture) this._hideTooltip(); });
    canvas.addEventListener('wheel', event => {
      event.preventDefault();
      const rect = canvas.getBoundingClientRect();
      const x = event.clientX - rect.left;
      this._zoomAt(this._plot ? (x - this._plot.left) / this._plot.width : 0.5, event.deltaY < 0 ? 0.82 : 1.22);
    }, { passive: false });
  }

  _activeChart() { return this._config?.charts[this._chartIndex]; }

  _updateActiveControls() {
    this.shadowRoot.querySelectorAll('.tab').forEach(b => b.setAttribute('aria-pressed', String(Number(b.dataset.chart) === this._chartIndex)));
    this.shadowRoot.querySelectorAll('.range').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.range === this._range)));
    const select=this.shadowRoot.querySelector('.range-select'); if(select) select.value=this._range;
    const newer = this.shadowRoot.querySelector('[data-action="newer"]');
    if (newer) newer.disabled = this._offset === 0;
    const period = this.shadowRoot.querySelector('.period');
    if (period) period.textContent = this._formatPeriod(this._rangeBounds());
    const picker = this.shadowRoot.querySelector('.date-range');
    if (picker) picker.hidden = this._range !== 'Od–do';
    this._scheduleLayout();
  }

  _localMidnight(date) { return new Date(date.getFullYear(), date.getMonth(), date.getDate(), 0, 0, 0, 0); }
  _addDays(date, days) { const result = new Date(date); result.setDate(result.getDate() + days); return result; }

  _rangeBounds() {
    const now = new Date();
    if (this._range === 'Od–do' && this._customRange) {
      const shift = this._offset * this._calendarDays(this._customRange.start,this._customRange.end);
      return { start: this._addDays(this._customRange.start,-shift), end: this._addDays(this._customRange.end,-shift) };
    }
    const days = RANGE_DAYS[this._range] || 1;
    const today = this._localMidnight(now);
    const start = this._addDays(today, -(this._offset * days + days - 1));
    return { start, end: this._addDays(start, days) };
  }

  _formatPeriod(bounds) {
    if (!bounds) return '';
    const fmt = d => d.toLocaleDateString('pl-PL', { day: '2-digit', month: '2-digit', year: 'numeric' });
    if (this._range === '1 dzień') return `${fmt(bounds.start)} · 00:00–24:00`;
    return `${fmt(bounds.start)} 00:00 – ${fmt(new Date(bounds.end.getTime() - 1))} 24:00`;
  }

  _calendarDays(start,end) {
    return Math.max(1, Math.round((Date.UTC(end.getFullYear(),end.getMonth(),end.getDate()) - Date.UTC(start.getFullYear(),start.getMonth(),start.getDate())) / REQ_DAY));
  }

  _bucketMs() {
    // Count local calendar days, not 24-hour blocks: a day with a DST clock
    // change can last 23 or 25 hours, but still needs the 1-minute bucket.
    const days = this._range === 'Od–do' && this._customRange
      ? Math.max(1, Math.round((
          Date.UTC(this._customRange.end.getFullYear(), this._customRange.end.getMonth(), this._customRange.end.getDate()) -
          Date.UTC(this._customRange.start.getFullYear(), this._customRange.start.getMonth(), this._customRange.start.getDate())
        ) / 86400000))
      : (RANGE_DAYS[this._range] || 1);
    if (days <= 1) return 60 * 1000;
    if (days <= 3) return 15 * 60000;
    return 30 * 60000;
  }

  _setHistorySource(payload) {
    const el=this.shadowRoot.querySelector('.history-source');
    if(!el)return;
    const info=this.shadowRoot.querySelector('[data-action="history-info"]');
    const warning=this.shadowRoot.querySelector('.history-warning');
    if(info) {info.hidden=!payload?.hybrid; if(!payload?.hybrid) info.setAttribute('aria-expanded','false');}
    el.hidden=!payload?.hybrid || info?.getAttribute('aria-expanded')!=='true';
    if(warning){warning.textContent=(payload?.sourceWarnings || []).join(' '); warning.hidden=!warning.textContent;}
    el.textContent=payload?.hybrid ? [
      'Średnie godzinowe HA uzupełniają starszą historię. Dla zakresów >7 dni szczegółowy Recorder obejmuje ostatnie 7 dni.',
      'Bypass, grzałka, wyłączenie rekuperatora i serie bez statystyk: tylko dostępna historia szczegółowa.',
      ...(payload.sourceWarnings || [])
    ].join(' ') : '';
    this._scheduleLayout();
  }

  _setFreshness(cachedAt, note = '', sampledUntil = null) {
    const element = this.shadowRoot.querySelector('.freshness');
    if (!element) return;
    const format = value => new Date(value).toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' });
    // Czas ostatniego zakończonego pobrania historii (jak w wersji 3.1.0).
    // sampledUntil jest zachowane w danych wewnętrznych dla wykresu i tooltipa,
    // ale nie jest wyświetlane jako dodatkowa godzina w nagłówku.
    const updated = Number.isFinite(cachedAt) ? `Aktualizacja: ${format(cachedAt)}` : '';
    element.textContent = [updated, note].filter(Boolean).join(' · ');
  }

  async _loadChart(force = false) {
    if (!this._hass || !this._config || !this.isConnected) return;
    if (!this._reqSelection?.entryId) {
      this._loading = false;
      this._setStatus('Nie znaleziono urządzenia integracji reQ. Sprawdź entry_id.');
      return;
    }
    const chart = this._activeChart();
    if (!chart) return;
    const bounds = this._rangeBounds();
    const periodKey = this._range === 'Od–do' ? `${bounds.start.toISOString()}|${bounds.end.toISOString()}` : bounds.start.toDateString();
    const key = `${chart.id}|${this._range}|${this._offset}|${periodKey}`;
    const requestId = ++this._requestId;
    this._updateActiveControls();
    this._updateMetrics();
    const oldData = this._currentData;
    const samePeriod = oldData && oldData.chartId === chart.id
      && oldData.bounds.start.getTime() === bounds.start.getTime()
      && oldData.bounds.end.getTime() === bounds.end.getTime();
    const cached = this._chartData.get(key);
    const cacheFresh = cached && (this._offset > 0 || Date.now() - cached.cachedAt < 60000);
    if (!force && cacheFresh) {
      this._loading = false;
      this._currentData = cached;
      this._setHistorySource(cached);
      if (!samePeriod) { this._viewport = null; this._cursorTime = null; this._tooltipAnchor = null; this.shadowRoot.querySelector('.tooltip')?.style.setProperty('display','none'); }
      this._renderLegend();
      const cachedDiag=this._reqSelection?.byKey?.diagnostyka;
      const cachedOffline=!!cachedDiag && this._hass?.states?.[cachedDiag]?.state==='Brak odpowiedzi';
      this._setStatus(cachedOffline?'Brak aktualnej odpowiedzi MQTT z rekuperatora; starsza historia pozostaje dostępna.':
        (cached.valuePoints ? '' : 'Brak poprawnych danych liczbowych dla wybranych encji i okresu.'));
      this._setFreshness(cached.cachedAt, '', cached.sampledUntil);
      this._draw();
      return;
    }
    this._loading = true;
    this._lastAttemptAt = Date.now();
    // Keep the previous plot and user zoom visible while refreshing the same period.
    // Only clear the plot when the chart or the selected full date range changes.
    if (!samePeriod) {
      this._currentData = null;
      this._setHistorySource(null);
      this._cursorTime = null;
      this._tooltipAnchor = null;
      const tooltip = this.shadowRoot.querySelector('.tooltip');
      if (tooltip) tooltip.style.display = 'none';
    }
    this._setStatus(samePeriod ? '' : 'Pobieranie historii z Home Assistant…');
    if (samePeriod) this._setFreshness(oldData.cachedAt, 'odświeżanie…', oldData.sampledUntil);
    else this._setFreshness(null);
    this._draw();
    const uniqueEntities = [...new Set(chart.series.map(series => series.entity).filter(entity => entity && entity !== 'sensor.reqnet_missing'))];
    const endForApi = new Date(Math.min(bounds.end.getTime(), Date.now())).toISOString();
    const bucketMs = this._bucketMs();
    // Freeze the API cut-off before requesting history; never extrapolate past it.
    const dataEnd = Date.parse(endForApi);
    if (dataEnd <= bounds.start.getTime()) {
      const empty = { data: new Map(chart.series.map(series => [series.entity, []])), bounds, bucketMs, totalPoints: 0, valuePoints: 0, chartId: chart.id, cachedAt: Date.now(), sampledUntil: null };
      this._loading = false; this._currentData = empty; this._setHistorySource(null); this._viewport = null;
      this._renderLegend(); this._setStatus('Wybrany zakres jest w przyszłości — historia pojawi się wraz z upływem czasu.');
      this._setFreshness(empty.cachedAt); this._draw(); return;
    }
    try {
      // For long ranges limit expensive state history to the most recent seven
      // days. Short historical selections still request their actual history,
      // including on installations with a longer custom Recorder retention.
      const rangeStart=+bounds.start;
      const cutoff=Math.floor(Date.now()/REQ_HOUR)*REQ_HOUR-7*REQ_DAY;
      const longRange=this._calendarDays(bounds.start,bounds.end)>7;
      const hybrid=longRange || rangeStart<cutoff;
      const rawStart=longRange ? Math.max(rangeStart,cutoff) : rangeStart;
      const rawBounds={start:new Date(rawStart),end:bounds.end};
      const hass=this._hass;
      const sourceWarnings=[];
      const limited=async task=>{
        let timer;
        try{return await Promise.race([Promise.resolve().then(task),new Promise((_,reject)=>{timer=setTimeout(()=>reject(new Error('Timeout Recorder (35 s)')),35000);})]);}
        finally{clearTimeout(timer);}
      };
      const historyRequests = Promise.all(uniqueEntities.map(async entity => {
        if(rawStart>=dataEnd)return [entity,[]];
        const isStateOverlay=chart.series.some(series=>series.entity===entity && series.type==='area');
        const entityStart=new Date(rawStart-(isStateOverlay?7:1)*REQ_DAY).toISOString();
        const query=`history/period/${encodeURIComponent(entityStart)}?filter_entity_id=${encodeURIComponent(entity)}&minimal_response&no_attributes&end_time=${encodeURIComponent(endForApi)}`;
        try {
          const response=await limited(()=>hass.callApi('GET',query));
          if(!Array.isArray(response))throw new Error('Nieprawidłowa odpowiedź historii');
          return [entity,Array.isArray(response[0])?response[0]:[]];
        } catch(error) {
          // A missing optional power-history request must not hide measurements.
          if(!hybrid && !chart.series.some(series=>series.entity===entity && series.type==='area' && series.transform==='is-off'))throw error;
          return [entity,[],true];
        }
      }));
      const statisticIds=[...new Set(chart.series.filter(series=>series.type!=='area' && !series.transform && series.axis!=='none' && uniqueEntities.includes(series.entity)).map(series=>series.entity))];
      const statisticsRequest=hybrid && statisticIds.length ? limited(()=>{
        if(typeof hass.callWS!=='function')throw new Error('Brak dostępu do WebSocket HA');
        // Read-only HA API; timestamps returned by recorder are epoch milliseconds.
        return hass.callWS({type:'recorder/statistics_during_period',start_time:bounds.start.toISOString(),end_time:endForApi,statistic_ids:statisticIds,period:'hour',types:['mean','min','max']});
      }).then(result=>{
        if(!result || typeof result!=='object' || Array.isArray(result))throw new Error('Nieprawidłowa odpowiedź statystyk');
        return {result};
      }).catch(()=>({result:{},failed:true})) : Promise.resolve({result:{}});
      const [results,statistics]=await Promise.all([historyRequests,statisticsRequest]);
      if(requestId!==this._requestId || !this.isConnected)return;
      if(statistics.failed)sourceWarnings.push('Nie udało się pobrać statystyk godzinowych.');
      if(results.some(row=>row[2]))sourceWarnings.push('Część historii Recorder jest niedostępna.');
      const rawByEntity=new Map(results.map(row=>[row[0],row[1]]));
      const data=new Map();
      let totalPoints=0,valuePoints=0;
      for(const series of chart.series){
        const raw=rawByEntity.get(series.entity)||[];
        let points=rawStart<dataEnd ? this._aggregate(raw,series,rawBounds,bucketMs,dataEnd,hybrid) : [];
        if(hybrid && statisticIds.includes(series.entity)){
          // Never replace an explicitly unavailable Recorder state with a mean.
          // Statistics may fill only the prefix before the first real Recorder
          // record (a baseline from the pre-roll counts as coverage).
          const first=raw.reduce((min,row)=>{
            const t=Date.parse(row?.last_changed || row?.last_updated || row?.[0]);
            return Number.isFinite(t)&&t<=dataEnd?Math.min(min,t):min;
          },Infinity);
          const statEnd=Math.min(dataEnd,Math.max(rawStart,first));
          const stats=this._statisticPoints(statistics.result[series.entity],series,rangeStart,statEnd);
          if(stats.some(point=>Number.isFinite(point.value))){
            // A discontinuity marks the change of source/resolution.
            if(points.length && stats.length && points[0].time>stats[stats.length-1].time)
              stats.push({time:points[0].time-1,value:null,source:'statistics'});
            points=stats.concat(points);
          }
        }
        data.set(series.entity,points);
        totalPoints+=points.length;
        if(series.axis!=='none')valuePoints+=points.filter(point=>Number.isFinite(point.value)).length;
      }
      const powerEntity=this._reqSelection?.byKey?.zasilanie;
      const efficiencyEntity=this._reqSelection?.byKey?.sprawnosc;
      const powerSeries=chart.series.find(series=>series.entity===powerEntity && series.type==='area' && series.transform==='is-off');
      if(powerSeries){
        for(const series of chart.series){
          if(this._operationArea(series)&&data.has(series.entity)){
            const original=data.get(series.entity),masked=this._maskStoppedArea(original,data.get(powerEntity)||[]);
            data.set(series.entity,masked);totalPoints+=masked.length-original.length;
          }
        }
      }
      if(powerSeries && data.has(efficiencyEntity)){
        const original=data.get(efficiencyEntity);
        const masked=this._maskStoppedEfficiency(original,data.get(powerEntity)||[]);
        data.set(efficiencyEntity,masked);
        totalPoints+=masked.length-original.length;
        valuePoints+=masked.filter(p=>Number.isFinite(p.value)).length-original.filter(p=>Number.isFinite(p.value)).length;
      }
      if(hybrid && (longRange || [...data.values()].every(points=>!points.some(p=>Number.isFinite(p.value)))) && ![...data.values()].some(points=>points.some(p=>p.source==='statistics'&&Number.isFinite(p.value))))
        sourceWarnings.push('Brak starszych statystyk w wybranym zakresie.');
      const sampleTimes = [...data.entries()]
        .filter(([entity]) => chart.series.some(series => series.entity === entity && series.type !== 'area'))
        .flatMap(([, points]) => points.filter(point => Number.isFinite(point.value)).map(point => point.time));
      const sampledUntil = sampleTimes.reduce((max, time) => Math.max(max, time), -Infinity);
      const payload = { data, bounds, bucketMs, totalPoints, valuePoints, chartId: chart.id, cachedAt: Date.now(), sampledUntil: Number.isFinite(sampledUntil) ? sampledUntil : null, hybrid, sourceWarnings };
      this._chartData.set(key, payload);
      while (this._chartData.size > 15 || (this._chartData.size>1 && [...this._chartData.values()].reduce((n,v)=>n+v.totalPoints,0)>150000)) this._chartData.delete(this._chartData.keys().next().value);
      this._currentData = payload;
      this._setHistorySource(payload);
      // Preserve pan/zoom when historical data is updated for the same full range.
      if (!samePeriod) this._viewport = null;
      this._renderLegend();
      const diagEntity=this._reqSelection?.byKey?.diagnostyka;
      const offline=!!diagEntity && this._hass?.states?.[diagEntity]?.state==='Brak odpowiedzi';
      this._setStatus(offline ? 'Rekuperator nie odpowiada przez MQTT. Historia sprzed utraty połączenia pozostaje dostępna; nowych pomiarów nie ma.' :
        (valuePoints ? '' : 'Brak poprawnych danych liczbowych. Sprawdź zapisy tych encji w Recorder.'));
      this._setFreshness(payload.cachedAt, '', payload.sampledUntil);
      this._draw();
      if (samePeriod && this._tooltipAnchor && this.shadowRoot.querySelector('.tooltip')?.style.display === 'block') {
        this._showTooltip(this._tooltipAnchor.x, this._tooltipAnchor.y);
      }
    } catch (error) {
      if (requestId !== this._requestId) return;
      // A failed refresh does not discard a previously displayed, valid plot.
      this._currentData = samePeriod ? oldData : null;
      this._setHistorySource(this._currentData);
      this._setStatus(`Nie udało się pobrać historii z Home Assistant: ${error?.message || 'nieznany błąd'}.`, true, true);
      this._setFreshness(samePeriod ? oldData.cachedAt : null, 'błąd odświeżania', samePeriod ? oldData.sampledUntil : null);
      this._renderLegend(); this._draw();
      console.warn('[Rekuperator Charts] Recorder history request failed:', error?.message || error);
    } finally {
      if (requestId === this._requestId) {
        this._loading = false;
        this._draw();
      }
    }
  }

  _statisticPoints(rows,series,start,end) {
    if(!Array.isArray(rows)||end<=start)return [];
    const slots=new Map();
    const finite=v=>typeof v==='number'&&Number.isFinite(v);
    const valid=v=>finite(v)&&(series.min==null||v>=series.min)&&(series.max==null||v<=series.max);
    for(const row of rows){
      if(!row || !finite(row.start) || !finite(row.end) || row.start%REQ_HOUR!==0 || row.end-row.start!==REQ_HOUR || row.start<start || row.end>end)continue;
      const value=valid(row.mean)?row.mean:null;
      slots.set(row.start,{time:row.start+REQ_HOUR/2,start:row.start,end:row.end,value,source:'statistics',
        min:valid(row.min)?row.min:null,max:valid(row.max)?row.max:null});
    }
    if(!slots.size)return [];
    // Explicit null hourly slots prevent lines connecting across missing data.
    const output=[];
    for(let t=Math.ceil(start/REQ_HOUR)*REQ_HOUR;t+REQ_HOUR<=end;t+=REQ_HOUR){
      output.push(slots.get(t)||{time:t+REQ_HOUR/2,start:t,end:t+REQ_HOUR,value:null,source:'statistics'});
    }
    return output;
  }

  _aggregate(raw, series, bounds, bucketMs, dataEnd = Date.now(), includeInactive = false) {
    const records = raw.map(record => {
      const time = Date.parse(record.last_changed || record.last_updated || record[0]);
      const rawState = record.state ?? record[1];
      if (!Number.isFinite(time)) return null;
      let value;
      const normalizedState = String(rawState).toLowerCase();
      if (normalizedState === 'unknown' || normalizedState === 'unavailable' || rawState == null) return { time, value: null };
      if (series.transform === 'includes-open') {
        // Only explicit open-state reports count. Preserve the exact event time in Recorder.
        // Older configurations may contain the spelling 'Owarty'.
        value = /\b(?:otwarty|owarty)\b/i.test(String(rawState).trim()) ? 1 : 0;
      }
      else if (series.transform === 'is-on') value = normalizedState === 'on' ? 1 : normalizedState === 'off' ? 0 : null;
      else if (series.transform === 'is-off') value = normalizedState === 'off' ? 1 : normalizedState === 'on' ? 0 : null;
      else {
        value = Number(rawState);
        if (String(rawState).toLowerCase() === 'unknown' || String(rawState).toLowerCase() === 'unavailable' || !Number.isFinite(value)) return { time, value: null };
        if (series.min != null && value < series.min) return { time, value: null };
        if (series.max != null && value > series.max) return { time, value: null };
      }
      return { time, value };
    }).filter(Boolean).sort((a, b) => a.time - b.time);

    const isArea = series.type === 'area' && ['includes-open','is-on','is-off'].includes(series.transform);
    // For power retain explicit ON as well as OFF, for an honest tooltip.
    includeInactive = includeInactive || series.transform === 'is-off' || series.optional;
    if (isArea) {
      const start = bounds.start.getTime();
      const end = Math.min(bounds.end.getTime(), dataEnd);
      let baseline = null;
      for (const point of records) {
        if (point.time <= start) baseline = point;
        else break;
      }
      const transitions = records.filter(point => point.time > start && point.time <= end);
      let state = baseline ? baseline.value : null;
      let cursor = start;
      let firstTransition = 0;
      if (state == null && transitions.length) {
        state = transitions[0].value;
        cursor = transitions[0].time;
        firstTransition = 1;
      }
      const intervals = [];
      for (let i = firstTransition; i < transitions.length; i++) {
        const transition = transitions[i];
        if ((state >= 0.5 || (includeInactive && state===0)) && transition.time > cursor) {
          intervals.push({ time: cursor, start: cursor, end: transition.time, value: state, count: 1 });
        }
        state = transition.value;
        cursor = transition.time;
      }
      if ((state >= 0.5 || (includeInactive && state===0)) && end > cursor) {
        intervals.push({ time: cursor, start: cursor, end, value: state, count: 1 });
      }
      if((series.transform==='is-off'||series.optional) && state!==null && end>=cursor){
        intervals.push({time:end,start:end,end,value:state,count:1,terminal:true});
      }
      return intervals;
    }

    // Recorder records state changes. Build a regular sampled line by carrying
    // the last state forward; explicit unknown/unavailable values break it.
    const start = bounds.start.getTime();
    const end = Math.min(bounds.end.getTime(), dataEnd);
    let current = null;
    for (const point of records) { if (point.time <= start) current = point; else break; }
    const events = records.filter(point => point.time > start && point.time <= end);
    let eventIndex = 0;
    const output = [];
    for (let t = start; t <= end; t += bucketMs) {
      while (eventIndex < events.length && events[eventIndex].time <= t) current = events[eventIndex++];
      if (current) output.push({ time: t, start: t, end: Math.min(end, t + bucketMs), value: current.value, count: 1 });
    }
    // Include the query cut-off as the last point if a valid Recorder state is
    // known there. This is a carried-forward state, not a newly measured value.
    while (eventIndex < events.length && events[eventIndex].time <= end) current = events[eventIndex++];
    if (current && end > start && (!output.length || output[output.length - 1].time < end)) {
      output.push({ time: end, start: end, end, value: current.value, count: 1 });
    }
    return output;
  }

  _operationArea(series){
    const keys=this._reqSelection?.byKey||{};
    return series.type==='area'&&((series.entity===keys.grzalka_wstepna&&series.transform==='is-on')||(series.entity===keys.stan_bypassu&&series.transform==='includes-open'));
  }
  _maskStoppedArea(points,powerIntervals){
    const stops=powerIntervals.filter(p=>p.value===1),out=[];
    let i=0;
    for(const point of points){
      if(point.terminal){if(!stops.some(p=>p.start<=point.time&&(p.end>point.time||p.terminal&&p.end===point.time)))out.push(point);continue;}
      let cursor=point.start;
      while(i<stops.length&&stops[i].end<=cursor)i++;
      let j=i;
      while(j<stops.length&&stops[j].start<point.end){
        const stop=stops[j++];if(stop.end<=cursor)continue;
        if(stop.start>cursor)out.push({...point,time:cursor,start:cursor,end:Math.min(stop.start,point.end)});
        cursor=Math.max(cursor,stop.end);if(cursor>=point.end)break;
      }
      if(cursor<point.end)out.push({...point,time:cursor,start:cursor,end:point.end});
    }
    return out;
  }
  _maskStoppedEfficiency(points, powerIntervals) {
    if(!points.length)return points;
    // Only explicit Recorder OFF intervals suppress old values. No rewriting
    // Recorder, no extrapolation over unavailable/unknown or missing history.
    const stops=powerIntervals.filter(p=>p.value===1);
    if(!stops.length)return points;
    const output=new Map(points.map(p=>[p.time,p]));
    let i=0;
    for(const point of points){
      while(i<stops.length && (stops[i].terminal ? stops[i].end<point.time : stops[i].end<=point.time))i++;
      const stop=stops[i];
      if(stop && stop.start<=point.time && (point.time<stop.end || (stop.terminal && point.time===stop.end)))
        output.set(point.time,{...point,value:null,min:null,max:null});
    }
    // An OFF transition between two sampled points must break the line even
    // when the entire stop is shorter than one bucket (and reset smoothing).
    const first=points[0].time,last=points[points.length-1].time;
    for(const stop of stops){
      if(stop.start>=first && stop.start<=last)
        output.set(stop.start,{time:stop.start,value:null,start:stop.start,end:stop.start});
    }
    return [...output.values()].sort((a,b)=>a.time-b.time);
  }

  _setStatus(message, error = false, showRetry = false) {
    const el = this.shadowRoot.querySelector('.status');
    if (!el) return;
    el.textContent = message;
    el.classList.toggle('error', error);
    el.hidden = !message;
    const retry = this.shadowRoot.querySelector('[data-action="retry"]');
    if (retry) retry.hidden = !showRetry;
  }

  _updateMetrics() {
    const root = this.shadowRoot.querySelector('.metrics');
    const chart = this._activeChart();
    if (!root || !chart) return;
    root.replaceChildren();
    for (const series of chart.series.filter(s => s.axis !== 'none')) {
      const state = this._hass?.states?.[series.entity];
      const raw = state?.state;
      const numeric = Number(raw);
      const valid = raw != null && raw !== 'unknown' && raw !== 'unavailable' && Number.isFinite(numeric)
        && (series.entity!==this._reqSelection?.byKey?.sprawnosc || this._hass?.states?.[this._reqSelection?.byKey?.zasilanie]?.state==='on');
      const tile = document.createElement('div'); tile.className = 'metric';
      const label = document.createElement('div'); label.className = 'metric-label'; label.textContent = series.name;
      const value = document.createElement('div'); value.className = 'metric-value';
      value.textContent = valid ? numeric.toLocaleString('pl-PL', { maximumFractionDigits: 1 }) : '—';
      value.style.color = series.color;
      if (series.unit) { const unit = document.createElement('small'); unit.textContent = series.unit; value.append(unit); }
      tile.append(label, value); root.append(tile);
    }
    this._scheduleLayout();
  }

  _renderLegend() {
    const root = this.shadowRoot.querySelector('.legend');
    const chart = this._activeChart();
    if (!root || !chart) return;
    root.replaceChildren();
    // Kolejnosc tylko w legendzie: najpierw pomiary, potem bypass i grzalka.
    const displaySeries = [
      ...chart.series.filter(series => series.type !== 'area'),
      ...chart.series.filter(series => series.type === 'area')
    ];
    displaySeries.forEach(series => {
      const button = document.createElement('button'); button.className = 'legend-item'; button.type = 'button'; button.dataset.series = series.entity;
      const enabled = !this._visible.has(series.entity); // all series start visible; _visible stores hidden IDs
      button.setAttribute('aria-pressed', String(enabled));
      const swatch = document.createElement('span'); swatch.className = `swatch${series.type === 'area' ? ' area' : ''}`; swatch.style.background = series.color;
      if (series.type === 'area') swatch.style.opacity = String(series.opacity);
      const text = document.createElement('span'); text.textContent = series.name;
      button.append(swatch, text); root.append(button);
    });
    this._scheduleLayout();
  }

  // Wygładzanie zależy od próbkowania, a nie od nazwy zakresu.
  // Równoważne zakresy "1 dzień" i "Od–do" (<= 1 doba) muszą wyglądać tak samo.
  // Dla 15/30-minutowych próbek (3/7 dni) zachowujemy dotychczasowy wykres.
  // Tylko prezentacja: 5 próbek wstecz, bez przyszłości; dane Recorder,
  // tooltip, przerwy i obszary bypass/grzałki pozostają niezmienione.
  _displayPoints(chart, series, payload) {
    const raw = payload.data.get(series.entity) || [];
    const supported = chart && ['temperatures', 'air-quality', 'airflow-power'].includes(chart.id);
    if (!supported || series.type === 'area' || payload.bucketMs !== 60000) return raw;
    const cache = this._smoothedCache.get(raw);
    if (cache) return cache;
    const result = [];
    const trailing = [];
    let sum = 0, previousTime = null;
    for (const point of raw) {
      if (point.source==='statistics' || !Number.isFinite(point.value)) {
        trailing.length = 0;
        sum = 0;
        previousTime = point.time;
        result.push(point); // prawdziwa przerwa pozostaje przerwą
        continue;
      }
      if (previousTime !== null && point.time - previousTime > payload.bucketMs * 1.5) {
        trailing.length = 0;
        sum = 0; // bez uśredniania przez brakującą historię
      }
      previousTime = point.time;
      trailing.push(point.value);
      sum += point.value;
      if (trailing.length > 5) sum -= trailing.shift();
      result.push({ ...point, value: sum / trailing.length });
    }
    this._smoothedCache.set(raw, result);
    return result;
  }

  _draw() {
    const canvas = this.shadowRoot.querySelector('canvas');
    const wrap = this.shadowRoot.querySelector('.canvas-wrap');
    if (!canvas || !wrap) return;
    const rect = wrap.getBoundingClientRect();
    const width = Math.max(280, Math.floor(rect.width));
    const height = Math.max(220, Math.floor(rect.height));
    const dpr = Math.max(1, Math.min(3, window.devicePixelRatio || 1));
    if (canvas.width !== Math.floor(width * dpr) || canvas.height !== Math.floor(height * dpr)) {
      canvas.width = Math.floor(width * dpr); canvas.height = Math.floor(height * dpr);
    }
    canvas.style.width = `${width}px`; canvas.style.height = `${height}px`;
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);
    const chart = this._activeChart();
    const payload = this._currentData;
    if (!chart || !payload || payload.chartId !== chart.id) {
      this._plot = { left: 58, right: width - 54, top: 18, bottom: height - 43, width: width - 112, height: height - 61 };
      this._drawEmpty(ctx, width, height, this._loading ? 'Pobieranie historii…' : 'Brak danych do wyświetlenia');
      return;
    }
    const leftMargin = 58, rightMargin = chart.rightAxis ? 55 : 18, top = 28, bottom = height - 43;
    const plot = { left: leftMargin, right: width - rightMargin, top, bottom, width: width - leftMargin - rightMargin, height: bottom - top };
    this._plot = plot;
    const full = payload.bounds;
    const view = this._viewport || { start: full.start.getTime(), end: full.end.getTime() };
    const minView = 30000;
    const domain = { start: Math.max(full.start.getTime(), view.start), end: Math.min(full.end.getTime(), view.end) };
    if (domain.end - domain.start < minView) { domain.start = full.start.getTime(); domain.end = full.end.getTime(); this._viewport = null; }
    const x = time => plot.left + ((time - domain.start) / (domain.end - domain.start)) * plot.width;
    const visibleSeries = chart.series.filter(s => !this._visible.has(s.entity) && s.axis !== 'none');
    const axisValues = axis => {
      const values = [];
      for (const series of visibleSeries.filter(s => s.axis === axis)) {
        for (const point of payload.data.get(series.entity) || []) if (point.time >= domain.start && point.time <= domain.end && Number.isFinite(point.value)) values.push(point.value);
      }
      return values;
    };
    const getScale = (axisName, config) => {
      const values = axisValues(axisName);
      let min = config?.min != null ? Number(config.min) : (values.length ? Math.min(...values) : 0);
      let max = config?.max != null ? Number(config.max) : (values.length ? Math.max(...values) : 1);
      if (config?.min == null || config?.max == null) {
        const span = max - min;
        const pad = span > 0 ? span * 0.12 : Math.max(1, Math.abs(max) * 0.08);
        if (config?.min == null) min -= pad;
        if (config?.max == null) max += pad;
      }
      if (!Number.isFinite(min)) min = 0;
      if (!Number.isFinite(max) || max <= min) max = min + 1;
      return { min, max };
    };
    const leftScale = getScale('left', chart.leftAxis);
    const rightScale = chart.rightAxis ? getScale('right', chart.rightAxis) : null;
    const y = (value, axis) => {
      const scale = axis === 'right' && rightScale ? rightScale : leftScale;
      return plot.bottom - ((value - scale.min) / (scale.max - scale.min)) * plot.height;
    };

    // Grid and left/right axes.
    ctx.font = '10px Roboto, Arial, sans-serif'; ctx.lineWidth = 1; ctx.textBaseline = 'middle';
    ctx.fillStyle = 'rgba(190,207,218,.78)'; ctx.textBaseline = 'top'; ctx.textAlign = 'left';
    ctx.fillText(`${chart.leftAxis.label || 'Wartość'}${chart.leftAxis.unit ? ` (${chart.leftAxis.unit})` : ''}`, plot.left, 7);
    if (chart.rightAxis) {
      ctx.textAlign = 'right';
      ctx.fillText(`${chart.rightAxis.label || 'Wartość'}${chart.rightAxis.unit ? ` (${chart.rightAxis.unit})` : ''}`, plot.right, 7);
    }
    ctx.textBaseline = 'middle';
    for (let i = 0; i <= 5; i++) {
      const ratio = i / 5, yy = plot.top + ratio * plot.height;
      const value = leftScale.max - ratio * (leftScale.max - leftScale.min);
      ctx.strokeStyle = 'rgba(170,195,210,.13)'; ctx.beginPath(); ctx.moveTo(plot.left, yy); ctx.lineTo(plot.right, yy); ctx.stroke();
      ctx.fillStyle = 'rgba(185,202,213,.82)'; ctx.textAlign = 'right'; ctx.fillText(this._formatTick(value), plot.left - 9, yy);
      if (rightScale) {
        const rv = rightScale.max - ratio * (rightScale.max - rightScale.min);
        ctx.textAlign = 'left'; ctx.fillText(this._formatTick(rv), plot.right + 8, yy);
      }
    }
    ctx.fillStyle = 'rgba(185,202,213,.66)'; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
    for (let i = 0; i <= 4; i++) {
      const time = domain.start + (domain.end - domain.start) * i / 4;
      let label;
      if (this._range === '1 dzień' && !this._viewport) label = ['00:00', '06:00', '12:00', '18:00', '24:00'][i];
      else if (domain.end - domain.start <= 86400000) label = new Date(time).toLocaleString('pl-PL', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
      else label = new Date(time).toLocaleDateString('pl-PL', { day: '2-digit', month: '2-digit' });
      ctx.fillText(label, plot.left + plot.width * i / 4, plot.bottom + 12);
    }
    // Translucent rectangular bypass/heater intervals, painted behind the lines.
    for (const series of chart.series.filter(s => s.type === 'area' && !this._visible.has(s.entity))) {
      const points = payload.data.get(series.entity) || [];
      ctx.fillStyle = series.color;
      ctx.globalAlpha = series.opacity;
      for (const point of points) {
        if (point.value < 0.5 || point.end <= domain.start || point.start >= domain.end) continue;
        const x1 = Math.max(plot.left, x(Math.max(point.start, domain.start)));
        const x2 = Math.min(plot.right, x(Math.min(point.end, domain.end)));
        if (x2 > x1) ctx.fillRect(x1, plot.top, x2 - x1, plot.height);
      }
      ctx.globalAlpha = 1;
    }
    // Sensor curves.
    for (const series of visibleSeries) {
      const points = this._displayPoints(chart, series, payload);
      if (!points.length) continue;
      ctx.strokeStyle = series.color; ctx.lineWidth = series.entity === 'sensor.rekuperator_sprawnosc' ? 1.8 : 2.1;
      ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.beginPath();
      let started = false, prevTime = null;
      for (const point of points) {
        if (point.time < domain.start || point.time > domain.end) continue;
        if (point.value == null || !Number.isFinite(point.value)) { started = false; prevTime = point.time; continue; }
        const gap = prevTime != null && point.time - prevTime > Math.max(payload.bucketMs,point.source==='statistics'?REQ_HOUR:0) * 2.5;
        if (!started || (gap && !series.connectGaps)) { ctx.moveTo(x(point.time), y(point.value, series.axis)); started = true; }
        else ctx.lineTo(x(point.time), y(point.value, series.axis));
        prevTime = point.time;
      }
      ctx.stroke();
    }
    // Synchronized crosshair: show only measurements reconstructed for the
    // exact same timestamp. Never project older values into future positions.
    if (this._cursorTime != null && this._cursorTime >= domain.start && this._cursorTime <= domain.end
        && this._cursorTime <= Math.min(payload.sampledUntil ?? -Infinity, Date.now())) {
      const cx = x(this._cursorTime);
      ctx.save(); ctx.strokeStyle = 'rgba(235,242,247,.82)'; ctx.lineWidth = 1; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(cx, plot.top); ctx.lineTo(cx, plot.bottom); ctx.stroke(); ctx.setLineDash([]);
      for (const series of visibleSeries) {
        // Znacznik kładziemy na wygładzonej linii; tooltip pokazuje surowe dane.
        const point = this._displayPoints(chart, series, payload).find(p => p.time === this._cursorTime && Number.isFinite(p.value));
        if (point) {
          ctx.beginPath(); ctx.fillStyle = series.color; ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.4;
          ctx.arc(cx, y(point.value, series.axis), 4.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        }
      }
      ctx.restore();
    }
    // Gesture selection overlay.
    if (this._gesture?.kind === 'select') {
      const a = Math.min(this._gesture.startX, this._gesture.currentX), b = Math.max(this._gesture.startX, this._gesture.currentX);
      ctx.fillStyle = 'rgba(78,166,224,.17)'; ctx.fillRect(a, plot.top, b - a, plot.height);
      ctx.strokeStyle = 'rgba(105,190,244,.8)'; ctx.strokeRect(a, plot.top, b - a, plot.height);
    }
  }

  _drawEmpty(ctx, width, height, text) {
    ctx.fillStyle = 'rgba(185,202,213,.72)'; ctx.font = '13px Roboto, Arial, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, width / 2, height / 2);
  }

  _formatTick(value) {
    if (!Number.isFinite(value)) return '—';
    return Number(value).toLocaleString('pl-PL', { maximumFractionDigits: Math.abs(value) < 10 ? 1 : 0 });
  }

  _zoomAt(ratio, factor) {
    const payload = this._currentData;
    if (!payload) return;
    const base = this._viewport || { start: payload.bounds.start.getTime(), end: payload.bounds.end.getTime() };
    const duration = base.end - base.start;
    const nextDuration = Math.max(60000, Math.min(payload.bounds.end.getTime() - payload.bounds.start.getTime(), duration * factor));
    const anchor = base.start + duration * Math.min(1, Math.max(0, ratio));
    let start = anchor - nextDuration * ratio, end = start + nextDuration;
    const fullStart = payload.bounds.start.getTime(), fullEnd = payload.bounds.end.getTime();
    if (start < fullStart) { end += fullStart - start; start = fullStart; }
    if (end > fullEnd) { start -= end - fullEnd; end = fullEnd; }
    this._viewport = { start: Math.max(fullStart, start), end: Math.min(fullEnd, end) };
    this._draw();
  }

  _pointerPosition(event) {
    const rect = event.target.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  }

  _pointerDown(event) {
    if (!this._currentData || !this._plot) return;
    event.preventDefault();
    const p = this._pointerPosition(event);
    if (p.x < this._plot.left || p.x > this._plot.right) return;
    try { event.target.setPointerCapture(event.pointerId); } catch (_) {}
    this._pointers.set(event.pointerId, { ...p, type: event.pointerType });
    if (event.pointerType === 'touch') {
      if (this._pointers.size === 1) {
        const base = this._viewport || { start: this._currentData.bounds.start.getTime(), end: this._currentData.bounds.end.getTime() };
        this._gesture = { kind: 'touch-pan', startX: p.x, startY: p.y, lastX: p.x, lastY: p.y, moved: false, base: { ...base } };
      } else if (this._pointers.size === 2) {
        const pts = [...this._pointers.values()];
        const center = (pts[0].x + pts[1].x) / 2;
        const distance = Math.max(1, Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y));
        const base = this._viewport || { start: this._currentData.bounds.start.getTime(), end: this._currentData.bounds.end.getTime() };
        const duration = base.end - base.start;
        this._gesture = { kind: 'pinch', distance, center, base: { ...base }, anchor: base.start + duration * ((center - this._plot.left) / this._plot.width) };
      }
    } else if (event.pointerType === 'mouse' && event.button === 0) {
      this._gesture = { kind: 'select', startX: p.x, currentX: p.x, base: this._viewport || { start: this._currentData.bounds.start.getTime(), end: this._currentData.bounds.end.getTime() } };
    }
  }

  _pointerMove(event) {
    const p = this._pointerPosition(event);
    if (!this._pointers.has(event.pointerId)) {
      if (event.pointerType === 'mouse' && !this._gesture) this._showTooltip(p.x, p.y);
      return;
    }
    this._pointers.set(event.pointerId, { ...p, type: event.pointerType });
    if (this._gesture?.kind === 'touch-pan' && this._pointers.size === 1) {
      const dx = p.x - this._gesture.lastX;
      if (Math.abs(p.x - this._gesture.startX) > 8 || Math.abs(p.y - this._gesture.startY) > 8) this._gesture.moved = true;
      this._gesture.lastX = p.x; this._gesture.lastY = p.y;
      if (this._gesture.moved) {
        const span = this._gesture.base.end - this._gesture.base.start;
        const shift = -dx / this._plot.width * span;
        this._setViewportClamped(this._gesture.base.start + shift, this._gesture.base.end + shift);
        this._gesture.base = { ...this._viewport }; this._draw();
      }
    } else if (this._gesture?.kind === 'pinch' && this._pointers.size >= 2) {
      const pts = [...this._pointers.values()].slice(0, 2);
      const center = (pts[0].x + pts[1].x) / 2;
      const distance = Math.max(1, Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y));
      const scale = distance / this._gesture.distance;
      const baseDuration = this._gesture.base.end - this._gesture.base.start;
      const duration = Math.max(60000, Math.min(this._currentData.bounds.end.getTime() - this._currentData.bounds.start.getTime(), baseDuration / scale));
      const centerShift = (center - this._gesture.center) / this._plot.width * baseDuration;
      const centerTime = this._gesture.anchor + centerShift;
      const anchorRatio = (this._gesture.anchor - this._gesture.base.start) / baseDuration;
      const start = centerTime - duration * anchorRatio;
      this._setViewportClamped(start, start + duration);
      this._draw();
    } else if (this._gesture?.kind === 'select' && this._pointers.size === 1) {
      this._gesture.currentX = p.x; this._draw();
    }
  }

  _pointerUp(event) {
    if (!this._pointers.has(event.pointerId)) return;
    const oldGesture = this._gesture;
    const released = this._pointers.get(event.pointerId);
    this._pointers.delete(event.pointerId);
    if (oldGesture?.kind === 'select') {
      const a = Math.min(oldGesture.startX, oldGesture.currentX), b = Math.max(oldGesture.startX, oldGesture.currentX);
      if (b - a > 25 && this._plot && this._currentData) {
        const base = oldGesture.base, duration = base.end - base.start;
        const start = base.start + ((a - this._plot.left) / this._plot.width) * duration;
        const end = base.start + ((b - this._plot.left) / this._plot.width) * duration;
        this._setViewportClamped(start, end);
      }
    }
    if (oldGesture?.kind === 'touch-pan' && released && !oldGesture.moved && this._pointers.size === 0) this._showTooltip(released.x, released.y);
    if (this._pointers.size === 0) this._gesture = null;
    else if ([...this._pointers.values()].some(p => p.type === 'touch')) {
      const remaining = [...this._pointers.values()][0];
      const base = this._viewport || { start: this._currentData.bounds.start.getTime(), end: this._currentData.bounds.end.getTime() };
      this._gesture = { kind: 'touch-pan', startX: remaining.x, lastX: remaining.x, base: { ...base } };
    }
    if (!(oldGesture?.kind === 'touch-pan' && released && !oldGesture.moved)) this._hideTooltip();
    this._draw();
  }

  _setViewportClamped(start, end) {
    const fullStart = this._currentData.bounds.start.getTime(), fullEnd = this._currentData.bounds.end.getTime();
    let duration = Math.min(fullEnd - fullStart, Math.max(60000, end - start));
    start = Math.max(fullStart, Math.min(start, fullEnd - duration));
    end = start + duration;
    this._viewport = { start, end };
  }

  _showTooltip(px, py) {
    if (!this._currentData || !this._plot || px < this._plot.left || px > this._plot.right || py < this._plot.top || py > this._plot.bottom) { this._hideTooltip(); return; }
    const canvas = this.shadowRoot.querySelector('canvas');
    const tooltip = this.shadowRoot.querySelector('.tooltip');
    const chart = this._activeChart();
    const payload = this._currentData;
    const domain = this._viewport || { start: payload.bounds.start.getTime(), end: payload.bounds.end.getTime() };
    const hoveredTime = domain.start + ((px - this._plot.left) / this._plot.width) * (domain.end - domain.start);
    // Pick the closest *available chart sample*, not the hovered wall-clock
    // time. The tolerance is restricted to ~half a sample, with a small
    // allowance for mouse/touch pixel precision when zoomed out.
    const latest = Math.min(payload.sampledUntil ?? -Infinity, Date.now());
    const visibleLines = chart.series.filter(series => series.type !== 'area' && !this._visible.has(series.entity));
    const candidateTimes = new Set();
    for (const series of visibleLines) {
      for (const point of payload.data.get(series.entity) || []) {
        if (Number.isFinite(point.value) && point.time <= latest && point.time >= domain.start && point.time <= domain.end) {
          candidateTimes.add(point.time);
        }
      }
    }
    let time = null;
    let bestDistance = Infinity;
    for (const candidate of candidateTimes) {
      const distance = Math.abs(candidate - hoveredTime);
      if (distance < bestDistance) { bestDistance = distance; time = candidate; }
    }
    const msPerPixel = (domain.end - domain.start) / Math.max(1, this._plot.width);
    const tolerance = Math.max(payload.bucketMs * 0.51, payload.hybrid ? REQ_HOUR * 0.51 : 0, msPerPixel * 2);
    if (time == null || bestDistance > tolerance) { this._hideTooltip(); return; }
    const lines = [];
    const power=this._reqSelection?.byKey?.zasilanie;
    const stopped=chart.series.some(s=>s.entity===power&&s.type==='area'&&s.transform==='is-off')&&(payload.data.get(power)||[]).some(p=>p.value===1&&p.start<=time&&(p.end>time||p.terminal&&p.end===time));
    for (const series of chart.series) {
      if (this._visible.has(series.entity)) continue;
      const points = payload.data.get(series.entity) || [];
      if (series.type !== 'area') {
        const sample = points.find(point => point.time === time && Number.isFinite(point.value));
        if (sample) lines.push({ series, point: sample });
      } else {
        if(stopped&&this._operationArea(series))continue;
        const active = points.find(point => point.start <= time && (point.end > time || (point.terminal && point.end===time)));
        lines.push({ series, point: active || { value: payload.hybrid || series.transform==='is-off' || series.optional ? null : 0 }, state: true });
      }
    }
    if (!lines.some(item => !item.state)) { this._hideTooltip(); return; }
    tooltip.replaceChildren();
    const heading = document.createElement('div'); heading.className = 'tooltip-time'; heading.textContent = new Date(time).toLocaleString('pl-PL', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
    if(lines.filter(item=>!item.state).every(item=>item.point.source==='statistics'))heading.textContent += ' · średnia godzinowa';
    tooltip.append(heading);
    // W tooltipie zachowujemy serie pomiarowe przed zaznaczeniami bypass/grzalka.
    const orderedLines = [
      ...lines.filter(item => item.series.type !== 'area'),
      ...lines.filter(item => item.series.type === 'area')
    ];
    for (const item of orderedLines) {
      const row = document.createElement('div'); row.className = 'tip-row';
      const label = document.createElement('span'); label.className = 'tip-name';
      const dot = document.createElement('span'); dot.className = 'tip-dot'; dot.style.background = item.series.color;
      const name = document.createElement('span'); name.textContent = item.series.name + (item.point.source==='statistics'?' (śr. 1 h)':''); label.append(dot, name);
      const value = document.createElement('strong'); value.textContent = item.state
        ? (item.point.value==null?'Brak danych':(item.series.transform === 'includes-open'
            ? (item.point.value >= 0.5 ? 'Otwarty' : 'Zamknięty')
            : item.series.transform==='is-off' ? (item.point.value>=0.5?'Tak':'Nie')
            : (item.point.value >= 0.5 ? 'Włączony' : 'Wyłączony')))
        : `${Number(item.point.value).toLocaleString('pl-PL', { maximumFractionDigits: 1 })} ${item.series.unit}`;
      if(item.point.source==='statistics' && Number.isFinite(item.point.min) && Number.isFinite(item.point.max))
        value.title=`Min: ${item.point.min} · Max: ${item.point.max} ${item.series.unit}`;
      row.append(label, value); tooltip.append(row);
    }
    this._cursorTime = time;
    this._tooltipAnchor = { x: px, y: py };
    this._draw();
    tooltip.style.display = 'block';
    const gap = 13, pad = 8;
    const tipWidth = tooltip.offsetWidth, tipHeight = tooltip.offsetHeight;
    const chartWidth = canvas.clientWidth, chartHeight = canvas.clientHeight;
    // Choose a side that keeps the tooltip off the touched/clicked point.
    // The fallback above/below is useful on narrow phones with long labels.
    const options = [
      { left: px + gap, top: py - tipHeight / 2 },
      { left: px - tipWidth - gap, top: py - tipHeight / 2 },
      { left: px - tipWidth / 2, top: py + gap },
      { left: px - tipWidth / 2, top: py - tipHeight - gap }
    ];
    const maxLeft = Math.max(pad, chartWidth - tipWidth - pad);
    const maxTop = Math.max(pad, chartHeight - tipHeight - pad);
    let best = null;
    for (const [i, option] of options.entries()) {
      const left = Math.max(pad, Math.min(maxLeft, option.left));
      const top = Math.max(pad, Math.min(maxTop, option.top));
      const clampDistance = Math.abs(left - option.left) + Math.abs(top - option.top);
      const nearPoint = px >= left - 7 && px <= left + tipWidth + 7 && py >= top - 7 && py <= top + tipHeight + 7;
      const score = (nearPoint ? 10000 : 0) + clampDistance * 4 + i * 0.01;
      if (!best || score < best.score) best = { left, top, score };
    }
    tooltip.style.left = `${best.left}px`; tooltip.style.top = `${best.top}px`;
  }

  _hideTooltip() { this._cursorTime = null; this._tooltipAnchor = null; const tooltip = this.shadowRoot.querySelector('.tooltip'); if (tooltip) tooltip.style.display = 'none'; this._draw(); }
}

if (!customElements.get('req-rekuperator-charts')) customElements.define('req-rekuperator-charts', RekuperatorCharts);

window.customCards = window.customCards || [];
window.customCards.push({ type: 'req-rekuperator-charts', name: 'Rekuperator reQ — wykresy', description: 'Wykresy Canvas z historii Home Assistant Recorder', preview: false });

})();
