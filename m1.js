// Moduł 1: liczby, ciągi, granice i ciągłość (punkty 1-4 z karty przedmiotu).
KURS.add('liczby', {
cel: 'Zbiory, kresy i indukcja. Język, w którym zapisane są wszystkie twierdzenia dalej.',
t: String.raw`
## Jakie mamy liczby

$$\mathbb N\subset\mathbb Z\subset\mathbb Q\subset\mathbb R$$

Naturalne, całkowite, wymierne (ułamki) i rzeczywiste. Liczby takie jak $\sqrt2$, $\pi$, $e$ są **niewymierne**: nie są ilorazem dwóch liczb całkowitych. Na osi liczby wymierne leżą gęsto, a mimo to zostawiają dziury. Liczby rzeczywiste te dziury wypełniają i to jest ich najważniejsza cecha.

:: dow | $\sqrt2$ jest niewymierny
Przypuśćmy, że $\sqrt2=\frac pq$ i ułamek jest już skrócony. Wtedy $p^2=2q^2$, więc $p^2$ jest parzyste, a zatem $p$ też: $p=2k$.

Podstawiamy: $4k^2=2q^2$, czyli $q^2=2k^2$ i $q$ także jest parzyste. Ale wtedy ułamek dało się skrócić przez 2. Sprzeczność, więc takiego ułamka nie ma.

Ten schemat (załóż przeciwieństwo i dojdź do absurdu) nazywa się **dowodem nie wprost**.
::

## Kwantyfikatory: dwa znaki, które straszą

- $\forall$ czytaj „dla każdego”,
- $\exists$ czytaj „istnieje”.

==Kolejność ma znaczenie.== „Dla każdego zamka istnieje klucz” to zwykła rzeczywistość. „Istnieje klucz, który pasuje do każdego zamka” to klucz uniwersalny.

Zaprzeczając, zamieniasz kwantyfikatory: nieprawda, że *każdy* jest dobry, znaczy, że *istnieje* zły.

## Kresy zbioru

:: def | Ograniczenie i kres
Liczba $M$ **ogranicza zbiór $A$ z góry**, gdy $a\le M$ dla każdego $a\in A$. Najmniejsze z takich ograniczeń to **kres górny** $\sup A$. Podobnie największe ograniczenie z dołu to **kres dolny** $\inf A$.
::

Kres nie musi należeć do zbioru. Dla $A=[0,1)$ jest $\sup A=1$, choć jedynki w zbiorze nie ma. Gdy kres należy do zbioru, nazywamy go po prostu największym elementem.

:: tw | Aksjomat ciągłości
Każdy niepusty i ograniczony z góry zbiór liczb rzeczywistych ma kres górny.
::

W liczbach wymiernych to nieprawda: zbiór $\{x\in\mathbb Q:x^2<2\}$ „celuje” w $\sqrt2$, którego wśród wymiernych nie ma. Na tym aksjomacie stoją wszystkie dalsze twierdzenia o granicach.

:: prz | Kresy zbioru wartości ciągu
$A=\left\{\frac{n}{n+1}:n=1,2,3,\dots\right\}=\left\{\frac12,\frac23,\frac34,\dots\right\}$

Zapisujemy $\frac n{n+1}=1-\frac1{n+1}$. Widać, że wartości rosną i są mniejsze od 1. Najmniejsza to $\frac12$, więc $\inf A=\frac12$ i kres jest osiągnięty.

Czy $\sup A=1$? Jedynka ogranicza z góry. Nic mniejszego nie ogranicza: dla $1-\varepsilon$ wystarczy wziąć $n$ tak duże, że $\frac1{n+1}<\varepsilon$. Tak, $\sup A=1$, ale nie jest osiągnięty.
::

## Indukcja matematyczna: domino

Żeby udowodnić wzór dla wszystkich $n\ge1$:

1. sprawdź, że działa dla $n=1$ (przewróć pierwszy klocek),
2. załóż, że działa dla pewnego $n$, i pokaż, że wtedy działa dla $n+1$ (każdy klocek przewraca następny).

:: prz | Suma kolejnych liczb
Teza: $1+2+\dots+n=\dfrac{n(n+1)}2$.

**Krok 1.** Dla $n=1$: $1=\frac{1\cdot2}2$. Zgadza się.

**Krok 2.** Zakładamy wzór dla $n$ i dodajemy następny składnik:
$$\underbrace{1+\dots+n}_{\frac{n(n+1)}2}+(n+1)=(n+1)\left(\frac n2+1\right)=\frac{(n+1)(n+2)}2.$$
To dokładnie wzór dla $n+1$. Koniec dowodu.
::
`,
q: String.raw`
# $\sup(0,5)$ wynosi
- $4{,}999$
+ $5$
- nie istnieje
> Najmniejsza liczba, która ogranicza z góry. Nie musi należeć do zbioru.
# Zaprzeczenie zdania „każdy ciąg jest zbieżny” to
- „żaden ciąg nie jest zbieżny”
+ „istnieje ciąg, który nie jest zbieżny”
> Wystarczy jeden kontrprzykład.
# Zbiór $\{x:x^2<9\}$ ma
+ $\inf=-3$, $\sup=3$
- $\inf=0$, $\sup=3$
- $\inf=-9$, $\sup=9$
> To przedział $(-3,3)$.
`,
z: String.raw`
# 1 | p:-2;4
Podaj kres dolny i górny zbioru $\{x\in\mathbb R:|x-1|<3\}$ (w tej kolejności).
? Zamień wartość bezwzględną na przedział.
= $\inf=-2$, $\sup=4$
> $-3<x-1<3$, czyli $-2<x<4$.
> Żaden kres nie należy do zbioru.
# 1 | p:0;1
Podaj kres dolny i górny zbioru $\left\{\frac1n:n\in\mathbb N,\ n\ge1\right\}$.
? Wypisz kilka elementów.
= $\inf=0$, $\sup=1$
> Elementy: $1,\frac12,\frac13,\dots$ maleją, więc największy to 1.
> Wszystkie są dodatnie, a schodzą dowolnie blisko zera. Zero nie jest osiągnięte.
# 1 |
Zapisz symbolicznie: „między każdymi dwiema różnymi liczbami rzeczywistymi leży liczba wymierna”.
? Zacznij od $\forall x<y$.
= $\forall_{x,y\in\mathbb R}\ \bigl(x<y\Rightarrow\exists_{q\in\mathbb Q}\ x<q<y\bigr)$
> „Każdymi dwiema” to $\forall$, „leży” to $\exists$.
> Liczba $q$ zależy od $x$ i $y$, więc $\exists$ stoi po $\forall$.
# 2 | p:-4/3;3/2
Wyznacz kresy zbioru $\left\{(-1)^n\left(1+\frac{1}{n}\right):n\ge2\right\}$: dolny i górny.
? Rozpatrz osobno $n$ parzyste i nieparzyste.
= $\inf=-\dfrac43$, $\sup=\dfrac32$
> Dla parzystych: $1+\frac1n$ maleje, największe dla $n=2$: $\frac32$.
> Dla nieparzystych: $-(1+\frac1n)$, najmniejsze dla $n=3$: $-\frac43$.
# 2 | p:2/5;1/2
Wyznacz kresy zbioru $\left\{\dfrac{n+1}{2n+3}:n\ge1\right\}$: dolny i górny.
? Zapisz ułamek jako $\frac12$ minus coś.
= $\inf=\dfrac25$, $\sup=\dfrac12$
> $\frac{n+1}{2n+3}=\frac12-\frac{1}{2(2n+3)}$.
> Odejmujemy coraz mniej, więc wartości rosną od $n=1$: $\frac25$.
> Zbliżają się do $\frac12$, nie osiągając go.
# 2 |
Udowodnij indukcyjnie: $1+3+5+\dots+(2n-1)=n^2$.
? Do założenia dodaj kolejną liczbę nieparzystą $2n+1$.
= Wzór prawdziwy dla każdego $n\ge1$
> $n=1$: $1=1^2$.
> Zakładamy dla $n$. Wtedy $n^2+(2n+1)=(n+1)^2$, czyli wzór dla $n+1$.
# 3 |
Udowodnij nierówność Bernoulliego: $(1+x)^n\ge1+nx$ dla $x\ge-1$ i $n\ge1$.
? W kroku indukcyjnym pomnóż założenie przez $1+x\ge0$.
= Prawdziwa dla każdego $n\ge1$
> $n=1$: równość.
> Mnożymy założenie przez $1+x\ge0$ (znak się nie odwraca): $(1+x)^{n+1}\ge(1+nx)(1+x)$.
> Prawa strona to $1+(n+1)x+nx^2\ge1+(n+1)x$, bo $nx^2\ge0$. Ta nierówność za chwilę da nam liczbę $e$.
# 3 |
Udowodnij, że $\sqrt3$ jest niewymierny.
? Skopiuj dowód dla $\sqrt2$, zamiast parzystości użyj podzielności przez 3.
= Dowód nie wprost
> Niech $\sqrt3=\frac pq$, ułamek nieskracalny. Wtedy $p^2=3q^2$, więc $3\mid p^2$, a skoro 3 jest pierwsza, to $3\mid p$.
> $p=3k$ daje $9k^2=3q^2$, czyli $q^2=3k^2$ i $3\mid q$.
> Ułamek dało się skrócić przez 3. Sprzeczność.
# 4 |
Udowodnij, że dla niepustych, ograniczonych zbiorów $A,B$ zachodzi $\sup(A+B)=\sup A+\sup B$, gdzie $A+B=\{a+b:a\in A,b\in B\}$.
? Pokaż dwie rzeczy: to jest ograniczenie i nie ma mniejszego.
= Równość prawdziwa
> $a+b\le\sup A+\sup B$ dla wszystkich $a,b$, więc prawa strona jest ograniczeniem górnym.
> Weź $\varepsilon>0$. Z definicji kresu istnieją $a>\sup A-\frac\varepsilon2$ i $b>\sup B-\frac\varepsilon2$.
> Wtedy $a+b>\sup A+\sup B-\varepsilon$, więc żadna mniejsza liczba nie ogranicza zbioru.
`
});

