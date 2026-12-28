// Moduł 4: funkcje wielu zmiennych (punkty 14-15 z karty przedmiotu).
KURS.add('wielezm', {
cel: 'Funkcje dwóch i trzech zmiennych: dziedzina, granice, pochodne cząstkowe, gradient i płaszczyzna styczna.',
t: String.raw`
## Teren zamiast ścieżki

Funkcja jednej zmiennej to ścieżka: idziesz w przód albo w tył. Funkcja dwóch zmiennych $z=f(x,y)$ to **teren**. Dla każdego miejsca $(x,y)$ na mapie dostajesz wysokość $z$. Temperatura w pokoju zależy już od trzech zmiennych.

%% powierzchnia

**Dziedzina** jest teraz obszarem na płaszczyźnie. Dla $f(x,y)=\sqrt{4-x^2-y^2}$ potrzebujemy $x^2+y^2\le4$, czyli koła o promieniu 2.

**Poziomica** to zbiór punktów o tej samej wysokości: $f(x,y)=c$. Znasz je z map górskich. Gęste poziomice oznaczają strome zbocze.

## Granica: dróg jest nieskończenie wiele

Do punktu na prostej dochodzisz z lewej lub z prawej. Do punktu na płaszczyźnie możesz iść po prostej, po paraboli albo spiralą. Granica istnieje tylko wtedy, gdy ==każda droga prowadzi do tej samej wartości==.

:: prz | Granica, której nie ma
$\displaystyle\lim_{(x,y)\to(0,0)}\frac{xy}{x^2+y^2}$. Idziemy po prostej $y=kx$:
$$\frac{kx^2}{x^2+k^2x^2}=\frac k{1+k^2}.$$
Wynik zależy od $k$: po osi $OX$ wychodzi 0, a po $y=x$ aż $\frac12$. Granica nie istnieje.
::

Żeby pokazać, że granica **istnieje**, trzeba oszacowania. Często pomagają współrzędne biegunowe $x=r\cos\varphi$, $y=r\sin\varphi$: jeśli $|f|\le M r^k$ z $k>0$ niezależnie od $\varphi$, to granica jest zerem.

:: prz | Granica, która jest
$\displaystyle\frac{x^2y}{x^2+y^2}$: po podstawieniu $\frac{r^3\cos^2\varphi\sin\varphi}{r^2}=r\cos^2\varphi\sin\varphi$, a to co do modułu $\le r\to0$. Granica w $(0,0)$ to 0.
::

## Pochodne cząstkowe: zamroź jedną zmienną

:: def | Pochodna cząstkowa
$\dfrac{\partial f}{\partial x}$ (piszemy też $f'_x$) to zwykła pochodna po $x$, gdy $y$ traktujemy jak **stałą liczbę**. Podobnie $\dfrac{\partial f}{\partial y}$.
::

W terenie $f'_x$ to nachylenie, gdy idziesz dokładnie na wschód, a $f'_y$ gdy na północ. Zobacz na wykresie wyżej: żółta linia to przekrój, a czerwona to styczna do niego.

:: prz | Zamrażanie
$f(x,y)=x^3y^2+5x-\sin y$

$f'_x$: litera $y$ to liczba. $(x^3)'y^2+5-0=3x^2y^2+5$.

$f'_y$: litera $x$ to liczba. $x^3\cdot2y+0-\cos y=2x^3y-\cos y$.
::

## Drugie pochodne

Różniczkujesz ponownie i masz cztery: $f''_{xx},f''_{xy},f''_{yx},f''_{yy}$.

:: tw | Schwarza
Jeżeli pochodne mieszane są ciągłe, to $f''_{xy}=f''_{yx}$. Kolejność nie ma znaczenia.
::

To darmowa kontrola rachunków: policz mieszaną na dwa sposoby i porównaj.

## Gradient: strzałka pod górę

:: def | Gradient
$\nabla f=\left(f'_x,f'_y\right)$. Wskazuje kierunek najszybszego wzrostu, a jego długość to nachylenie w tym kierunku. Jest prostopadły do poziomicy.
::

Woda na dachu płynie w kierunku $-\nabla f$, czyli najstromiej w dół.

**Pochodna kierunkowa** w kierunku wektora jednostkowego $\vec v=(a,b)$ to $f'_xa+f'_yb$.

## Płaszczyzna styczna i różniczka zupełna

$$z=f(x_0,y_0)+f'_x(x_0,y_0)(x-x_0)+f'_y(x_0,y_0)(y-y_0)$$

$$df=f'_x\,dx+f'_y\,dy$$

:: prz | Błąd pomiaru
Prostokątna płyta: $a=4\pm0{,}01$ m, $b=3\pm0{,}02$ m. Pole $P=ab$, $dP=b\,da+a\,db$. Największy błąd: $3\cdot0{,}01+4\cdot0{,}02=0{,}11\ \text{m}^2$ przy polu $12\ \text{m}^2$.
::

:: uwaga | Pochodne cząstkowe to za mało do ciągłości
Funkcja $\frac{xy}{x^2+y^2}$ (z zerem w początku) ma w $(0,0)$ obie pochodne cząstkowe równe 0, a nawet nie jest ciągła. Dopiero **ciągłe** pochodne cząstkowe gwarantują, że funkcja jest różniczkowalna.
::
`,
q: String.raw`
# Dla $f=x^2y$ pochodna $f'_y$ to
- $2xy$
+ $x^2$
- $2x$
> $x^2$ jest teraz liczbą, a pochodna $y$ to 1.
# Po prostych $y=kx$ granica zawsze wychodzi 0. Czy to dowód, że granica jest równa 0?
- tak
+ nie, mogą istnieć inne drogi
> Dla $\frac{x^2y}{x^4+y^2}$ parabola $y=x^2$ daje $\frac12$.
# Gradient w punkcie jest
+ prostopadły do poziomicy
- styczny do poziomicy
> Wzdłuż poziomicy wysokość się nie zmienia, więc najszybszy wzrost jest w poprzek.
`,
z: String.raw`
# 1 | f:6xy-4y^3
Oblicz $f'_x$ dla $f(x,y)=3x^2y-4xy^3+y$.
? $y$ to stała, ostatni składnik znika.
= $6xy-4y^3$
> $(3x^2)'y=6xy$, $(4x)'y^3=4y^3$.
# 1 | f:3x^2-12xy^2+1
Oblicz $f'_y$ dla $f(x,y)=3x^2y-4xy^3+y$.
? Teraz $x$ to stała.
= $3x^2-12xy^2+1$
> $3x^2\cdot1-4x\cdot3y^2+1$.
# 1 |
Wyznacz i opisz dziedzinę $f(x,y)=\ln(y-x^2)$.
? Argument logarytmu dodatni.
= $\{(x,y):y>x^2\}$, wnętrze paraboli
> $y-x^2>0$. Punkty nad parabolą $y=x^2$, bez niej samej.
# 2 | f:y*e^(xy)
Oblicz $f'_x$ dla $f(x,y)=e^{xy}+\ln y$.
? Łańcuch: pochodna $xy$ po $x$ to $y$.
= $ye^{xy}$
> $\ln y$ nie zależy od $x$, więc znika.
# 2 | f:-y/(x^2+y^2)
Oblicz $f'_x$ dla $f(x,y)=\operatorname{arctg}\dfrac yx$.
? Pochodna środka po $x$: $-\frac y{x^2}$.
= $-\dfrac y{x^2+y^2}$
> $\frac1{1+\frac{y^2}{x^2}}\cdot\left(-\frac y{x^2}\right)$.
> Mnożymy mianowniki: $x^2+y^2$.
# 2 | f:6xy^2+cos(x+y)-(x+y)*sin(x+y)
Oblicz $f'_x$ dla $f(x,y)=3x^2y^2+(x+y)\cos(x+y)$.
? Drugi składnik to iloczyn, oba czynniki zależą od $x$.
= $6xy^2+\cos(x+y)-(x+y)\sin(x+y)$
> $(3x^2y^2)'_x=6xy^2$.
> $1\cdot\cos(x+y)+(x+y)\cdot(-\sin(x+y))\cdot1$.
# 2 | f:3x^2+4xy
Oblicz pochodną mieszaną $f''_{xy}$ dla $f(x,y)=x^3y+x^2y^2$.
? Najpierw po $x$, potem po $y$.
= $3x^2+4xy$
> $f'_x=3x^2y+2xy^2$.
> Po $y$: $3x^2+4xy$. W drugiej kolejności: $f'_y=x^3+2x^2y$, po $x$ to samo.
# 2 | p:4;-11
Podaj gradient $f(x,y)=x^2-3y^2+xy$ w punkcie $(1,2)$. Wpisz współrzędne po średniku.
? Dwie pochodne i podstawienie.
= $\nabla f(1,2)=(4,-11)$
> $f'_x=2x+y=4$.
> $f'_y=-6y+x=-12+1=-11$.
# 2 | f:2x+4y-5
Napisz równanie płaszczyzny stycznej do $z=x^2+y^2$ w punkcie $(1,2)$. Wpisz prawą stronę $z=\dots$
? $f(1,2)=5$, pochodne $2x$ i $2y$.
= $z=2x+4y-5$
> $f'_x(1,2)=2$, $f'_y(1,2)=4$.
> $z=5+2(x-1)+4(y-2)$.
# 3 |
Zbadaj granicę $\displaystyle\lim_{(x,y)\to(0,0)}\frac{x^2y}{x^4+y^2}$.
? Sprawdź proste, a potem parabolę $y=x^2$.
= Granica nie istnieje
> Po $y=kx$: $\frac{kx^3}{x^4+k^2x^2}=\frac{kx}{x^2+k^2}\to0$ (dla $k=0$ też 0).
> Po $y=x^2$: $\frac{x^4}{2x^4}=\frac12$.
> Dwie drogi, dwa wyniki.
# 3 | n:0
Oblicz $\displaystyle\lim_{(x,y)\to(0,0)}\frac{x^3+y^3}{x^2+y^2}$.
? Współrzędne biegunowe.
= $0$
> $\frac{r^3(\cos^3\varphi+\sin^3\varphi)}{r^2}=r(\cos^3\varphi+\sin^3\varphi)$.
> Moduł nie przekracza $2r\to0$.
# 3 | n:2
Oblicz pochodną kierunkową $f(x,y)=x^2+xy$ w punkcie $(1,0)$ w kierunku wektora $(3,4)$.
? Wektor trzeba najpierw podzielić przez jego długość.
= $2$
> $\nabla f=(2x+y,\ x)=(2,1)$ w punkcie $(1,0)$.
> Długość $(3,4)$ to 5, więc $\vec v=\left(\frac35,\frac45\right)$.
> $2\cdot\frac35+1\cdot\frac45=\frac{10}5=2$.
# 4 |
Wykaż, że $u(x,y)=\ln(x^2+y^2)$ spełnia poza zerem równanie Laplace’a $u''_{xx}+u''_{yy}=0$.
? $u'_x=\frac{2x}{x^2+y^2}$, różniczkuj jako iloraz.
= Suma jest równa zero
> $u''_{xx}=\frac{2(x^2+y^2)-4x^2}{(x^2+y^2)^2}=\frac{2(y^2-x^2)}{(x^2+y^2)^2}$.
> Z symetrii $u''_{yy}=\frac{2(x^2-y^2)}{(x^2+y^2)^2}$.
> Dodajemy i liczniki się znoszą. To równanie opisuje ustalony rozkład temperatury w płycie.
`
});

