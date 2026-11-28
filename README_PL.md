# Tajlandia 2026 – planer podróży (PWA v3.1)

## Ważne: poprawny katalog publikacji

W tym pakiecie plik `index.html` znajduje się bezpośrednio w katalogu głównym ZIP-a. Po rozpakowaniu należy opublikować **zawartość tego katalogu**, czyli tak, aby adres główny strony otwierał `index.html`.

Nie umieszczaj całego katalogu `Tajlandia_PWA_v3_1` jako podkatalogu wewnątrz starego katalogu strony. Nie może powstać ścieżka w rodzaju `/tajlandia_app/index.html`, jeśli dotychczasowa aplikacja działa pod samym adresem głównym.

## Szybki podgląd online przez Netlify Drop

1. Rozpakuj ZIP na komputerze.
2. Otwórz https://app.netlify.com/drop.
3. Przeciągnij na stronę rozpakowany katalog `Tajlandia_PWA_v3_1` (ten, w którym bezpośrednio widać `index.html`, `styles.css`, `app.js` i folder `assets`). Możesz też przeciągnąć plik ZIP.
4. Netlify utworzy adres kończący się na `netlify.app`. Otwórz go na komputerze i telefonie, aby sprawdzić wygląd. To będzie osobny podgląd, nie zmieni automatycznie starego hostingu.

## Aktualizacja istniejącej strony

- Jeśli używasz Netlify: otwórz projekt → sekcję Deploys → przeciągnij rozpakowany katalog z plikami strony do strefy ręcznego wdrażania.
- Jeśli używasz GitHub Pages: w repozytorium opublikowanej strony zastąp pliki i foldery w katalogu publikacji, tak aby `index.html` pozostał na najwyższym poziomie. Zapisz zmiany i poczekaj na zakończenie publikacji.
- Jeśli używasz innego hostingu: wgraj zawartość katalogu do tego samego katalogu, z którego serwer dotychczas podawał `index.html`.

## Gdy telefon nadal pokazuje starą wersję

1. Otwórz adres aplikacji w Chrome.
2. Wykonaj odświeżenie strony. Na Androidzie można też zamknąć aplikację całkowicie i otworzyć ją ponownie przy włączonym internecie.
3. Jeżeli nadal widzisz starą wersję, usuń dane witryny dla tego adresu w Chrome (Ustawienia → Ustawienia witryn → Wszystkie witryny → wybierz adres → Wyczyść i zresetuj). Następnie otwórz adres ponownie.
4. Jeżeli aplikacja była dodana do ekranu głównego, po wyczyszczeniu danych może być konieczne ponowne dodanie jej do ekranu głównego.

Wersja 3.1 zmienia nazwę pamięci podręcznej Service Workera i odświeża pliki HTML/CSS/JS z sieci, zachowując kopię do pracy offline.

## Co zawiera aplikacja

- Plan dzień po dniu: 29.11–12.12.2026.
- Osobne mapy Bangkoku, Phuket/Phi Phi oraz Pattayi/Koh Larn.
- Katalog atrakcji, ceny, godziny, pora wizyty, dystans, transport i zapas czasu.
- Notatki do dni i checklistę zapisywane lokalnie na urządzeniu.
- Zdjęcie główne z załączonej fotografii.
- Wąski pasek YouTube pod nawigacją i nad informacjami o podróży.
- Ukrywanie przycisku instalacji w zainstalowanym trybie aplikacji.

## Ograniczenia

To PWA, nie natywny plik APK. Do instalacji wymaga adresu HTTPS. Podkład mapy i YouTube wymagają internetu. Linie mapowe pokazują kolejność i orientacyjne łączniki, nie dokładną nawigację uliczną ani żeglugową.


## Nowość w wersji 3.2 – checklista odwiedzonych miejsc

- W nawigacji znajduje się zakładka „Checklista” z atrakcjami z Bangkoku, Phuket i Pattayi.
- Odhaczenie miejsca w „Planie dni”, „Miejscach” albo „Checkliście” aktualizuje pozostałe widoki.
- Po oznaczeniu zapisywana jest lokalna data zaznaczenia, nazwa miejsca zostaje przekreślona, a obok pojawia się data.
- Przy odwiedzonym miejscu można wpisać krótki komentarz (do 180 znaków).
- Dane są zapisywane lokalnie na urządzeniu w przeglądarce (localStorage); nie synchronizują się automatycznie pomiędzy telefonami.
- Odznaczenie miejsca usuwa datę wizyty i status, aby można było skorygować pomyłkę.
