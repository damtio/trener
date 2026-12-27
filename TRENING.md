# Trening Kuby: wspólny plik

Jedyne źródło prawdy o treningu. Czytają i zapisują tu **Claude i Hermes**. Przed sesją czytasz cały plik, po każdym ćwiczeniu dopisujesz wynik do „Historii sesji”, po sesji aktualizujesz „Punkty odniesienia”. Każda zmiana planu, ciężaru albo zasad (każdy „upgrade”) ląduje tutaj, z datą, i trafia do „Dziennika zmian”.

Zasady pracy z gitem: [HERMES.md](HERMES.md#synchronizacja). Charakter trenera: [CHARAKTER.md](CHARAKTER.md).

## 1. Cel i kontekst

- Powrót po ~4 mies. przerwy, siła i moc pod BJJ, rozwój klatki i ramion. Plan różnorodny, bez przemęczania obok BJJ.
- BJJ czasowo wstrzymane (od 30.09.2026), więc siłownia co 2–3 dni w rotacji A→B→C. Po powrocie do BJJ: 2 sesje siłowe/tydz.
- Masa ciała 81,5 kg (1.10.2026, rano). Białko 150–165 g/dzień (dieta roślinna). Szczegóły: [lifestyle.md](lifestyle.md).

## 2. Jak prowadzimy sesję (ustalone przez Kubę, zawsze)

1. Na start pytanie o energię 1–10 i ból.
2. Trener podaje **jedno** ćwiczenie: serie, powtórzenia, ciężar startowy (z punktów odniesienia), przerwa i link do filmiku YT z techniką (sekcja 7). Nie wypisywać całej sesji z góry.
3. Kuba robi ćwiczenie. Trener pyta: powtórzenia, ciężar, RIR, ból.
4. Wynik zapisany **od razu** w sekcji 5 (commit + push), dopiero potem kolejne ćwiczenie.
5. Na koniec pytanie o zmęczenie 1–10, dopisane do wpisu sesji.

Jedną sesję prowadzi jeden trener (Claude albo Hermes), nie obaj naraz.

### Pojęcia

- RIR = powtórzenia w zapasie. Energia przed i zmęczenie po to osobne skale 1–10.
- Hantle: ciężar na jeden hantel. Sztanga: z gryfem. Trap-bar: talerze na stronę (gryf ~25 kg, niepotwierdzone). Glute Drive: blachy na stronę.
- „Brak danych” ≠ zero ani brak bólu. „Według polecenia” = wykonane bez nowych liczb.
- Farmer pominięty; nie przywracać automatycznie.
- Daty w tekście `D.MM`, w nazwach plików `RRRR-MM-DD`.

## 3. Aktualny plan (od 30.09.2026, rotacja A → B → C)

**Od 30.11.2026:** BJJ wraca (pon, śr, czw), siłownia 2×/tydz.: A dół (wt) i B góra (pt), plan co 2 tygodnie w [plany/](plany/) (JSON + PDF na lodówkę). Rotacja A→B→C poniżej to archiwum sprzed powrotu BJJ i bank ćwiczeń.

Moc na początku sesji. Wejście stopniowe:
- Rotacja 1 (B, C, A): 2 serie robocze RIR 3, moc 3 serie.
- Rotacja 2: 3 serie RIR 3. (Od 5.10 w ciężkich już 3 serie, decyzja trenera, bo brak BJJ.)
- Od rotacji 3: 3 serie, RIR 2–3 w ciężkich.
- Ciężar +2,5–5% tylko gdy RIR ≥3 przy górnym zakresie powtórzeń.
- Co 4. rotacja lżejsza (2 serie RIR 4).
- Nowe ćwiczenie bez danych: 1. seria zachowawczo, korekta wg RIR.
- Jeśli Kuba opuści dzień, robi następną sesję z kolejki (rotacja się przesuwa, nie przeskakuje).
- Energia przed <5 albo zmęczenie po ostatniej ≥8: 2 serie zamiast 3.

**A góra:** rzut piłką / plyo pompki 4×3–5; skos sztangą 3×6–8; podciąganie neutralne 3×4–5; dipy 3×6–8; wiosło z podparciem 3×8–10; unoszenie bokiem 2×12–15.

**B dół:** skok na skrzynię 4×3; trap-bar 3×5 (zajęty: martwy klasyczny); bułgarski 3×8/str; hip thrust 3×8; łydki skoczne 2×15; od 9.10 Nordic curl 2×3 na koniec.

**C całość:** skok w dal 4×3; goblet (front squat ze sztangą na razie pomijany) 3×6–8; hantle płasko 3×8–10; RDL 3×8; biceps + triceps 2×10–12; Pallof / chaos Pallof 2×10/str.

**Dni bez siłowni:** 15 min mobility z Planu 5 (D1–D3 po kolei, [plany-historyczne.md](plany-historyczne.md)).

**Rozgrzewka:** cardio 4 min; mobilizacja bioder w klęku 8/str; rotacje piersiowe 6/str; pompki łopatkowe na kolanach 10; serie narastające.

## 4. Plan bieżącego tygodnia

Pełny raport: najnowszy plik w [raporty/](raporty/). Niedzielny routine nadpisuje tę sekcję.

**28.12.2026–10.01.2027, plan na lodówkę [plany/2026-12-28.pdf](plany/2026-12-28.pdf), dane [plany/2026-12-28.json](plany/2026-12-28.json).** Ciężary z A 23.12 (RIR 3–5). Z B 26.12 brak wyników, więc B zostaje na celach z 14.12.

Tydzień 1 (28.12–3.01, 3 serie RIR 3): pon 28.12 BJJ · **wt 29.12 A:** skrzynia 75 cm 3×3 · trap-bar 35 kg/str 3×5 · bułgarski 10 kg 3×8/str (od lewej) · hip thrust 75 kg 3×8 · podciąganie neutralne 3×5 · wiosło z podparciem 22 kg 3×10 · Pallof 2×10/str · śr 30.12 BJJ · czw 31.12 wolne (BJJ tylko jeśli klub otwarty) · pt 1.01 wolne · **sob 2.01 B:** izometria szyi + guma bark · rzut piłką ze skrętem 6 kg 3×5/str · hantle skos rozgrzewka 12 kg ×8, potem 20 kg 3×10 · dipy 3×10–12 · goblet 26 kg 3×8 · RDL hantle 26 kg 3×8 · biceps 12 kg + triceps 20 kg 2×10 · ndz 3.01 mobility D3.
Tydzień 2 (4–10.01, 3 serie RIR 2–3): pon BJJ · wt 5.01 A jak wyżej, ale skok w dal 3×3 zamiast skrzyni i podciąganie 3×6 · śr i czw BJJ · pt 8.01 B jak wyżej · sob 9.01 mobility D3 · ndz 10.01 wolne, wieczorem nowy plan od 11.01.
Kolano ≥3/10 przed sesją → bez skoków, trap-bara i bułgarskiego. Energia <5 albo zmęczenie po BJJ ≥8 → 2 serie zamiast 3.

## 5. Historia sesji

Format: `- D.MM sesja (rotacja): energia, ból. Ćwiczenie sprzęt ciężar serie×powt (RIR). ... Zmęczenie po: X.`

- 28.08 A1 (częściowo)
- 23.09 B1
- 25.09 A2
- 28.09 B2
- 30.09 A3 (bez telefonu): pompki na ławce 3×4, reszta A poza wyciskaniem hantli (zapomniane); Pallof zrobiony.
- 2.10 B (rotacja 1): energia 8, bez bólu. Skrzynia 61 cm 4+3+3. Trap-bar zajęty, zamiast niego martwy klasyczny 70 kg ×5 (RIR 5–6) i 90 kg ×3 (RIR brak danych). Bułgarski 10 kg 2×8 (RIR 4–5). Wznosy łydek na podwyższeniu 12 kg 2×12 (zamiast skocznych). Hip thrust Glute Drive 20 kg blach/str ×8 (RIR 4), 2. seria bez wyniku. Zmęczenie po: brak danych.
- 5.10 C (rotacja 1): energia 8, bez bólu. Skok w dal z miejsca 4×3, najlepszy ~220 cm (pierwszy test). Goblet 22 kg 3×8 (RIR 4–5). Hantle płasko 20 kg 6, 8, 8 (RIR 3 w ostatniej). RDL hantle 22 kg 3×8 (RIR ~5). Biceps hantle 12 kg ×10 (RIR 2). Triceps wyciąg 15 kg ×15 (RIR 3–4). Pallof 2×10/str. Zmęczenie po: 6, bez bólu.
- 10.10 A (rotacja 2, przesunięta z 7.10; 7.10 i 9.10 bez treningu): energia 8, bez bólu. Plyo pompki na ławce 4×5, bez bólu. Wyciskanie hantli na skosie (zamiast sztangi, prośba Kuby) 20 kg/rękę 3×6, bez bólu; RIR brak danych. Podciąganie neutralne masa ciała 4, 4, 3 (RIR 1–2), bez bólu. Dipy masa ciała 3×6 (pierwszy raz), RIR brak danych; lekki ból lewego barku, góra barku, 2/10. Wiosło hantlami z podparciem 18 kg 3×8 (RIR 3), bez bólu. Unoszenie bokiem 6 kg 3×10 (do wysokości barków, ostrożnie przez bark), bez bólu.
- 15.10 B (rotacja 2; 12.10 i 14.10 bez treningu): energia 7, bez bólu. Skok na skrzynię 4×3: 1. seria 60 cm, 3 kolejne 90 cm (potwierdzone przez Kubę), technicznie, bez bólu. Trap-bar 27,5 kg/str 3×5 (RIR 5), ból brak danych. Bułgarski 12 kg 3×8/str (RIR ~2), ból brak danych. Hip thrust (stanowisko zajęte, zrobione później; zakładam Glute Drive 25 kg/str 3×8, do potwierdzenia) RIR 5. Łydki skoczne (pogo) 2×15, bardzo lekko (RIR ~10 wg Kuby). Nordic curl zrobiony, „dobrze” wg Kuby (liczby brak danych). Zmęczenie po: brak danych.
- 20.10 C (rotacja 2; 19.10 bez treningu): energia 8, ból brak danych. Rozgrzewka + izometria szyi. Skok w dal 4×3: wynik „podobny”, pomiar telefonem ~230 cm (niepewny); po 3. serii odczucie w górnej części prawego uda, ~2/10 tylko w spoczynku (Kuba napisał „2/8”, czytam jako 2/10). Goblet 24 kg 3×8 (RIR 5); w 3. serii ból prawego uda 6/10 → RDL dziś pominięty (decyzja trenera), dalej tylko góra i core. Hantle płasko 20 kg 3×8 (RIR 3 w ostatniej), ból udo w spoczynku brak danych. Biceps hantle 12 kg + triceps wyciąg 17,5 kg 2×8 (RIR 3; podane łącznie). Pallof stojąc 2×10/str (półklęk pominięty przez udo). Udo po sesji „ok”. Zmęczenie po: 7.
- 22.10 A (rotacja 2): energia 8 (mało snu, zmęczenie odczuwalne), prawe udo bolało 21.10 na schodach, dziś ok. Rozgrzewka + rotacja zewnętrzna z gumą. Plyo pompki na ławce 45 cm (niżej niż 10.10) 3×4, bez bólu. Hantle skos 20 kg/rękę 8, 8, 6 (RIR 2 w ostatniej), ból brak danych. Podciąganie neutralne masa ciała 3×4 wg polecenia (RIR 2 w ostatniej), ból brak danych. Dipy płytkie (do 90°) masa ciała 3×6 wg polecenia (zakładam dipy, nie pompki; do potwierdzenia), RIR 5, lewy bark 1/10 („jest super”, lepiej niż 2/10 z 10.10). Wiosło hantlą z podparciem 18 kg 3×10/str wg polecenia (RIR 2–3 w ostatniej), ból brak danych. Unoszenie bokiem 6 kg 2×12, RIR i ból brak danych. Zmęczenie po: brak danych.
- 24.10 B (rotacja 3): energia 8 (Kuba podał też 7, może w trakcie); prawe udo „ok, czuję bardzo lekko”. Rozgrzewka + izometria szyi. Skok na skrzynię 60 cm (obniżona przez udo) 4×4 (Kuba sam dał 4 zamiast 3, bardzo lekko), udo po skokach brak danych. Trap-bar 30 kg/str 3×5 wg polecenia (RIR 3), udo 0/10. Bułgarski 12 kg 2×8/str, RIR 0 już w 2. serii, więc 3. seria odpuszczona (decyzja Kuby, słuszna); udo brak danych. Hip thrust ze sztangą (gryf olimpijski 20 kg + 25 kg/str = 70 kg) 3×6 (RIR 2), udo ok. Pogo jednonóż 2×10/str wg polecenia (bez obciążenia; pytanie Kuby o ciężar → nie, progresja przez jedną nogę), wynik brak danych. Nordic 2×3 (Kuba wybrał zwykłe zamiast zamiennika), wynik brak danych. Zmęczenie po: brak danych.
- 26.10 C (rotacja 3): zrobione wg Kuby (potwierdzone 28.10); ciężary, RIR, udo i zmęczenie po: brak danych.
- 28.10 A (rotacja 3): energia 7, ból 0 (udo, bark, ręka). Rozgrzewka + rotacja zewnętrzna z gumą. Plyo pompki na ławce ~45 cm 4×4 wg polecenia (wysokość ławki i bark brak danych). Hantle skos 20 kg/rękę 3×8 (Kuba napisał „8x8”, czytam jako 8 w każdej serii; RIR 2–3), ból brak danych. Podciąganie neutralne masa ciała 5, 4, 4 (RIR brak danych). Dipy masa ciała 3×8 wg polecenia (RIR 4), głębiej niż zalecane 90° (Kuba: „poniżej 45 stopni”, czytam jako głębokie zejście), lewy bark 0/10. Wiosło hantlą z podparciem 18 kg 3×10/str (RIR 3–4).

- 30.10 B: nieodbyte (potwierdzone przez Kubę 1.11).
- 1.11 B (rotacja 4, lżej: 2 serie RIR 4; 30.10 nieodbyte): energia 7, prawe udo 0/10. Rozgrzewka + izometria szyi. Skok na skrzynię 3×4 wg Kuby (zalecane 61 cm 3×3, wysokość zakładam 61 cm), RIR 5–6, udo ok. Trap-bar zajęty → martwy klasyczny 75 kg 2×5 (zalecane 70 kg; serie×powt zakładam wg polecenia), RIR 5. Bułgarski 10 kg 2×8/str wg polecenia, RIR ~5, udo 0/10. Hip thrust sztanga 60 kg 2×8 wg polecenia (zakładam sztangę, nie Glute Drive), RIR 4–5. Pogo jednonóż 2×8/str wg polecenia. Nordic i zmęczenie po: brak danych.
- 3.11 C (rotacja 4, lżej; całość podana naraz, offline): energia brak danych. Skok w dal „gotowe”. Goblet 24 kg 2×8, RIR 5. Hantle płasko 20 kg 2 serie „gotowe”. RDL hantle 24 kg „gotowe”. Biceps/triceps „gotowe”. Pallof „gotowe”. Izometria szyi pominięta. Udo 0/10. Zmęczenie po: 4.
- 5.11 A: nieodbyte (potwierdzone przez Kubę 7.11).
- 7.11 B (rotacja 5): energia 9, ból 0. Rozgrzewka + izometria szyi. Skok na skrzynię 75 cm 4×3, wszystkie czysto, udo ok. Trap-bar 32,5 kg/str 3×5 („gotowe”; sam gryf trap-bara 26,4 kg, razem ~91,4 kg), RIR brak danych. Bułgarski 12,5 kg 2×6/str (zalecane 3×6–8; 2 serie, RIR brak danych). Hip thrust sztanga 70 kg 3×8 wg polecenia, RIR 1–2. Pogo jednonóż 2×10/str, RIR 10 (za łatwo). Nordic 2×3 wg polecenia, udo 0/10. Zmęczenie po: 5–6.
- 9–15.11: brak zapisanych sesji (A, C, B z planu bez danych).
- 16–22.11: brak zapisanych sesji.
- 25.11 C (powrót po przerwie 8–24.11, lżej: 2 serie, RIR 3; jutro BJJ): energia 6 (mało snu), ból 0. Rozgrzewka + izometria szyi. Wszystko wg polecenia na 100% (podane przez Kubę 30.11): skok w dal 3×3 (wynik brak danych), goblet 24 kg 2×8, hantle płasko 20 kg 2 serie (powt. brak danych), RDL hantle 24 kg 2×8, biceps 12 kg + triceps wyciąg 17,5 kg 2×10, Pallof 2×10/str. RIR 5–6 we wszystkim. Zmęczenie po: 4.
- 26.11: powrót do BJJ.
- 1.12 A (wersja bez nóg, prośba Kuby: zero obciążania prawego kolana po BJJ 30.11; 2 serie RIR 4): energia 6 (mało snu), prawe kolano 5/10 (przeciążenie po BJJ; Kuba miał kiedyś operację łąkotki, takie przeciążenie czasem wraca po BJJ), obrzęk/blokada brak danych. Rozgrzewka bez cardio na nogi + rotacja zewnętrzna z gumą. Podciąganie neutralne masa ciała 2×4 („gotowe”), RIR brak danych. Wiosło hantlami leżąc na ławce skośnej 18 kg 2×8 wg polecenia, RIR 3–4. Pallof stojąc 2×10/str wg polecenia. Unoszenie bokiem siedząc 6 kg 2×12–15 wg polecenia. Kolano po sesji nie gorzej niż przed (5/10). Zmęczenie po: 3.
- 3.12 B (przesunięte z pt 4.12; BJJ 2.12 i 3.12 odwołane przez kolano; tylko góra, 3 serie RIR 3, bo brak BJJ w tygodniu): energia 8, prawe kolano 3/10, bez obrzęku (blokada brak danych), RDL wg Kuby ok. Rozgrzewka + rotacja zewnętrzna z gumą + izometria szyi. Rzut piłką ze skrętem, goblet i wall sit dziś wypadają (kolano). Plyo pompki na ławce (dłonie na ławce ~45 cm) 3×4, dynamicznie, RIR 3, ból brak danych. Hantle skos (zamiast sztangi, prośba Kuby) 20 kg 8, 8 (RIR 0 w 1. i 2.), 6 (RIR 1–2; ciężar 3. serii zakładam 20 kg); za ciężko vs cel RIR 3, następnym razem 20 kg bez podbijania. Dipy masa ciała 3×8 (powt. i bark zakładam), RIR 4. RDL hantle 24 kg 3×8 (powt. zakładam), RIR 3–4, kolano po brak danych. Zalecone fizjo (kolano ≥3/10 trzeci dzień, historia łąkotki).

- 8.12 A (tydzień 2, ale lżej na prośbę Kuby: tryb „świeżość” przed BJJ śr/czw; 2 serie RIR 3–4, bez skoków, trap-bara i bułgarskiego; BJJ 7.12): energia 7, prawe kolano 2/10, zmęczenie po BJJ 5. Cały trening podany naraz (prośba Kuby), wszystko wg polecenia na 100% (potwierdzone 11.12): wall sit wysoko 3×30 s, TKE z gumą 2×15/nogę, RDL hantle 24 kg 2×8, hip thrust sztanga 60 kg 2×8, podciąganie neutralne 2×4–5, wiosło z podparciem 20 kg 2×8/rękę, Pallof stojąc 2×10/str. RIR i zmęczenie po: brak danych. Kolano po sesji i po BJJ 9.12: ok (0/10 wg Kuby, 11.12).
- 11.12 B (tydzień 2: 3 serie RIR 3; BJJ 10.12 nieodbyte): energia 8, prawe kolano 0/10. Rozgrzewka + rotacja zewnętrzna z gumą + izometria szyi. Rzut piłką ze skrętem (pierwszy raz) piłka 5 kg 3×5/str wg polecenia, RIR 5, kolano brak danych. Hantle skos 20 kg 3×8 („gotowe”, powt. zakładam wg polecenia), RIR 3; 1. seria szła opornie → od następnej sesji seria rozgrzewkowa przed skosem (prośba Kuby). Dipy masa ciała 3×8 (potwierdzone), RIR 5, bark brak danych. Kuba woli więcej powtórzeń na klatę. Goblet 24 kg 3×8 („gotowe”, pierwszy przysiad od kolana), RIR 5, kolano brak danych (bez zgłoszonego bólu). RDL hantle 26 kg 2×8 („gotowe”), RIR 4. Biceps hantle 12 kg 10, 8 (RIR brak danych; w 2. serii zabrakło). Triceps wyciąg 17,5 kg 2×10, RIR 5 (czytam „Koleinrir 5” jako RIR 5 w tricepsie). Zmęczenie po: 7.
- 13.12 siłownia (niedziela, dodatkowa, poza planem; prowadzona w innym czacie, przepisana ze screenshotu 14.12): kolano 0/10, energia brak danych. Przysiad przedni sztanga 40 kg 4×5, RIR 5. Podciąganie masa ciała 4×5, RIR 3. Hantle skos 20 kg 3 serie (powt. i RIR brak danych). Wiosło hantlą 22 kg 3×10, RIR brak danych. RDL sztanga 60 kg 3×8, RIR 5. Pallof zrobiony. Copenhagen pominięty. Zmęczenie po: brak danych.
- 14.12 BJJ (zmęczenie po: brak danych).
- 15.12 A i 18.12 B: brak zapisanych wyników (stan na 20.12).
- 14–20.12: tylko 3× BJJ, bez siłowni (wg Kuby 23.12). A 22.12 nieodbyte.
- 23.12 A (śr, przesunięte z wt 22.12; po ~10 dniach bez siłowni; prośba Kuby: normalnie, nie bardzo lekko → 2–3 serie RIR 3): energia 9, prawe kolano 0/10. Cały trening podany naraz (prośba Kuby). Rozgrzewka. Skok w dal z miejsca 3×3, najlepszy ~210 cm (po ~10 dniach bez siłowni; vs ~220 cm 5.10), kolano brak danych. Trap-bar 30 kg/str 3×5 („gotowy”), RIR 5. Reszta wg polecenia („wszystko gotowe”), RIR ~3–4: bułgarski 10 kg 3×8/noga (lewa noga RIR 1–2, prawa ~3–4; asymetria), hip thrust sztanga 70 kg 3×8, podciąganie neutralne 3×5, wiosło z podparciem 20 kg 3×10/rękę, Pallof 2×10/str. Test zwisu na drążku: 70 s (pierwszy pomiar). Kolano po sesji ok (0/10 wg Kuby). Zmęczenie po: 6.

- 26.12 B: brak zapisanych wyników (stan na 27.12).

**Następna sesja:** A wt 29.12 wg planu [plany/2026-12-28.pdf](plany/2026-12-28.pdf) (sekcja 4).

## 6. Punkty odniesienia (ostatni ciężar i cel na następny raz)

| Ćwiczenie | Ostatnio | Następnym razem |
|---|---|---|
| Skok w dal | ~210 cm (23.12, po 10 dniach bez siłowni); ~220 cm (5.10) | pobić, zmierzyć taśmą |
| Skok na skrzynię | 75 cm 4×3, czysto, udo ok (7.11) | 75 cm 3×3 (A 29.12), potem 90 cm |
| Plyo pompki / pompki na ławce | 4×5 (10.10) | 4×5, niższa ławka lub podłoga |
| Pompki | 12+10, RIR 3–4 | |
| Skos sztanga | 40 kg, 8+7, RIR ~3 | 40 kg |
| Hantle skos | 20 kg 3×8, RIR 3 (11.12) | seria rozgrzewkowa 12 kg ×8, potem 20 kg 3×10 (Kuba woli więcej powtórzeń) |
| Hantle płasko | 20 kg 3×8, RIR 3 (20.10) | 20 kg, cel 3×10 |
| Podciąganie | masa ciała 3×5, RIR 3–4 (23.12) | 3×5 (29.12), 3×6 (5.01) |
| Dipy | masa ciała 3×8, RIR 5 (11.12) | 3×10–12 masa ciała (więcej powtórzeń zamiast obciążenia) |
| Wiosło z podparciem | 20 kg 3×10, RIR 3–4 (23.12); 22 kg 3×10 (13.12) | 22 kg 3×10 |
| Unoszenie bokiem | 6 kg 2×12 (22.10) | 6 kg, cel 2×15, potem 7,5 kg |
| Trap-bar (gryf 26,4 kg) | 32,5 kg/str 3×5, ~91,4 kg razem (7.11) | 35 kg/str 3×5 (30 kg/str 3×5 RIR 5 23.12 → za lekko) |
| Martwy klasyczny | 75 kg 2×5, RIR 5 (1.11) | 80 kg 3×5 |
| Bułgarski | 10 kg 3×8/str, lewa RIR 1–2, prawa 3–4 (23.12); 12,5 kg 2×6/str (7.11) | 10 kg 3×8, zaczynaj od lewej; podbić dopiero przy lewej RIR ≥3 |
| Hip thrust Glute Drive | 25 kg/str 3×8, RIR 5 (15.10) | 30 kg/str |
| Hip thrust sztanga | 70 kg 3×8, RIR 3–4 (23.12) | 75 kg 3×8 |
| Wznosy łydek | 12 kg 2×12 (2.10) | |
| Łydki skoczne (pogo) | jednonóż 2×10/str, RIR 10 (7.11) | za łatwe: pogo jednonóż w bok/przód-tył 2×10/str albo wznosy łydek jednonóż z hantlem 16 kg 2×12 |
| Goblet | 24 kg 3×8, RIR 5 (11.12, po kolanie) | 26 kg 3×8, jeśli kolano dalej 0/10 |
| Przysiad przedni sztanga | 40 kg 4×5, RIR 5 (13.12) | 45 kg 4×5, jeśli kolano 0/10 |
| RDL | hantle 26 kg 2×8, RIR 4 (11.12); sztanga 60 kg 3×8, RIR 5 (13.12) | hantle 26 kg 3×8, potem 28 kg; sztanga 65 kg |
| Biceps hantle | 12 kg 10, 8 (11.12) | 12 kg, cel 2×10 |
| Triceps wyciąg | 17,5 kg 2×10, RIR 5 (11.12) | 20 kg 2×10 |
| Triceps nad głową | 12,5 kg | |
| Nordic curl | 2×3 wg polecenia, udo 0/10 (7.11) | 2×4, kontrola zejścia |
| Rotacja zewnętrzna z gumą | nowe | 2×15/str, lekka guma |
| Izometria szyi | w rozgrzewce od 20.10 | 2×10 s/kierunek, 50–70% siły |
| Reverse Nordic | nowe w bazie (25.10); udo 0/10 od 28.10 | pierwszy raz C 11.11: 2×5 mały zakres (20–30°) |
| Rzut piłką ze skrętem | nowe w bazie (1.11) | pierwszy raz A 9.11: piłka 4–6 kg 3×5/str |
| Zwis na drążku (test chwytu) | 70 s (23.12, pierwszy pomiar) | powtórzyć za 4 tyg., cel 80+ s |

## 7. Filmiki z techniką (YT)

**A góra:** [plyo pompki](https://www.youtube.com/watch?v=GR0ZL7f7u18) · [skos sztangą](https://www.youtube.com/watch?v=O9x7xRhtA9Q) · [podciąganie neutralne](https://www.youtube.com/watch?v=8klSksDvNl4) · [dipy](https://www.youtube.com/watch?v=oA8Sxv2WeOs) · [wiosło z podparciem](https://www.youtube.com/watch?v=kX4gtPQeyb8) · [unoszenie bokiem](https://www.youtube.com/watch?v=Y29xKcze8Ik) · [hantle skos](https://www.youtube.com/watch?v=5iACxPVXKGg)

**B dół:** [skok na skrzynię](https://www.youtube.com/watch?v=G-bxQY57mKc) · [trap-bar](https://www.youtube.com/watch?v=EsqwERaSTMI) · [bułgarski](https://www.youtube.com/watch?v=hiLF_pF3EJM) · [hip thrust](https://www.youtube.com/watch?v=pBH7pKHn-dI) · [skoczne łydki (pogo)](https://www.youtube.com/watch?v=j0nl5dWuqN4)

**C całość:** [skok w dal](https://www.youtube.com/watch?v=CpmTk9kmdm8) · [goblet](https://www.youtube.com/watch?v=6mf0oa2GGUc) · [hantle płasko](https://www.youtube.com/watch?v=xhEhjF5ozuY) · [RDL hantlami](https://www.youtube.com/watch?v=hQgFixeXdZo) · [biceps hantle](https://www.youtube.com/watch?v=XE_pHwbst04) · [triceps wyciąg](https://www.youtube.com/watch?v=-zLyUAo1gMw) · [chaos Pallof](https://www.youtube.com/watch?v=qS6qXV5kI-Y)

**Zamienniki i nowe:** [martwy klasyczny](https://www.youtube.com/watch?v=CWsxP4xat9M) · [Nordic curl](https://www.youtube.com/watch?v=_e9vFU9-tkc) · [Copenhagen adductor](https://www.youtube.com/watch?v=kD1t1hWzIDE) · [rotacja zewnętrzna z gumą](https://www.youtube.com/watch?v=ybNV36DoRfY) · [pompki](https://www.youtube.com/watch?v=IODxDxX7oi4) · [izometria szyi](https://www.youtube.com/watch?v=ZqWEXUULB7M) · [uginanie leżąc 2 w górę / 1 w dół (zamiennik Nordic)](https://www.youtube.com/watch?v=_7sVQlruVZc) · [reverse Nordic](https://www.youtube.com/watch?v=XHCz7nkfap4) · [rzut piłką ze skrętem](https://www.youtube.com/watch?v=Qq83wji4t2I)

**Kolano (od 1.12):** [wall sit izometria](https://www.youtube.com/watch?v=mxHN2jxB5GY) · [terminal knee extension z gumą](https://www.youtube.com/watch?v=ZY09wd68TFI) · [tibialis raise](https://www.youtube.com/watch?v=S-8UOBHYc9w)

**Test chwytu (od 20.12):** [zwis na drążku, wyszukiwanie YT](https://www.youtube.com/results?search_query=dead+hang+proper+form): pełny chwyt nachwytem, łopatki lekko ściągnięte, nogi razem, stoper do momentu puszczenia.

Nowe ćwiczenie = najpierw link tutaj. Analiza dowodów dla nowych: [baza-cwiczen.md](baza-cwiczen.md).

## 8. Dziennik zmian (upgrade'y)

- 30.09: rotacja A→B→C zamiast A/B, siłownia co 2–3 dni, wejście stopniowe.
- 2.10: trap-bar zajęty → martwy klasyczny jako zamiennik; łydki skoczne → wznosy na podwyższeniu.
- 4.10: Nordic curl do sesji B od 9.10.
- 5.10: 3 serie w ciężkich od tej sesji (brak BJJ w tygodniu). Front squat pomijany, goblet zostaje.
- 10.10: skos sztangą → hantle na skosie (prośba Kuby, ławka ~30°).
- 11.10: dipy tylko płytko i bez bólu barku, inaczej pompki; rotacja zewnętrzna z gumą 2×15/str w rozgrzewce A (i opcjonalnie C); RDL na 26 kg, goblet 24 kg.
- 18.10: izometria szyi 2×10 s/kierunek w rozgrzewce C i B; od B 23.10 rotacja 3 (RIR 2–3 w ciężkich), trap-bar 30 kg/str, hip thrust 30 kg/str, skrzynia 90 cm, pogo 2×20.
- 20.10: ból górnej części prawego uda (6/10 w gobletach) → RDL pominięty; B 24.10 zależne od uda.
- 25.10: rotacja 4 (od B 30.10) jako tydzień lżejszy: 2 serie RIR 4. C 26.10 zachowawczo dla prawego uda (skok w dal submaks., goblet 22 kg, RDL 24 kg). A: podciąganie 3×5, dipy płytkie 3×8, bokiem 2×15. Reverse Nordic w bazie, do planu dopiero przy udzie 0/10.
- 1.11: rotacja 4 (lżejsza) dokończona: C 3.11 i A 5.11 po 2 serie RIR 4. Od B 7.11 rotacja 5: 3 serie RIR 2–3, trap-bar 32,5 kg/str, skrzynia 76 cm, wiosło 20 kg. Od rotacji 5: reverse Nordic w C (jeśli udo 0/10) i rzut piłką ze skrętem w A (nowe w bazie).
- 7.11: A 5.11 nieodbyte → kolejka przesunięta: A 9.11, C ~11.11 (z reverse Nordic), B ~13.11.
- 7.11: pogo jednonóż za łatwe (RIR 10) → w B 2×10/str pogo w bok/przód-tył albo wznosy łydek jednonóż z hantlem 16 kg 2×12. Gryf trap-bara na siłowni waży 26,4 kg. Hip thrust zostaje na 70 kg do RIR 3. Bułgarski 12,5 kg, cel 3×6.
- 8.11: A 5.11 nieodbyte, więc rotacja 5 rusza od A 9.11 (rzut piłką ze skrętem), C 11.11 (pierwszy reverse Nordic), B 13.11 (rotacja 6: łydki jako wznosy jednonóż 16 kg, Nordic 2×4). Wiosło 20 kg. W tym tygodniu bez nowego ćwiczenia w bazie: dwa poprzednie jeszcze nie weszły.
- 15.11: tydzień 9–15.11 bez zapisanych sesji, plan przesunięty 1:1 o tydzień (A 16.11, C 18.11, B 20.11), RIR 3 zamiast 2–3, ciężary bez zmian.
- 22.11: drugi tydzień bez zapisanych sesji; plan przesunięty 1:1 na 23–29.11, ciężary bez zmian (przerwa <4 tyg., siła zachowana). Bez nowych treści w bazie i lifestyle do powrotu.
- 29.11: powrót BJJ od 26.11 → 2 sesje siłowe/tydz. (A dół wt, B góra pt) wg planu na lodówkę z 28.11; sekcja 4 przepisana pod tydzień 1 tego planu. Reverse Nordic na razie poza planem (nogi pracują na BJJ), wraca przy kolejnym planie, jeśli zmęczenie po BJJ <7.
- 30.11: C 25.11 wg polecenia, RIR 5–6, zmęczenie 4 → goblet i RDL za lekkie, następnym razem 26 kg.
- 1.12: ból prawego kolana po BJJ 30.11 (5/10; Kuba po operacji łąkotki w przeszłości, prośba: zero obciążania kolana, A bez nóg) → A 1.12 bez skrzyni, trap-bara i bułgarskiego; trap-bar → RDL hantle 24 kg; doszły izometria czworogłowego (wall sit), TKE z gumą, tibialis raise. Goblet w B 4.12 tylko przy kolanie 0/10. Do potwierdzenia skala i miejsce bólu.
- 11.12: przed wyciskaniem hantli na skosie seria rozgrzewkowa ~12 kg ×8 (prośba Kuby: 1. seria szła opornie). Rzut piłką: 6 kg (5 kg RIR 5). Klatka (skos, płasko, dipy): Kuba woli więcej powtórzeń, zakres 10–12 zamiast dokładania ciężaru.
- 6.12: tydzień 7–13.12 z nogami zachowawczo (A 8.12 bez skrzyni, trap-bara i bułgarskiego), wiosło 20 kg. Raport [raporty/2026-12-06.md](raporty/2026-12-06.md).
- 13.12: nowy plan na lodówkę 14–27.12 ([plany/2026-12-14.pdf](plany/2026-12-14.pdf)): nogi wracają (skrzynia 61 cm, trap-bar 30 kg/str, bułgarski 10 kg), goblet 26 kg, RDL 26 kg 3×8, piłka 6 kg, triceps 20 kg, dipy 3×10–12, skos 3×10 z serią rozgrzewkową. Tydzień 2 świąteczny: 2 serie RIR 4, B w sobotę 26.12. Raport [raporty/2026-12-13.md](raporty/2026-12-13.md).
- 14.12: po dodatkowej siłowni 13.12 i BJJ 14.12 A 15.12 lżej: 2 serie RIR 3–4, bułgarski tylko przy kolanie 0/10. Przysiad przedni sztangą wraca do punktów odniesienia (40 kg 4×5 RIR 5).
- 20.12: tydzień 21–27.12 wg PDF (2 serie RIR 4, B w sobotę 26.12). Brak wyników z 15.12 i 18.12, więc ciężary bez zmian. Doszedł test zwisu na drążku na koniec A 22.12 (punkt startowy pod chwyt w BJJ). Raport [raporty/2026-12-20.md](raporty/2026-12-20.md).
- 23.12: A po 10 dniach bez siłowni, 3 serie, RIR 3–5 → do planu od 28.12: trap-bar 35 kg/str, hip thrust 75 kg, wiosło 22 kg; bułgarski zostaje 10 kg (prośba Kuby: lewa noga RIR 1–2), seria zaczyna się od lewej. Skok w dal ~210 cm, zwis 70 s (punkt startowy).
- 27.12: nowy plan na lodówkę 28.12–10.01 ([plany/2026-12-28.pdf](plany/2026-12-28.pdf)): trap-bar 35 kg/str, hip thrust 75 kg, wiosło 22 kg, skrzynia 75 cm (tydz. 1) i skok w dal (tydz. 2), bułgarski 10 kg od lewej nogi. B bez zmian względem 14.12 (brak wyników z 18.12 i 26.12). Nowy Rok: B w sobotę 2.01. Tydzień 2: RIR 2–3. Lżejszy tydzień wypada w planie od 11.01. Raport [raporty/2026-12-27.md](raporty/2026-12-27.md).
- 6.10: wszystko w jednym pliku TRENING.md, wspólnym dla Claude'a i Hermesa.

## Archiwum: wcześniejszy plan A/B (przed 30.09)

2 sesje/tydz. obok ~3 treningów BJJ, 2 serie robocze, RIR 3–4.
**A:** rzut piłką / pompki eksplozywne 3×3–5; goblet / przysiad przedni 2×6–8; hantle płasko 2×8–12; podciąganie neutralne / wyciąg 2×6–10; RDL 2×8–10; bokiem 2×12–15; biceps + triceps wyciąg 2×10–15; Pallof stojąc 2×10/str.
**B:** skok na skrzynię 3×3; trap-bar 2×5–6; skos sztangą 2×8–12; wiosło z podparciem 2×8–12; bułgarski 2×8/str; pompki 2×8–15; młotki + triceps nad głową 2×10–15; farmer (pominięty).
Progresja oryginalna: T1 2 serie RIR ~4; T2 RIR 3 (3 serie głównych); T3 RIR 2–3, +1–2 powt. / +2,5–5%; T4 deload −30–40% serii, RIR 4. Nie przypisywać tygodnia wg daty.
