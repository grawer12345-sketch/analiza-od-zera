// Moduł 3: całka nieoznaczona (punkty 11-13 z karty przedmiotu).
KURS.add('pierwotna', {
cel: 'Całkowanie to różniczkowanie puszczone wstecz. Poznasz tabelę całek i nauczysz się doprowadzać do niej proste wyrażenia.',
t: String.raw`
## Pytanie odwrotne

Znasz pochodną. Jaka to była funkcja? Jeśli ktoś zna prędkość samochodu w każdej chwili, to może odtworzyć przebytą drogę. Nie wie tylko, ==skąd samochód wyruszył==.

:: def | Funkcja pierwotna
$F$ jest funkcją pierwotną funkcji $f$ na przedziale, gdy $F'(x)=f(x)$ w każdym jego punkcie.
::

$(x^2)'=2x$, ale też $(x^2+7)'=2x$. Funkcji pierwotnych jest nieskończenie wiele i różnią się o stałą (to wniosek z twierdzenia Lagrange’a). Całą rodzinę nazywamy **całką nieoznaczoną**:

$$\int f(x)\,dx=F(x)+C$$

%% rodzina

:: uwaga | Stała C
Brak $+C$ to na większości kolokwiów stracony punkt. W odpowiedziach na tej stronie możesz ją wpisać albo pominąć.
::

## Tabela całek

| Funkcja | Całka | Funkcja | Całka |
| $x^a,\ a\ne-1$ | $\frac{x^{a+1}}{a+1}$ | $\frac1x$ | $\ln\lvert x\rvert$ |
| $e^x$ | $e^x$ | $a^x$ | $\frac{a^x}{\ln a}$ |
| $\sin x$ | $-\cos x$ | $\cos x$ | $\sin x$ |
| $\frac1{\cos^2x}$ | $\operatorname{tg}x$ | $\frac1{\sin^2x}$ | $-\operatorname{ctg}x$ |
| $\frac1{1+x^2}$ | $\operatorname{arctg}x$ | $\frac1{\sqrt{1-x^2}}$ | $\arcsin x$ |

Do tego trzy uogólnienia, które oszczędzają mnóstwo czasu ($a>0$):

$$\int\frac{dx}{x^2+a^2}=\frac1a\operatorname{arctg}\frac xa,\quad\int\frac{dx}{\sqrt{a^2-x^2}}=\arcsin\frac xa,\quad\int\frac{dx}{\sqrt{x^2+k}}=\ln\left\lvert x+\sqrt{x^2+k}\right\rvert$$

## Co wolno, a czego nie

$$\int(f\pm g)=\int f\pm\int g,\qquad\int cf=c\int f$$

Wzoru na całkę iloczynu ani ilorazu **nie ma**. Dlatego całkowanie jest trudniejsze od różniczkowania i polega na przekształcaniu.

:: prz | Najpierw algebra, potem tabela
$$\int\frac{(x+1)^2}{\sqrt x}dx=\int\frac{x^2+2x+1}{x^{1/2}}dx=\int\left(x^{3/2}+2x^{1/2}+x^{-1/2}\right)dx$$
$$=\tfrac25x^{5/2}+\tfrac43x^{3/2}+2x^{1/2}+C$$
Rozbijasz ułamek na składniki, zamieniasz na potęgi i całkujesz każdą osobno.
::

:: prz | Dodaj i odejmij jedynkę
$$\int\frac{x^2}{1+x^2}dx=\int\frac{(1+x^2)-1}{1+x^2}dx=\int\left(1-\frac1{1+x^2}\right)dx=x-\operatorname{arctg}x+C$$
::

## Zawsze możesz się sprawdzić

Zróżniczkuj wynik. Jeśli wyszła funkcja podcałkowa, masz pewność. To jedyny dział analizy, w którym ==sam wystawiasz sobie ocenę przed oddaniem kartki==.
`,
q: String.raw`
# $\int\cos x\,dx$ to
- $-\sin x+C$
+ $\sin x+C$
> Sprawdzenie: $(\sin x)'=\cos x$.
# $\int\dfrac1{x^2}dx$ to
- $\ln x^2+C$
+ $-\dfrac1x+C$
- $-\dfrac2{x^3}+C$
> $x^{-2}$ daje $\frac{x^{-1}}{-1}$.
# $\int x\cos x\,dx=\dfrac{x^2}2\sin x+C$?
- prawda
+ fałsz
> Całki iloczynu nie liczy się czynnik po czynniku. Sprawdź pochodną prawej strony.
`,
z: String.raw`
# 1 | i:6x^2-4x+5
Oblicz $\displaystyle\int(6x^2-4x+5)\,dx$.
? Każdy składnik osobno.
= $2x^3-2x^2+5x+C$
> $6\cdot\frac{x^3}3-4\cdot\frac{x^2}2+5x$.
# 1 | i:3/x-2/x^3
Oblicz $\displaystyle\int\left(\frac3x-\frac2{x^3}\right)dx$.
? $\frac1{x^3}=x^{-3}$.
= $3\ln|x|+\dfrac1{x^2}+C$
> $\int\frac3x=3\ln|x|$.
> $-2\cdot\frac{x^{-2}}{-2}=x^{-2}$.
# 1 | i:x^(2/3)
Oblicz $\displaystyle\int\sqrt[3]{x^2}\,dx$.
? $x^{2/3}$, wykładnik rośnie o 1.
= $\dfrac35x^{5/3}+C$
> $\frac{x^{5/3}}{5/3}=\frac35x^{5/3}$.
# 1 | i:2e^x-3*sin(x)
Oblicz $\displaystyle\int(2e^x-3\sin x)\,dx$.
? Całka z sinusa ma minus.
= $2e^x+3\cos x+C$
> $-3\cdot(-\cos x)=3\cos x$.
# 2 | i:(x^2-1)^2/x^2
Oblicz $\displaystyle\int\frac{(x^2-1)^2}{x^2}dx$.
? Podnieś do kwadratu i podziel każdy składnik.
= $\dfrac{x^3}3-2x-\dfrac1x+C$
> $\frac{x^4-2x^2+1}{x^2}=x^2-2+x^{-2}$.
> Całkujemy składniki.
# 2 | i:tan(x)^2
Oblicz $\displaystyle\int\operatorname{tg}^2x\,dx$.
? $\operatorname{tg}^2x=\frac1{\cos^2x}-1$.
= $\operatorname{tg}x-x+C$
> Jedynka trygonometryczna podzielona przez $\cos^2x$.
> Całka z $\frac1{\cos^2x}$ to $\operatorname{tg}x$.
# 2 | i:1/(x^2+9)
Oblicz $\displaystyle\int\frac{dx}{x^2+9}$.
? Wzór z $a=3$.
= $\dfrac13\operatorname{arctg}\dfrac x3+C$
> $a^2=9$, więc $a=3$.
# 2 | i:sin(x)^2
Oblicz $\displaystyle\int\sin^2x\,dx$.
? Obniż potęgę: $\sin^2x=\frac{1-\cos2x}2$.
= $\dfrac x2-\dfrac{\sin2x}4+C$
> $\int\cos2x\,dx=\frac12\sin2x$.
> $\frac12\left(x-\frac12\sin2x\right)$.
# 2 | i:(2^x+3^x)^2/6^x
Oblicz $\displaystyle\int\frac{(2^x+3^x)^2}{6^x}dx$.
? $\frac{4^x}{6^x}=\left(\frac23\right)^x$.
= $\dfrac{(2/3)^x}{\ln\frac23}+2x+\dfrac{(3/2)^x}{\ln\frac32}+C$
> $\left(\frac23\right)^x+2+\left(\frac32\right)^x$.
> Każda potęga ze wzoru $\int a^xdx=\frac{a^x}{\ln a}$.
# 3 | i:(x^4+1)/(x^2+1)
Oblicz $\displaystyle\int\frac{x^4+1}{x^2+1}dx$.
? $x^4+1=(x^4-1)+2$.
= $\dfrac{x^3}3-x+2\operatorname{arctg}x+C$
> $\frac{(x^2-1)(x^2+1)+2}{x^2+1}=x^2-1+\frac2{x^2+1}$.
# 3 | f:x^2+3x-2
Znajdź funkcję $F$, dla której $F'(x)=2x+3$ i $F(1)=2$.
? Stałą wyznaczysz z warunku.
= $F(x)=x^2+3x-2$
> $F(x)=x^2+3x+C$.
> $1+3+C=2$, więc $C=-2$. Tak samo działa warunek początkowy w równaniach różniczkowych.
# 4 |
Udowodnij, że dwie funkcje pierwotne tej samej funkcji na przedziale różnią się o stałą. Czy to prawda na zbiorze $\mathbb R\setminus\{0\}$?
? Zbadaj pochodną różnicy. W drugiej części pomyśl o $\frac1x$.
= Na przedziale tak, na $\mathbb R\setminus\{0\}$ nie
> $(F-G)'=f-f=0$ na przedziale, więc z twierdzenia Lagrange’a $F-G$ jest stała.
> Dla $f(x)=\frac1x$ weź $F=\ln|x|$ oraz $G=\ln|x|$ dla $x>0$ i $\ln|x|+5$ dla $x<0$. Obie są pierwotne, a różnica przyjmuje dwie wartości.
`
});

