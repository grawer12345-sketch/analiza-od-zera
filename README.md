# Analiza matematyczna I od zera

Interaktywny kurs po polsku: 21 lekcji, 246 zadań z rozwiązaniami krok po kroku, 19 ruchomych wykresów, trening z losowymi zadaniami i sprawdzaniem odpowiedzi, próbny egzamin, powtórki i ściąga ze wzorami.

Zakres odpowiada karcie przedmiotu 1120-BU100-IZP-9102 (budownictwo, studia niestacjonarne, Politechnika Warszawska). To prywatna pomoc do nauki, a nie materiał uczelni.

## Uruchomienie

Otwórz `index.html` w przeglądarce. Nie ma instalacji ani budowania. Internet jest potrzebny do wzorów (KaTeX) i czcionek.

## GitHub Pages

1. Utwórz nowe repozytorium i wgraj wszystkie pliki z tego folderu do głównego katalogu.
2. Wejdź w Settings, potem Pages. W „Source” wybierz „Deploy from a branch”, gałąź `main`, folder `/ (root)`.
3. Po chwili strona działa pod adresem `https://twoj-login.github.io/nazwa-repozytorium/`.

## Pliki

| Plik | Co zawiera |
| --- | --- |
| `index.html` | wygląd i strona startowa |
| `app.js` | nawigacja, lekcje, postępy, powtórki, egzamin |
| `m0.js` do `m5.js` | teoria, pytania i zadania kolejnych działów |
| `wzory.js` | ściąga |
| `trening.js` | generatory losowych zadań |
| `licz.js` | odczyt i sprawdzanie wpisanych odpowiedzi |
| `wykresy.js` | ruchome wykresy |

Zadanie dopisujesz w pliku działu: `# poziom | odpowiedź`, treść, `? podpowiedź`, `= wynik`, `> krok`. Po dodaniu zmień liczbę zadań lekcji w `ILE` w pliku `app.js`.

Postępy zapisują się w przeglądarce (localStorage).
