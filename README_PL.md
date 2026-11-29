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


## v3.3 – wspólny dziennik grupy: zdjęcia i postęp na wszystkich telefonach

### Co dodano
- Dodawanie zdjęć do konkretnej atrakcji z telefonu (wybór z galerii lub aparatu).
- Wspólna galeria zdjęć pod atrakcją w widokach „Plan dni”, „Miejsca” i „Checklista”.
- Synchronizacja statusu odwiedzin, dat i komentarzy pomiędzy urządzeniami.
- Odświeżanie zmian na pozostałych telefonach w czasie rzeczywistym (Supabase Realtime).
- Zdjęcia są zmniejszane do maksymalnie 1600 px i zapisywane jako JPEG, limit 5 MB.

### Ważne: potrzebny jest backend w chmurze
Sama statyczna strona PWA i localStorage nie mogą udostępniać zdjęć pomiędzy telefonami. Do wspólnego dziennika wymagany jest projekt Supabase. Paczka zawiera gotowy front-end i plik `supabase-setup.sql`, ale projekt chmurowy należy założyć i skonfigurować samodzielnie.

### Jednorazowa konfiguracja Supabase
1. Załóż projekt na https://supabase.com/ i zapisz hasło bazy danych w bezpiecznym miejscu.
2. W projekcie otwórz **SQL Editor → New query**, wklej cały plik `supabase-setup.sql` i kliknij **Run**.
3. W **Authentication → Users** utwórz jedno wspólne konto grupy (e-mail i hasło). Wszyscy uczestnicy mogą logować się na to konto na swoich telefonach.
4. W ustawieniach Authentication wyłącz publiczne rejestracje / sign-ups. Projekt jest przeznaczony wyłącznie dla zamkniętej grupy; polityki RLS ze skryptu dopuszczają współdzielenie danych przez zalogowanych użytkowników tego projektu.
5. W **Project Settings → API** skopiuj **Project URL** oraz **Publishable key** (albo starszy `anon` key).
6. Otwórz `cloud-config.js` i wstaw te dwie wartości w pola `supabaseUrl` i `supabaseAnonKey`. Nie wstawiaj klucza `service_role`, `secret` ani hasła do bazy danych.
7. Opublikuj zawartość katalogu aplikacji na tym samym hostingu HTTPS, zastępując poprzednie pliki.
8. Otwórz aplikację na każdym telefonie, wejdź w **Praktycznie → Wspólny dziennik podróży** i zaloguj się danymi konta grupy. Ustaw własny podpis na danym telefonie.

### Jak działa współdzielenie
- Wszystkie cztery telefony korzystają ze wspólnego konta grupy i tego samego `CLOUD_TRIP_ID` ustawionego w app.js.
- Postęp, data odwiedzin i komentarz są zapisywane w tabeli `trip_visits`.
- Zdjęcia są przechowywane w prywatnym bucket `thai-trip-photos`, a ich opisy w tabeli `trip_photos`. Do wyświetlania aplikacja pobiera czasowe podpisane adresy zdjęć.
- Zmiany w odwiedzinach i nowe zdjęcia są przesyłane do pozostałych urządzeń przez Supabase Realtime. Jeśli telefon jest offline, lokalny widok nadal działa, ale synchronizacja nastąpi po zalogowaniu i połączeniu z internetem.
- Przy pierwszym logowaniu lokalna checklista z danego telefonu zostaje połączona z danymi chmurowymi. W przypadku konfliktu pierwszeństwo ma rekord już zapisany w chmurze.

### Koszty i ograniczenia
- Plan Supabase Free ma obecnie 1 GB przestrzeni na pliki i limit maksymalnego rozmiaru pojedynczego pliku do 50 MB; aplikacja ogranicza własne zdjęcia do 5 MB po kompresji.
- Bezpłatne projekty mogą zostać wstrzymane po tygodniu niskiej aktywności. Przed wyjazdem sprawdź status projektu w panelu Supabase.
- Użycie transferu i przechowywania ponad limity może wymagać płatnego planu. Sprawdź aktualne limity na https://supabase.com/pricing.
- Konto jest współdzielone, więc aplikacja rozróżnia podpis zdjęcia zapisany lokalnie na danym telefonie, ale nie zapewnia indywidualnych kont ani indywidualnego dostępu dla każdego uczestnika.
- Nie wysyłaj nikomu klucza `service_role`. Klucz publishable/anon może być użyty w aplikacji przeglądarkowej, bo dostęp kontrolują polityki RLS.


## v3.6 – konta gościa (tylko podgląd dla rodziców, siostry i znajomych)

### Jak to działa
- Goście mogą zalogować się na swoje konto gościa w zakładce **Praktycznie** i na żywo oglądać odhaczone atrakcje, daty, komentarze oraz wszystkie zdjęcia grupy.
- Interfejs automatycznie ukrywa u gościa przyciski edycji, dodawania, zamiany i usuwania zdjęć, a zabezpieczenia **RLS** w Supabase blokują zapis także po stronie bazy danych i Storage.

### Jak dodać konto gościa
1. Uruchom zaktualizowany skrypt `supabase-setup.sql` w **Supabase → SQL Editor** (bezpieczny dla dotychczasowych danych i zdjęć).
2. W **Authentication → Users → Add user** utwórz konto dla rodziny (np. `rodzice@tajlandia2026.pl` i hasło; zaznacz **Auto Confirm User**). Jedno konto gościa może być używane jednocześnie przez rodziców i siostrę, albo możesz założyć im osobne adresy.
3. W **SQL Editor** dodaj ten e-mail do listy gości:
   ```sql
   insert into public.trip_guest_emails (email, label)
   values ('rodzice@tajlandia2026.pl', 'Rodzice i siostra')
   on conflict (email) do update set label = excluded.label;
   ```


## v3.7 – animowane wideo główne zamiast statycznego zdjęcia

- Statyczne zdjęcie w górnej sekcji zostało zastąpione zapętlonym wideo `assets/neon-night-main.mp4` (`autoplay`, `loop`, `muted`, `playsinline`).
- Dotychczasowy plik `assets/neon-night-main.webp` pozostał jako rozmyte tło oraz klatka startowa (`poster`), dzięki czemu podczas ładowania wideo nie pojawia się czarny ekran.
- W prawym dolnym rogu wideo dodano przycisk **🔇 Dźwięk / 🔊 Wycisz**, a Service Worker (`sw.js`) obsługuje żądania zakresowe (`Range` / `206 Partial Content`) dla plików wideo.


## v3.8 – nowe panoramiczne wideo główne (16:9)

- Podmieniono plik `assets/neon-night-main.mp4` na nową animację w formacie panoramicznym **16:9 (1280×720, H.264 + AAC)**.
- Wygenerowano nowy plakat i rozmyte tło `assets/neon-night-main.webp` bezpośrednio z pierwszej klatki nowego wideo, aby przejście przy starcie było całkowicie płynne.
- Dostosowano proporcje sekcji `.hero-photo` do formatu **16:9** na telefonach oraz przeniesiono przycisk **🔇 Dźwięk / 🔊 Wycisz** w lewy dolny róg kadru.
- Zaktualizowano pamięć podręczną Service Workera (`tajlandia-planner-v3-8`).