KURS.add('ekstrema2', {
cel: 'Szczyty, dołki i siodła. Jak znaleźć ekstrema funkcji dwóch zmiennych i rozwiązać zadanie na najmniejszy koszt.',
t: String.raw`
## Warunek konieczny: płasko w każdą stronę

Na szczycie góry nie ma nachylenia ani na wschód, ani na północ. Dlatego szukamy punktów, w których ==obie pochodne są równe zeru==:

$$\begin{cases}f'_x=0\\f'_y=0\end{cases}$$

Takie punkty nazywamy **krytycznymi** (stacjonarnymi). To dopiero kandydaci.

## Siodło: nowość, której w jednej zmiennej nie było

Przełęcz w górach jest płaska, a nie jest ani szczytem, ani dołem. Idąc granią, masz tam najniższy punkt, a idąc z doliny do doliny, najwyższy. Tak wygląda $x^2-y^2$ w zerze.

%% powierzchnia

## Warunek wystarczający: wyznacznik

:: tw | Kryterium drugich pochodnych
W punkcie krytycznym policz
$$W=\begin{vmatrix}f''_{xx}&f''_{xy}\\f''_{xy}&f''_{yy}\end{vmatrix}=f''_{xx}f''_{yy}-\left(f''_{xy}\right)^2$$
- $W>0$ i $f''_{xx}>0$: **minimum lokalne**,
- $W>0$ i $f''_{xx}<0$: **maksimum lokalne**,
- $W<0$: **siodło**, ekstremum nie ma,
- $W=0$: kryterium nie rozstrzyga, trzeba badać ręcznie.
::

:: int | Skąd się bierze W
Blisko punktu krytycznego funkcja zachowuje się jak trójmian $Ah^2+2Bhk+Ck^2$. Ma on stały znak dokładnie wtedy, gdy jego delta jest ujemna, czyli $4B^2-4AC<0$. To jest warunek $W=AC-B^2>0$.
::

:: prz | Pełne zadanie
$f(x,y)=x^3-3x+y^2+2y$

**Pochodne:** $f'_x=3x^2-3$, $f'_y=2y+2$.

**Układ:** $x=\pm1$, $y=-1$. Punkty $A(1,-1)$ i $B(-1,-1)$.

**Drugie pochodne:** $f''_{xx}=6x$, $f''_{yy}=2$, $f''_{xy}=0$, więc $W=12x$.

$A$: $W=12>0$ i $f''_{xx}=6>0$, minimum, $f(A)=-3$.

$B$: $W=-12<0$, siodło.
::

## Trudniejszy układ równań

:: prz | Układ nieliniowy
$f(x,y)=x^3+y^3-3xy$. Mamy $3x^2-3y=0$ i $3y^2-3x=0$, czyli $y=x^2$ i $x=y^2$.

Podstawiamy: $x=x^4$, więc $x(x^3-1)=0$. Punkty: $(0,0)$ i $(1,1)$.

$W=36xy-9$. W $(0,0)$: $-9$, siodło. W $(1,1)$: $27>0$ i $f''_{xx}=6>0$, minimum $f(1,1)=-1$.
::

:: uwaga | Nie gub rozwiązań
Z równania $xy=0$ wynika $x=0$ **lub** $y=0$. Rozpatrz oba przypadki do końca. Dzielenie przez $x$ bez sprawdzenia $x=0$ to najczęstsza strata punktów w tym zadaniu.
::

## Wartość największa na obszarze domkniętym

1. Punkty krytyczne **wewnątrz** obszaru.
2. **Brzeg**: podstaw równanie brzegu i badaj funkcję jednej zmiennej.
3. **Wierzchołki** brzegu.
4. Porównaj wszystkie wartości.

## Ekstrema z warunkiem

Gdy zmienne wiąże warunek $g(x,y)=0$, najprościej wyliczyć jedną z nich i wrócić do funkcji jednej zmiennej. Gdy się nie da, działa **metoda Lagrange’a**: szukaj punktów, w których gradienty są równoległe, $\nabla f=\lambda\nabla g$.
`,
q: String.raw`
# W punkcie krytycznym $W=-5$, $f''_{xx}=3$. To jest
- minimum
- maksimum
+ siodło
> Ujemny wyznacznik rozstrzyga sam.
# $W=0$ oznacza, że
- ekstremum nie ma
+ kryterium nic nie mówi
> Dla $x^4+y^4$ w zerze $W=0$, a jest minimum.
# Ile punktów krytycznych ma $f=x^2+y^2-2x$?
+ jeden
- dwa
- zero
> $x=1$, $y=0$.
`,
z: String.raw`
# 1 | p:2;-3
Podaj współrzędne minimum $f(x,y)=x^2+y^2-4x+6y$.
? Dwa niezależne równania.
= $(2,-3)$, wartość $-13$
> $2x-4=0$, $2y+6=0$.
> $W=4>0$, $f''_{xx}=2>0$.
# 1 |
Sprawdź, czy $f(x,y)=xy$ ma ekstremum.
? Punkt krytyczny i wyznacznik.
= Nie ma, w $(0,0)$ jest siodło
> $f'_x=y=0$, $f'_y=x=0$.
> $W=0\cdot0-1^2=-1<0$.
# 2 | p:-2;1
Znajdź ekstremum $f(x,y)=x^2+xy+y^2+3x$.
? Układ $2x+y+3=0$, $x+2y=0$.
= Minimum w $(-2,1)$, wartość $-3$
> Z drugiego $x=-2y$: $-4y+y+3=0$, więc $y=1$, $x=-2$.
> $W=2\cdot2-1=3>0$, $f''_{xx}=2>0$.
> $f(-2,1)=4-2+1-6=-3$.
# 2 | n:13
Podaj wartość maksimum lokalnego $f(x,y)=4x+6y-x^2-y^2$.
? Punkt krytyczny $(2,3)$.
= $13$
> $4-2x=0$, $6-2y=0$.
> $W=4>0$, $f''_{xx}=-2<0$, więc maksimum.
> $8+18-4-9=13$.
# 2 |
Znajdź i sklasyfikuj punkty krytyczne $f(x,y)=x^3-12x+y^2$.
? $W=12x$.
= Minimum w $(2,0)$, wartość $-16$; siodło w $(-2,0)$
> $3x^2=12$, $2y=0$.
> W $(2,0)$: $W=24>0$, $f''_{xx}=12>0$. W $(-2,0)$: $W=-24<0$.
# 2 | n:-8
Podaj wartość minimum lokalnego $f(x,y)=x^3+8y^3-12xy$.
? Układ: $x^2=4y$, $2y^2=x$.
= $-8$, w punkcie $(2,1)$
> $3x^2-12y=0$ i $24y^2-12x=0$.
> $x=2y^2$, więc $4y^4=4y$, czyli $y=0$ lub $y=1$.
> $W=6x\cdot48y-144$: w $(0,0)$ ujemny (siodło), w $(2,1)$: $576-144>0$, $f''_{xx}=12>0$.
> $f(2,1)=8+8-24=-8$.
# 3 |
Znajdź ekstrema $f(x,y)=3x^2y+y^3-12x-15y$. Zacznij od układu.
? $6xy=12$ i $3x^2+3y^2=15$.
= Minimum w $(1,2)$ (wartość $-28$), maksimum w $(-1,-2)$ (wartość $28$), siodła w $(2,1)$ i $(-2,-1)$
> $xy=2$ i $x^2+y^2=5$. Stąd $(x+y)^2=9$, $(x-y)^2=1$ i cztery punkty: $\pm(1,2)$, $\pm(2,1)$.
> $f''_{xx}=6y$, $f''_{yy}=6y$, $f''_{xy}=6x$, więc $W=36(y^2-x^2)$.
> W $\pm(1,2)$: $W=108>0$, znak $f''_{xx}=6y$ rozstrzyga. W $\pm(2,1)$: $W=-108<0$.
> $f(1,2)=6+8-12-30=-28$.
# 3 | p:2;2
Prostopadłościenny zbiornik bez pokrywy ma mieć objętość $4\ \text{m}^3$. Podaj wymiary podstawy dające najmniejsze zużycie materiału.
? Wysokość $h=\frac4{xy}$, pole $S=xy+2xh+2yh$.
= Podstawa $2\times2$ m, wysokość $1$ m
> $S(x,y)=xy+\frac8y+\frac8x$.
> $y=\frac8{x^2}$ i $x=\frac8{y^2}$. Dzieląc stronami, dostajemy $x=y$, więc $x^3=8$.
> $S''_{xx}=\frac{16}{x^3}=2$, tak samo $S''_{yy}$, a $S''_{xy}=1$. $W=3>0$: minimum, $S=12\ \text{m}^2$.
# 3 | p:-1;8
Podaj najmniejszą i największą wartość $f(x,y)=x^2+y^2-2x$ na kole $x^2+y^2\le4$. Wzór: min;max.
? Na brzegu $x^2+y^2=4$, więc $f=4-2x$.
= najmniejsza $-1$, największa $8$
> Wewnątrz: $(1,0)$, $f=-1$.
> Brzeg: $f=4-2x$ dla $x\in[-2,2]$, wartości od $0$ do $8$.
> Najmniejsza $-1$, największa $8$ w punkcie $(-2,0)$.
# 3 | n:1/2
Znajdź największą wartość $f(x,y)=xy$ przy warunku $x+2y=2$.
? $x=2-2y$.
= $\dfrac12$, dla $x=1,\ y=\frac12$
> $g(y)=(2-2y)y=2y-2y^2$.
> $g'=2-4y=0$ daje $y=\frac12$, $g''<0$.
# 4 |
Metoda najmniejszych kwadratów: znajdź warunki na $a,b$, które minimalizują $S(a,b)=\sum_{i=1}^n(ax_i+b-y_i)^2$, i uzasadnij, że to minimum.
? $S$ jest funkcją dwóch zmiennych $a$ i $b$. Reszta to liczby.
= $a\sum x_i^2+b\sum x_i=\sum x_iy_i$ oraz $a\sum x_i+nb=\sum y_i$
> $S'_a=2\sum x_i(ax_i+b-y_i)=0$, $S'_b=2\sum(ax_i+b-y_i)=0$. Po uporządkowaniu dostajemy oba równania.
> $W=4\left(n\sum x_i^2-\left(\sum x_i\right)^2\right)$.
> Z nierówności Cauchy’ego-Schwarza $W>0$, o ile nie wszystkie $x_i$ są równe. $S''_{aa}=2\sum x_i^2>0$, więc to minimum. Tak Excel rysuje linię trendu.
`
});
