/* Tajlandia 2026 – planer grupowy. Harmonogram i notatki działają lokalnie; kafelki mapy wymagają internetu. */
const places = [
  {id:'hotel-bkk',region:'bangkok',name:'I Residence Hotel Silom',category:'Hotel / baza',lat:13.7249,lng:100.5304,description:'Wasza baza w Bangkoku. Blisko BTS Chong Nonsi i dzielnicy Silom. Potwierdźcie wcześniejszy check-in/późny przyjazd, przechowanie bagażu i możliwość odświeżenia się po wymeldowaniu.',adult:'—',four:'—',hours:'Zgodnie z rezerwacją',best:'Baza wypadowa przez pobyt w Bangkoku',distance:'Punkt odniesienia',transport:'BTS / taxi / pieszo',buffer:'Potwierdzić z hotelem',cost:0},
  {id:'mahanakhon',region:'bangkok',name:'King Power Mahanakhon SkyWalk',category:'Punkt widokowy',lat:13.7231,lng:100.5289,description:'Taras widokowy z przeszkloną podłogą i panoramą Bangkoku. Dobry punkt na pierwszy wieczór po przylocie.',adult:'ok. 500–1 200 THB',four:'ok. 2 000–4 800 THB',hours:'10:00–00:00; ostatnie wejście według operatora',best:'Około 16:30–18:30, przed i w czasie zachodu słońca',distance:'ok. 300 m od hotelu',transport:'Pieszo, ok. 5–7 min',buffer:'30–45 min na kolejkę; 60–90 min wizyty',cost:1200,source:'Cena zależna od pakietu i pory; sprawdź oficjalny sklep biletowy.'},
  {id:'grand-palace',region:'bangkok',name:'Wielki Pałac i Wat Phra Kaew',category:'Pałac / świątynia',lat:13.7500,lng:100.4913,description:'Najbardziej rozpoznawalny kompleks królewski Bangkoku, obejmujący świątynię Szmaragdowego Buddy. Obowiązuje odpowiedni strój zakrywający ramiona i nogi.',adult:'500 THB',four:'2 000 THB',hours:'Zwykle 08:30–16:30; sprzedaż biletów może kończyć się wcześniej',best:'Na otwarcie, około 08:30 – mniejsze tłumy i niższa temperatura',distance:'ok. 6–7 km od hotelu',transport:'MRT do Sanam Chai + spacer lub taxi / łódź rzeczna',buffer:'30–45 min na dojazd i wejście; 1,5–2 h zwiedzania',cost:500,source:'Godziny i dostępność sprawdź na stronie kompleksu przed wizytą.'},
  {id:'wat-pho',region:'bangkok',name:'Wat Pho – Świątynia Leżącego Buddy',category:'Świątynia',lat:13.7465,lng:100.4927,description:'Świątynia słynąca z ogromnego, pozłacanego posągu Leżącego Buddy, rozbudowanych stup i tradycyjnej architektury.',adult:'300 THB',four:'1 200 THB',hours:'08:30–19:30 (potwierdzić przed wizytą)',best:'Po Wielkim Pałacu, około 10:45–12:00',distance:'ok. 6–7 km od hotelu; blisko Wielkiego Pałacu',transport:'Pieszo z Wielkiego Pałacu, ok. 10–15 min',buffer:'15–20 min przejścia; 60–75 min zwiedzania',cost:300},
  {id:'tha-tien',region:'bangkok',name:'Tha Tien – przystań promowa',category:'Przeprawa',lat:13.7440,lng:100.4894,description:'Przystań po wschodniej stronie rzeki. Stąd można przeprawić się krótkim promem w kierunku Wat Arun.',adult:'Opłata za prom – potwierdzić na miejscu',four:'Zależnie od aktualnej taryfy',hours:'Zależnie od operatora i warunków',best:'Po zwiedzeniu Wat Pho',distance:'Przy Wat Pho / nad rzeką',transport:'Pieszo do przystani; następnie prom',buffer:'15–30 min na dojście i oczekiwanie',cost:0},
  {id:'wat-arun',region:'bangkok',name:'Wat Arun – Świątynia Świtu',category:'Świątynia',lat:13.7437,lng:100.4889,description:'Ikoniczna świątynia na zachodnim brzegu Chao Phraya, z wysoką wieżą ozdobioną porcelaną i ceramiką. Dojście z Tha Tien wymaga przeprawy promowej.',adult:'ok. 200 THB',four:'ok. 800 THB',hours:'Zwykle 08:00–18:00',best:'Wczesne popołudnie, około 14:00–16:00; wieczorem oglądajcie oświetloną świątynię z przeciwnego brzegu',distance:'ok. 7 km od hotelu',transport:'MRT/taxi + prom z Tha Tien',buffer:'30–45 min transferów; 60–90 min zwiedzania',cost:200,source:'Cena skorygowana w poradniku; potwierdzić w oficjalnym źródle przed wyjazdem.'},
  {id:'nagaraphirom',region:'bangkok',name:'Nagaraphirom Park / widok na Wat Arun',category:'Punkt widokowy / wydarzenie',lat:13.7460,lng:100.4908,description:'Miejsce po wschodniej stronie rzeki, z widokiem na Wat Arun. W poradniku wskazane jako potencjalny punkt oglądania festiwalowych pokazów.',adult:'Bezpłatnie',four:'0 THB',hours:'Dostęp zależny od zasad parku i organizacji wydarzenia',best:'Wieczór; przy pokazie przyjść wcześniej',distance:'ok. 7 km od hotelu',transport:'Taxi / MRT + spacer',buffer:'30–60 min zapasu na tłumy i dojście',cost:0,source:'Szczegóły stref wydarzenia i dostępność sprawdzić w komunikatach organizatora.'},
  {id:'chatuchak',region:'bangkok',name:'Chatuchak Weekend Market',category:'Targ',lat:13.7999,lng:100.5505,description:'Ogromny targ weekendowy: ubrania, pamiątki, rękodzieło, lokalne jedzenie i drobiazgi. Wybierz kilka stref zamiast próbować zobaczyć wszystko.',adult:'Bezpłatnie',four:'0 THB',hours:'Pełny targ przede wszystkim sobota–niedziela, zwykle ok. 09:00–18:00',best:'Około 09:30–11:00; w planie wejście o 10:00',distance:'ok. 12 km od hotelu',transport:'BTS/MRT, ok. 35–50 min',buffer:'20–30 min na dojście; 2–3 h na targ',cost:0},
  {id:'jim-thompson',region:'bangkok',name:'Jim Thompson House',category:'Muzeum / dom historyczny',lat:13.7503,lng:100.5287,description:'Tradycyjny tajski dom z kolekcją sztuki i antyków, związany z historią tajskiego jedwabiu. Zwiedzanie domu odbywa się z przewodnikiem.',adult:'ok. 250 THB',four:'ok. 1 000 THB',hours:'Zwykle 10:00–17:00',best:'Około 15:00, po porannym targu',distance:'ok. 4–5 km od hotelu',transport:'BTS / taxi; w okolicy Siam',buffer:'20–30 min dojazdu; 60–90 min wizyty',cost:250},
  {id:'bacc',region:'bangkok',name:'Bangkok Art and Culture Centre (BACC)',category:'Galeria sztuki',lat:13.7465,lng:100.5301,description:'Galeria sztuki współczesnej, fotografii, designu i instalacji. Wystawy czasowe; wybrane wydarzenia mogą być płatne.',adult:'Zwykle bezpłatnie',four:'Zwykle 0 THB',hours:'Zwykle wt.–niedz. 10:00–20:00; poniedziałek zamknięte',best:'Po Jim Thompson House, około 16:45',distance:'ok. 4–5 km od hotelu',transport:'BTS National Stadium',buffer:'15–25 min dojazdu; 60–90 min na wystawy',cost:0},
  {id:'lumphini',region:'bangkok',name:'Lumphini Park',category:'Park',lat:13.7314,lng:100.5417,description:'Zielona przestrzeń w centrum Bangkoku. Dobry punkt na spacer i odpoczynek od ruchliwych ulic.',adult:'Bezpłatnie',four:'0 THB',hours:'Zwykle 04:30–22:00',best:'Rano lub późnym popołudniem; w planie 10:30',distance:'ok. 3–4 km od hotelu',transport:'Taxi / MRT / BTS',buffer:'15–25 min dojazdu; 60–90 min spaceru',cost:0},
  {id:'erawan',region:'bangkok',name:'Erawan Shrine',category:'Sanktuarium',lat:13.7440,lng:100.5400,description:'Znane sanktuarium w rejonie Ratchaprasong, odwiedzane przez mieszkańców i turystów. Wizyta jest krótka.',adult:'Bezpłatnie',four:'0 THB',hours:'Zwykle 06:00–22:00',best:'Przedpołudnie lub wczesny wieczór',distance:'ok. 3 km od hotelu',transport:'BTS do Chit Lom / Ratchadamri + spacer',buffer:'15–20 min dojazdu; 20–30 min wizyty',cost:0},
  {id:'iconsiam',region:'bangkok',name:'ICONSIAM',category:'Centrum handlowe / nabrzeże',lat:13.7266,lng:100.5102,description:'Duże centrum handlowo-gastronomiczne przy rzece. Dobry punkt na kolację, klimatyzację i wieczorne pokazy multimedialne nad Chao Phraya.',adult:'Bezpłatnie',four:'0 THB',hours:'Zwykle 10:00–22:00',best:'16:00–20:00; w planie pokaz przy rzece',distance:'ok. 5 km od hotelu',transport:'BTS + Gold Line lub łódź z Sathorn Pier',buffer:'30–45 min dojazdu; 1,5–2,5 h na miejscu',cost:0},
  {id:'asiatique',region:'bangkok',name:'Asiatique The Riverfront',category:'Nadrzeczny targ / rozrywka',lat:13.7046,lng:100.5034,description:'Kompleks restauracji, sklepów i rozrywki nad rzeką. Można potraktować jako alternatywę lub przedłużenie wieczoru przy ICONSIAM.',adult:'Wstęp bezpłatny',four:'0 THB',hours:'Zwykle 11:00–00:00; lokale mają własne godziny',best:'Wieczorem, około 19:00–21:30',distance:'ok. 6–7 km od hotelu',transport:'BTS do Saphan Taksin + łódź lub taxi',buffer:'30–45 min dojazdu; 1,5–2 h na miejscu',cost:0},
  {id:'yaowarat',region:'bangkok',name:'Chinatown – Yaowarat Road',category:'Street food / nocny spacer',lat:13.7400,lng:100.5100,description:'Neonowe ulice, restauracje i stoiska z jedzeniem. Część straganów działa przede wszystkim wieczorem; w poniedziałki może być mniej otwartych punktów.',adult:'Spacer bezpłatny',four:'0 THB',hours:'Głównie wieczorem; godziny zależne od lokali',best:'18:00–20:00',distance:'ok. 4–5 km od hotelu',transport:'MRT Wat Mangkon + spacer',buffer:'20–35 min dojazdu; 1,5–2 h spaceru',cost:0},
  {id:'octave',region:'bangkok',name:'Octave Rooftop Lounge & Bar',category:'Rooftop bar',lat:13.7233,lng:100.5805,description:'Bar na dachu z panoramą miasta, koktajlami i muzyką. Elegancki wieczór z widokiem; napoje i posiłki płatne osobno.',adult:'Brak stałej potwierdzonej opłaty za wejście',four:'Zależnie od zamówień',hours:'Według operatora zwykle 17:00–02:00',best:'17:00–19:00 na zachód słońca lub później',distance:'ok. 7–8 km od hotelu',transport:'Taxi / BTS Thong Lo',buffer:'30–45 min dojazdu',cost:0,source:'Sprawdź dress code, rezerwację i ewentualne minimum konsumpcyjne.'},
  {id:'sing-sing',region:'bangkok',name:'Sing Sing Theater',category:'Klub nocny',lat:13.7270,lng:100.5710,description:'Klub o teatralnym wystroju, muzyce i imprezowej atmosferze. W poradniku zaplanowany na 10 grudnia po powrocie z Pattayi.',adult:'Zależnie od wydarzenia; wstęp czwartkowy wymaga potwierdzenia',four:'Zależnie od wydarzenia',hours:'Zwykle wieczorem i do późna; sprawdź konkretny program',best:'Po 21:00',distance:'ok. 8 km od hotelu',transport:'Taxi / BTS i spacer',buffer:'20–40 min dojazdu',cost:0,source:'Nie zakładaj darmowego wejścia bez sprawdzenia wydarzenia. Dokument i dress code.'},
  {id:'bkk-airport',region:'bangkok',name:'Suvarnabhumi Airport (BKK)',category:'Lotnisko',lat:13.6900,lng:100.7501,description:'Lotnisko dla przylotu z Pekinu i wylotu na Phuket oraz do Pekinu. Zaplanuj dodatkowy czas na odprawę i dojazd.',adult:'—',four:'—',hours:'Całodobowo',best:'Zgodnie z godziną lotu',distance:'ok. 33 km od I Residence',transport:'Airport Rail Link / taxi / Grab',buffer:'Na lot międzynarodowy przyjedź z odpowiednim zapasem przewoźnika',cost:0},
  {id:'phuket-airport',region:'phuket',name:'Phuket International Airport (HKT)',category:'Lotnisko',lat:8.1132,lng:98.3169,description:'Lotnisko przylotu na Phuket 3 grudnia i wylotu do Bangkoku 5 grudnia. Zaplanuj odbiór bagażu i transfer do Patong.',adult:'—',four:'—',hours:'Całodobowo',best:'Zgodnie z planem lotu',distance:'ok. 35–40 km do Patong',transport:'Smart Bus / taxi / transfer',buffer:'Na lot krajowy zaplanuj przyjazd zgodnie z zaleceniami przewoźnika',cost:0},
  {id:'old-town',region:'phuket',name:'Phuket Old Town – Thalang Road',category:'Historyczne centrum',lat:7.8840,lng:98.3890,description:'Kolorowe kamienice w stylu sino-portugalskim, kawiarnie, galerie i lokalne restauracje. Ulice są ogólnodostępne, lokale mają własne godziny.',adult:'Spacer bezpłatny',four:'0 THB',hours:'Ulice dostępne cały dzień; lokale według własnych godzin',best:'15:00–18:00',distance:'ok. 12–15 km od Patong',transport:'Taxi / Grab, ok. 25–40 min',buffer:'30–45 min dojazdu; 2–3 h spaceru',cost:0},
  {id:'patong',region:'phuket',name:'Patong Beach / Bangla Road',category:'Plaża / życie nocne',lat:7.8960,lng:98.2950,description:'Główna baza proponowana na dwie noce na Phuket. Plaża, restauracje i wieczorne życie w okolicy Bangla Road.',adult:'Plaża bezpłatna; lokale płatne',four:'Zależnie od lokali i usług',hours:'Plaża dostępna dziennie; lokale głównie wieczorem',best:'Popołudnie na plaży; po 20:00 na Bangla Road',distance:'Baza orientacyjna Phuket',transport:'Pieszo w Patong; taxi do innych części wyspy',buffer:'Zależnie od lokalu i ruchu',cost:0},
  {id:'phi-phi-maya',region:'phuket',name:'Maya Bay – Phi Phi Leh',category:'Wyspa / zatoka',lat:7.6790,lng:98.7650,description:'Słynna zatoka z plażą i wapiennymi klifami. Zasady parku narodowego mogą ograniczać kąpiel; należy stosować się do poleceń przewodnika.',adult:'W wycieczce; sprawdź, czy opłata parku jest wliczona',four:'Zależnie od operatora',hours:'Dostępność zależna od parku i warunków',best:'Wczesny poranek, aby ograniczyć tłum',distance:'Wycieczka łodzią z Phuket',transport:'Speedboat z mariny – pakiet zorganizowany',buffer:'Całodniowa wycieczka; godziny na mapie orientacyjne',cost:4100,source:'Kwota 4 100 THB/os. pochodzi z przykładowej oferty operatora, nie jest ceną gwarantowaną.'},
  {id:'pileh',region:'phuket',name:'Pileh Lagoon – Phi Phi Leh',category:'Laguna / rejs',lat:7.7040,lng:98.7700,description:'Malownicza laguna otoczona wapiennymi klifami, zwykle odwiedzana podczas rejsu na Phi Phi.',adult:'W ramach wycieczki; sprawdź pakiet',four:'W ramach wycieczki',hours:'Zależne od operatora i pogody',best:'W trakcie całodniowej wycieczki na Phi Phi',distance:'Wycieczka łodzią z Phuket',transport:'Speedboat / łódź wycieczkowa',buffer:'Część całodniowej wycieczki',cost:0},
  {id:'wat-chalong',region:'phuket',name:'Wat Chalong',category:'Świątynia',lat:7.8470,lng:98.3370,description:'Jedna z najważniejszych świątyń buddyjskich na Phuket, z dekoracyjną pagodą i ozdobnymi wnętrzami. Pamiętaj o skromnym ubiorze.',adult:'Bezpłatnie; datki dobrowolne',four:'0 THB',hours:'Zwykle 07:00–17:00',best:'Około 10:00',distance:'ok. 15 km od Patong',transport:'Taxi / Grab lub kierowca na kilka godzin',buffer:'20–30 min dojazdu; 45–60 min wizyty',cost:0},
  {id:'big-buddha',region:'phuket',name:'Big Buddha – Nakkerd Hill',category:'Punkt widokowy / świątynia',lat:7.8270,lng:98.3120,description:'Monumentalny biały posąg Buddy na wzgórzu z widokiem na południową część wyspy. W poradniku dostępność obiektu była oznaczona jako wymagająca sprawdzenia.',adult:'Brak stabilnie potwierdzonej ceny; możliwy datek',four:'Niepotwierdzone',hours:'Wcześniej podawano ok. 09:00–18:00, koniecznie zweryfikować',best:'Przed południem ze względu na upał i widoczność',distance:'ok. 14–16 km od Patong',transport:'Taxi / Grab / kierowca',buffer:'30–45 min dojazdu; 45–60 min wizyty, jeśli dostępne',cost:0,source:'Koniecznie sprawdź aktualne komunikaty o dostępie i ograniczeniach przed wyjazdem.'},
  {id:'kata',region:'phuket',name:'Kata Beach',category:'Plaża',lat:7.8200,lng:98.2980,description:'Popularna plaża na południowo-zachodnim wybrzeżu Phuket. Dobra na kąpiel, lunch i odpoczynek.',adult:'Bezpłatnie; leżaki/usługi płatne',four:'0 THB za wejście',hours:'Plaża publiczna; warunki kąpieli zależne od morza',best:'Wczesne popołudnie',distance:'ok. 10–12 km od Patong',transport:'Taxi / Grab',buffer:'20–30 min dojazdu; 60–90 min na plażę',cost:0},
  {id:'promthep',region:'phuket',name:'Promthep Cape',category:'Punkt widokowy',lat:7.7580,lng:98.3030,description:'Znany punkt widokowy na południowym krańcu Phuket, popularny podczas zachodu słońca.',adult:'Bezpłatnie',four:'0 THB',hours:'Punkt ogólnodostępny; lokalne warunki mogą się zmieniać',best:'45–60 min przed zachodem słońca',distance:'ok. 20 km od Patong',transport:'Taxi / Grab / kierowca',buffer:'45–60 min dojazdu; 45–60 min na miejscu',cost:0},
  {id:'ekkamai',region:'pattaya',name:'Ekkamai Bus Terminal',category:'Dworzec autobusowy',lat:13.7190,lng:100.5850,description:'Dworzec wschodni w Bangkoku, skąd planowany jest autobus do Pattayi. Kup bilet wcześniej i sprawdź stanowisko odjazdu.',adult:'Przejazd od ok. 144 THB/os. w poradniku',four:'Od ok. 576 THB w jedną stronę',hours:'Rozkład zależny od operatora; kursy w ciągu dnia',best:'Wyjazd około 09:00',distance:'ok. 8 km od I Residence',transport:'Taxi / BTS do Ekkamai',buffer:'20–40 min dojazdu; 2–3 h autobusem',cost:144},
  {id:'sanctuary',region:'pattaya',name:'Sanctuary of Truth',category:'Zabytek / muzeum',lat:12.9720,lng:100.8890,description:'Monumentalna drewniana budowla nad morzem, wypełniona ręcznie rzeźbionymi detalami i symboliką religijną.',adult:'ok. 500 THB (dzienny)',four:'ok. 2 000 THB',hours:'Bilety dzienne zwykle 08:00–17:00; zwiedzanie z przewodnikiem według slotów',best:'15:00–17:00, przed końcem dziennej sesji',distance:'ok. 6–8 km od centrum Pattayi',transport:'Taxi / Grab',buffer:'30–45 min dojazdu; 1,5–2 h zwiedzania',cost:500,source:'Ceny i warianty nocne mogą się zmieniać; sprawdź stronę obiektu.'},
  {id:'walking-street',region:'pattaya',name:'Walking Street Pattaya',category:'Nocne życie',lat:12.9270,lng:100.8720,description:'Najbardziej znana ulica rozrywkowa Pattayi z barami, klubami i muzyką. Sama ulica jest ogólnodostępna, a opłaty zależą od lokalu.',adult:'Ulica bezpłatna; lokale według cenników',four:'Zależnie od lokali',hours:'Wieczorem i do późna; lokale mają indywidualne godziny',best:'Po 19:00',distance:'ok. 3–4 km od Central Pattaya',transport:'Songthaew / taxi',buffer:'10–20 min dojazdu; 2–3 h na wieczór',cost:0},
  {id:'bali-hai',region:'pattaya',name:'Bali Hai Pier',category:'Przystań promowa',lat:12.9250,lng:100.8710,description:'Główna przystań, z której odpływają promy na Koh Larn. Sprawdź tablice z kierunkiem i aktualny rozkład.',adult:'Prom ok. 40 THB/os. w jedną stronę – potwierdzić',four:'Ok. 160 THB w jedną stronę / 320 THB RT',hours:'Rozkład może zależeć od pogody i sezonu',best:'Przyjść 30–40 min przed odpłynięciem',distance:'ok. 3–4 km od centrum Pattayi',transport:'Taxi / songthaew',buffer:'10–20 min dojazdu + 30–40 min zapasu',cost:40},
  {id:'tawaen',region:'pattaya',name:'Tawaen Beach – Koh Larn',category:'Plaża / wyspa',lat:12.9230,lng:100.7870,description:'Jedna z najbardziej znanych plaż Koh Larn, z łatwym dostępem z przystani. Bywa zatłoczona.',adult:'Bezpłatnie; leżaki i sporty wodne płatne',four:'0 THB za wejście',hours:'Plaża publiczna; usługi według operatorów',best:'Rano przed największym ruchem',distance:'Przeprawa promem z Pattayi',transport:'Prom Bali Hai Pier + pieszo / songthaew',buffer:'Prom ok. 35–45 min; sprawdzić ostatni powrót',cost:0},
  {id:'samae',region:'pattaya',name:'Samae Beach – Koh Larn',category:'Plaża / wyspa',lat:12.9070,lng:100.7780,description:'Plaża Koh Larn jako spokojniejsza alternatywa dla Tawaen. Wybierzcie ją jako główny postój lub zamiennik.',adult:'Bezpłatnie; usługi płatne',four:'0 THB za wejście',hours:'Plaża publiczna; usługi według operatorów',best:'Późny poranek i wczesne popołudnie',distance:'Na Koh Larn, przejazd lokalny z przystani',transport:'Songthaew / taxi na wyspie',buffer:'Zależnie od lokalnego transportu',cost:0},
  {id:'tien',region:'pattaya',name:'Tien Beach – Koh Larn',category:'Plaża / wyspa',lat:12.9140,lng:100.7800,description:'Kolejna plaża Koh Larn. W aplikacji zaznaczona jako opcja zamiast Samae Beach — nie ma potrzeby odwiedzać wszystkich plaż jednego dnia.',adult:'Bezpłatnie; usługi płatne',four:'0 THB za wejście',hours:'Plaża publiczna; usługi według operatorów',best:'Późny poranek lub popołudnie',distance:'Na Koh Larn, przejazd lokalny z przystani',transport:'Songthaew / taxi na wyspie',buffer:'Zależnie od lokalnego transportu',cost:0}
];

