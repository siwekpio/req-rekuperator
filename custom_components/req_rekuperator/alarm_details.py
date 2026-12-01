# Copyright (c) 2026 siwekpio
# SPDX-License-Identifier: GPL-3.0-only
"""Independent Polish diagnostic guidance; not firmware detection rules."""

ALARM_DETAILS = {1: {'label': 'Czujnik temperatury nawiewu',
     'description': 'Centrala sygnalizuje nieprawidłowy pomiar temperatury w kanale doprowadzającym powietrze do '
                    'pomieszczeń.',
     'cause': 'Możliwe uszkodzenie czujnika lub jego połączeń. Odczyt powyżej 55°C może być związany ze zwarciem, a '
              'poniżej −35°C z odłączeniem czujnika lub przerwą w obwodzie.',
     'user_advice': 'Zapisz kod i odczyty, zgłoś problem do serwisu REQNET. Nie rozłączaj czujników ani nie otwieraj '
                    'części elektrycznej.',
     'installer_advice': 'Zweryfikuj czujnik, przewody, połączenia i wejście pomiarowe zgodnie z dokumentacją '
                         'serwisową danego modelu.'},
 2: {'label': 'Czujnik temperatury wywiewu',
     'description': 'Centrala sygnalizuje nieprawidłowy pomiar temperatury w kanale odprowadzającym powietrze z '
                    'pomieszczeń.',
     'cause': 'Możliwe uszkodzenie czujnika lub jego połączeń. Odczyt powyżej 55°C może być związany ze zwarciem, a '
              'poniżej −35°C z odłączeniem czujnika lub przerwą w obwodzie.',
     'user_advice': 'Zapisz kod i odczyty, zgłoś problem do serwisu REQNET. Nie rozłączaj czujników ani nie otwieraj '
                    'części elektrycznej.',
     'installer_advice': 'Zweryfikuj czujnik, przewody, połączenia i wejście pomiarowe zgodnie z dokumentacją '
                         'serwisową danego modelu.'},
 3: {'label': 'Czujnik temperatury czerpni',
     'description': 'Centrala sygnalizuje nieprawidłowy pomiar temperatury w kanale doprowadzającym powietrze z '
                    'zewnątrz.',
     'cause': 'Możliwe uszkodzenie czujnika lub jego połączeń. Odczyt powyżej 55°C może być związany ze zwarciem, a '
              'poniżej −35°C z odłączeniem czujnika lub przerwą w obwodzie.',
     'user_advice': 'Zapisz kod i odczyty, zgłoś problem do serwisu REQNET. Nie rozłączaj czujników ani nie otwieraj '
                    'części elektrycznej.',
     'installer_advice': 'Zweryfikuj czujnik, przewody, połączenia i wejście pomiarowe zgodnie z dokumentacją '
                         'serwisową danego modelu.'},
 4: {'label': 'Czujnik temperatury wyrzutni',
     'description': 'Centrala sygnalizuje nieprawidłowy pomiar temperatury w kanale odprowadzającym powietrze na '
                    'zewnątrz.',
     'cause': 'Możliwe uszkodzenie czujnika lub jego połączeń. Odczyt powyżej 55°C może być związany ze zwarciem, a '
              'poniżej −35°C z odłączeniem czujnika lub przerwą w obwodzie.',
     'user_advice': 'Zapisz kod i odczyty, zgłoś problem do serwisu REQNET. Nie rozłączaj czujników ani nie otwieraj '
                    'części elektrycznej.',
     'installer_advice': 'Zweryfikuj czujnik, przewody, połączenia i wejście pomiarowe zgodnie z dokumentacją '
                         'serwisową danego modelu.'},
 5: {'label': 'Czujnik temperatury za nagrzewnicą lub chłodnicą',
     'description': 'Nieprawidłowy odczyt temperatury za urządzeniem kanałowym.',
     'cause': 'Możliwe uszkodzenie czujnika lub jego połączeń. Odczyt powyżej 55°C może być związany ze zwarciem, a '
              'poniżej −35°C z odłączeniem czujnika lub przerwą w obwodzie. Przyczyną może być również niezgodność '
              'konfiguracji wyposażenia z rzeczywistą instalacją.',
     'user_advice': 'Ustal, czy instalacja rzeczywiście posiada wyposażenie w postaci nagrzewnicy lub chłodnicy '
                    'kanałowej. Jeżeli go nie ma, poproś instalatora o weryfikację konfiguracji. Nie wyłączaj '
                    'aktywnego wyposażenia ani ochrony urządzenia w celu usunięcia komunikatu.',
     'installer_advice': 'Sprawdź połączenie oraz sprawność czujnika; wymień uszkodzony element zgodnie z instrukcją. '
                         'Zweryfikuj konfigurację peryferiów względem faktycznego wyposażenia; korektę wykonuj tylko '
                         'po potwierdzeniu.'},
 6: {'label': 'Czujnik GWC',
     'description': 'Centrala zgłasza problem z kanałowym czujnikiem temperatury związanym z gruntowym wymiennikiem '
                    'ciepła.',
     'cause': 'Możliwe uszkodzenie czujnika lub jego połączeń. Odczyt powyżej 55°C może być związany ze zwarciem, a '
              'poniżej −35°C z odłączeniem czujnika lub przerwą w obwodzie. Przyczyną może być również niezgodność '
              'konfiguracji wyposażenia z rzeczywistą instalacją.',
     'user_advice': 'Ustal, czy instalacja rzeczywiście posiada wyposażenie w postaci gruntowego wymiennika ciepła '
                    '(GWC). Jeżeli go nie ma, poproś instalatora o weryfikację konfiguracji. Nie wyłączaj aktywnego '
                    'wyposażenia ani ochrony urządzenia w celu usunięcia komunikatu.',
     'installer_advice': 'Sprawdź połączenie oraz sprawność czujnika; wymień uszkodzony element zgodnie z instrukcją. '
                         'Zweryfikuj konfigurację peryferiów względem faktycznego wyposażenia; korektę wykonuj tylko '
                         'po potwierdzeniu.'},
 7: {'label': 'Przegrzanie za nagrzewnicą',
     'description': 'Centrala zgłasza nadmierną temperaturę za nagrzewnicą wtórną.',
     'cause': 'Nieprawidłowość może wystąpić, gdy temperatura powietrza za aktywną nagrzewnicą wtórną przekracza 55°C. '
              'Dokładna przyczyna przegrzania wymaga diagnostyki.',
     'user_advice': 'Nie wymuszaj pracy nagrzewnicy ani nie obchodź zabezpieczeń. Skontaktuj się z instalatorem lub '
                    'serwisem; przy oznakach przegrzania postępuj zgodnie z instrukcją bezpieczeństwa urządzenia.',
     'installer_advice': 'Zweryfikuj odczyt temperatury, przepływ i działanie nagrzewnicy oraz jej zabezpieczeń według '
                         'instrukcji serwisowej.'},
 8: {'label': 'Niska temperatura za chłodnicą',
     'description': 'Centrala sygnalizuje zbyt niską temperaturę powietrza za aktywną chłodnicą.',
     'cause': 'Nieprawidłowość może wystąpić przy temperaturze powietrza za aktywną chłodnicą poniżej 18°C. Dokładna '
              'przyczyna nadmiernego schłodzenia wymaga diagnostyki.',
     'user_advice': 'Nie zmieniaj nastaw zabezpieczeń w celu usunięcia komunikatu. Jeśli występuje nadal, skontaktuj '
                    'się z instalatorem.',
     'installer_advice': 'Sprawdź poprawność pomiaru temperatury oraz pracę chłodnicy i sterowania zgodnie z '
                         'instrukcją.'},
 9: {'label': 'Niska temperatura wywiewu',
     'description': 'Powietrze odbierane z pomieszczeń ma temperaturę uznaną przez centralę za zbyt niską.',
     'cause': 'Możliwe przyczyny to niska temperatura w budynku lub miejscu montażu centrali oraz straty ciepła w '
              'kanałach. Zabezpieczenie może zadziałać przy temperaturze wywiewu poniżej około 15°C i czerpni poniżej '
              '5°C lub przy temperaturze wywiewu poniżej 10°C. Progi ochrony przed wychłodzeniem mogą zależeć od '
              'nastaw centrali.',
     'user_advice': 'Sprawdź temperaturę w pomieszczeniach i w miejscu montażu centrali. Utrzymuj temperaturę wymaganą '
                    'przez instrukcję urządzenia. Jeśli problem nie ustępuje, zgłoś go instalatorowi.',
     'installer_advice': 'Sprawdź izolację kanałów, warunki montażu i odczyty czujników; zweryfikuj konfigurację '
                         'ochrony przed wychłodzeniem bez samowolnej zmiany progów.'},
 10: {'label': 'Ochrona przed wykraplaniem',
      'description': 'Centrala informuje o ochronie wymiennika przed nadmierną wilgotnością; maksymalny przepływ może '
                     'zostać ograniczony.',
      'cause': 'Ochrona może zadziałać przy wilgotności powyżej 70% i temperaturze czerpni poniżej 0°C. Takie warunki '
               'sprzyjają wykraplaniu wilgoci w wymienniku.',
      'user_advice': 'Obserwuj pracę urządzenia i warunki wilgotnościowe. Sama aktywacja ochrony nie przesądza o '
                     'awarii. Nie wyłączaj zabezpieczenia; przy utrzymującym się problemie skonsultuj się z '
                     'instalatorem.',
      'installer_advice': 'Zweryfikuj odczyty czujników, warunki instalacji oraz funkcję ochronną według dokumentacji '
                          'producenta.'},
 11: {'label': 'Ochrona przed zamarzaniem',
      'description': 'Centrala informuje o zabezpieczeniu wymiennika przed szronem i lodem, które mogą ograniczać '
                     'przepływ powietrza.',
      'cause': 'Ujemna temperatura czerpni sprzyja zamarzaniu wilgoci w wymienniku. Z działaniem ochrony mogą wiązać '
               'się temperatura wyrzutni poniżej 4°C lub temperatura nawiewu niższa od temperatury wywiewu o ponad '
               '5°C. Same odczyty nie przesądzają o aktywacji zabezpieczenia.',
      'user_advice': 'W czasie mrozu działanie ochrony może być normalne. Pozostaw zabezpieczenie aktywne. Jeśli '
                     'komunikat utrzymuje się w nietypowych warunkach lub urządzenie przestaje prawidłowo pracować, '
                     'zgłoś to instalatorowi.',
      'installer_advice': 'Sprawdź rzeczywiste odczyty czterech temperatur i działanie funkcji przeciwzamrożeniowej '
                          'zgodnie z instrukcją.'},
 12: {'label': 'Czujnik wilgotności',
      'description': 'Centrala zgłasza nieprawidłowość pomiaru wilgotności w kanale wywiewnym.',
      'cause': 'Możliwe uszkodzenie czujnika lub jego połączeń. Odczyt wilgotności powyżej 100% może wskazywać na '
               'zwarcie, a bardzo niski odczyt (poniżej 5%) na odłączenie czujnika. Pojedynczy odczyt nie wystarcza do '
               'ustalenia przyczyny.',
      'user_advice': 'Zapisz kod i odczyt wilgotności; skontaktuj się z serwisem.',
      'installer_advice': 'Zweryfikuj czujnik, przewody, złącza i zgodność odczytu z pomiarem kontrolnym.'},
 13: {'label': 'Czujnik CO₂',
      'description': 'Centrala zgłasza problem z czujnikiem stężenia CO₂ w wywiewie.',
      'cause': 'Możliwe uszkodzenie czujnika, zwarcie lub przerwa w jego obwodzie. Wysokie stężenie CO₂ może być '
               'rzeczywistym pomiarem i samo w sobie nie świadczy o uszkodzeniu czujnika.',
      'user_advice': 'Sprawdź kod oraz aktualny odczyt. Jeśli CO₂ jest wysokie, zapewnij bezpieczne przewietrzenie '
                     'pomieszczeń. Zgłoś błąd do serwisu.',
      'installer_advice': 'Porównaj odczyt z niezależnym pomiarem i zweryfikuj czujnik oraz połączenia zgodnie z '
                          'instrukcją.'},
 14: {'label': 'Czujnik ciśnienia nawiewu nr 1',
      'description': 'Nieprawidłowy pomiar czujnika ciśnienia nr 1 po stronie nawiewu.',
      'cause': 'Możliwe odłączenie lub uszkodzenie czujnika, brak oczekiwanej różnicy ciśnień lub wynik pomiaru poza '
               'zakresem. Dokładna przyczyna wymaga diagnostyki.',
      'user_advice': 'Zgłoś kod serwisowi. Nie rozłączaj przewodów pomiarowych i nie reguluj czujnika samodzielnie.',
      'installer_advice': 'Zweryfikuj obwód czujnika, połączenia pneumatyczne (jeśli występują) oraz poprawność '
                          'pomiaru zgodnie z instrukcją.'},
 16: {'label': 'Czujnik ciśnienia wywiewu nr 1',
      'description': 'Nieprawidłowy pomiar czujnika ciśnienia nr 1 po stronie wywiewu.',
      'cause': 'Możliwe odłączenie lub uszkodzenie czujnika, brak oczekiwanej różnicy ciśnień lub wynik pomiaru poza '
               'zakresem. Dokładna przyczyna wymaga diagnostyki.',
      'user_advice': 'Zgłoś kod serwisowi. Nie rozłączaj przewodów pomiarowych i nie reguluj czujnika samodzielnie.',
      'installer_advice': 'Zweryfikuj obwód czujnika, połączenia pneumatyczne (jeśli występują) oraz poprawność '
                          'pomiaru zgodnie z instrukcją.'},
 18: {'label': 'Wysokie ciśnienie nawiewu',
      'description': 'Centrala zgłasza podwyższone opory przepływu po stronie nawiewu.',
      'cause': 'Ciśnienie powyżej 300 Pa może wiązać się ze zwiększonymi oporami przepływu powietrza. Możliwe '
               'przyczyny to zabrudzone filtry, niedrożne kanały lub kratki, nieprawidłowe nastawy anemostatów albo '
               'zanieczyszczony wymiennik lub wentylator.',
      'user_advice': 'Sprawdź filtry i wymień zużyte zgodnie z instrukcją. Obejrzyj dostępne z zewnątrz kratki czerpni '
                     'i wyrzutni pod kątem zabrudzeń lub oblodzenia. Nie zmieniaj wyregulowanych nastaw anemostatów. '
                     'Jeśli komunikat nie ustępuje, poproś instalatora o sprawdzenie instalacji.',
      'installer_advice': 'Sprawdź drożność kanałów i elementów nawiewno-wywiewnych, nastawy i zbilansowanie '
                          'instalacji oraz stan wymiennika i wentylatorów. Czyszczenie i regulację wykonuj według '
                          'instrukcji po zabezpieczeniu urządzenia.'},
 20: {'label': 'Wysokie ciśnienie wywiewu',
      'description': 'Centrala zgłasza podwyższone opory przepływu po stronie wywiewu.',
      'cause': 'Ciśnienie powyżej 300 Pa może wiązać się ze zwiększonymi oporami przepływu powietrza. Możliwe '
               'przyczyny to zabrudzone filtry, niedrożne kanały lub kratki, nieprawidłowe nastawy anemostatów albo '
               'zanieczyszczony wymiennik lub wentylator.',
      'user_advice': 'Sprawdź filtry i wymień zużyte zgodnie z instrukcją. Obejrzyj dostępne z zewnątrz kratki czerpni '
                     'i wyrzutni pod kątem zabrudzeń lub oblodzenia. Sprawdź również stan filtrów przy anemostatach '
                     'wywiewnych, jeżeli są zainstalowane. Nie zmieniaj wyregulowanych nastaw anemostatów. Jeśli '
                     'komunikat nie ustępuje, poproś instalatora o sprawdzenie instalacji.',
      'installer_advice': 'Sprawdź drożność kanałów i elementów nawiewno-wywiewnych, nastawy i zbilansowanie '
                          'instalacji oraz stan wymiennika i wentylatorów. Czyszczenie i regulację wykonuj według '
                          'instrukcji po zabezpieczeniu urządzenia.'},
 21: {'label': 'Nadmierne ciśnienie nawiewu',
      'description': 'Centrala zgłasza nadmierne opory przepływu po stronie nawiewu.',
      'cause': 'Ciśnienie powyżej 500 Pa może wiązać się ze zwiększonymi oporami przepływu powietrza. Możliwe '
               'przyczyny to zabrudzone filtry, niedrożne kanały lub kratki, nieprawidłowe nastawy anemostatów albo '
               'zanieczyszczony wymiennik lub wentylator.',
      'user_advice': 'Sprawdź filtry i wymień zużyte zgodnie z instrukcją. Obejrzyj dostępne z zewnątrz kratki czerpni '
                     'i wyrzutni pod kątem zabrudzeń lub oblodzenia. Nie zmieniaj wyregulowanych nastaw anemostatów. '
                     'Jeśli alarm występuje, skontaktuj się z instalatorem lub serwisem.',
      'installer_advice': 'Sprawdź drożność kanałów i elementów nawiewno-wywiewnych, nastawy i zbilansowanie '
                          'instalacji oraz stan wymiennika i wentylatorów. Czyszczenie i regulację wykonuj według '
                          'instrukcji po zabezpieczeniu urządzenia.'},
 22: {'label': 'Nadmierne ciśnienie wywiewu',
      'description': 'Centrala zgłasza nadmierne opory przepływu po stronie wywiewu.',
      'cause': 'Ciśnienie powyżej 500 Pa może wiązać się ze zwiększonymi oporami przepływu powietrza. Możliwe '
               'przyczyny to zabrudzone filtry, niedrożne kanały lub kratki, nieprawidłowe nastawy anemostatów albo '
               'zanieczyszczony wymiennik lub wentylator.',
      'user_advice': 'Sprawdź filtry i wymień zużyte zgodnie z instrukcją. Obejrzyj dostępne z zewnątrz kratki czerpni '
                     'i wyrzutni pod kątem zabrudzeń lub oblodzenia. Sprawdź również stan filtrów przy anemostatach '
                     'wywiewnych, jeżeli są zainstalowane. Nie zmieniaj wyregulowanych nastaw anemostatów. Jeśli alarm '
                     'występuje, skontaktuj się z instalatorem lub serwisem.',
      'installer_advice': 'Sprawdź drożność kanałów i elementów nawiewno-wywiewnych, nastawy i zbilansowanie '
                          'instalacji oraz stan wymiennika i wentylatorów. Czyszczenie i regulację wykonuj według '
                          'instrukcji po zabezpieczeniu urządzenia.'},
 23: {'label': 'Wentylator nawiewny',
      'description': 'Centrala zgłasza nieprawidłowość pracy strony nawiewnej; nie oznacza to automatycznie '
                     'uszkodzenia samego silnika.',
      'cause': 'Możliwe przyczyny to niedomknięta pokrywa, ograniczony przepływ powietrza lub nieprawidłowa praca '
               'wentylatora. Z błędem może wiązać się brak ciśnienia w kanale nawiewnym.',
      'user_advice': 'Sprawdź, czy pokrywa jest domknięta zgodnie z instrukcją, stan filtrów oraz dostępne kratki '
                     'zewnętrzne. Nie uruchamiaj urządzenia z otwartą pokrywą. Jeśli błąd się utrzymuje, zgłoś go '
                     'serwisowi.',
      'installer_advice': 'Zweryfikuj domknięcie pokrywy, drożność instalacji, odczyt ciśnienia, wymiennik, wentylator '
                          'i jego sterowanie zgodnie z dokumentacją serwisową.'},
 24: {'label': 'Wentylator wywiewny',
      'description': 'Centrala zgłasza nieprawidłowość dotyczącą wentylatora wywiewnego.',
      'cause': 'Możliwe nieprawidłowości przepływu powietrza, pomiaru ciśnienia lub pracy wentylatora. Dokładna '
               'przyczyna oraz obwód wymagający sprawdzenia nie są ustalone.',
      'user_advice': 'Sprawdź domknięcie pokrywy, filtry (także przy anemostatach wywiewnych, jeśli są) oraz dostępne '
                     'kratki zewnętrzne. Przy utrzymującym się błędzie skontaktuj się z serwisem.',
      'installer_advice': 'Zidentyfikuj właściwy obwód na podstawie dokumentacji modelu i kodu. Sprawdź pokrywę, '
                          'przepływy, pomiary ciśnienia, stan instalacji i wentylatorów; nie przyjmuj, że przyczyna z '
                          'kodu 23 dotyczy także kodu 24.'},
 25: {'label': 'Nagrzewnica wstępna',
      'description': 'Centrala zgłasza problem związany z nagrzewnicą wstępną.',
      'cause': 'Dokładna przyczyna nie jest ustalona. Konieczna jest weryfikacja pracy nagrzewnicy wstępnej, pomiarów '
               'temperatury oraz zabezpieczeń.',
      'user_advice': 'Nie wymuszaj załączenia grzałki i nie obchodź zabezpieczeń. Zgłoś błąd do serwisu REQNET.',
      'installer_advice': 'Sprawdź działanie nagrzewnicy, pomiar temperatury i zabezpieczenia zgodnie z dokumentacją '
                          'serwisową.'},
 26: {'label': 'Zbliża się wymiana filtrów',
      'description': 'Zbliża się termin planowej wymiany filtrów według licznika centrali.',
      'cause': 'Licznik czasu do planowej wymiany filtrów osiągnął okres przypomnienia. Komunikat nie jest pomiarem '
               'zabrudzenia filtrów.',
      'user_advice': 'Przygotuj komplet filtrów odpowiedni dla modelu. Po rzeczywistej wymianie użyj istniejącej '
                     'funkcji resetu licznika.',
      'installer_advice': 'Dobierz właściwe filtry i w razie potrzeby pomóż użytkownikowi przy wymianie.'},
 27: {'label': 'Wymiana filtrów',
      'description': 'Według licznika centrali upłynął zaplanowany termin wymiany filtrów.',
      'cause': 'Upłynął zaplanowany czas eksploatacji filtrów. Komunikat nie potwierdza ich faktycznego stopnia '
               'zabrudzenia.',
      'user_advice': 'Wymień filtry na odpowiednie dla urządzenia zgodnie z instrukcją. Dopiero po wymianie zresetuj '
                     'licznik w sekcji Filtry.',
      'installer_advice': 'Dobierz odpowiednie filtry i sprawdź stan instalacji, jeśli problem przepływu utrzymuje się '
                          'po wymianie.'},
 28: {'label': 'Napęd bypassu',
      'description': 'Centrala informuje o nieprawidłowości związanej z działaniem siłownika bypassu.',
      'cause': 'Nieprawidłowe działanie bypassu może objawiać się różnicą temperatur czerpni i nawiewu powyżej 5°C po '
               '5 minutach od jego włączenia lub różnicą temperatur wywiewu i nawiewu powyżej 10°C po 5 minutach od '
               'wyłączenia. Same różnice temperatur nie potwierdzają uszkodzenia napędu.',
      'user_advice': 'Zapisz kod, tryb bypassu i temperatury. Nie wymuszaj ruchu siłownika ani wielokrotnie nie '
                     'wysyłaj poleceń. Zgłoś problem serwisowi.',
      'installer_advice': 'Zweryfikuj położenie, napęd i mechanikę bypassu oraz pomiary temperatur, uwzględniając '
                          'ograniczenia ochronne centrali.'},
 29: {'label': 'Pokrywa centrali otwarta',
      'description': 'Centrala zgłasza otwartą lub niedomkniętą pokrywę.',
      'cause': 'Sygnał krańcówki wskazuje na otwartą lub niedomkniętą pokrywę. Jeżeli pokrywa jest prawidłowo '
               'domknięta, możliwa jest nieprawidłowość czujnika lub jego połączeń.',
      'user_advice': 'Domknij pokrywę w sposób przewidziany instrukcją urządzenia. Nie obchodź krańcówki. Jeżeli '
                     'komunikat pozostaje, zgłoś problem serwisowi.',
      'installer_advice': 'Sprawdź mechanizm domknięcia oraz czujnik/krańcówkę zgodnie z instrukcją serwisową.'}}

UNKNOWN_DETAIL = {'label': 'Nieznany kod',
 'description': 'Centrala zgłosiła kod o nieustalonym znaczeniu.',
 'cause': 'Przyczyna nieustalona.',
 'user_advice': 'Zapisz kod, model i wersję firmware; jeśli problem się utrzymuje, skontaktuj się z serwisem.',
 'installer_advice': 'Ustal znaczenie kodu w dokumentacji producenta właściwej dla danego modelu i firmware.'}

def alarm_details(code):
    """No advice for inactive or unavailable codes; unknown positive codes remain generic."""
    if type(code) is not int or code <= 0:
        return None
    return dict(ALARM_DETAILS.get(code, UNKNOWN_DETAIL))