KURS.add('ciagi', {
cel: 'Co naprawdę znaczy granica ciągu i pięć technik, które rozwiązują prawie każde zadanie z kolokwium.',
t: String.raw`
## Ciąg i jego granica

Ciąg to nieskończona lista liczb $a_1,a_2,a_3,\dots$. Pytamy, dokąd zmierza. Intuicja: ==od pewnego miejsca wszystkie wyrazy siedzą dowolnie blisko granicy==.

:: def | Granica ciągu
$\displaystyle\lim_{n\to\infty}a_n=g$, gdy dla każdego $\varepsilon>0$ istnieje takie $n_0$, że dla wszystkich $n>n_0$ zachodzi $|a_n-g|<\varepsilon$.
::

Czytaj to jak grę. Przeciwnik podaje dokładność $\varepsilon$, choćby śmiesznie małą. Ty odpowiadasz miejscem $n_0$, od którego ciąg już nie wychodzi z pasa. Jeśli zawsze umiesz odpowiedzieć, granicą jest $g$.

%% ciag

:: prz | Granica z definicji
Pokażmy, że $\lim\frac{2n}{n+1}=2$. Liczymy odległość:
$$\left|\frac{2n}{n+1}-2\right|=\frac{2}{n+1}<\varepsilon\iff n>\frac2\varepsilon-1.$$
Wystarczy wziąć $n_0$ równe dowolnej liczbie naturalnej większej od $\frac2\varepsilon-1$. Dla $\varepsilon=0{,}01$ będzie to $n_0=199$.
::

## Działania na granicach

Jeśli $a_n\to a$ i $b_n\to b$ (liczby skończone), to granica sumy, różnicy i iloczynu to suma, różnica i iloczyn granic. Z ilorazem tak samo, o ile $b\neq0$.

Kłopot robią **symbole nieoznaczone**, przy których wynik może być dowolny:

$$\frac\infty\infty,\quad\frac00,\quad\infty-\infty,\quad0\cdot\infty,\quad1^\infty,\quad\infty^0,\quad0^0$$

:: int | Dlaczego $\infty-\infty$ to nie zero?
Bo obie nieskończoności mogą pędzić w różnym tempie. $n^2-n\to\infty$, $n-n^2\to-\infty$, a $(n+5)-n\to5$. Trzeba wyrażenie przekształcić, zanim się odpowie.
::

## Technika 1: wyciągnij najwyższą potęgę

$$\lim\frac{3n^2-n+1}{2n^2+5}=\lim\frac{n^2\left(3-\frac1n+\frac1{n^2}\right)}{n^2\left(2+\frac5{n^2}\right)}=\frac32$$

Skrót myślowy: równe stopnie dają iloraz współczynników, wyższy stopień na dole daje 0, a wyższy na górze $\pm\infty$.

Z potęgami typu $2^n,3^n$ robisz to samo: wyciągasz tę o największej podstawie. Jeśli $|q|<1$, to $q^n\to0$.

## Technika 2: sprzężenie

Na różnicę pierwiastków, czyli $\infty-\infty$:

$$\sqrt{n^2+4n}-n=\frac{4n}{\sqrt{n^2+4n}+n}=\frac{4}{\sqrt{1+\frac4n}+1}\to2$$

## Technika 3: trzy ciągi

:: tw | O trzech ciągach
Jeżeli $a_n\le b_n\le c_n$ od pewnego miejsca oraz $a_n\to g$ i $c_n\to g$, to $b_n\to g$.
::

Dwaj policjanci prowadzą ciąg w środku pod ręce. Klasyka: $\sqrt[n]{2^n+5^n}$. Zostawiamy największy składnik na dole, a na górze zastępujemy każdy składnik największym:

$$5=\sqrt[n]{5^n}\le\sqrt[n]{2^n+5^n}\le\sqrt[n]{2\cdot5^n}=5\sqrt[n]2\to5$$

Trzeba znać dwie granice: $\sqrt[n]a\to1$ dla $a>0$ oraz $\sqrt[n]n\to1$.

## Technika 4: ograniczony razy zbieżny do zera

Jeśli $|a_n|\le M$ i $b_n\to0$, to $a_nb_n\to0$. Dlatego $\dfrac{\sin n}{n}\to0$, chociaż sam $\sin n$ granicy nie ma.

## Technika 5: kto rośnie szybciej

$$\ln n\ll n^k\ll q^n\ll n!\ll n^n\qquad(k>0,\ q>1)$$

Zapis $\ll$ znaczy, że iloraz mniejszego przez większe dąży do zera. Zatem $\dfrac{n^{100}}{2^n}\to0$.

:: uwaga | Granica nie istnieje, gdy podciągi się kłócą
Dla $(-1)^n$ wyrazy parzyste dają 1, a nieparzyste $-1$. Dwa podciągi o różnych granicach oznaczają, że cały ciąg granicy nie ma.
::
`,
q: String.raw`
# $\lim\dfrac{5n^3+1}{n^4-2}$ wynosi
- $5$
+ $0$
- $\infty$
> Wyższa potęga jest w mianowniku.
# Który napis jest symbolem nieoznaczonym?
- $0^\infty$
- $\frac{1}{\infty}$
+ $1^\infty$
> $0^\infty\to0$ i $\frac1\infty\to0$, a $1^\infty$ potrafi dać cokolwiek (na przykład $e$).
# Ciąg ograniczony
- zawsze ma granicę
+ może nie mieć granicy
- zawsze dąży do zera
> Przykład: $(-1)^n$.
`,
z: String.raw`
# 1 | n:2/3
Oblicz $\displaystyle\lim_{n\to\infty}\frac{2n^2+3n}{3n^2-1}$.
? Równe stopnie.
= $\dfrac23$
> Dzielimy licznik i mianownik przez $n^2$: $\frac{2+\frac3n}{3-\frac1{n^2}}\to\frac23$.
# 1 | n:0
Oblicz $\displaystyle\lim_{n\to\infty}\frac{\cos(n^2)}{n+1}$.
? Cosinus jest zawsze między $-1$ a $1$.
= $0$
> Licznik ograniczony, a $\frac1{n+1}\to0$.
> Ograniczony razy zbieżny do zera daje zero.
# 1 | n:-oo
Oblicz $\displaystyle\lim_{n\to\infty}\frac{n^3-1}{4-n^2}$. Nieskończoność wpisz jako oo albo -oo.
? Wyciągnij $n^2$ z mianownika i patrz na znak.
= $-\infty$
> $\frac{n-\frac1{n^2}}{\frac4{n^2}-1}$.
> Góra dąży do $\infty$, dół do $-1$.
# 2 | n:3
Oblicz $\displaystyle\lim_{n\to\infty}\left(\sqrt{n^2+6n}-n\right)$.
? Pomnóż przez sprzężenie.
= $3$
> $\frac{(n^2+6n)-n^2}{\sqrt{n^2+6n}+n}=\frac{6n}{\sqrt{n^2+6n}+n}$.
> Dzielimy przez $n$: $\frac6{\sqrt{1+\frac6n}+1}\to\frac62=3$.
# 2 | n:9
Oblicz $\displaystyle\lim_{n\to\infty}\frac{3^{n+2}-2^n}{3^n+4}$.
? Wyciągnij $3^n$. Pamiętaj, że $3^{n+2}=9\cdot3^n$.
= $9$
> $\frac{9-\left(\frac23\right)^n}{1+\frac4{3^n}}$.
> $\left(\frac23\right)^n\to0$, więc zostaje 9.
# 2 | n:7
Oblicz $\displaystyle\lim_{n\to\infty}\sqrt[n]{3^n+5^n+7^n}$.
? Trzy ciągi, rządzi największa podstawa.
= $7$
> $7\le\sqrt[n]{3^n+5^n+7^n}\le\sqrt[n]{3\cdot7^n}=7\sqrt[n]3$.
> Oba skrajne ciągi dążą do 7.
# 2 | n:1/2
Oblicz $\displaystyle\lim_{n\to\infty}\frac{1+2+\dots+n}{n^2+1}$.
? Najpierw zwiń sumę wzorem z poprzedniej lekcji.
= $\dfrac12$
> $1+\dots+n=\frac{n(n+1)}2$.
> $\frac{n^2+n}{2n^2+2}\to\frac12$. Liczba składników rośnie, więc nie wolno liczyć granicy każdego z osobna.
# 2 | n:-1/4
Oblicz $\displaystyle\lim_{n\to\infty}\left(2n-\sqrt{4n^2+n}\right)$.
? Sprzężenie to $2n+\sqrt{4n^2+n}$.
= $-\dfrac14$
> $\frac{4n^2-(4n^2+n)}{2n+\sqrt{4n^2+n}}=\frac{-n}{2n+\sqrt{4n^2+n}}$.
> Dzielimy przez $n$: $\frac{-1}{2+\sqrt{4+\frac1n}}\to-\frac14$.
# 3 | n:1
Oblicz $\displaystyle\lim_{n\to\infty}\left(\frac1{\sqrt{n^2+1}}+\frac1{\sqrt{n^2+2}}+\dots+\frac1{\sqrt{n^2+n}}\right)$.
? W sumie jest $n$ składników. Oszacuj wszystkie najmniejszym i największym.
= $1$
> Najmniejszy składnik to ostatni, największy to pierwszy.
> $\frac n{\sqrt{n^2+n}}\le S_n\le\frac n{\sqrt{n^2+1}}$.
> Obie strony dążą do 1, więc $S_n\to1$.
# 3 | n:0
Oblicz $\displaystyle\lim_{n\to\infty}\left(\sqrt[3]{n^3+n}-n\right)$.
? Sprzężenie dla sześcianów: $a^2+ab+b^2$.
= $0$
> $\frac{(n^3+n)-n^3}{\sqrt[3]{(n^3+n)^2}+n\sqrt[3]{n^3+n}+n^2}=\frac{n}{\dots}$.
> Mianownik zachowuje się jak $3n^2$, więc całość jak $\frac1{3n}\to0$.
# 3 |
Wykaż, że ciąg $a_n=\cos\dfrac{n\pi}2$ nie ma granicy.
? Wybierz podciągi $n=4k$ oraz $n=4k+2$.
= Granica nie istnieje
> $a_{4k}=\cos2k\pi=1$.
> $a_{4k+2}=\cos(2k\pi+\pi)=-1$.
> Dwa podciągi mają różne granice.
# 4 |
Udowodnij z definicji, że $\displaystyle\lim_{n\to\infty}\sqrt[n]{n}=1$.
? Zapisz $\sqrt[n]n=1+h_n$ i użyj dwumianu Newtona, zostawiając jeden składnik.
= Granica równa 1
> Dla $n\ge2$ niech $h_n=\sqrt[n]n-1>0$. Wtedy $n=(1+h_n)^n\ge\binom n2h_n^2=\frac{n(n-1)}2h_n^2$.
> Stąd $h_n^2\le\frac2{n-1}$, czyli $0<h_n\le\sqrt{\frac2{n-1}}$.
> Dla danego $\varepsilon$ wystarczy $n>1+\frac2{\varepsilon^2}$ i wtedy $|\sqrt[n]n-1|<\varepsilon$.
`
});