const days = [
 {id:'2026-11-29',date:'29.11',dow:'Niedz.',region:'Logistyka',title:'Legnica → Warszawa',summary:'Dojazd na lotnisko Chopina i pozostawienie auta na parkingu.',events:[{time:'10:30–11:00',title:'Wyjazd z Legnicy',desc:'Przyjmijcie zapas na niedzielny ruch i ewentualne utrudnienia na A4. Dystans orientacyjny około 411 km.',transport:'Samochód',note:'Nie planujcie dojazdu na ostatnią chwilę.'},{time:'15:00–16:00',title:'Parking przy Lotnisku Chopina',desc:'Wstępnie porównane: parking zewnętrzny przy Hołubcowej i oficjalny P4. Zapiszcie potwierdzenie i numer rezerwacji.',transport:'Parking + transfer',note:'Potwierdźcie dokładne godziny postoju i przewóz 4 osób z bagażami.'},{time:'16:15–16:30',title:'Terminal WAW',desc:'Wejście do terminala, odprawa i kontrola bezpieczeństwa.',transport:'Pieszo',note:'Lot do Pekinu o 19:30.'}]},
 {id:'2026-11-30',date:'30.11',dow:'Pon.',region:'Pekin',title:'Przesiadka w Pekinie',summary:'Przylot PEK o 11:25 i kolejny lot o 20:00. Rekomendacja: pozostać na lotnisku.',events:[{time:'11:25',title:'Przylot do Beijing Capital (PEK)',desc:'Kontrola graniczna, ewentualna procedura tranzytowa i odbiór bagażu — zależnie od zasad połączenia i nadania bagażu.',transport:'Lot',note:'Polacy mogą kwalifikować się do 240-godzinnego tranzytu bezwizowego przy spełnieniu warunków; decyzja należy do służb granicznych.'},{time:'12:00–18:30',title:'Oczekiwanie na lotnisku',desc:'Zakładając formalności, dojazd do centrum i powrót zostawiłyby niewielki margines. Poniedziałek ogranicza także dostępność części głównych atrakcji.',transport:'Na lotnisku',note:'Nie rekomendujemy wyjazdu do centrum przy tym układzie lotów.'},{time:'20:00',title:'PEK → Bangkok (BKK)',desc:'Planowany wylot do Tajlandii.',transport:'Lot',note:'Sprawdźcie terminal, bagaż i kartę pokładową.'}]},
 {id:'2026-12-01',date:'01.12',dow:'Wt.',region:'Bangkok',title:'Pierwszy wieczór w Bangkoku',summary:'Przylot, zakwaterowanie i panorama miasta bez przeładowywania pierwszego dnia.',events:[{time:'12:10',title:'Przylot do BKK',placeId:'bkk-airport',desc:'Przylot z Pekinu. Formalności, bagaż i przejazd do hotelu.',transport:'Lot + taxi / Airport Rail Link',note:'Załóżcie 60–90 min na formalności i 45–75 min na dojazd.'},{time:'14:00–16:30',title:'Hotel i odpoczynek',placeId:'hotel-bkk',desc:'I Residence Hotel Silom. W rezerwacji widnieje check-in 30.11, mimo że lądujecie dopiero 1.12 — koniecznie uprzedźcie hotel o późnym przyjeździe.',transport:'Hotel',note:'Potwierdzić utrzymanie rezerwacji i przechowanie bagażu.'},{time:'17:00–18:30',title:'Mahanakhon SkyWalk',placeId:'mahanakhon',desc:'Taras widokowy i przeszklona platforma. Dobry punkt na pierwszy wieczór.',transport:'Pieszo z hotelu',note:'Sprawdźcie cenę biletu i zarezerwujcie slot przed zachodem słońca.'}]},
 {id:'2026-12-02',date:'02.12',dow:'Śr.',region:'Bangkok',title:'Wielki Pałac, Wat Pho i Wat Arun',summary:'Najważniejsze świątynie historycznego centrum. Wcześniejszy start ma sens ze względu na tłumy.',events:[{time:'08:30–10:30',title:'Wielki Pałac i Wat Phra Kaew',placeId:'grand-palace',desc:'Najważniejszy kompleks królewski i świątynia Szmaragdowego Buddy.',transport:'MRT + spacer / taxi / łódź',note:'Zakryte ramiona i nogi; bilet 500 THB/os. w planie.'},{time:'10:45–12:00',title:'Wat Pho',placeId:'wat-pho',nextMode:'walking',desc:'Leżący Budda i zabytkowy kompleks świątynny.',transport:'Pieszo z pałacu',note:'Bilet orientacyjny 300 THB/os.'},{time:'13:30–14:00',title:'Przejście do Tha Tien i prom',placeId:'tha-tien',nextMode:'ferry',desc:'Dojście do przystani i krótka przeprawa przez Chao Phraya.',transport:'Pieszo + prom',note:'Zachowajcie zapas na oczekiwanie na prom.'},{time:'14:00–16:00',title:'Wat Arun',placeId:'wat-arun',desc:'Świątynia Świtu, charakterystyczna wieża zdobiona ceramiką.',transport:'Prom + pieszo',note:'Orientacyjna cena w aplikacji 200 THB/os.; sprawdźcie ponownie cennik.'},{time:'19:50',title:'Pokaz dronów – Vijit Chao Phraya',placeId:'nagaraphirom',desc:'Wydarzenie festiwalowe nad rzeką, jeśli odbędzie się zgodnie z opublikowanym harmonogramem.',transport:'Taxi / spacer / łódź',note:'Strefy dostępu i godziny pokazów potwierdzić u organizatora; przyjść wcześniej.'}]},
 {id:'2026-12-03',date:'03.12',dow:'Czw.',region:'Phuket',title:'Lot na Phuket i Old Town',summary:'Przelot do Phuket, zakwaterowanie w okolicy Patong i spokojny spacer po historycznym centrum.',events:[{time:'07:30',title:'Wyjazd na lotnisko BKK',placeId:'bkk-airport',desc:'Lotnisko Suvarnabhumi. W planie roboczym lot PG275 o 10:25.',transport:'Taxi / Grab',note:'Potwierdźcie lot, terminal, bagaż i godzinę odprawy.'},{time:'10:25–12:00',title:'Lot BKK → HKT',placeId:'phuket-airport',desc:'Planowany bezpośredni rejs Bangkok Airways PG275.',transport:'Samolot',note:'Rozkład jest roboczy — wiążąca jest rezerwacja przewoźnika.'},{time:'15:00–18:00',title:'Phuket Old Town',placeId:'old-town',desc:'Thalang Road, kolorowe kamienice, kawiarnie i lokalne jedzenie.',transport:'Taxi / Grab',note:'Odbiór z lotniska i hotelu zależy od wybranej lokalizacji noclegu.'},{time:'Wieczór',title:'Patong Beach i Bangla Road',placeId:'patong',desc:'Kolacja, plaża i opcjonalne pierwsze wyjście.',transport:'Taxi / pieszo po Patong',note:'Ustalcie wcześniej miejsce i godzinę powrotu do hotelu.'}]},
 {id:'2026-12-04',date:'04.12',dow:'Pt.',region:'Phuket',title:'Phi Phi Islands – całodniowy rejs',summary:'Największa wycieczka przyrodnicza wyjazdu. Warto wstać wcześnie, aby uniknąć największych tłumów.',events:[{time:'06:30',title:'Odbiór z hotelu',placeId:'patong',nextMode:'boat',desc:'Transfer do mariny zgodnie z potwierdzeniem operatora.',transport:'Transfer operatora',note:'Dzień wcześniej potwierdźcie godzinę odbioru i punkt zbiórki.'},{time:'07:30–15:30',title:'Phi Phi – Maya Bay',placeId:'phi-phi-maya',nextMode:'boat',desc:'Speedboat, plaże, zatoki, snorkeling i lunch według programu operatora. Pileh Lagoon jest drugim kluczowym punktem wycieczki.',transport:'Speedboat',note:'Przykładowa oferta w poradniku: 4 100 THB/os. Sprawdźcie, czy opłata parku narodowego i transfer są w cenie.'},{time:'11:00–13:00',title:'Pileh Lagoon',placeId:'pileh',nextMode:'boat',desc:'Laguna otoczona wapiennymi klifami, odwiedzana podczas rejsu na Phi Phi.',transport:'Speedboat',note:'Kolejność przystanków zależy od operatora.'},{time:'15:30–16:30',title:'Powrót do Patong',placeId:'patong',desc:'Powrót do hotelu i odpoczynek.',transport:'Transfer operatora',note:'Plan może ulec zmianie z powodu pogody i warunków morskich.'}]},
 {id:'2026-12-05',date:'05.12',dow:'Sob.',region:'Phuket',title:'Południowe Phuket i lot do Bangkoku',summary:'Świątynia, punkt widokowy, plaża i przylot do Bangkoku późnym wieczorem.',events:[{time:'10:00–11:00',title:'Wat Chalong',placeId:'wat-chalong',desc:'Ważna świątynia buddyjska i ozdobna pagoda.',transport:'Taxi / kierowca',note:'Skromny ubiór; wizyta około 45–60 min.'},{time:'11:30–12:30',title:'Big Buddha',placeId:'big-buddha',desc:'Punkt widokowy na wzgórzu Nakkerd. Dostęp do obiektu wymaga ponownego potwierdzenia.',transport:'Taxi / kierowca',note:'Nie jedźcie bez sprawdzenia aktualnego statusu otwarcia.'},{time:'14:00–15:30',title:'Kata Beach',placeId:'kata',desc:'Odpoczynek, lunch i kąpiel, jeśli pozwalają warunki morza.',transport:'Taxi / kierowca',note:'Zostawcie czas na prysznic i odebranie bagaży.'},{time:'16:30–18:00',title:'Promthep Cape',placeId:'promthep',desc:'Punkt widokowy na południowym krańcu Phuket.',transport:'Taxi / kierowca',note:'Nie przeciągajcie wizyty kosztem transferu na lotnisko.'},{time:'19:45–20:00',title:'Przyjazd na lotnisko HKT',placeId:'phuket-airport',desc:'Planowany lot PG280 o 22:00 do BKK.',transport:'Taxi / Grab',note:'Potwierdźcie godzinę lotu i margines wymagany przez przewoźnika.'},{time:'22:00–23:35',title:'Lot HKT → BKK',placeId:'bkk-airport',desc:'Planowany bezpośredni rejs Bangkok Airways PG280.',transport:'Samolot',note:'Po przylocie transfer do hotelu w Bangkoku.'}]},
 {id:'2026-12-06',date:'06.12',dow:'Niedz.',region:'Bangkok',title:'Chatuchak, Jim Thompson House i BACC',summary:'Niedziela na targu i w muzeach. Dzień łączy północ miasta z okolicą Siam.',events:[{time:'10:00–13:00',title:'Chatuchak Weekend Market',placeId:'chatuchak',desc:'Targ, pamiątki, ubrania, rękodzieło i street food.',transport:'BTS / MRT',note:'Najlepiej rozpocząć wcześniej; targ jest duży i może być gorąco.'},{time:'15:00–16:30',title:'Jim Thompson House',placeId:'jim-thompson',desc:'Tradycyjny dom, kolekcja sztuki i historia tajskiego jedwabiu.',transport:'BTS / taxi',note:'Sprawdźcie ostatnią godzinę wejścia i dostępność wycieczek z przewodnikiem.'},{time:'16:45–18:30',title:'BACC',placeId:'bacc',desc:'Sztuka współczesna, fotografia i wystawy czasowe.',transport:'Pieszo / BTS',note:'Poniedziałki galeria jest zwykle zamknięta; dziś niedziela.'},{time:'Opcjonalnie 19:00',title:'Octave Rooftop',placeId:'octave',desc:'Rooftop na zachód słońca lub wieczorne drinki.',transport:'Taxi / BTS',note:'Sprawdź dress code, rezerwację i ewentualne minimum konsumpcyjne.'}]},
 {id:'2026-12-07',date:'07.12',dow:'Pon.',region:'Bangkok',title:'Lumphini, Erawan i nadrzeczny Bangkok',summary:'Spokojniejszy dzień: park, sanktuarium, centrum handlowe i wieczorne światła nad rzeką.',events:[{time:'10:30–12:00',title:'Lumphini Park',placeId:'lumphini',desc:'Spacer i odpoczynek w zielonej części miasta.',transport:'Taxi / MRT / BTS',note:'W środku dnia może być gorąco; zabierzcie wodę.'},{time:'12:00–12:30',title:'Erawan Shrine',placeId:'erawan',desc:'Krótkie odwiedziny sanktuarium w rejonie Ratchaprasong.',transport:'BTS / spacer',note:'Szanujcie lokalne zwyczaje i nie blokujcie przejść.'},{time:'16:00–18:30',title:'ICONSIAM',placeId:'iconsiam',nextMode:'ferry',desc:'Jedzenie, zakupy i nadrzeczny spacer.',transport:'BTS + Gold Line lub łódź',note:'Według wcześniejszego harmonogramu festiwalu pokazy przy rzece mogły rozpoczynać się od 18:30 — sprawdźcie aktualny rozkład.'},{time:'19:30–21:30',title:'Asiatique – opcjonalnie',placeId:'asiatique',desc:'Nadrzeczny targ, restauracje i spacer. Alternatywnie wybierzcie Chinatown, nie musicie odwiedzać obu miejsc.',transport:'Łódź / taxi',note:'Wybierzcie ICONSIAM albo Asiatique, jeśli będziecie zmęczeni.'}]},
 {id:'2026-12-08',date:'08.12',dow:'Wt.',region:'Pattaya',title:'Przejazd do Pattayi i Sanctuary of Truth',summary:'Autobus z Ekkamai, zakwaterowanie i popołudniowe zwiedzanie drewnianej świątyni.',events:[{time:'08:00',title:'Wyjazd z hotelu na Ekkamai',placeId:'ekkamai',desc:'Dojazd na dworzec autobusowy w Bangkoku.',transport:'Taxi / BTS',note:'Kupcie bilet wcześniej i potwierdźcie stanowisko.'},{time:'09:00–11:30',title:'Autobus Bangkok → Pattaya',placeId:'sanctuary',desc:'Przejazd zwykle około 2–3 godziny; ruch drogowy może wydłużyć podróż.',transport:'Autobus',note:'Cena w poradniku od ok. 144 THB/os. — potwierdzić u operatora.'},{time:'15:00–17:30',title:'Sanctuary of Truth',placeId:'sanctuary',desc:'Monumentalna drewniana budowla z ręcznie rzeźbionymi detalami.',transport:'Taxi / Grab',note:'Sprawdźcie cennik, ostatnie wejście i godziny oprowadzania.'},{time:'19:00–późno',title:'Walking Street Pattaya',placeId:'walking-street',desc:'Bary, kluby i nocne życie Pattayi. Sama ulica jest bezpłatna, lokale mają własne zasady.',transport:'Songthaew / taxi',note:'Ustalcie punkt spotkania i sposób powrotu do hotelu.'}]},
 {id:'2026-12-09',date:'09.12',dow:'Śr.',region:'Pattaya',title:'Koh Larn – dzień na wyspie',summary:'Prom z Pattayi, plażowanie i powrót przed ostatnimi kursami.',events:[{time:'08:30–09:00',title:'Bali Hai Pier',placeId:'bali-hai',nextMode:'ferry',desc:'Przyjdźcie odpowiednio wcześniej, znajdźcie właściwy prom i kupcie bilety.',transport:'Taxi / songthaew',note:'Rozkład i ostatni prom mogą się zmieniać z powodu pogody.'},{time:'09:40–12:00',title:'Tawaen Beach',placeId:'tawaen',nextMode:'driving',desc:'Najbardziej znana plaża Koh Larn, z łatwym dostępem z przystani.',transport:'Prom + pieszo',note:'Rano bywa mniej tłoczno; leżaki i sporty wodne płatne.'},{time:'12:00–15:30',title:'Samae Beach lub Tien Beach',placeId:'samae',nextMode:'ferry',desc:'Wybierzcie jedną z plaż jako alternatywę lub drugi postój. Nie trzeba odwiedzać obu.',transport:'Songthaew / lokalne taxi',note:'Tien Beach jest alternatywą – wybór zależy od pogody i tłumów.'},{time:'16:00–17:00',title:'Prom powrotny do Pattayi',placeId:'bali-hai',desc:'Wróćcie z zapasem i nie czekajcie na ostatni możliwy kurs.',transport:'Prom',note:'Bilet orientacyjny 40 THB/os. w jedną stronę; potwierdzić na miejscu.'}]},
 {id:'2026-12-10',date:'10.12',dow:'Czw.',region:'Bangkok',title:'Powrót do Bangkoku i Sing Sing Theater',summary:'Powrót autobusem, odpoczynek i klubowy wieczór w Bangkoku.',events:[{time:'12:00–14:00',title:'Autobus Pattaya → Ekkamai',placeId:'ekkamai',desc:'Wybierzcie połączenie z zapasem na korki i dojazd do hotelu.',transport:'Autobus',note:'Rozkład i czas przejazdu zależą od operatora i warunków na drodze.'},{time:'15:00–19:30',title:'Hotel i odpoczynek',placeId:'hotel-bkk',desc:'Powrót do I Residence Silom, prysznic i kolacja.',transport:'Taxi / BTS',note:'Zostawcie czas na ewentualne opóźnienie autobusu.'},{time:'21:00–późno',title:'Sing Sing Theater',placeId:'sing-sing',desc:'Klub nocny w okolicy Sukhumvit. Wcześniejsza wersja planu wskazywała czwartkowe wejście bez opłaty, ale trzeba potwierdzić wydarzenie i aktualne zasady.',transport:'Taxi / BTS',note:'Sprawdźcie dress code, dokument tożsamości, wejściówkę i wydarzenie.'}]},
 {id:'2026-12-11',date:'11.12',dow:'Pt.',region:'Bangkok',title:'Ostatni dzień i lot powrotny',summary:'Wymeldowanie do 12:00, przechowanie bagaży i wieczorny transfer na BKK.',events:[{time:'Do 12:00',title:'Wymeldowanie z I Residence',placeId:'hotel-bkk',desc:'Odbierzcie rachunki, sprawdźcie pokój i zostawcie bagaże, jeśli hotel potwierdzi taką możliwość.',transport:'Hotel',note:'Wcześniej uzgodnijcie przechowanie bagażu i ewentualny dostęp do prysznica.'},{time:'12:00–20:30',title:'Czas wolny i ostatnie zakupy',desc:'Nie planujcie dalekich wycieczek. Zostawcie margines na odpoczynek, posiłek i odebranie bagaży.',transport:'Lokalnie',note:'Unikajcie atrakcji wymagających sztywnego czasu wejścia.'},{time:'21:00',title:'Wyjazd na lotnisko BKK',placeId:'bkk-airport',desc:'Przejazd z Silom na Suvarnabhumi. Przyjęty zapas drogowy około 45–75 min.',transport:'Taxi / Grab',note:'Lot jest 12.12 o 01:30 — wyjazd na lotnisko następuje jeszcze 11 grudnia.'},{time:'01:30 · 12.12',title:'Lot BKK → PEK',desc:'Nocny lot do Pekinu, przylot planowo 07:10.',transport:'Lot',note:'Miejcie pod ręką potwierdzenia obu odcinków.'}]},
 {id:'2026-12-12',date:'12.12',dow:'Sob.',region:'Powrót',title:'Pekin → Warszawa → Legnica',summary:'Przesiadka na PEK i powrót do Polski.',events:[{time:'07:10',title:'Przylot do Pekinu (PEK)',desc:'Oczekiwanie na kolejny lot. Nie rekomendujemy zwiedzania miasta przy tej przesiadce.',transport:'Lotnisko',note:'Sprawdźcie terminal, bagaż i wymagane ponowne kontrole.'},{time:'14:15',title:'PEK → WAW',desc:'Planowany wylot do Warszawy.',transport:'Lot',note:'Potwierdźcie status lotu i terminal.'},{time:'17:20',title:'Przylot do Warszawy',desc:'Odbiór bagażu i auta z parkingu, następnie powrót do Legnicy.',transport:'Samochód',note:'Po długiej podróży zaplanujcie przerwę przed jazdą.'}]}
];

