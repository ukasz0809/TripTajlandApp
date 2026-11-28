# Tajlandia 2026 – interaktywny planer podróży

## Co zawiera
- plan dzień po dniu: 29.11–12.12.2026;
- osobne mapy Bangkoku, Phuket/Phi Phi oraz Pattayi/Koh Larn;
- znaczniki z godziną i opisem oraz linie pokazujące kolejność przystanków;
- nawigację do kolejnego miejsca przez Google Maps;
- katalog atrakcji z cenami, godzinami, najlepszą porą, dojazdem i zapasem czasu;
- notatki do dni i checklistę zapisywane lokalnie na urządzeniu;
- główne zdjęcie aplikacji z załączonej fotografii, pokazane w pełnym kadrze;
- wąski pasek z osadzonym odtwarzaczem YouTube pod nawigacją i nad informacjami o podróży;
- przycisk instalacji widoczny tylko wtedy, gdy przeglądarka udostępnia instalację; po zainstalowaniu aplikacji znika.
- podstawowe informacje o TDAC, Pekinie, parkingu i lotach.

## Ważne ograniczenie
To aplikacja PWA (Progressive Web App), a nie natywny plik APK. Można ją zainstalować na Androidzie z przeglądarki Chrome po udostępnieniu jej pod adresem HTTPS. Nie jest wymagany Sklep Play. Mapa podkładowa OpenStreetMap i odtwarzacz YouTube wymagają internetu. Harmonogram, notatki i checklista działają lokalnie; po pierwszym załadowaniu aplikacja może otwierać się offline, ale bez kafelków mapy.

## Jak uruchomić na komputerze do podglądu
W folderze z plikami uruchom prosty serwer HTTP, np.:

```bash
python -m http.server 8080
```

Następnie otwórz `http://localhost:8080`.

## Jak zainstalować na Androidzie
1. Umieść zawartość folderu na hostingu HTTPS (np. GitHub Pages, Netlify lub własny serwer). Nie wystarczy otworzyć pliku `index.html` bezpośrednio z pamięci telefonu, ponieważ instalacja PWA wymaga bezpiecznego kontekstu HTTPS.
2. Otwórz adres aplikacji w Chrome na Androidzie.
3. Wybierz menu ⋮ → „Zainstaluj aplikację” lub „Dodaj do ekranu głównego”.
4. Po instalacji planer pojawi się jako ikona na ekranie telefonu.

## Dane i prywatność
Notatki oraz checklista są zapisywane w localStorage przeglądarki na tym urządzeniu. Zdjęcie główne jest dołączone do aplikacji. Muzyka jest odtwarzana z oficjalnego odtwarzacza YouTube i nie jest pobierana do aplikacji. Nie są wysyłane do serwera. Mapa korzysta z zewnętrznych kafelków OpenStreetMap, a przyciski nawigacji otwierają Google Maps.

## Uwaga dotycząca dokładności
Czasy, ceny, godziny i rozkłady są danymi orientacyjnymi przeniesionymi z przygotowanego poradnika. Przed wyjazdem należy potwierdzić je u przewoźnika, atrakcji, hotelu i operatora wycieczki. Linie na mapie pokazują kolejność i przybliżone łączniki, nie dokładną trasę drogową ani żeglugową.