KURS.add('liczbae', {
cel: 'Twierdzenie, które gwarantuje granicę bez jej liczenia, oraz liczba e i wszystkie zadania typu jeden do nieskończoności.',
t: String.raw`
## Rośnie i ma sufit, więc się zatrzyma

:: tw | O ciągu monotonicznym i ograniczonym
Ciąg rosnący i ograniczony z góry jest zbieżny (do kresu górnego zbioru swoich wyrazów). Ciąg malejący i ograniczony z dołu także jest zbieżny.
::

:: dow | Dlaczego to prawda
Niech $g=\sup\{a_n\}$. Istnieje z aksjomatu ciągłości. Weź $\varepsilon>0$. Liczba $g-\varepsilon$ już nie ogranicza zbioru, więc pewien wyraz $a_{n_0}>g-\varepsilon$.

Ciąg rośnie, więc dla $n>n_0$: $g-\varepsilon<a_{n_0}\le a_n\le g$. To znaczy $|a_n-g|<\varepsilon$.
::

Twierdzenie mówi, że granica **jest**, ale nie mówi, ile wynosi. Świetnie działa na ciągi zadane rekurencyjnie.

:: prz | Ciąg rekurencyjny
$a_1=1$, $a_{n+1}=\sqrt{2+a_n}$. Kolejne wyrazy: $1;\ 1{,}73;\ 1{,}93;\ 1{,}98;\dots$

**Ograniczony przez 2.** Indukcja: jeśli $a_n<2$, to $a_{n+1}=\sqrt{2+a_n}<\sqrt4=2$.

**Rosnący.** $a_{n+1}^2-a_n^2=2+a_n-a_n^2=(2-a_n)(1+a_n)>0$, bo $0<a_n<2$.

**Granica.** Istnieje, nazwijmy ją $g$. W równaniu $a_{n+1}=\sqrt{2+a_n}$ przechodzimy z $n$ do nieskończoności: $g=\sqrt{2+g}$, czyli $g^2-g-2=0$. Pierwiastki to $2$ i $-1$. Wyrazy są dodatnie, więc $g=2$.
::

:: uwaga | Najpierw istnienie, potem równanie
Dla $a_1=1$, $a_{n+1}=2a_n$ równanie $g=2g$ daje $g=0$, a ciąg ucieka do nieskończoności. Równanie na granicę wolno pisać dopiero wtedy, gdy wiesz, że granica istnieje.
::

## Skąd się bierze e

Wpłacasz złotówkę na 100% rocznie. Kapitalizacja raz w roku daje $2$ zł. Co pół roku: $(1+\frac12)^2=2{,}25$. Co miesiąc: $(1+\frac1{12})^{12}\approx2{,}61$. A gdyby odsetki doliczać w każdej chwili?

$$e=\lim_{n\to\infty}\left(1+\frac1n\right)^n\approx2{,}71828$$

%% liczbae

Ciąg $\left(1+\frac1n\right)^n$ rośnie i jest ograniczony, więc granicę ma na mocy twierdzenia. Nazywamy ją $e$.

## Jedyny wzór, którego potrzebujesz

:: tw | Granice typu $1^\infty$
Jeżeli $u_n\to0$ ($u_n\ne0$), to $\displaystyle(1+u_n)^{\frac1{u_n}}\to e$. Praktycznie: jeśli $u_n\to0$ i $u_n\cdot w_n\to k$, to $\displaystyle(1+u_n)^{w_n}\to e^k$.
::

Przepis: zapisz podstawę jako $1+u_n$, pomnóż $u_n$ przez wykładnik i policz granicę tego iloczynu. Wynik wędruje do wykładnika $e$.

:: prz | Przepis w akcji
$\displaystyle\lim\left(\frac{n+3}{n-1}\right)^{2n}$

1. Podstawa: $\frac{n+3}{n-1}=1+\frac4{n-1}$, więc $u_n=\frac4{n-1}\to0$.
2. Iloczyn: $\frac4{n-1}\cdot2n=\frac{8n}{n-1}\to8$.
3. Granica to $e^8$.
::

:: uwaga | Sprawdź, czy to na pewno $1^\infty$
$\left(\frac{2n+1}{n}\right)^n$ to $2^\infty=\infty$, a $\left(\frac{n}{3n+1}\right)^n$ to $\left(\frac13\right)^\infty=0$. Liczba $e$ pojawia się tylko, gdy podstawa dąży do 1.
::
`,
q: String.raw`
# $\lim\left(1-\frac2n\right)^n$ to
- $e^2$
+ $e^{-2}$
- $1$
> $u_n=-\frac2n$, a $u_n\cdot n=-2$.
# $\lim\left(\frac{n}{2n+1}\right)^n$ to
+ $0$
- $e^{1/2}$
- $1$
> Podstawa dąży do $\frac12$, więc to nie jest $1^\infty$.
# Ciąg malejący o wyrazach dodatnich
- dąży do zera
+ jest zbieżny
- może uciec do $-\infty$
> Zero jest ograniczeniem z dołu. Granicą może być na przykład 1, jak dla $1+\frac1n$.
`,
z: String.raw`
# 1 | n:e^5
Oblicz $\displaystyle\lim_{n\to\infty}\left(1+\frac5n\right)^n$. Potęgę wpisz jako e^5.
? $u_n=\frac5n$, wykładnik $n$.
= $e^5$
> $u_n\cdot n=5$.
> Granica to $e^5$.
# 1 | n:e^(-3)
Oblicz $\displaystyle\lim_{n\to\infty}\left(1-\frac1n\right)^{3n}$.
? Pomnóż $-\frac1n$ przez $3n$.
= $e^{-3}$
> $-\frac1n\cdot3n=-3$.
# 1 | n:e
Oblicz $\displaystyle\lim_{n\to\infty}\left(1+\frac1n\right)^{n+7}$.
? Rozbij na iloczyn albo zastosuj przepis.
= $e$
> $\frac1n(n+7)=1+\frac7n\to1$.
> Dodanie stałej do wykładnika nic nie zmienia.
# 2 | n:e^3
Oblicz $\displaystyle\lim_{n\to\infty}\left(\frac{n+2}{n-1}\right)^{n}$.
? $\frac{n+2}{n-1}=1+\frac3{n-1}$.
= $e^3$
> $\frac3{n-1}\cdot n\to3$.
# 2 | n:e^(-2)
Oblicz $\displaystyle\lim_{n\to\infty}\left(\frac{2n-1}{2n+3}\right)^{n+4}$.
? Licznik to mianownik minus 4.
= $e^{-2}$
> $\frac{2n-1}{2n+3}=1-\frac4{2n+3}$.
> $-\frac{4(n+4)}{2n+3}\to-2$.
# 2 | n:1
Oblicz $\displaystyle\lim_{n\to\infty}\left(1+\frac1{n^2}\right)^{n}$.
? Pomnóż $\frac1{n^2}$ przez $n$.
= $1$
> $\frac1{n^2}\cdot n=\frac1n\to0$.
> $e^0=1$.
# 2 | n:2
Oblicz $\displaystyle\lim_{n\to\infty}n\bigl(\ln(n+2)-\ln n\bigr)$.
? Złącz logarytmy i wciągnij $n$ do wykładnika.
= $2$
> $n\ln\frac{n+2}n=\ln\left(1+\frac2n\right)^n$.
> W środku logarytmu granica to $e^2$, a $\ln e^2=2$.
# 3 | n:3
Ciąg: $a_1=1$, $a_{n+1}=\sqrt{6+a_n}$. Uzasadnij zbieżność i oblicz granicę.
? Ograniczenie z góry to pierwiastek równania $g=\sqrt{6+g}$.
= $3$
> Jeśli $0<a_n<3$, to $a_{n+1}<\sqrt9=3$. Indukcja daje ograniczenie.
> $a_{n+1}^2-a_n^2=6+a_n-a_n^2=(3-a_n)(2+a_n)>0$, więc ciąg rośnie.
> Granica spełnia $g^2-g-6=0$, czyli $g=3$ (odrzucamy $-2$).
# 3 | n:e^(-1)
Oblicz $\displaystyle\lim_{n\to\infty}\left(\frac{n^2-n+1}{n^2+2}\right)^{n}$.
? Odejmij od podstawy jedynkę i sprowadź do wspólnego mianownika.
= $e^{-1}$
> $u_n=\frac{n^2-n+1}{n^2+2}-1=\frac{-n-1}{n^2+2}$.
> $u_n\cdot n=\frac{-n^2-n}{n^2+2}\to-1$.
# 3 | n:sqrt(2)
Ciąg: $a_1=2$, $a_{n+1}=\frac12\left(a_n+\frac2{a_n}\right)$. Oblicz granicę.
? Nierówność między średnią arytmetyczną a geometryczną da ograniczenie z dołu.
= $\sqrt2$
> $a_{n+1}\ge\sqrt{a_n\cdot\frac2{a_n}}=\sqrt2$, więc ciąg jest ograniczony z dołu.
> $a_{n+1}-a_n=\frac{2-a_n^2}{2a_n}\le0$, więc nie rośnie.
> $g=\frac12\left(g+\frac2g\right)$ daje $g^2=2$. To babiloński sposób liczenia pierwiastków: po czterech krokach zgadza się 11 miejsc po przecinku.
# 4 |
Udowodnij, że ciąg $e_n=\left(1+\frac1n\right)^n$ jest rosnący.
? Zbadaj iloraz $\frac{e_{n+1}}{e_n}$ i użyj nierówności Bernoulliego.
= $e_{n+1}>e_n$
> $\frac{e_{n+1}}{e_n}=\left(1+\frac1{n}\right)\left(\frac{1+\frac1{n+1}}{1+\frac1n}\right)^{n+1}=\left(1+\frac1n\right)\left(1-\frac1{(n+1)^2}\right)^{n+1}$.
> Bernoulli (ostro dla $x\ne0$): $\left(1-\frac1{(n+1)^2}\right)^{n+1}>1-\frac1{n+1}=\frac n{n+1}$.
> Iloraz jest większy od $\frac{n+1}n\cdot\frac n{n+1}=1$.
`
});