KURS.add('metody', {
cel: 'Całkowanie przez podstawienie i przez części. Dwa narzędzia, z których składa się prawie każda całka na egzaminie.',
t: String.raw`
## Podstawienie: reguła łańcuchowa od tyłu

Skoro $\bigl(F(g(x))\bigr)'=f(g(x))\cdot g'(x)$, to

$$\int f(g(x))\,g'(x)\,dx=\int f(t)\,dt,\qquad t=g(x),\ dt=g'(x)\,dx$$

==Szukaj funkcji, której pochodna stoi obok== (z dokładnością do liczby). Tę funkcję nazwij $t$.

:: prz | Krok po kroku
$\displaystyle\int x\,e^{x^2}dx$. Widzę $x^2$ w wykładniku, a obok $x$, czyli prawie jego pochodną.

1. $t=x^2$, więc $dt=2x\,dx$, czyli $x\,dx=\frac12dt$.
2. $\int e^t\cdot\frac12dt=\frac12e^t+C$.
3. Wracam do $x$: $\frac12e^{x^2}+C$.
::

Dwa gotowce, które rozpoznasz na oko:

$$\int\frac{f'(x)}{f(x)}dx=\ln|f(x)|+C,\qquad\int f(ax+b)\,dx=\frac1aF(ax+b)+C$$

Na przykład $\int\operatorname{tg}x\,dx=-\int\frac{(\cos x)'}{\cos x}dx=-\ln|\cos x|+C$.

:: uwaga | Zamień wszystko
Po podstawieniu w całce nie może zostać ani jeden $x$, a $dx$ musi zmienić się na $dt$. Jeśli $x$ zostaje, wylicz go z $t=g(x)$ albo wybierz inne podstawienie.
::

## Całkowanie przez części: reguła iloczynu od tyłu

$$\int u\,v'\,dx=u\,v-\int u'\,v\,dx$$

Zamieniasz trudną całkę na inną. Sztuka polega na wyborze: $u$ różniczkujesz, więc niech to będzie funkcja, która po różniczkowaniu się **upraszcza**.

:: int | Kto ma być $u$
Kolejność pierwszeństwa: **l**ogarytm, **a**rcus, **w**ielomian, a na końcu $e^x$ i $\sin,\cos$. Zapamiętaj LAW: funkcja stojąca wcześniej zostaje $u$.
::

:: prz | Wielomian razy wykładnicza
$\displaystyle\int xe^xdx$: $u=x,\ v'=e^x$, więc $u'=1,\ v=e^x$.
$$xe^x-\int e^xdx=xe^x-e^x+C$$
::

:: prz | Logarytm bez pary
$\displaystyle\int\ln x\,dx=\int1\cdot\ln x\,dx$: $u=\ln x,\ v'=1$, więc $u'=\frac1x,\ v=x$.
$$x\ln x-\int\frac1x\cdot x\,dx=x\ln x-x+C$$
Dopisana jedynka to najlepszy trik tego działu. Tak samo liczysz arctg i arcsin.
::

:: prz | Całka, która wraca
$I=\displaystyle\int e^x\cos x\,dx$. Dwa razy przez części, za każdym razem $v'=e^x$:
$$I=e^x\cos x+\int e^x\sin x\,dx=e^x\cos x+e^x\sin x-I$$
Po prawej pojawiło się znów $I$. Przenosimy: $2I=e^x(\sin x+\cos x)$, czyli $I=\frac12e^x(\sin x+\cos x)+C$.
::

## Jak wybrać metodę

| Co widzisz | Co robisz |
| Funkcja i obok jej pochodna | podstawienie |
| $\frac{f'}f$ | logarytm |
| wielomian razy $e^{ax},\sin ax,\cos ax$ | części, $u$ to wielomian |
| cokolwiek z $\ln x$, $\operatorname{arctg}x$, $\arcsin x$ | części, $u$ to ta funkcja |
| $\sqrt[n]{ax+b}$ | podstawienie $t=\sqrt[n]{ax+b}$ |
`,
q: String.raw`
# W $\int\dfrac{\ln x}xdx$ najlepiej podstawić
+ $t=\ln x$
- $t=x$
- $t=\frac1x$
> Pochodna logarytmu, czyli $\frac1x$, stoi obok.
# W $\int x\ln x\,dx$ przez części za $u$ bierzemy
- $x$
+ $\ln x$
> Logarytm po różniczkowaniu się upraszcza, a całkować go nie chcemy.
# $\int\cos3x\,dx$ to
- $3\sin3x+C$
+ $\frac13\sin3x+C$
- $\sin3x+C$
> Przy całkowaniu dzielimy przez współczynnik.
`,
z: String.raw`
# 1 | i:(2x+1)^5
Oblicz $\displaystyle\int(2x+1)^5dx$.
? $t=2x+1$, $dx=\frac12dt$.
= $\dfrac{(2x+1)^6}{12}+C$
> $\frac12\int t^5dt=\frac{t^6}{12}$.
# 1 | i:x/(x^2+3)
Oblicz $\displaystyle\int\frac x{x^2+3}dx$.
? W liczniku stoi połowa pochodnej mianownika.
= $\dfrac12\ln(x^2+3)+C$
> $\frac12\int\frac{2x}{x^2+3}dx$.
> Moduł niepotrzebny, bo $x^2+3>0$.
# 1 | i:x*sin(x)
Oblicz $\displaystyle\int x\sin x\,dx$.
? $u=x$, $v'=\sin x$.
= $-x\cos x+\sin x+C$
> $v=-\cos x$, więc $-x\cos x+\int\cos x\,dx$.
# 2 | i:sin(x)^3*cos(x)
Oblicz $\displaystyle\int\sin^3x\cos x\,dx$.
? $t=\sin x$.
= $\dfrac{\sin^4x}4+C$
> $dt=\cos x\,dx$, więc $\int t^3dt$.
# 2 | i:ln(x)^2/x
Oblicz $\displaystyle\int\frac{\ln^2x}xdx$.
? $t=\ln x$.
= $\dfrac{\ln^3x}3+C$
> $\int t^2dt=\frac{t^3}3$.
# 2 | i:x^2*ln(x)
Oblicz $\displaystyle\int x^2\ln x\,dx$.
? $u=\ln x$, $v'=x^2$.
= $\dfrac{x^3}3\ln x-\dfrac{x^3}9+C$
> $u'=\frac1x$, $v=\frac{x^3}3$.
> $\frac{x^3}3\ln x-\int\frac{x^2}3dx$.
# 2 | i:x^2*e^(-x)
Oblicz $\displaystyle\int x^2e^{-x}dx$.
? Dwa razy przez części. Całka z $e^{-x}$ to $-e^{-x}$.
= $-e^{-x}(x^2+2x+2)+C$
> $-x^2e^{-x}+2\int xe^{-x}dx$.
> $\int xe^{-x}dx=-xe^{-x}-e^{-x}$.
> Sklejamy: $-e^{-x}(x^2+2x+2)$.
# 2 | i:x*sqrt(x^2+1)
Oblicz $\displaystyle\int x\sqrt{x^2+1}\,dx$.
? $t=x^2+1$.
= $\dfrac13\sqrt{(x^2+1)^3}+C$
> $\frac12\int t^{1/2}dt=\frac12\cdot\frac23t^{3/2}$.
# 2 | i:atan(x)
Oblicz $\displaystyle\int\operatorname{arctg}x\,dx$.
? Dopisz jedynkę: $v'=1$.
= $x\operatorname{arctg}x-\dfrac12\ln(1+x^2)+C$
> $u=\operatorname{arctg}x$, $v=x$.
> $x\operatorname{arctg}x-\int\frac x{1+x^2}dx$, a ta całka to logarytm.
# 3 | i:e^(2x)*sin(x)
Oblicz $\displaystyle\int e^{2x}\sin x\,dx$.
? Dwa razy przez części, a potem równanie na $I$.
= $\dfrac{e^{2x}(2\sin x-\cos x)}5+C$
> $u=\sin x$, $v'=e^{2x}$: $I=\frac12e^{2x}\sin x-\frac12\int e^{2x}\cos x\,dx$.
> Jeszcze raz: $\int e^{2x}\cos x\,dx=\frac12e^{2x}\cos x+\frac12I$.
> $I=\frac12e^{2x}\sin x-\frac14e^{2x}\cos x-\frac14I$, więc $\frac54I=\frac14e^{2x}(2\sin x-\cos x)$.
# 3 | i:e^(sqrt(x))
Oblicz $\displaystyle\int e^{\sqrt x}dx$.
? Najpierw podstawienie $t=\sqrt x$, potem części.
= $2e^{\sqrt x}(\sqrt x-1)+C$
> $x=t^2$, $dx=2t\,dt$, więc $2\int te^tdt$.
> $2(te^t-e^t)$ i wracamy do $x$.
# 3 | i:1/(x*(1+ln(x)^2))
Oblicz $\displaystyle\int\frac{dx}{x(1+\ln^2x)}$.
? $t=\ln x$, a potem tabela.
= $\operatorname{arctg}(\ln x)+C$
> $\int\frac{dt}{1+t^2}=\operatorname{arctg}t$.
# 4 | i:x^3*e^x
Niech $I_n=\int x^ne^xdx$. Udowodnij wzór $I_n=x^ne^x-nI_{n-1}$ i oblicz $I_3$ (tę całkę wpisz).
? Jeden raz przez części z $u=x^n$.
= $I_3=e^x(x^3-3x^2+6x-6)+C$
> $u=x^n$, $v'=e^x$: $I_n=x^ne^x-\int nx^{n-1}e^xdx$. To jest teza.
> $I_0=e^x$, $I_1=e^x(x-1)$, $I_2=e^x(x^2-2x+2)$.
> $I_3=x^3e^x-3I_2=e^x(x^3-3x^2+6x-6)$.
`
});