const checklist = [
 'Potwierdzić późny przyjazd 1.12 i utrzymanie rezerwacji I Residence od 30.11.',
 'Potwierdzić przechowanie dużych walizek w hotelu.',
 'Potwierdzić loty krajowe BKK–HKT–BKK, bagaż i godziny.',
 'Zarezerwować 2 noce w Patong (3–5.12).',
 'Zarezerwować 2 noce w Pattayi (8–10.12).',
 'Zarezerwować wycieczkę Phi Phi i sprawdzić opłaty parku.',
 'Sprawdzić aktualny dostęp do Big Buddha Phuket.',
 'Potwierdzić promy Pattaya–Koh Larn i ostatni kurs powrotny.',
 'Sprawdzić program i zasady wejścia do Sing Sing Theater.',
 'Wypełnić TDAC dla każdego podróżnego w dozwolonym terminie.',
 'Potwierdzić warunki tranzytu w Pekinie i zasady bagażu.',
 'Zarezerwować parking na dokładne godziny 29.11–12.12.'
];

const regionLabels = {bangkok:'Bangkok',phuket:'Phuket i Phi Phi',pattaya:'Pattaya i Koh Larn'};
const regionDays = {bangkok:['2026-12-01','2026-12-02','2026-12-06','2026-12-07','2026-12-10','2026-12-11'],phuket:['2026-12-03','2026-12-04','2026-12-05'],pattaya:['2026-12-08','2026-12-09','2026-12-10']};
const placeById = Object.fromEntries(places.map(p=>[p.id,p]));
// Miejsca techniczne (hotel, lotniska i same punkty przesiadkowe) nie są liczone jako atrakcje do odwiedzenia.
const visitablePlaceIds = new Set(places
  .filter(p=>!['hotel-bkk','tha-tien','bkk-airport','phuket-airport','ekkamai','bali-hai'].includes(p.id))
  .map(p=>p.id));