KURS.add('granice', {
cel: 'Granice funkcji, granice jednostronne i ciągłość: skąd wiadomo, że wykres da się narysować bez odrywania ręki.',
t: String.raw`
## Granica funkcji w punkcie

Pytamy: dokąd idą wartości $f(x)$, gdy $x$ zbliża się do $x_0$? ==To, co dzieje się w samym $x_0$, nie ma znaczenia.== Funkcja może tam w ogóle nie istnieć.

:: def | Granica według Heinego
$\displaystyle\lim_{x\to x_0}f(x)=g$, gdy dla każdego ciągu $x_n\to x_0$ ($x_n\ne x_0$) zachodzi $f(x_n)\to g$.
::

:: def | Granica według Cauchy’ego
Dla każdego $\varepsilon>0$ istnieje $\delta>0$ takie, że $0<|x-x_0|<\delta$ pociąga $|f(x)-g|<\varepsilon$.
::

Obie definicje mówią to samo. Heine pozwala przenieść na funkcje wszystko, co wiesz o ciągach.

## Symbol zero przez zero

Podstaw punkt. Jeśli wyjdzie liczba, to koniec. Jeśli $\frac00$, w liczniku i mianowniku siedzi wspólny czynnik $(x-x_0)$ i trzeba go skrócić:

$$\lim_{x\to2}\frac{x^2-4}{x^2-3x+2}=\lim_{x\to2}\frac{(x-2)(x+2)}{(x-2)(x-1)}=\frac41=4$$

Przy pierwiastkach skracanie poprzedza mnożenie przez sprzężenie.

## Trzy granice, które trzeba znać na pamięć

$$\lim_{x\to0}\frac{\sin x}x=1,\qquad\lim_{x\to0}\frac{e^x-1}x=1,\qquad\lim_{x\to0}\frac{\ln(1+x)}x=1$$

%% sinxx

:: dow | Dlaczego $\frac{\sin x}x\to1$
Na okręgu jednostkowym dla $0<x<\frac\pi2$ porównaj trzy pola: trójkąta w środku, wycinka koła i trójkąta na zewnątrz:
$$\tfrac12\sin x<\tfrac12x<\tfrac12\operatorname{tg}x.$$
Dzielimy przez $\frac12\sin x$ i odwracamy: $\cos x<\frac{\sin x}x<1$. Gdy $x\to0^+$, cosinus dąży do 1 i twierdzenie o trzech funkcjach kończy dowód. Dla $x<0$ działa symetria (iloraz jest parzysty).
::

:: prz | Dopasowanie argumentu
$\displaystyle\lim_{x\to0}\frac{\sin5x}{3x}=\lim_{x\to0}\frac{\sin5x}{5x}\cdot\frac53=\frac53$. W mianowniku musi stać dokładnie to samo, co w sinusie, więc dorabiamy piątkę i ją kompensujemy.
::

## Granice jednostronne i asymptoty

$x\to x_0^+$ znaczy „od prawej”, $x\to x_0^-$ „od lewej”. Granica istnieje wtedy i tylko wtedy, gdy obie jednostronne są równe.

Dla liczby różnej od zera dzielonej przez zero patrz na znaki. $\displaystyle\lim_{x\to1^+}\frac{x}{x-1}$ to $\frac1{0^+}=+\infty$, a z lewej $\frac1{0^-}=-\infty$.

:: uwaga | Granica w $-\infty$ i pierwiastek
Dla $x<0$ jest $\sqrt{x^2}=-x$. Dlatego $\displaystyle\lim_{x\to-\infty}\frac{\sqrt{x^2+1}}x=-1$, a nie 1. Bezpieczny trik: podstaw $x=-t$, $t\to\infty$.
::

## Ciągłość

:: def | Funkcja ciągła w punkcie
$f$ jest ciągła w $x_0$, gdy $\displaystyle\lim_{x\to x_0}f(x)=f(x_0)$. Trzy rzeczy naraz: granica istnieje, wartość istnieje i są równe.
::

Wszystkie funkcje elementarne (wielomiany, $\sin$, $e^x$, $\ln$, pierwiastki i ich złożenia) są ciągłe w swoich dziedzinach. Kłopoty mogą być tylko tam, gdzie funkcja jest ==sklejona z kawałków==.

%% ciaglosc

:: prz | Dobieranie parametru
Dla jakiego $a$ funkcja $$f(x)=\begin{cases}\dfrac{\sin3x}x&x\ne0\\a&x=0\end{cases}$$ jest ciągła? Granica w zerze to $3$, więc $a=3$.
::

## Dwa twierdzenia o funkcjach ciągłych na $[a,b]$

:: tw | Darboux (o wartości pośredniej)
Funkcja ciągła na $[a,b]$ przyjmuje każdą wartość między $f(a)$ i $f(b)$. W szczególności jeśli $f(a)$ i $f(b)$ mają różne znaki, to gdzieś w środku jest miejsce zerowe.
::

:: tw | Weierstrassa
Funkcja ciągła na przedziale **domkniętym i ograniczonym** osiąga wartość największą i najmniejszą.
::

Pierwsze daje sposób na przybliżone rozwiązywanie równań: połów przedział i wybieraj tę połowę, na której znak się zmienia. Drugie jest fundamentem zadań optymalizacyjnych.
`,
q: String.raw`
# $\lim_{x\to0}\dfrac{\sin7x}{x}$ to
- $1$
+ $7$
- $\frac17$
> Dorabiamy siódemkę w mianowniku i kompensujemy.
# $f(3)$ nie istnieje. Czy może istnieć $\lim_{x\to3}f(x)$?
+ tak
- nie
> Granica nie zagląda do samego punktu.
# $\lim_{x\to2^-}\dfrac{1}{x-2}$ to
- $+\infty$
+ $-\infty$
- $0$
> Z lewej strony $x-2$ jest ujemne i bliskie zera.
`,
z: String.raw`
# 1 | n:6
Oblicz $\displaystyle\lim_{x\to3}\frac{x^2-9}{x-3}$.
? Różnica kwadratów.
= $6$
> $\frac{(x-3)(x+3)}{x-3}=x+3\to6$.
# 1 | n:2/5
Oblicz $\displaystyle\lim_{x\to0}\frac{\sin2x}{\sin5x}$.
? Podziel licznik i mianownik przez $x$.
= $\dfrac25$
> $\frac{\sin2x}{2x}\cdot\frac{5x}{\sin5x}\cdot\frac25\to\frac25$.
# 1 | n:-1/2
Oblicz $\displaystyle\lim_{x\to\infty}\frac{x^2-3x}{5-2x^2}$.
? Równe stopnie.
= $-\dfrac12$
> $\frac{1-\frac3x}{\frac5{x^2}-2}\to-\frac12$.
# 2 | n:1/6
Oblicz $\displaystyle\lim_{x\to0}\frac{\sqrt{x+9}-3}{x}$.
? Sprzężenie.
= $\dfrac16$
> $\frac{x}{x(\sqrt{x+9}+3)}=\frac1{\sqrt{x+9}+3}\to\frac16$.
# 2 | n:-3/2
Oblicz $\displaystyle\lim_{x\to1}\frac{x^2+x-2}{1-x^2}$.
? Rozłóż oba wielomiany, pilnuj minusa.
= $-\dfrac32$
> $\frac{(x-1)(x+2)}{-(x-1)(x+1)}=-\frac{x+2}{x+1}\to-\frac32$.
# 2 | n:1/2
Oblicz $\displaystyle\lim_{x\to0}\frac{1-\cos x}{x^2}$.
? Pomnóż przez $1+\cos x$ albo użyj $1-\cos x=2\sin^2\frac x2$.
= $\dfrac12$
> $\frac{2\sin^2\frac x2}{x^2}=\frac12\left(\frac{\sin\frac x2}{\frac x2}\right)^2$.
> Nawias dąży do 1.
# 2 | n:-3
Oblicz $\displaystyle\lim_{x\to-\infty}\frac{\sqrt{9x^2+x}}{x+1}$.
? Dla ujemnych $x$: $\sqrt{x^2}=-x$.
= $-3$
> $\sqrt{9x^2+x}=|x|\sqrt{9+\frac1x}=-x\sqrt{9+\frac1x}$.
> $\frac{-x\sqrt{9+\frac1x}}{x\left(1+\frac1x\right)}\to-3$.
# 2 | n:5
Dla jakiego $a$ funkcja $$f(x)=\begin{cases}x^2+1&x\le2\\ax-5&x>2\end{cases}$$ jest ciągła?
? Przyrównaj obie strony w $x=2$.
= $a=5$
> Z lewej: $2^2+1=5$. Z prawej: $2a-5$.
> $2a-5=5$, więc $a=5$.
# 2 | n:3/2
Oblicz $\displaystyle\lim_{x\to0}\frac{e^{3x}-1}{2x}$.
? Granica podstawowa z $u=3x$.
= $\dfrac32$
> $\frac{e^{3x}-1}{3x}\cdot\frac32\to\frac32$.
# 3 | n:e^2
Oblicz $\displaystyle\lim_{x\to0}(1+\sin2x)^{\frac1x}$.
? Typ $1^\infty$. Przepis z liczbą $e$ działa też dla funkcji.
= $e^2$
> $u=\sin2x\to0$, a $u\cdot\frac1x=\frac{\sin2x}x\to2$.
# 3 |
Zbadaj istnienie granicy $\displaystyle\lim_{x\to0}\frac{|x|}{x+x^2}$.
? Policz osobno z lewej i z prawej.
= Granica nie istnieje: z prawej $1$, z lewej $-1$
> Dla $x>0$: $\frac x{x(1+x)}=\frac1{1+x}\to1$.
> Dla $x<0$: $\frac{-x}{x(1+x)}\to-1$.
# 3 | p:3/2;-1/2
Dobierz $a$ i $b$, by $$f(x)=\begin{cases}-2\sin x&x\le-\frac\pi2\\a+b\sin x&|x|<\frac\pi2\\1+\cos x&x\ge\frac\pi2\end{cases}$$ była ciągła. Podaj $a;b$.
? Dwa punkty sklejenia dają dwa równania.
= $a=\dfrac32,\ b=-\dfrac12$
> W $x=-\frac\pi2$: $-2\sin(-\frac\pi2)=2$, więc $a-b=2$.
> W $x=\frac\pi2$: $1+\cos\frac\pi2=1$, więc $a+b=1$.
> Dodajemy: $2a=3$, więc $a=\frac32$ i $b=-\frac12$.
# 3 |
Uzasadnij, że równanie $x^3+x-1=0$ ma rozwiązanie w $(0,1)$ i wskaż połowę przedziału, w której leży.
? Twierdzenie Darboux i znak w $\frac12$.
= Leży w $\left(\frac12,1\right)$
> $f(x)=x^3+x-1$ jest ciągła, $f(0)=-1<0$, $f(1)=1>0$.
> $f\left(\frac12\right)=\frac18+\frac12-1<0$.
> Znak zmienia się między $\frac12$ a $1$. Kolejne połowienia dają $x\approx0{,}682$.
# 4 |
Udowodnij, że granica $\displaystyle\lim_{x\to0}\sin\frac1x$ nie istnieje, a $\displaystyle\lim_{x\to0}x\sin\frac1x=0$.
? Heine: znajdź dwa ciągi. W drugiej części oszacuj moduł.
= Pierwsza nie istnieje, druga równa 0
> $x_n=\frac1{2n\pi}\to0$ i $\sin\frac1{x_n}=0$. Natomiast $y_n=\frac1{2n\pi+\frac\pi2}\to0$ i $\sin\frac1{y_n}=1$. Różne granice, więc granicy nie ma.
> $\left|x\sin\frac1x\right|\le|x|\to0$, więc z trzech funkcji druga granica to 0.
`
});