KURS.add('wymierne', {
cel: 'Ułamki proste, całki z pierwiastkami i całki trygonometryczne. Trzy przepisy, które zawsze prowadzą do celu.',
t: String.raw`
## Funkcje wymierne: rozbij na ułamki proste

Iloraz wielomianów umiemy scałkować **zawsze**. Przepis:

1. Jeśli stopień licznika $\ge$ stopień mianownika, podziel wielomiany.
2. Rozłóż mianownik na czynniki liniowe i kwadratowe z $\Delta<0$.
3. Zapisz sumę ułamków prostych z nieznanymi stałymi.
4. Wyznacz stałe i całkuj każdy ułamek osobno.

| Czynnik mianownika | Co wpisać |
| $(x-a)$ | $\dfrac A{x-a}$ |
| $(x-a)^2$ | $\dfrac A{x-a}+\dfrac B{(x-a)^2}$ |
| $(x^2+px+q)$, $\Delta<0$ | $\dfrac{Bx+C}{x^2+px+q}$ |

:: prz | Metoda zakrywania
$\displaystyle\int\frac{5x-1}{(x-1)(x+3)}dx$. Zapisujemy $\dfrac{5x-1}{(x-1)(x+3)}=\dfrac A{x-1}+\dfrac B{x+3}$.

Mnożymy przez mianownik: $5x-1=A(x+3)+B(x-1)$. To równość dla każdego $x$, więc podstawiamy wygodne:
- $x=1$: $4=4A$, więc $A=1$,
- $x=-3$: $-16=-4B$, więc $B=4$.

$$\int\left(\frac1{x-1}+\frac4{x+3}\right)dx=\ln|x-1|+4\ln|x+3|+C$$
::

## Mianownik kwadratowy z ujemną deltą

Licznik $Bx+C$ dzielisz na dwie części: jedna jest pochodną mianownika (daje logarytm), a druga stałą (daje arcus tangens po uzupełnieniu do kwadratu).

:: prz | Logarytm i arctg w jednej całce
$\displaystyle\int\frac{2x+5}{x^2+2x+5}dx$. Tu $\Delta=4-20<0$, a pochodna mianownika to $2x+2$.

$$\int\frac{2x+2}{x^2+2x+5}dx+\int\frac{3}{(x+1)^2+4}dx=\ln(x^2+2x+5)+\frac32\operatorname{arctg}\frac{x+1}2+C$$
::

## Funkcje niewymierne

**Pierwiastek z wyrażenia liniowego.** Podstaw cały pierwiastek: $t=\sqrt[n]{ax+b}$. Robi się funkcja wymierna. Gdy są pierwiastki różnych stopni, weź wspólną wielokrotność: przy $\sqrt x$ i $\sqrt[3]x$ podstaw $x=t^6$.

**Pierwiastek z trójmianu.** Uzupełnij do kwadratu i skorzystaj z tabeli:

$$\int\frac{dx}{\sqrt{a^2-u^2}}\ \to\ \arcsin\frac ua,\qquad\int\frac{dx}{\sqrt{u^2+k}}\ \to\ \ln\left\lvert u+\sqrt{u^2+k}\right\rvert$$

:: prz | Uzupełnianie do kwadratu
$\displaystyle\int\frac{dx}{\sqrt{3+2x-x^2}}$. Pod pierwiastkiem: $3+2x-x^2=4-(x-1)^2$. Wynik: $\arcsin\dfrac{x-1}2+C$.
::

**Sam pierwiastek** $\sqrt{a^2-x^2}$: podstaw $x=a\sin t$, wtedy $\sqrt{a^2-x^2}=a\cos t$ i pierwiastek znika.

## Całki trygonometryczne

| Postać | Ruch |
| nieparzysta potęga $\sin x$ | odłóż jeden $\sin x$, $t=\cos x$ |
| nieparzysta potęga $\cos x$ | odłóż jeden $\cos x$, $t=\sin x$ |
| obie potęgi parzyste | wzory z $\cos2x$ |
| tylko $\operatorname{tg}x$, $\sin^2x$, $\cos^2x$ | $t=\operatorname{tg}x$ |
| wszystko inne | $t=\operatorname{tg}\frac x2$ |

:: prz | Nieparzysta potęga
$\displaystyle\int\sin^3x\,dx=\int(1-\cos^2x)\sin x\,dx$. Dla $t=\cos x$, $dt=-\sin x\,dx$:
$$-\int(1-t^2)dt=\frac{t^3}3-t+C=\frac{\cos^3x}3-\cos x+C$$
::

**Podstawienie uniwersalne** $t=\operatorname{tg}\frac x2$ zamienia każdą funkcję wymierną sinusa i cosinusa na zwykłą wymierną:

$$\sin x=\frac{2t}{1+t^2},\qquad\cos x=\frac{1-t^2}{1+t^2},\qquad dx=\frac{2\,dt}{1+t^2}$$

Działa zawsze, ale bywa pracochłonne, więc zostaw je na koniec.
`,
q: String.raw`
# Rozkład $\dfrac{1}{x(x-1)^2}$ zawiera
- 2 ułamki
+ 3 ułamki
- 4 ułamki
> $\frac Ax+\frac B{x-1}+\frac C{(x-1)^2}$.
# Dla $\int\dfrac{x^3}{x^2-1}dx$ zaczynamy od
- ułamków prostych
+ dzielenia wielomianów
> Stopień licznika jest większy.
# $\int\sin^2x\cos^3x\,dx$: podstawiamy
+ $t=\sin x$
- $t=\cos x$
- $t=\operatorname{tg}\frac x2$
> Cosinus ma nieparzystą potęgę, więc jeden odkładamy do $dt$.
`,
z: String.raw`
# 1 | i:3/(x-2)
Oblicz $\displaystyle\int\frac3{x-2}dx$.
? Najprostszy ułamek prosty.
= $3\ln|x-2|+C$
> $\int\frac{dx}{x-a}=\ln|x-a|$.
# 1 | i:1/(x^2-4)
Oblicz $\displaystyle\int\frac{dx}{x^2-4}$.
? $\frac A{x-2}+\frac B{x+2}$.
= $\dfrac14\ln\left|\dfrac{x-2}{x+2}\right|+C$
> $1=A(x+2)+B(x-2)$: $A=\frac14$, $B=-\frac14$.
> Różnica logarytmów to logarytm ilorazu.
# 2 | i:(x+7)/(x^2-x-6)
Oblicz $\displaystyle\int\frac{x+7}{x^2-x-6}dx$.
? Mianownik to $(x-3)(x+2)$.
= $2\ln|x-3|-\ln|x+2|+C$
> $x+7=A(x+2)+B(x-3)$.
> $x=3$: $10=5A$. $x=-2$: $5=-5B$.
> $A=2$, $B=-1$.
# 2 | i:x^3/(x^2-1)
Oblicz $\displaystyle\int\frac{x^3}{x^2-1}dx$.
? Najpierw podziel: $x^3=x(x^2-1)+x$.
= $\dfrac{x^2}2+\dfrac12\ln|x^2-1|+C$
> $x+\frac x{x^2-1}$.
> W drugim składniku licznik to połowa pochodnej mianownika.
# 2 | i:1/(x^2+4x+13)
Oblicz $\displaystyle\int\frac{dx}{x^2+4x+13}$.
? Uzupełnij do kwadratu.
= $\dfrac13\operatorname{arctg}\dfrac{x+2}3+C$
> $x^2+4x+13=(x+2)^2+9$.
> Wzór z $a=3$.
# 2 | i:cos(x)^3
Oblicz $\displaystyle\int\cos^3x\,dx$.
? $\cos^3x=(1-\sin^2x)\cos x$.
= $\sin x-\dfrac{\sin^3x}3+C$
> $t=\sin x$: $\int(1-t^2)dt$.
# 2 | i:x*sqrt(x+1)
Oblicz $\displaystyle\int x\sqrt{x+1}\,dx$.
? $t=\sqrt{x+1}$, więc $x=t^2-1$, $dx=2t\,dt$.
= $\dfrac25(x+1)^{5/2}-\dfrac23(x+1)^{3/2}+C$
> $\int(t^2-1)\cdot t\cdot2t\,dt=\int(2t^4-2t^2)dt$.
> $\frac25t^5-\frac23t^3$.
# 2 | i:1/sqrt(x^2+6x+10)
Oblicz $\displaystyle\int\frac{dx}{\sqrt{x^2+6x+10}}$.
? $(x+3)^2+1$.
= $\ln\left(x+3+\sqrt{x^2+6x+10}\right)+C$
> Wzór $\int\frac{du}{\sqrt{u^2+k}}$ z $u=x+3$, $k=1$.
# 3 | i:(x^2+1)/(x*(x-1)^2)
Oblicz $\displaystyle\int\frac{x^2+1}{x(x-1)^2}dx$.
? $\frac Ax+\frac B{x-1}+\frac C{(x-1)^2}$.
= $\ln|x|-\dfrac2{x-1}+C$
> $x^2+1=A(x-1)^2+Bx(x-1)+Cx$.
> $x=0$: $A=1$. $x=1$: $C=2$. Współczynnik przy $x^2$: $1=A+B$, więc $B=0$.
> $\int\frac2{(x-1)^2}dx=-\frac2{x-1}$.
# 3 | i:(3x+1)/(x^2+2x+2)
Oblicz $\displaystyle\int\frac{3x+1}{x^2+2x+2}dx$.
? $3x+1=\frac32(2x+2)-2$.
= $\dfrac32\ln(x^2+2x+2)-2\operatorname{arctg}(x+1)+C$
> Pierwsza część to $\frac32\int\frac{(x^2+2x+2)'}{x^2+2x+2}dx$.
> Druga: $-2\int\frac{dx}{(x+1)^2+1}$.
# 3 | i:1/(sqrt(x)+x^(1/3))
Oblicz $\displaystyle\int\frac{dx}{\sqrt x+\sqrt[3]x}$ dla $x>0$.
? $x=t^6$, $dx=6t^5dt$.
= $2\sqrt x-3\sqrt[3]x+6\sqrt[6]x-6\ln\left(1+\sqrt[6]x\right)+C$
> $\int\frac{6t^5}{t^3+t^2}dt=6\int\frac{t^3}{t+1}dt$.
> Dzielenie: $\frac{t^3}{t+1}=t^2-t+1-\frac1{t+1}$.
> $2t^3-3t^2+6t-6\ln|t+1|$ i wracamy do $x$.
# 3 | i:sqrt(4-x^2)
Oblicz $\displaystyle\int\sqrt{4-x^2}\,dx$.
? $x=2\sin t$, a potem $\cos^2t=\frac{1+\cos2t}2$.
= $2\arcsin\dfrac x2+\dfrac{x\sqrt{4-x^2}}2+C$
> $dx=2\cos t\,dt$, pierwiastek to $2\cos t$: $\int4\cos^2t\,dt=2t+\sin2t$.
> $\sin2t=2\sin t\cos t=2\cdot\frac x2\cdot\frac{\sqrt{4-x^2}}2$.
# 3 | i:1/(2+cos(x))
Oblicz $\displaystyle\int\frac{dx}{2+\cos x}$.
? Podstawienie uniwersalne.
= $\dfrac2{\sqrt3}\operatorname{arctg}\left(\dfrac{\operatorname{tg}\frac x2}{\sqrt3}\right)+C$
> $2+\frac{1-t^2}{1+t^2}=\frac{3+t^2}{1+t^2}$.
> $\int\frac{1+t^2}{3+t^2}\cdot\frac{2\,dt}{1+t^2}=\int\frac{2\,dt}{t^2+3}$.
> Wzór z $a=\sqrt3$.
# 4 | i:1/(x^3+1)
Oblicz $\displaystyle\int\frac{dx}{x^3+1}$.
? $x^3+1=(x+1)(x^2-x+1)$, a drugi czynnik ma $\Delta<0$.
= $\dfrac13\ln|x+1|-\dfrac16\ln(x^2-x+1)+\dfrac1{\sqrt3}\operatorname{arctg}\dfrac{2x-1}{\sqrt3}+C$
> $1=A(x^2-x+1)+(Bx+C)(x+1)$: $A=\frac13$, $B=-\frac13$, $C=\frac23$.
> $\frac{-x+2}{3(x^2-x+1)}=-\frac16\cdot\frac{2x-1}{x^2-x+1}+\frac12\cdot\frac1{x^2-x+1}$.
> $x^2-x+1=\left(x-\frac12\right)^2+\frac34$, więc ostatnia część to $\frac12\cdot\frac2{\sqrt3}\operatorname{arctg}\frac{2x-1}{\sqrt3}$.
`
});