const VISITED_STORAGE_KEY = 'thai-visited-v1';
const CLOUD_BUCKET = 'thai-trip-photos';
const PENDING_SYNC_KEY = 'thai-cloud-pending-v1';
const CLOUD_TRIP_ID = 'thailand-2026-four-travelers';
let cloudClient = null;
let cloudSession = null;
let cloudChannel = null;
let cloudPhotosByPlace = {};
let cloudReady = false;
let cloudIsGuest = false;
let cloudGuestLabel = '';
let visitSyncTimers = {};
let selectedDay = '2026-12-01';
let map = null;
let mapLayers = [];
let installPrompt = null;

function moneyGroup(place){
  if (!place || !place.cost) return place?.four || '0 THB';
  const four = place.cost*4;
  return `${place.cost.toLocaleString('pl-PL')} THB / ${four.toLocaleString('pl-PL')} THB`;
}
function showToast(message){const t=document.getElementById('toast');t.textContent=message;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2300)}
function readVisited(){
  try { const value=JSON.parse(localStorage.getItem(VISITED_STORAGE_KEY)||'{}'); return value&&typeof value==='object'&&!Array.isArray(value)?value:{}; }
  catch { return {}; }
}
function localDateIso(){
  const d=new Date();
  const y=d.getFullYear(),m=String(d.getMonth()+1).padStart(2,'0'),day=String(d.getDate()).padStart(2,'0');
  return `${y}-${m}-${day}`;
}
function formatVisitDate(iso){
  if(!iso)return '';
  const [y,m,d]=String(iso).split('-');
  return y&&m&&d?`${d}.${m}.${y}`:String(iso);
}
function getVisit(placeId){return readVisited()[placeId]||null;}
function getPlaceSchedule(placeId){
  const rows=[];
  days.forEach(day=>day.events.forEach(event=>{
    if(event.placeId===placeId)rows.push({date:day.date,time:event.time,title:day.title});
  }));
  return rows;
}
function isGuestMode(){return !!(cloudSession && cloudIsGuest);}
function visitEditorMarkup(placeId, compact=false){
  if(!visitablePlaceIds.has(placeId))return '';
  const visit=getVisit(placeId);
  if(isGuestMode()){
    if(!visit){
      return `<div class="visit-editor is-guest ${compact?'compact':''}"><span class="visit-guest-pending">⏳ Jeszcze nieodwiedzone</span></div>`;
    }
    return `<div class="visit-editor is-visited is-guest ${compact?'compact':''}">
      <span class="visit-guest-badge">✓ Odwiedzone${!compact?` · ${formatVisitDate(visit.date)}`:''}</span>
      ${visit.comment?`<p class="visit-guest-comment">${escapeHtml(visit.comment)}</p>`:''}
    </div>`;
  }
  return `<div class="visit-editor ${visit?'is-visited':''} ${compact?'compact':''}">
    <label class="visit-toggle"><input type="checkbox" data-visit-toggle="${escapeHtml(placeId)}" ${visit?'checked':''}><span class="visit-checkmark" aria-hidden="true">${visit?'✓':''}</span><span>${visit?'Odwiedzone':'Odhacz po wizycie'}</span></label>
    ${visit&&!compact?`<span class="visit-date">✓ ${formatVisitDate(visit.date)}</span>`:''}${visit?`<textarea class="visit-comment" data-visit-comment="${escapeHtml(placeId)}" maxlength="180" rows="2" placeholder="Krótki komentarz po wizycie…">${escapeHtml(visit.comment||'')}</textarea>`:''}
  </div>`;
}
function saveVisitComment(placeId,comment){
  if(isGuestMode())return;
  const saved=readVisited();
  if(!saved[placeId])return;
  saved[placeId].comment=comment.slice(0,180);
  localStorage.setItem(VISITED_STORAGE_KEY,JSON.stringify(saved));
  if(cloudClient && cloudSession){
    clearTimeout(visitSyncTimers[placeId]);
    visitSyncTimers[placeId]=setTimeout(()=>syncVisitToCloud(placeId,saved[placeId]),700);
  }
}
function setVisited(placeId,checked){
  if(!visitablePlaceIds.has(placeId))return;
  if(isGuestMode()){showToast('Konto gościa działa w trybie tylko do odczytu.');return;}
  const saved=readVisited();
  if(checked)saved[placeId]={date:localDateIso(),comment:saved[placeId]?.comment||''};
  else delete saved[placeId];
  localStorage.setItem(VISITED_STORAGE_KEY,JSON.stringify(saved));
  if(cloudClient && cloudSession)syncVisitToCloud(placeId,saved[placeId]||null);
  renderDayDetail();
  renderPlaces();
  renderVisitChecklist();
  showToast(checked?'Dodano miejsce do odwiedzonych.':'Przywrócono miejsce do odwiedzenia.');
}
function bindVisitEditors(container=document){
  container.querySelectorAll('[data-visit-toggle]').forEach(input=>input.addEventListener('change',()=>setVisited(input.dataset.visitToggle,input.checked)));
  container.querySelectorAll('[data-visit-comment]').forEach(input=>input.addEventListener('input',()=>saveVisitComment(input.dataset.visitComment,input.value)));
}
function navigate(origin,destination,mode='driving'){
  const url=`https://www.google.com/maps/dir/?api=1&origin=${origin.lat},${origin.lng}&destination=${destination.lat},${destination.lng}&travelmode=${mode}`;
  window.open(url,'_blank','noopener');
}
function eventPlaces(day){return day.events.filter(e=>e.placeId && placeById[e.placeId]);}
function renderDayStrip(){
  const strip=document.getElementById('dayStrip');
  strip.innerHTML=days.map(d=>`<button class="day-btn ${d.id===selectedDay?'active':''}" data-day="${d.id}"><b>${d.date}</b><small>${d.dow} · ${d.region}</small></button>`).join('');
  strip.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{selectedDay=b.dataset.day;renderDayStrip();renderDayDetail();}));
}
function renderDayDetail(){
  const d=days.find(x=>x.id===selectedDay)||days[0];
  const detail=document.getElementById('dayDetail');
  const events=d.events.map((e,i)=>{
    const p=e.placeId?placeById[e.placeId]:null;
    const next=d.events.slice(i+1).find(n=>n.placeId&&placeById[n.placeId]);
    const mode=e.nextMode||'driving';
    const directions=p&&next&&!['ferry','boat','flight'].includes(mode)?`<button class="small-action primary" data-mode="${mode}" data-from="${p.id}" data-to="${next.placeId}">↗ Nawiguj do kolejnego punktu</button>`:'';
    const mapBtn=p?`<button class="small-action" data-focus="${p.id}">⌖ Pokaż na mapie</button>`:'';
    const visited=p&&visitablePlaceIds.has(p.id)&&getVisit(p.id);
    const visitControl=p?visitEditorMarkup(p.id,true):'';
    return `<article class="event ${visited?'visited-event':''}"><div class="event-time">${e.time}</div><div class="event-heading-row"><h4 class="${visited?'visited-name':''}">${e.title}</h4>${visited?`<span class="visit-date">✓ ${formatVisitDate(visited.date)}</span>`:''}</div><p>${e.desc||''}</p><div class="event-meta">${e.transport?`<span class="meta-chip">⇄ ${e.transport}</span>`:''}${p?`<span class="meta-chip">${p.category}</span>`:''}</div>${e.note?`<p style="margin-top:8px;color:#98703a;font-size:11px"><b>Wskazówka:</b> ${e.note}</p>`:''}${visitControl}${p&&visitablePlaceIds.has(p.id)?photoGalleryMarkup(p.id,true):''}<div class="event-actions">${mapBtn}${directions}</div></article>`;
  }).join('');
  const noteKey='note-'+d.id;
  detail.innerHTML=`<div class="day-banner"><div><div class="day-region">${d.date}.2026 · ${d.dow} · ${d.region.toUpperCase()}</div><h3>${d.title}</h3><p>${d.summary}</p></div><div style="font-size:30px">${d.region==='Bangkok'?'🏙️':d.region==='Phuket'?'🏝️':d.region==='Pattaya'?'🌊':'✈️'}</div></div><div class="day-content"><div class="timeline">${events}</div><div class="day-note"><label for="dayNote">${isGuestMode()?'Twoje prywatne notatki na tym urządzeniu (lokalne, niewidoczne dla grupy)':'Wasze notatki do tego dnia (zapisywane na tym urządzeniu)'}</label><textarea id="dayNote" placeholder="Np. numer rezerwacji, godzina odbioru, adres hotelu…">${escapeHtml(localStorage.getItem(noteKey)||'')}</textarea></div></div>`;
  document.getElementById('dayNote').addEventListener('input',e=>localStorage.setItem(noteKey,e.target.value));
  detail.querySelectorAll('[data-focus]').forEach(btn=>btn.addEventListener('click',()=>{const p=placeById[btn.dataset.focus];switchTab('map');document.getElementById('regionSelect').value=p.region;document.getElementById('mapDaySelect').value=d.id;renderMap();setTimeout(()=>focusPlace(p.id),250);}));
  detail.querySelectorAll('[data-from]').forEach(btn=>btn.addEventListener('click',()=>{const a=placeById[btn.dataset.from],b=placeById[btn.dataset.to];navigate(a,b,btn.dataset.mode==='walking'?'walking':'driving');}));
  bindVisitEditors(detail);
  bindPhotoUploads(detail);
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function switchTab(tab){document.querySelectorAll('.nav-btn').forEach(b=>b.classList.toggle('active',b.dataset.tab===tab));document.querySelectorAll('.tab-panel').forEach(p=>p.classList.toggle('active',p.id===`tab-${tab}`));if(tab==='map'){setTimeout(()=>{if(map)map.invalidateSize();else initMap();renderMap();},130);}if(tab==='places')renderPlaces();if(tab==='checklist')renderVisitChecklist();if(tab==='practical')renderCloudPanel();}
document.querySelectorAll('.nav-btn').forEach(b=>b.addEventListener('click',()=>switchTab(b.dataset.tab)));
function iconForRegion(region){return region==='bangkok'?'#2876a7':region==='phuket'?'#2a9c92':'#c78342';}
function initMap(){
  if(typeof L==='undefined'){
    document.getElementById('map').innerHTML='<div style="padding:28px;color:#345;line-height:1.6">Mapa online nie jest teraz dostępna (brak połączenia z usługą mapową). Plan, kolejność i przyciski nawigacji pozostają dostępne poniżej.</div>';
    return;
  }
  map=L.map('map',{scrollWheelZoom:false}).setView([13.0,101.5],5);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© OpenStreetMap'}).addTo(map);
}
function clearMapLayers(){mapLayers.forEach(l=>{if(map)map.removeLayer(l)});mapLayers=[];}
function renderMap(){
  const region=document.getElementById('regionSelect').value;
  const dayFilter=document.getElementById('mapDaySelect').value;
  const daySel=document.getElementById('mapDaySelect');
  const options=days.filter(d=>regionDays[region]?.includes(d.id));
  const old=daySel.value;
  daySel.innerHTML='<option value="all">Wszystkie dni regionu</option>'+options.map(d=>`<option value="${d.id}">${d.date} · ${d.title}</option>`).join('');
  if(old==='all'||options.some(d=>d.id===old))daySel.value=old;else daySel.value='all';
  const actualDay=daySel.value;
  const selectedDays=options.filter(d=>actualDay==='all'||d.id===actualDay);
  if(!map && typeof L!=='undefined')initMap();
  if(!map)return;
  clearMapLayers();
  const bounds=[];
  const markerCount={};
  selectedDays.forEach(d=>{
    const es=eventPlaces(d);
    es.forEach((e,i)=>{
      const p=placeById[e.placeId];
      if(!p||p.region!==region)return;
      markerCount[p.id]=(markerCount[p.id]||0)+1;
      const label=markerCount[p.id];
      const color=iconForRegion(region);
      const icon=L.divIcon({className:'custom-pin-wrap',html:`<div class="pin" style="background:${color}"><span>${label}</span></div>`,iconSize:[27,27],iconAnchor:[13,25]});
      const marker=L.marker([p.lat,p.lng],{icon}).bindPopup(`<b>${escapeHtml(e.time)} · ${escapeHtml(p.name)}</b><br>${escapeHtml(d.date)} – ${escapeHtml(d.title)}<br>${escapeHtml(p.description)}<br><small>${escapeHtml(p.transport||'')}</small>`).addTo(map);
      mapLayers.push(marker);bounds.push([p.lat,p.lng]);
      if(i<es.length-1){
        const n=es.slice(i+1).find(x=>placeById[x.placeId]&&placeById[x.placeId].region===region);
        if(n){const np=placeById[n.placeId];const ferry=['ferry','boat'].includes(e.nextMode||'');const line=L.polyline([[p.lat,p.lng],[np.lat,np.lng]],{color:color,weight:4,opacity:.72,dashArray:ferry?'7 9':null}).addTo(map);line.bindTooltip(`${d.date}: ${p.name} → ${np.name}`);mapLayers.push(line);}
      }
    });
  });
  if(bounds.length){map.fitBounds(bounds,{padding:[35,35],maxZoom:13});}
  else map.setView([13.0,101.5],5);
  renderMapRouteList(selectedDays,region);
}
function renderMapRouteList(selectedDays,region){
  const list=document.getElementById('mapRouteList');
  const cards=[];
  selectedDays.forEach(d=>eventPlaces(d).forEach((e,i)=>{
    const p=placeById[e.placeId];if(!p||p.region!==region)return;
    const next=eventPlaces(d).slice(i+1).find(n=>placeById[n.placeId]&&placeById[n.placeId].region===region);
    cards.push(`<article class="route-card"><span class="route-num">${cards.length+1}</span><div><h4>${d.date} · ${e.time} – ${p.name}</h4><p>${d.title}<br>${p.category} · ${p.distance||''}</p>${next&&!['ferry','boat','flight'].includes(e.nextMode||'driving')?`<a href="https://www.google.com/maps/dir/?api=1&origin=${p.lat},${p.lng}&destination=${placeById[next.placeId].lat},${placeById[next.placeId].lng}&travelmode=${e.nextMode==='walking'?'walking':'driving'}" target="_blank" rel="noopener">Nawiguj do następnego punktu ↗</a>`:next?'<small style="display:block;margin-top:7px;color:#98703a">Przeprawa – sprawdź prom / operatora</small>':''}</div></article>`);
  }));
  list.innerHTML=cards.length?cards.join(''):'<p>Brak przystanków dla wybranego filtra.</p>';
}
function focusPlace(id){const p=placeById[id];if(!p||!map)return;map.setView([p.lat,p.lng],15);}
document.getElementById('regionSelect').addEventListener('change',()=>{document.getElementById('mapDaySelect').value='all';renderMap();});
document.getElementById('mapDaySelect').addEventListener('change',renderMap);
function renderPlaces(){
  const q=document.getElementById('placeSearch').value.toLowerCase().trim();const r=document.getElementById('placeRegion').value;
  const filtered=places.filter(p=>(r==='all'||p.region===r)&&`${p.name} ${p.category} ${p.description}`.toLowerCase().includes(q));
  document.getElementById('placeList').innerHTML=filtered.map(p=>{
    const visit=visitablePlaceIds.has(p.id)?getVisit(p.id):null;
    return `<article class="place-card ${visit?'place-visited':''}"><div class="place-top"><h3 class="${visit?'visited-name':''}">${p.name}</h3><span class="place-tag">${p.category}</span></div><p>${p.description}</p><div class="place-facts"><div><small>CENA · OS. / 4 OS.</small><b>${p.adult} / ${p.four}</b></div><div><small>GODZINY</small><b>${p.hours}</b></div><div><small>NAJLEPSZA PORA</small><b>${p.best}</b></div><div><small>OD BAZY</small><b>${p.distance}</b></div><div><small>TRANSPORT</small><b>${p.transport}</b></div><div><small>ZAPAS CZASU</small><b>${p.buffer}</b></div></div>${p.source?`<p style="font-size:10px;color:#98703a"><b>Do sprawdzenia:</b> ${p.source}</p>`:''}${visitablePlaceIds.has(p.id)?visitEditorMarkup(p.id)+photoGalleryMarkup(p.id):''}<div class="event-actions"><button class="small-action primary" data-map-place="${p.id}">⌖ Pokaż na mapie</button><button class="small-action" data-copy-place="${p.id}">⧉ Kopiuj nazwę</button></div></article>`;
  }).join('');
  document.querySelectorAll('[data-map-place]').forEach(btn=>btn.addEventListener('click',()=>{const p=placeById[btn.dataset.mapPlace];switchTab('map');document.getElementById('regionSelect').value=p.region;document.getElementById('mapDaySelect').value='all';renderMap();setTimeout(()=>focusPlace(p.id),200);}));
  document.querySelectorAll('[data-copy-place]').forEach(btn=>btn.addEventListener('click',()=>{navigator.clipboard?.writeText(placeById[btn.dataset.copyPlace].name).then(()=>showToast('Skopiowano nazwę miejsca')).catch(()=>showToast(placeById[btn.dataset.copyPlace].name));}));
  bindVisitEditors(document.getElementById('placeList'));
  bindPhotoUploads(document.getElementById('placeList'));
}
document.getElementById('placeSearch').addEventListener('input',renderPlaces);
document.getElementById('placeRegion').addEventListener('change',renderPlaces);
function renderVisitChecklist(){
  const q=(document.getElementById('visitSearch')?.value||'').toLowerCase().trim();
  const region=document.getElementById('visitRegion')?.value||'all';
  const status=document.getElementById('visitStatus')?.value||'all';
  const saved=readVisited();
  const all=places.filter(p=>visitablePlaceIds.has(p.id));
  const done=all.filter(p=>saved[p.id]);
  const filtered=all.filter(p=>{
    const visited=!!saved[p.id];
    const matchesRegion=region==='all'||p.region===region;
    const matchesStatus=status==='all'||(status==='done'?visited:!visited);
    const matchesSearch=`${p.name} ${p.category} ${p.description}`.toLowerCase().includes(q);
    return matchesRegion&&matchesStatus&&matchesSearch;
  });
  const progress=all.length?Math.round(done.length/all.length*100):0;
  document.getElementById('visitProgress').textContent=`${done.length}/${all.length}`;
  document.getElementById('visitDoneCount').textContent=done.length;
  document.getElementById('visitTodoCount').textContent=all.length-done.length;
  document.getElementById('visitBar').style.width=`${progress}%`;
  document.getElementById('visitPercent').textContent=`${progress}% atrakcji odwiedzonych`;
  const introEl=document.querySelector('#tab-checklist .visit-intro');
  if(introEl){
    introEl.textContent=isGuestMode()
      ?'Tryb gościa (tylko podgląd): śledzisz postęp wyprawy na żywo. Odwiedzone atrakcje, daty, komentarze oraz zdjęcia grupy aktualizują się automatycznie.'
      :'Zaznaczcie miejsce po wizycie. Aplikacja zapisze datę, przekreśli nazwę i pozwoli dodać krótki komentarz. Postęp jest wspólny dla widoków „Plan dni”, „Miejsca” i tej checklisty.';
  }
  const regionOrder=['bangkok','phuket','pattaya'];
  const groups=regionOrder.map(key=>({key,places:filtered.filter(p=>p.region===key)})).filter(g=>g.places.length);
  document.getElementById('visitChecklist').innerHTML=groups.length?groups.map(group=>`<section class="visit-group"><div class="visit-group-heading"><h3>${regionLabels[group.key]}</h3><span>${group.places.filter(p=>saved[p.id]).length}/${group.places.length} na liście</span></div><div class="visit-group-list">${group.places.map(p=>{
    const visit=saved[p.id];
    const schedule=getPlaceSchedule(p.id);
    const planText=schedule.length?`W planie: ${schedule.map(x=>`${x.date} · ${x.time}`).join(' / ')}`:'Opcjonalnie – poza głównym harmonogramem';
    return `<article class="visit-card ${visit?'is-visited':''}"><div class="visit-card-main"><div class="visit-card-title"><h4 class="${visit?'visited-name':''}">${p.name}</h4><span class="place-tag">${p.category}</span></div><p class="visit-plan">${planText}</p><p class="visit-desc">${p.description}</p></div>${visitEditorMarkup(p.id)}${photoGalleryMarkup(p.id)}</article>`;
  }).join('')}</div></section>`).join(''):'<div class="empty-visits">Nie znaleziono miejsc dla wybranych filtrów.</div>';
  bindVisitEditors(document.getElementById('visitChecklist'));
  bindPhotoUploads(document.getElementById('visitChecklist'));
}
['visitSearch','visitRegion','visitStatus'].forEach(id=>{
  const el=document.getElementById(id);
  el.addEventListener(id==='visitSearch'?'input':'change',renderVisitChecklist);
});

// --- Wspólny dziennik podróży: logowanie, synchronizacja postępu i zdjęć ---
function cloudConfig(){return window.TAJLANDIA_CLOUD||{};}
function cloudConfigured(){const c=cloudConfig();return !!(c.supabaseUrl&&c.supabaseAnonKey&&!String(c.supabaseUrl).includes('UZUPELNIJ')&&!String(c.supabaseAnonKey).includes('UZUPELNIJ'));}
function groupNickname(){return (localStorage.getItem('thai-group-nickname')||'Uczestnik').slice(0,32);}
function renderCloudPanel(){
  const panel=document.getElementById('cloudPanel');
  if(!panel)return;
  if(!cloudConfigured()){
    panel.innerHTML=`<div class="cloud-panel-head"><div><p class="eyebrow dark">WSPÓLNY DZIENNIK PODRÓŻY</p><h3>Zdjęcia i postęp całej grupy</h3></div><span class="cloud-status offline">Niepołączono</span></div><p>Żeby zdjęcia i odhaczone atrakcje były widoczne na wszystkich czterech telefonach (oraz dla gości), trzeba jednorazowo podłączyć bezpłatny projekt Supabase. Instrukcja i plik SQL znajdują się w README_PL.md oraz supabase-setup.sql.</p><div class="cloud-note">Po konfiguracji uczestnicy logują się na konto grupy, a rodzina lub znajomi na konto gościa (tylko podgląd).</div>`;
    return;
  }
  if(!cloudClient){
    panel.innerHTML=`<div class="cloud-panel-head"><div><p class="eyebrow dark">WSPÓLNY DZIENNIK PODRÓŻY</p><h3>Połączenie z chmurą</h3></div><span class="cloud-status offline">Niedostępne</span></div><p>Nie udało się załadować biblioteki synchronizacji. Sprawdź połączenie z internetem i odśwież aplikację.</p>`;
    return;
  }
  if(cloudSession){
    const user=cloudSession.user?.email||'konto grupy';
    if(isGuestMode()){
      const roleNote=cloudGuestLabel?` (${escapeHtml(cloudGuestLabel)})`:'';
      panel.innerHTML=`<div class="cloud-panel-head"><div><p class="eyebrow dark">PODGLĄD PODRÓŻY NA ŻYWO</p><h3>Konto gościa${roleNote}</h3></div><span class="cloud-status guest">👁️ Tylko podgląd</span></div><p>Oglądasz wspólny dziennik wyprawy w trybie tylko do odczytu. Zalogowano: <b>${escapeHtml(user)}</b>. Odwiedzone miejsca, daty, komentarze oraz zdjęcia grupy aktualizują się automatycznie.</p><div class="cloud-account-row"><button class="small-action" id="cloudLogout">Wyloguj</button></div><p class="cloud-hint">Konto gościa pozwala przeglądać plan, postęp i wszystkie zdjęcia grupy bez możliwości ich edycji lub usuwania.</p>`;
      document.getElementById('cloudLogout')?.addEventListener('click',async()=>{await cloudClient.auth.signOut();showToast('Wylogowano z podglądu podróży.');});
      return;
    }
    panel.innerHTML=`<div class="cloud-panel-head"><div><p class="eyebrow dark">WSPÓLNY DZIENNIK PODRÓŻY</p><h3>Grupa jest połączona</h3></div><span class="cloud-status online">● Online</span></div><p>Zdjęcia, daty wizyt i komentarze synchronizują się pomiędzy urządzeniami. Zalogowano: <b>${escapeHtml(user)}</b>.</p><div class="cloud-account-row"><label>Podpis pod dodanymi zdjęciami<input id="cloudNickname" maxlength="32" value="${escapeHtml(groupNickname())}" placeholder="Np. Łukasz"></label><button class="small-action" id="cloudLogout">Wyloguj</button></div><p class="cloud-hint">Uczestnicy wyprawy korzystają z konta grupy (pełna edycja). Rodzina i znajomi mogą otrzymać osobny login gościa (tylko podgląd).</p>`;
    document.getElementById('cloudNickname')?.addEventListener('change',e=>localStorage.setItem('thai-group-nickname',e.target.value.trim().slice(0,32)||'Uczestnik'));
    document.getElementById('cloudLogout')?.addEventListener('click',async()=>{await cloudClient.auth.signOut();showToast('Wylogowano z dziennika grupy.');});
  }else{
    panel.innerHTML=`<div class="cloud-panel-head"><div><p class="eyebrow dark">WSPÓLNY DZIENNIK PODRÓŻY</p><h3>Zaloguj się do dziennika</h3></div><span class="cloud-status offline">● Offline</span></div><p>Uczestnicy wyprawy logują się na konto grupy (pełna edycja). Rodzina lub znajomi mogą zalogować się na <b>konto gościa</b>, aby śledzić zdjęcia i postęp podróży na żywo (tylko podgląd).</p><form id="cloudLoginForm" class="cloud-login-form"><label>E-mail (grupy lub gościa)<input type="email" id="cloudEmail" autocomplete="username" required placeholder="tajlandia@example.com"></label><label>Hasło<input type="password" id="cloudPassword" autocomplete="current-password" required placeholder="Hasło konta"></label><label>Twój podpis (dla uczestników)<input type="text" id="cloudNicknameLogin" maxlength="32" value="${escapeHtml(groupNickname())}" placeholder="Np. Łukasz (gość może zostawić puste)"></label><button class="small-action primary" type="submit">Zaloguj</button></form><p class="cloud-hint">Konta zakłada się w panelu Supabase. Goście z tabeli <code>trip_guest_emails</code> automatycznie uruchamiają się w trybie tylko do odczytu.</p>`;
    document.getElementById('cloudLoginForm')?.addEventListener('submit',async e=>{
      e.preventDefault();
      const email=document.getElementById('cloudEmail').value.trim();
      const password=document.getElementById('cloudPassword').value;
      localStorage.setItem('thai-group-nickname',document.getElementById('cloudNicknameLogin').value.trim().slice(0,32)||'Uczestnik');
      const submit=e.currentTarget.querySelector('button[type="submit"]');submit.disabled=true;submit.textContent='Łączenie…';
      const {error}=await cloudClient.auth.signInWithPassword({email,password});
      submit.disabled=false;submit.textContent='Zaloguj';
      if(error)showToast('Nie udało się zalogować: '+error.message);
    });
  }
}
function formatPhotoDate(iso){
  if(!iso)return '';
  const d=new Date(iso);
  if(Number.isNaN(d.getTime()))return '';
  const day=String(d.getDate()).padStart(2,'0');
  const month=String(d.getMonth()+1).padStart(2,'0');
  const year=d.getFullYear();
  const hours=String(d.getHours()).padStart(2,'0');
  const mins=String(d.getMinutes()).padStart(2,'0');
  return `${day}.${month}.${year} · ${hours}:${mins}`;
}
function photoGalleryMarkup(placeId,compact=false){
  if(!visitablePlaceIds.has(placeId))return '';
  const photos=cloudPhotosByPlace[placeId]||[];
  const configured=cloudConfigured();
  const loggedIn=!!(cloudClient&&cloudSession);
  const thumbs=photos.map((photo,idx)=>`<button type="button" class="shared-photo" data-photo-open="${escapeHtml(placeId)}" data-photo-index="${idx}" aria-label="Otwórz zdjęcie ${idx+1} z ${photos.length}"><img src="${escapeHtml(photo.url||'')}" alt="${escapeHtml(photo.caption||'Zdjęcie '+placeById[placeId].name)}" loading="lazy"><span>${escapeHtml(photo.caption||photo.author_name||'Zdjęcie grupy')}</span></button>`).join('');
  let body='';
  if(!configured)body='<p class="photo-locked">Wspólna galeria będzie dostępna po jednorazowym podłączeniu chmury w zakładce „Praktycznie”.</p>';
  else if(!loggedIn)body='<p class="photo-locked">Zalogujcie się w zakładce „Praktycznie”, aby oglądać wspólne zdjęcia.</p>';
  else if(isGuestMode())body=photos.length?`<div class="shared-photo-grid">${thumbs}</div>`:'<p class="photo-locked">Brak dodanych zdjęć z tego miejsca.</p>';
  else body=`<div class="shared-photo-grid">${thumbs}</div><div class="photo-upload-row"><input type="text" data-photo-caption="${escapeHtml(placeId)}" maxlength="100" placeholder="Krótki opis zdjęć (opcjonalnie)"><div class="photo-upload-buttons"><label class="photo-upload-btn" data-upload-label="gallery"><span>🖼️ Z galerii</span><input type="file" data-photo-upload="${escapeHtml(placeId)}" accept="image/*" multiple></label><label class="photo-upload-btn secondary" data-upload-label="camera"><span>📷 Aparat</span><input type="file" data-photo-upload="${escapeHtml(placeId)}" accept="image/*" capture="environment"></label></div></div><div class="photo-preview-grid" data-photo-preview="${escapeHtml(placeId)}" hidden></div>`;
  return `<section class="photo-panel ${compact?'compact':''}"><div class="photo-panel-heading"><b>📷 Zdjęcia grupy</b><span>${photos.length} ${photos.length===1?'zdjęcie':'zdjęć'}</span></div>${body}</section>`;
}
function renderPhotoPreview(previewEl,files){
  if(!previewEl)return ()=>{};
  const urls=[];
  previewEl.innerHTML='';
  files.forEach(file=>{
    const url=URL.createObjectURL(file);
    urls.push(url);
    const wrap=document.createElement('div');
    wrap.className='photo-preview-item';
    const img=document.createElement('img');
    img.src=url;
    img.alt=file.name||'Podgląd zdjęcia';
    const badge=document.createElement('span');
    badge.className='photo-preview-status';
    badge.textContent='⏳';
    wrap.append(img,badge);
    previewEl.appendChild(wrap);
  });
  previewEl.hidden=files.length===0;
  return ()=>{
    urls.forEach(url=>URL.revokeObjectURL(url));
    previewEl.innerHTML='';
    previewEl.hidden=true;
  };
}
function bindPhotoUploads(container=document){
  container.querySelectorAll('[data-photo-open]').forEach(btn=>btn.addEventListener('click',()=>{
    openPhotoLightbox(btn.dataset.photoOpen,Number(btn.dataset.photoIndex)||0);
  }));
  container.querySelectorAll('[data-photo-upload]').forEach(input=>input.addEventListener('change',async()=>{
    const files=Array.from(input.files||[]);
    if(!files.length)return;
    const placeId=input.dataset.photoUpload;
    const parent=input.closest('.photo-panel');
    const captionInput=parent?.querySelector(`[data-photo-caption="${placeId}"]`);
    const caption=captionInput?.value?.trim()||'';
    const previewEl=parent?.querySelector(`[data-photo-preview="${placeId}"]`);
    const allInputs=parent?Array.from(parent.querySelectorAll('[data-photo-upload]')):[input];
    const galleryTextEl=parent?.querySelector('[data-upload-label="gallery"] span');
    const defaultLabelText=galleryTextEl?galleryTextEl.textContent:'🖼️ Z galerii';

    allInputs.forEach(el=>el.disabled=true);
    const cleanupPreview=renderPhotoPreview(previewEl,files);

    try{
      await uploadGroupPhotos(placeId,files,caption,(done,total)=>{
        if(galleryTextEl)galleryTextEl.textContent=`⏳ ${done}/${total}…`;
        const badges=previewEl?.querySelectorAll('.photo-preview-status');
        if(badges&&badges[done-1])badges[done-1].textContent='✓';
      });
      if(captionInput)captionInput.value='';
    }catch(err){
      showToast('Nie udało się dodać zdjęcia: '+(err?.message||err));
    }finally{
      cleanupPreview();
      if(galleryTextEl)galleryTextEl.textContent=defaultLabelText;
      allInputs.forEach(el=>{el.disabled=false;el.value='';});
    }
  }));
}
let lightboxState={placeId:null,index:0,photoId:null,busy:false,confirmDelete:false};
function ensurePhotoLightbox(){
  let modal=document.getElementById('photoLightbox');
  if(modal)return modal;
  modal=document.createElement('div');
  modal.id='photoLightbox';
  modal.className='photo-lightbox';
  modal.setAttribute('role','dialog');
  modal.setAttribute('aria-modal','true');
  modal.setAttribute('aria-label','Podgląd zdjęcia grupy');
  modal.hidden=true;
  modal.innerHTML=`<div class="lightbox-dialog"><div class="lightbox-top"><div class="lightbox-title"><b id="lightboxPlaceName"></b><small id="lightboxCounter"></small></div><button type="button" class="lightbox-close" id="lightboxCloseBtn" aria-label="Zamknij podgląd">✕</button></div><div class="lightbox-stage"><button type="button" class="lightbox-nav prev" id="lightboxPrevBtn" aria-label="Poprzednie zdjęcie">‹</button><img id="lightboxImg" class="lightbox-img" src="" alt=""><button type="button" class="lightbox-nav next" id="lightboxNextBtn" aria-label="Następne zdjęcie">›</button></div><div class="lightbox-footer"><div class="lightbox-meta"><p id="lightboxCaption"></p><small id="lightboxAuthorDate"></small></div><div class="lightbox-actions" id="lightboxActionsBar"><label class="lightbox-btn primary" id="lightboxReplaceLabel"><span>🔄 Zamień zdjęcie</span><input type="file" id="lightboxReplaceInput" accept="image/*"></label><button type="button" class="lightbox-btn danger" id="lightboxDeleteBtn">🗑️ Usuń zdjęcie</button><a class="lightbox-btn" id="lightboxRawLink" href="#" target="_blank" rel="noopener">↗ Oryginał</a></div><div class="lightbox-confirm" id="lightboxConfirmBar" hidden><span>Na pewno usunąć to zdjęcie z galerii grupy?</span><div class="lightbox-confirm-btns"><button type="button" class="lightbox-btn danger-solid" id="lightboxConfirmDeleteBtn">Tak, usuń</button><button type="button" class="lightbox-btn" id="lightboxCancelDeleteBtn">Anuluj</button></div></div></div></div>`;
  document.body.appendChild(modal);

  modal.addEventListener('click',e=>{
    if(e.target===modal&&!lightboxState.busy)closePhotoLightbox();
  });
  modal.querySelector('#lightboxCloseBtn').addEventListener('click',()=>{
    if(!lightboxState.busy)closePhotoLightbox();
  });
  modal.querySelector('#lightboxPrevBtn').addEventListener('click',()=>{
    if(lightboxState.busy)return;
    const list=cloudPhotosByPlace[lightboxState.placeId]||[];
    if(list.length<2)return;
    lightboxState.index=(lightboxState.index-1+list.length)%list.length;
    lightboxState.photoId=list[lightboxState.index]?.id||null;
    lightboxState.confirmDelete=false;
    renderPhotoLightbox();
  });
  modal.querySelector('#lightboxNextBtn').addEventListener('click',()=>{
    if(lightboxState.busy)return;
    const list=cloudPhotosByPlace[lightboxState.placeId]||[];
    if(list.length<2)return;
    lightboxState.index=(lightboxState.index+1)%list.length;
    lightboxState.photoId=list[lightboxState.index]?.id||null;
    lightboxState.confirmDelete=false;
    renderPhotoLightbox();
  });
  modal.querySelector('#lightboxDeleteBtn').addEventListener('click',()=>{
    if(lightboxState.busy)return;
    lightboxState.confirmDelete=true;
    renderPhotoLightbox();
  });
  modal.querySelector('#lightboxCancelDeleteBtn').addEventListener('click',()=>{
    if(lightboxState.busy)return;
    lightboxState.confirmDelete=false;
    renderPhotoLightbox();
  });
  modal.querySelector('#lightboxConfirmDeleteBtn').addEventListener('click',async()=>{
    if(lightboxState.busy)return;
    const list=cloudPhotosByPlace[lightboxState.placeId]||[];
    const photo=list[lightboxState.index];
    if(!photo)return;
    lightboxState.busy=true;
    renderPhotoLightbox();
    try{
      await deleteGroupPhoto(photo);
      const remaining=cloudPhotosByPlace[lightboxState.placeId]||[];
      lightboxState.busy=false;
      lightboxState.confirmDelete=false;
      if(!remaining.length){
        closePhotoLightbox();
      }else{
        lightboxState.index=Math.min(lightboxState.index,remaining.length-1);
        lightboxState.photoId=remaining[lightboxState.index]?.id||null;
        renderPhotoLightbox();
      }
    }catch(err){
      lightboxState.busy=false;
      renderPhotoLightbox();
      showToast('Nie udało się usunąć zdjęcia: '+(err?.message||err));
    }
  });
  const replaceInput=modal.querySelector('#lightboxReplaceInput');
  replaceInput.addEventListener('change',async()=>{
    const file=replaceInput.files?.[0];
    if(!file||lightboxState.busy)return;
    const list=cloudPhotosByPlace[lightboxState.placeId]||[];
    const oldPhoto=list[lightboxState.index];
    if(!oldPhoto){replaceInput.value='';return;}
    lightboxState.busy=true;
    lightboxState.confirmDelete=false;
    renderPhotoLightbox('⏳ Zamienianie zdjęcia…');
    try{
      const newPhoto=await replaceGroupPhoto(oldPhoto,file);
      const updatedList=cloudPhotosByPlace[lightboxState.placeId]||[];
      const newIdx=newPhoto?updatedList.findIndex(p=>p.id===newPhoto.id):0;
      lightboxState.index=newIdx>=0?newIdx:0;
      lightboxState.photoId=updatedList[lightboxState.index]?.id||null;
      lightboxState.busy=false;
      renderPhotoLightbox();
    }catch(err){
      lightboxState.busy=false;
      renderPhotoLightbox();
      showToast('Nie udało się zamienić zdjęcia: '+(err?.message||err));
    }finally{
      replaceInput.value='';
    }
  });
  document.addEventListener('keydown',e=>{
    const box=document.getElementById('photoLightbox');
    if(!box||box.hidden||lightboxState.busy)return;
    if(e.key==='Escape')closePhotoLightbox();
    else if(e.key==='ArrowLeft')box.querySelector('#lightboxPrevBtn')?.click();
    else if(e.key==='ArrowRight')box.querySelector('#lightboxNextBtn')?.click();
  });
  return modal;
}
function openPhotoLightbox(placeId,index=0){
  const list=cloudPhotosByPlace[placeId]||[];
  if(!list.length)return;
  const safeIndex=Math.max(0,Math.min(index,list.length-1));
  lightboxState={placeId,index:safeIndex,photoId:list[safeIndex]?.id||null,busy:false,confirmDelete:false};
  ensurePhotoLightbox();
  document.body.style.overflow='hidden';
  renderPhotoLightbox();
}
function closePhotoLightbox(){
  const modal=document.getElementById('photoLightbox');
  if(modal)modal.hidden=true;
  lightboxState={placeId:null,index:0,photoId:null,busy:false,confirmDelete:false};
  document.body.style.overflow='';
}
function syncLightboxWithPhotos(){
  const modal=document.getElementById('photoLightbox');
  if(!modal||modal.hidden||!lightboxState.placeId)return;
  const list=cloudPhotosByPlace[lightboxState.placeId]||[];
  if(!list.length){
    closePhotoLightbox();
    return;
  }
  if(lightboxState.photoId){
    const found=list.findIndex(p=>p.id===lightboxState.photoId);
    if(found>=0)lightboxState.index=found;
    else if(lightboxState.index>=list.length)lightboxState.index=list.length-1;
  }
  lightboxState.photoId=list[lightboxState.index]?.id||null;
  renderPhotoLightbox();
}
function renderPhotoLightbox(busyText=''){
  const modal=ensurePhotoLightbox();
  const list=cloudPhotosByPlace[lightboxState.placeId]||[];
  const photo=list[lightboxState.index];
  if(!photo){
    closePhotoLightbox();
    return;
  }
  const placeName=placeById[lightboxState.placeId]?.name||'Zdjęcie grupy';
  modal.querySelector('#lightboxPlaceName').textContent=placeName;
  modal.querySelector('#lightboxCounter').textContent=`${lightboxState.index+1} / ${list.length}`;
  const img=modal.querySelector('#lightboxImg');
  img.src=photo.url||'';
  img.alt=photo.caption||placeName;

  const captionEl=modal.querySelector('#lightboxCaption');
  captionEl.textContent=photo.caption||'';
  captionEl.hidden=!photo.caption;

  const metaParts=[];
  if(photo.author_name)metaParts.push(`Autor: ${photo.author_name}`);
  const formattedDate=formatPhotoDate(photo.created_at);
  if(formattedDate)metaParts.push(formattedDate);
  modal.querySelector('#lightboxAuthorDate').textContent=metaParts.join(' · ');

  const prevBtn=modal.querySelector('#lightboxPrevBtn');
  const nextBtn=modal.querySelector('#lightboxNextBtn');
  prevBtn.hidden=list.length<=1;
  nextBtn.hidden=list.length<=1;
  prevBtn.disabled=lightboxState.busy;
  nextBtn.disabled=lightboxState.busy;

  const guest=isGuestMode();
  if(guest)lightboxState.confirmDelete=false;
  modal.querySelector('#lightboxRawLink').href=photo.url||'#';
  const replaceLabel=modal.querySelector('#lightboxReplaceLabel');
  const replaceLabelSpan=modal.querySelector('#lightboxReplaceLabel span');
  const replaceInput=modal.querySelector('#lightboxReplaceInput');
  const deleteBtn=modal.querySelector('#lightboxDeleteBtn');
  const confirmDeleteBtn=modal.querySelector('#lightboxConfirmDeleteBtn');
  const cancelDeleteBtn=modal.querySelector('#lightboxCancelDeleteBtn');
  const closeBtn=modal.querySelector('#lightboxCloseBtn');

  replaceLabel.hidden=guest;
  deleteBtn.hidden=guest;
  replaceLabelSpan.textContent=busyText||'🔄 Zamień zdjęcie';
  replaceInput.disabled=lightboxState.busy||guest;
  deleteBtn.disabled=lightboxState.busy||guest;
  confirmDeleteBtn.disabled=lightboxState.busy||guest;
  confirmDeleteBtn.textContent=lightboxState.busy?'Usuwanie…':'Tak, usuń';
  cancelDeleteBtn.disabled=lightboxState.busy;
  closeBtn.disabled=lightboxState.busy;

  const actionsBar=modal.querySelector('#lightboxActionsBar');
  const confirmBar=modal.querySelector('#lightboxConfirmBar');
  actionsBar.hidden=lightboxState.confirmDelete;
  confirmBar.hidden=!lightboxState.confirmDelete||guest;

  modal.hidden=false;
}
async function decodeImageSource(file){
  try{
    return await createImageBitmap(file);
  }catch{
    const url=URL.createObjectURL(file);
    try{
      const img=await new Promise((resolve,reject)=>{
        const el=new Image();
        el.onload=()=>resolve(el);
        el.onerror=()=>reject(new Error('Nie można odczytać tego zdjęcia. Spróbuj zapisać je jako JPG.'));
        el.src=url;
      });
      return img;
    }finally{
      URL.revokeObjectURL(url);
    }
  }
}
async function compressPhoto(file){
  const isImage=file.type.startsWith('image/')||/\.(jpe?g|png|webp|gif|bmp|heic|heif)$/i.test(file.name||'');
  if(!isImage)throw new Error('Wybierz plik graficzny.');
  const source=await decodeImageSource(file);
  const srcWidth=source.width||source.naturalWidth;
  const srcHeight=source.height||source.naturalHeight;
  const max=1600,scale=Math.min(1,max/Math.max(srcWidth,srcHeight));
  const canvas=document.createElement('canvas');
  canvas.width=Math.round(srcWidth*scale);
  canvas.height=Math.round(srcHeight*scale);
  const ctx=canvas.getContext('2d',{alpha:false});
  ctx.drawImage(source,0,0,canvas.width,canvas.height);
  source.close?.();
  const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',0.82));
  if(!blob)throw new Error('Nie udało się przygotować zdjęcia.');
  if(blob.size>5*1024*1024)throw new Error('Zdjęcie po kompresji przekracza 5 MB.');
  return blob;
}
async function uploadSingleGroupPhoto(placeId,file,caption=''){
  const blob=await compressPhoto(file);
  const safePlace=placeId.replace(/[^a-z0-9_-]/gi,'-');
  const path=`${CLOUD_TRIP_ID}/${safePlace}/${Date.now()}-${Math.random().toString(36).slice(2,8)}.jpg`;
  const {error:uploadError}=await cloudClient.storage.from(CLOUD_BUCKET).upload(path,blob,{contentType:'image/jpeg',cacheControl:'3600',upsert:false});
  if(uploadError)throw uploadError;
  const {data:inserted,error:rowError}=await cloudClient.from('trip_photos').insert({trip_id:CLOUD_TRIP_ID,place_id:placeId,storage_path:path,caption:caption.slice(0,100),author_name:groupNickname()}).select('id,place_id,storage_path,caption,author_name,created_at').single();
  if(rowError){
    await cloudClient.storage.from(CLOUD_BUCKET).remove([path]);
    throw rowError;
  }
  return inserted;
}
async function deleteGroupPhoto(photo){
  if(!cloudClient||!cloudSession)throw new Error('Najpierw zalogujcie się do konta grupy w zakładce Praktycznie.');
  if(isGuestMode())throw new Error('Konto gościa działa w trybie tylko do odczytu.');
  if(!photo?.id||!photo?.storage_path)throw new Error('Brak danych zdjęcia do usunięcia.');
  const {error:rowError}=await cloudClient.from('trip_photos').delete().eq('id',photo.id).eq('trip_id',CLOUD_TRIP_ID);
  if(rowError)throw rowError;
  const {error:storageError}=await cloudClient.storage.from(CLOUD_BUCKET).remove([photo.storage_path]);
  if(storageError)console.warn('Storage cleanup warning:',storageError);
  await loadCloudPhotos();
  renderAllPlaceViews();
  showToast('Zdjęcie zostało usunięte.');
}
async function replaceGroupPhoto(oldPhoto,newFile){
  if(!cloudClient||!cloudSession)throw new Error('Najpierw zalogujcie się do konta grupy w zakładce Praktycznie.');
  if(isGuestMode())throw new Error('Konto gościa działa w trybie tylko do odczytu.');
  if(!oldPhoto?.id||!oldPhoto?.place_id)throw new Error('Nie znaleziono zdjęcia do zamiany.');
  const inserted=await uploadSingleGroupPhoto(oldPhoto.place_id,newFile,oldPhoto.caption||'');
  const {error:rowError}=await cloudClient.from('trip_photos').delete().eq('id',oldPhoto.id).eq('trip_id',CLOUD_TRIP_ID);
  if(rowError)console.warn('Old photo DB delete warning:',rowError);
  if(oldPhoto.storage_path){
    const {error:storageError}=await cloudClient.storage.from(CLOUD_BUCKET).remove([oldPhoto.storage_path]);
    if(storageError)console.warn('Old photo storage delete warning:',storageError);
  }
  await loadCloudPhotos();
  renderAllPlaceViews();
  showToast('Zdjęcie zostało zamienione.');
  return inserted;
}
async function uploadGroupPhotos(placeId,files,caption='',onProgress){
  if(!cloudClient||!cloudSession)throw new Error('Najpierw zalogujcie się do konta grupy w zakładce Praktycznie.');
  if(isGuestMode())throw new Error('Konto gościa działa w trybie tylko do odczytu.');
  if(!visitablePlaceIds.has(placeId))throw new Error('Nieznana atrakcja.');
  let uploaded=0;
  let lastError=null;
  for(const file of files){
    try{
      await uploadSingleGroupPhoto(placeId,file,caption);
      uploaded++;
      onProgress?.(uploaded,files.length);
    }catch(err){
      lastError=err;
    }
  }
  if(uploaded>0){
    await loadCloudPhotos();
    renderAllPlaceViews();
  }
  if(lastError&&uploaded===0)throw lastError;
  if(lastError)showToast(`Dodano ${uploaded} z ${files.length} zdjęć (część plików odrzucono).`);
  else showToast(uploaded===1?'Zdjęcie udostępnione całej grupie.':`Udostępniono ${uploaded} zdjęcia całej grupie.`);
}
async function loadCloudPhotos(){
  if(!cloudClient||!cloudSession){cloudPhotosByPlace={};return;}
  const {data,error}=await cloudClient.from('trip_photos').select('id,place_id,storage_path,caption,author_name,created_at').eq('trip_id',CLOUD_TRIP_ID).order('created_at',{ascending:false});
  if(error)throw error;
  const result={};
  for(const row of (data||[])){
    const {data:signed,error:signedError}=await cloudClient.storage.from(CLOUD_BUCKET).createSignedUrl(row.storage_path,60*60*24*6);
    if(signedError)continue;
    (result[row.place_id]??=[]).push({...row,url:signed.signedUrl});
  }
  cloudPhotosByPlace=result;
}
function renderAllPlaceViews(){
  if(document.getElementById('dayDetail'))renderDayDetail();
  if(document.getElementById('placeList'))renderPlaces();
  if(document.getElementById('visitChecklist'))renderVisitChecklist();
}
function readPendingSync(){try{return JSON.parse(localStorage.getItem(PENDING_SYNC_KEY)||'{}')||{};}catch{return {};}}
function writePendingSync(value){localStorage.setItem(PENDING_SYNC_KEY,JSON.stringify(value));}
async function syncVisitToCloud(placeId,visit){
  if(!cloudClient||!cloudSession||isGuestMode())return;
  let result;
  if(visit){
    result=await cloudClient.from('trip_visits').upsert({trip_id:CLOUD_TRIP_ID,place_id:placeId,visited:true,visit_date:visit.date,comment:visit.comment||'',updated_by:cloudSession.user.id,updated_at:new Date().toISOString()},{onConflict:'trip_id,place_id'});
  }else{
    result=await cloudClient.from('trip_visits').delete().eq('trip_id',CLOUD_TRIP_ID).eq('place_id',placeId);
  }
  if(result?.error){const pending=readPendingSync();pending[placeId]=visit||null;writePendingSync(pending);showToast('Zapisano lokalnie. Synchronizacja nastąpi po powrocie internetu.');}
  else{const pending=readPendingSync();delete pending[placeId];writePendingSync(pending);}
}
async function flushPendingVisitSync(){
  if(!cloudClient||!cloudSession||!navigator.onLine||isGuestMode())return;
  const pending=readPendingSync();
  for(const [placeId,visit] of Object.entries(pending)){
    let result;
    if(visit){result=await cloudClient.from('trip_visits').upsert({trip_id:CLOUD_TRIP_ID,place_id:placeId,visited:true,visit_date:visit.date||localDateIso(),comment:visit.comment||'',updated_by:cloudSession.user.id,updated_at:new Date().toISOString()},{onConflict:'trip_id,place_id'});}
    else{result=await cloudClient.from('trip_visits').delete().eq('trip_id',CLOUD_TRIP_ID).eq('place_id',placeId);}
    if(!result?.error){const now=readPendingSync();delete now[placeId];writePendingSync(now);}
  }
}
async function detectGuestAccount(session){
  cloudGuestLabel='';
  if(!session?.user)return false;
  if(session.user.app_metadata?.role==='guest')return true;
  const email=String(session.user.email||'').trim().toLowerCase();
  const localGuests=(cloudConfig().guestEmails||[]).map(x=>String(x).trim().toLowerCase()).filter(Boolean);
  if(email && localGuests.includes(email))return true;
  if(email && cloudClient){
    try{
      const {data,error}=await cloudClient.from('trip_guest_emails').select('email,label').ilike('email',email).maybeSingle();
      if(!error && data?.email){
        cloudGuestLabel=data.label||'';
        return true;
      }
    }catch{}
  }
  return false;
}
async function loadCloudVisitsAndMerge(){
  const local=readVisited();
  const {data:remote,error}=await cloudClient.from('trip_visits').select('place_id,visited,visit_date,comment').eq('trip_id',CLOUD_TRIP_ID);
  if(error)throw error;
  if(!isGuestMode()){
    const remoteIds=new Set((remote||[]).map(x=>x.place_id));
    const migrate=Object.entries(local).filter(([id])=>visitablePlaceIds.has(id)&&!remoteIds.has(id)).map(([id,v])=>({trip_id:CLOUD_TRIP_ID,place_id:id,visited:true,visit_date:v.date||localDateIso(),comment:v.comment||'',updated_by:cloudSession.user.id,updated_at:new Date().toISOString()}));
    if(migrate.length){const {error:migrateError}=await cloudClient.from('trip_visits').upsert(migrate,{onConflict:'trip_id,place_id'});if(migrateError)throw migrateError;}
  }
  const {data:merged,error:mergedError}=await cloudClient.from('trip_visits').select('place_id,visited,visit_date,comment').eq('trip_id',CLOUD_TRIP_ID);
  if(mergedError)throw mergedError;
  const next={};
  (merged||[]).forEach(row=>{if(row.visited&&visitablePlaceIds.has(row.place_id))next[row.place_id]={date:row.visit_date||localDateIso(),comment:row.comment||''};});
  localStorage.setItem(VISITED_STORAGE_KEY,JSON.stringify(next));
}
async function handleCloudSession(session){
  const wasGuest=cloudIsGuest;
  cloudSession=session;
  cloudPhotosByPlace={};
  if(cloudChannel){await cloudClient.removeChannel(cloudChannel);cloudChannel=null;}
  if(session){
    try{
      cloudIsGuest=await detectGuestAccount(session);
      if(!cloudIsGuest){
        await flushPendingVisitSync();
      }
      await loadCloudVisitsAndMerge();
      await loadCloudPhotos();
      cloudChannel=cloudClient.channel('thailand-trip-live-sync')
        .on('postgres_changes',{event:'*',schema:'public',table:'trip_visits',filter:`trip_id=eq.${CLOUD_TRIP_ID}`},async payload=>{
          const row=payload.new||payload.old;
          if(!row?.place_id)return;
          const saved=readVisited();
          if(payload.eventType==='DELETE'||row.visited===false)delete saved[row.place_id];
          else saved[row.place_id]={date:row.visit_date||localDateIso(),comment:row.comment||''};
          localStorage.setItem(VISITED_STORAGE_KEY,JSON.stringify(saved));
          renderAllPlaceViews();
        })
        .on('postgres_changes',{event:'*',schema:'public',table:'trip_photos',filter:`trip_id=eq.${CLOUD_TRIP_ID}`},async()=>{
          try{await loadCloudPhotos();renderAllPlaceViews();syncLightboxWithPhotos();}catch(err){console.warn('Photo refresh failed',err);}
        })
        .subscribe();
      cloudReady=true;
      showToast(cloudIsGuest?'Połączono w trybie gościa (tylko podgląd).':'Wspólny dziennik podróży jest zsynchronizowany.');
    }catch(err){showToast('Błąd synchronizacji: '+err.message);}
  }else{
    cloudIsGuest=false;
    cloudGuestLabel='';
    cloudReady=false;
    if(wasGuest){
      localStorage.removeItem(VISITED_STORAGE_KEY);
    }
  }
  renderCloudPanel();
  renderAllPlaceViews();
}
async function initializeCloud(){
  renderCloudPanel();
  if(!cloudConfigured())return;
  if(!window.supabase?.createClient){renderCloudPanel();return;}
  const c=cloudConfig();
  try{
    cloudClient=window.supabase.createClient(c.supabaseUrl,c.supabaseAnonKey,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
    const {data,error}=await cloudClient.auth.getSession();
    if(error)throw error;
    await handleCloudSession(data.session||null);
    cloudClient.auth.onAuthStateChange((_event,session)=>{setTimeout(()=>handleCloudSession(session),0);});
  }catch(err){console.error(err);showToast('Nie udało się uruchomić chmury: '+err.message);renderCloudPanel();}
}

function renderChecklist(){
  const saved=JSON.parse(localStorage.getItem('thai-checks')||'[]');
  document.getElementById('checkList').innerHTML=checklist.map((item,i)=>`<label class="check-row ${saved.includes(i)?'done':''}"><input type="checkbox" data-check="${i}" ${saved.includes(i)?'checked':''}><span>${item}</span></label>`).join('');
  document.querySelectorAll('[data-check]').forEach(c=>c.addEventListener('change',()=>{const now=JSON.parse(localStorage.getItem('thai-checks')||'[]');const n=Number(c.dataset.check);const updated=c.checked?[...new Set([...now,n])]:now.filter(x=>x!==n);localStorage.setItem('thai-checks',JSON.stringify(updated));renderChecklist();}));
  document.getElementById('checkProgress').textContent=`${saved.length}/${checklist.length}`;
  document.getElementById('checkBar').style.width=`${100*saved.length/checklist.length}%`;
}
renderDayStrip();renderDayDetail();renderPlaces();renderVisitChecklist();renderChecklist();
initializeCloud();
window.addEventListener('online',()=>flushPendingVisitSync().catch(err=>console.warn('Pending sync failed',err)));
if('serviceWorker' in navigator && location.protocol.startsWith('http'))navigator.serviceWorker.register('./sw.js').catch(()=>{});
const installBtn=document.getElementById('installBtn');
const standaloneQuery=window.matchMedia('(display-mode: standalone)');
function isInstalledDisplay(){return standaloneQuery.matches||window.matchMedia('(display-mode: fullscreen)').matches||navigator.standalone===true;}
function hideInstallControl(){installBtn.hidden=true;installPrompt=null;document.body.classList.add('installed-app');}
// Do not show the install action in the installed Android app (standalone display mode).
if(isInstalledDisplay())hideInstallControl();
window.addEventListener('beforeinstallprompt',e=>{
  e.preventDefault();
  installPrompt=e;
  installBtn.hidden=isInstalledDisplay();
});
window.addEventListener('appinstalled',()=>{
  hideInstallControl();
  showToast('Aplikacja została zainstalowana.');
});
standaloneQuery.addEventListener?.('change',()=>{if(isInstalledDisplay())hideInstallControl();});
installBtn.addEventListener('click',async()=>{
  if(isInstalledDisplay()){hideInstallControl();return;}
  if(!installPrompt){showToast('W Chrome wybierz menu ⋮ → Zainstaluj aplikację lub Dodaj do ekranu głównego.');return;}
  const promptEvent=installPrompt;
  installPrompt=null;
  await promptEvent.prompt();
  const choice=await promptEvent.userChoice;
  if(choice.outcome==='accepted')hideInstallControl();
  else installBtn.hidden=true;
});
// Sterowanie wideo głównym (automatyczne odtwarzanie w pętli + opcjonalny dźwięk)
const heroVideo = document.getElementById('heroVideo');
const heroSoundBtn = document.getElementById('heroSoundBtn');
if (heroVideo) {
  const ensureHeroVideoPlays = () => {
    if (heroVideo.paused) {
      heroVideo.play().catch(() => {});
    }
  };
  ensureHeroVideoPlays();
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) ensureHeroVideoPlays();
  });
  if (heroSoundBtn) {
    heroSoundBtn.addEventListener('click', () => {
      heroVideo.muted = !heroVideo.muted;
      if (!heroVideo.muted) {
        heroVideo.volume = 1;
        heroVideo.play().catch(() => {});
      }
      const soundOn = !heroVideo.muted;
      heroSoundBtn.setAttribute('aria-pressed', String(soundOn));
      heroSoundBtn.textContent = soundOn ? '🔊 Wycisz' : '🔇 Dźwięk';
      heroSoundBtn.setAttribute('aria-label', soundOn ? 'Wycisz dźwięk wideo' : 'Włącz dźwięk wideo');
    });
  }
}
