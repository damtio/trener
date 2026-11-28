# Plany na lodówkę

Co 2 tygodnie PDF z planem (A4 poziomo): kalendarz 14 dni, kolory typów dni, ćwiczenia z seriami i ciężarami, miejsce na ręczne wpisanie energii (E) i zmęczenia (Z).

## Nowy plan

1. Skopiuj ostatni plik danych, np. `cp plany/2026-11-30.json plany/2026-12-14.json` (nazwa = data poniedziałku).
2. Zmień w nim `okres`, `tygodnie` (zasada serii/RIR) i `dni` (14 wpisów, od poniedziałku). Typy dni: `bjj`, `A`, `B`, `mobility`, `wolne`. Ćwiczenie to `["nazwa", "serie×powt", "ciężar"]`.
3. `node plany/generuj.js plany/2026-12-14.json` → powstaje `plany/2026-12-14.pdf`.

Wymaga Node i Playwright z Chromium (`npm i playwright && npx playwright install chromium`). Ciężary bierz z punktów odniesienia w [TRENING.md](../TRENING.md).
