// Moduł 2: rachunek różniczkowy jednej zmiennej (punkty 5-10 z karty przedmiotu).
KURS.add('pochodne', {
cel: 'Czym jest pochodna, jak policzyć pochodną czegokolwiek i do czego służy różniczka.',
t: String.raw`
## Pochodna to prędkość zmiany

Jedziesz samochodem. Średnia prędkość to droga przez czas. A jaka jest prędkość *w tej chwili*? Bierzesz coraz krótszy odcinek czasu i patrzysz, do czego dąży średnia. Dokładnie to samo robi pochodna z dowolną funkcją.

:: def | Pochodna w punkcie
$$f'(x_0)=\lim_{h\to0}\frac{f(x_0+h)-f(x_0)}h$$
Geometrycznie to ==nachylenie stycznej== do wykresu w punkcie $x_0$, czyli tangens kąta, jaki tworzy ona z osią $OX$.
::

%% styczna

:: prz | Pochodna z definicji
Dla $f(x)=x^2$:
$$\frac{(x+h)^2-x^2}h=\frac{2xh+h^2}h=2x+h\to2x.$$
Zatem $(x^2)'=2x$. W punkcie $x=3$ wykres rośnie z nachyleniem 6.
::

## Tabela, którą trzeba umieć

| Funkcja | Pochodna | Funkcja | Pochodna |
| $c$ | $0$ | $e^x$ | $e^x$ |
| $x^n$ | $nx^{n-1}$ | $a^x$ | $a^x\ln a$ |
| $\sqrt x$ | $\frac1{2\sqrt x}$ | $\ln x$ | $\frac1x$ |
| $\sin x$ | $\cos x$ | $\arcsin x$ | $\frac1{\sqrt{1-x^2}}$ |
| $\cos x$ | $-\sin x$ | $\arccos x$ | $-\frac1{\sqrt{1-x^2}}$ |
| $\operatorname{tg}x$ | $\frac1{\cos^2x}$ | $\operatorname{arctg}x$ | $\frac1{1+x^2}$ |
| $\operatorname{ctg}x$ | $-\frac1{\sin^2x}$ | $\frac1x$ | $-\frac1{x^2}$ |

## Cztery reguły

$$(cf)'=cf',\qquad(f\pm g)'=f'\pm g'$$
$$(fg)'=f'g+fg',\qquad\left(\frac fg\right)'=\frac{f'g-fg'}{g^2}$$

:: uwaga | Pochodna iloczynu to nie iloczyn pochodnych
$(x\cdot x)'=2x$, a $x'\cdot x'=1$. Przy ilorazie pilnuj kolejności: najpierw pochodna **licznika**, potem minus.
::

## Reguła łańcuchowa: najważniejsza rzecz w tym module

$$\bigl(f(g(x))\bigr)'=f'(g(x))\cdot g'(x)$$

==Pochodna zewnętrza (środek zostaje nietknięty) razy pochodna środka.== Myśl o cebuli: zdejmujesz warstwy od zewnątrz i każdą zapisujesz jako kolejny czynnik.

:: prz | Obieranie cebuli
$y=\sin^3(x^2+1)$. Warstwy: sześcian, sinus, wielomian.

1. Sześcian: $3\sin^2(x^2+1)$
2. Sinus: $\cos(x^2+1)$
3. Wielomian: $2x$

$$y'=6x\sin^2(x^2+1)\cos(x^2+1)$$
::

:: prz | Zmienna i w podstawie, i w wykładniku
$y=x^x$. Żaden wzór z tabeli nie pasuje, więc zamieniamy na potęgę $e$: $x^x=e^{x\ln x}$.
$$y'=e^{x\ln x}\cdot(x\ln x)'=x^x(\ln x+1)$$
::

## Równanie stycznej

$$y=f(x_0)+f'(x_0)(x-x_0)$$

## Różniczka, czyli przybliżanie w głowie

Blisko punktu $x_0$ wykres prawie pokrywa się ze styczną. **Różniczka** $df=f'(x_0)\,dx$ mówi, o ile w przybliżeniu zmieni się funkcja:

$$f(x_0+dx)\approx f(x_0)+f'(x_0)\,dx$$

:: prz | Pierwiastek bez kalkulatora
$\sqrt{9{,}1}$: bierzemy $f=\sqrt x$, $x_0=9$, $dx=0{,}1$. Wtedy $f'(9)=\frac16$ i $\sqrt{9{,}1}\approx3+\frac{0{,}1}6\approx3{,}0167$. Dokładnie jest $3{,}01662\dots$
::

Na budowie różniczka szacuje błąd pomiaru. Jeśli bok kwadratowej płyty $a=5$ m zmierzono z dokładnością $0{,}02$ m, to błąd pola wynosi około $2a\,da=0{,}2\ \text{m}^2$.

## Kiedy pochodnej nie ma

Funkcja różniczkowalna jest ciągła, ale nie na odwrót. $|x|$ w zerze jest ciągła, a ma ostrze: z lewej nachylenie $-1$, z prawej $1$. Pochodnej brak też tam, gdzie styczna jest pionowa, jak dla $\sqrt[3]x$ w zerze.
`,
q: String.raw`
# $\left(e^{-x}\right)'$ to
- $e^{-x}$
+ $-e^{-x}$
- $-xe^{-x-1}$
> Łańcuch: pochodna środka $-x$ to $-1$.
# $\left(\ln5\right)'$ to
- $\frac15$
+ $0$
- $\frac1x$
> $\ln5$ to zwykła liczba.
# Funkcja jest ciągła w $x_0$. Czy musi mieć tam pochodną?
- tak
+ nie
> $|x|$ w zerze.
`,
z: String.raw`
# 1 | f:12x^3-6x+1/x^2
Oblicz pochodną $f(x)=3x^4-3x^2-\dfrac1x$.
? $\frac1x=x^{-1}$.
= $12x^3-6x+\dfrac1{x^2}$
> $(3x^4)'=12x^3$, $(-3x^2)'=-6x$.
> $(-x^{-1})'=x^{-2}$.
# 1 | f:2x*sin(x)+x^2*cos(x)
Oblicz pochodną $f(x)=x^2\sin x$.
? Reguła iloczynu.
= $2x\sin x+x^2\cos x$
> $f'g=2x\sin x$, $fg'=x^2\cos x$.
# 1 | f:5*cos(5x)
Oblicz pochodną $f(x)=\sin5x$.
? Środek to $5x$.
= $5\cos5x$
> Zewnętrze: $\cos5x$. Środek: $5$.
# 1 | f:(1-x^2)/(x^2+1)^2
Oblicz pochodną $f(x)=\dfrac x{x^2+1}$.
? Pochodna licznika razy mianownik minus licznik razy pochodna mianownika.
= $\dfrac{1-x^2}{(x^2+1)^2}$
> $\frac{1\cdot(x^2+1)-x\cdot2x}{(x^2+1)^2}$.
> Porządkujemy licznik: $1-x^2$.
# 2 | f:x/sqrt(x^2+4)
Oblicz pochodną $f(x)=\sqrt{x^2+4}$.
? $(\sqrt u)'=\frac{u'}{2\sqrt u}$.
= $\dfrac x{\sqrt{x^2+4}}$
> $\frac1{2\sqrt{x^2+4}}\cdot2x$.
# 2 | f:-tan(x)
Oblicz pochodną $f(x)=\ln(\cos x)$.
? $(\ln u)'=\frac{u'}u$.
= $-\operatorname{tg}x$
> $\frac1{\cos x}\cdot(-\sin x)=-\operatorname{tg}x$.
# 2 | f:e^(-x^2)*(1-2x^2)
Oblicz pochodną $f(x)=xe^{-x^2}$.
? Iloczyn, a w drugim czynniku łańcuch.
= $e^{-x^2}(1-2x^2)$
> $1\cdot e^{-x^2}+x\cdot e^{-x^2}\cdot(-2x)$.
> Wyłączamy $e^{-x^2}$. Taki zapis przyda się do szukania ekstremów.
# 2 | f:1/(2*sqrt(x)*(1+x))
Oblicz pochodną $f(x)=\operatorname{arctg}\sqrt x$.
? $(\operatorname{arctg}u)'=\frac{u'}{1+u^2}$.
= $\dfrac1{2\sqrt x(1+x)}$
> $\frac1{1+(\sqrt x)^2}\cdot\frac1{2\sqrt x}$.
# 2 | f:3x-2
Napisz równanie stycznej do $y=x^3$ w punkcie $x_0=1$. Wpisz prawą stronę $y=\dots$
? Potrzebujesz $f(1)$ i $f'(1)$.
= $y=3x-2$
> $f(1)=1$, $f'(x)=3x^2$, więc $f'(1)=3$.
> $y=1+3(x-1)=3x-2$.
# 2 | n:97/48
Oblicz w przybliżeniu $\sqrt[3]{8{,}25}$ za pomocą różniczki. Podaj ułamek lub liczbę z 4 miejscami.
? $f(x)=\sqrt[3]x$, $x_0=8$, $dx=0{,}25$.
= $\dfrac{97}{48}\approx2{,}0208$
> $f'(x)=\frac13x^{-2/3}$, $f'(8)=\frac1{12}$.
> $2+\frac{0{,}25}{12}=2+\frac1{48}$. Dokładna wartość to $2{,}0206\dots$
# 3 | f:x^(sin(x))*(cos(x)*ln(x)+sin(x)/x)
Oblicz pochodną $f(x)=x^{\sin x}$ dla $x>0$.
? $x^{\sin x}=e^{\sin x\ln x}$.
= $x^{\sin x}\left(\cos x\ln x+\dfrac{\sin x}x\right)$
> Pochodna wykładnika: $\cos x\ln x+\sin x\cdot\frac1x$.
> Mnożymy przez samą funkcję.
# 3 | f:1/sqrt(x^2+1)
Oblicz i uprość pochodną $f(x)=\ln\left(x+\sqrt{x^2+1}\right)$.
? Po zróżniczkowaniu środka sprowadź go do wspólnego mianownika.
= $\dfrac1{\sqrt{x^2+1}}$
> $\frac1{x+\sqrt{x^2+1}}\left(1+\frac x{\sqrt{x^2+1}}\right)$.
> Nawias to $\frac{\sqrt{x^2+1}+x}{\sqrt{x^2+1}}$ i skraca się z mianownikiem.
> Zapamiętaj ten wynik: czytany od tyłu daje ważną całkę.
# 3 | p:4;-4
Dobierz $a$ i $b$, by $$f(x)=\begin{cases}x^2&x\le2\\ax+b&x>2\end{cases}$$ była różniczkowalna w $x=2$. Podaj $a;b$.
? Najpierw równe pochodne, potem ciągłość.
= $a=4,\ b=-4$
> Pochodne jednostronne: $2\cdot2=4$ i $a$, więc $a=4$.
> Ciągłość: $4=2a+b$, więc $b=-4$. Prosta jest po prostu styczną do paraboli.
# 4 |
Wyprowadź z definicji wzór $(\sin x)'=\cos x$.
? Rozwiń $\sin(x+h)$ i użyj dwóch granic z lekcji o granicach.
= $\cos x$
> $\frac{\sin(x+h)-\sin x}h=\sin x\cdot\frac{\cos h-1}h+\cos x\cdot\frac{\sin h}h$.
> $\frac{\cos h-1}h=-\frac{1-\cos h}{h^2}\cdot h\to-\frac12\cdot0=0$.
> $\frac{\sin h}h\to1$, więc całość dąży do $\cos x$.
`
});

KURS.add('twierdzenia', {
cel: 'Fermat, Rolle, Lagrange i Taylor. Cztery twierdzenia, z których wynika cała reszta: monotoniczność, ekstrema i przybliżenia.',
t: String.raw`
## Fermat: na szczycie jest płasko

:: tw | Fermata
Jeżeli $f$ ma w punkcie $x_0$ wewnątrz przedziału ekstremum lokalne i jest tam różniczkowalna, to $f'(x_0)=0$.
::

Stojąc na szczycie górki, nie masz ani pod górę, ani w dół. Uwaga na kierunek: zero pochodnej **nie gwarantuje** ekstremum. Dla $x^3$ w zerze pochodna znika, a funkcja dalej rośnie.

## Rolle: wróciłeś na tę samą wysokość

:: tw | Rolle’a
Jeżeli $f$ jest ciągła na $[a,b]$, różniczkowalna w $(a,b)$ i $f(a)=f(b)$, to istnieje $c\in(a,b)$ z $f'(c)=0$.
::

Skoro start i meta są na tej samej wysokości, po drodze musiał być szczyt albo dołek (albo szedłeś po płaskim).

## Lagrange: fotoradar odcinkowy

:: tw | Lagrange’a (o wartości średniej)
Jeżeli $f$ jest ciągła na $[a,b]$ i różniczkowalna w $(a,b)$, to istnieje $c\in(a,b)$ takie, że
$$f'(c)=\frac{f(b)-f(a)}{b-a}.$$
::

==Jeśli średnia prędkość na odcinku wyniosła 100 km/h, to w pewnej chwili jechałeś dokładnie 100 km/h.== Geometrycznie: gdzieś w środku styczna jest równoległa do cięciwy.

%% lagrange

:: dow | Lagrange wynika z Rolle’a
Od $f$ odejmij prostą przechodzącą przez końce: $g(x)=f(x)-f(a)-\frac{f(b)-f(a)}{b-a}(x-a)$.

Wtedy $g(a)=g(b)=0$ i z twierdzenia Rolle’a istnieje $c$ z $g'(c)=0$. A $g'(c)=f'(c)-\frac{f(b)-f(a)}{b-a}$.
::

**Trzy wnioski, z których korzystasz bez przerwy.** Na przedziale:

- $f'>0$ oznacza, że $f$ rośnie,
- $f'<0$ oznacza, że $f$ maleje,
- $f'=0$ wszędzie oznacza, że $f$ jest stała.

:: prz | Nierówność z Lagrange’a
Pokażmy, że $|\sin a-\sin b|\le|a-b|$. Z twierdzenia $\sin a-\sin b=\cos c\cdot(a-b)$, a $|\cos c|\le1$. Gotowe.
::

## Taylor: każda porządna funkcja udaje wielomian

Styczna to przybliżenie wielomianem stopnia 1. A gdyby dopasować też drugą pochodną, trzecią i kolejne?

:: tw | Wzór Taylora
$$f(x)=f(x_0)+\frac{f'(x_0)}{1!}(x-x_0)+\frac{f''(x_0)}{2!}(x-x_0)^2+\dots+\frac{f^{(n)}(x_0)}{n!}(x-x_0)^n+R_n$$
Reszta w postaci Lagrange’a: $R_n=\dfrac{f^{(n+1)}(c)}{(n+1)!}(x-x_0)^{n+1}$, gdzie $c$ leży między $x_0$ i $x$. Dla $x_0=0$ to **wzór Maclaurina**.
::

%% taylor

Skąd silnie? Pochodna $n$-tego rzędu z $x^n$ to $n!$, więc żeby wielomian miał właściwą $n$-tą pochodną, trzeba przez $n!$ podzielić.

$$e^x=1+x+\frac{x^2}{2!}+\frac{x^3}{3!}+\dots\qquad\ln(1+x)=x-\frac{x^2}2+\frac{x^3}3-\dots$$
$$\sin x=x-\frac{x^3}{3!}+\frac{x^5}{5!}-\dots\qquad\cos x=1-\frac{x^2}{2!}+\frac{x^4}{4!}-\dots$$

:: prz | Ile cyfr liczby e daje stopień 5?
$e\approx1+1+\frac12+\frac16+\frac1{24}+\frac1{120}\approx2{,}7167$.

Reszta: $R_5=\frac{e^c}{6!}$ dla $c\in(0,1)$, więc $R_5<\frac3{720}\approx0{,}0042$. Faktyczny błąd to $0{,}0016$. Znasz błąd z góry, nie znając wyniku. Tak liczą kalkulatory.
::

## Taylor liczy granice

Dla małych $x$ zastąp funkcję kilkoma pierwszymi wyrazami:

$$\lim_{x\to0}\frac{x-\sin x}{x^3}=\lim_{x\to0}\frac{\frac{x^3}6-\dots}{x^3}=\frac16$$
`,
q: String.raw`
# $f'(x_0)=0$. Czy w $x_0$ musi być ekstremum?
- tak
+ nie
> $x^3$ w zerze.
# Współczynnik przy $x^4$ we wzorze Maclaurina dla $\cos x$ to
- $\frac14$
+ $\frac1{24}$
- $-\frac1{24}$
> Znaki: plus przy $x^0$, minus przy $x^2$, plus przy $x^4$, a $4!=24$.
# Twierdzenie Rolle’a dla $|x|$ na $[-1,1]$
- daje punkt $c=0$
+ nie działa, bo w zerze nie ma pochodnej
> Założenie o różniczkowalności wewnątrz przedziału jest złamane.
`,
z: String.raw`
# 1 | n:3/2
Znajdź punkt $c$ z twierdzenia Rolle’a dla $f(x)=x^2-3x$ na $[0,3]$.
? Sprawdź $f(0)=f(3)$, rozwiąż $f'(c)=0$.
= $c=\dfrac32$
> $f(0)=f(3)=0$, funkcja jest wielomianem, więc założenia są spełnione.
> $2c-3=0$.
# 1 | n:sqrt(3)
Znajdź $c$ z twierdzenia Lagrange’a dla $f(x)=x^3$ na $[0,3]$.
? Nachylenie cięciwy to $\frac{27-0}{3}$.
= $c=\sqrt3$
> $3c^2=9$, więc $c=\pm\sqrt3$.
> W przedziale $(0,3)$ leży $\sqrt3$.
# 1 | f:1+2x+2x^2
Napisz wielomian Maclaurina stopnia 2 dla $f(x)=e^{2x}$.
? Policz $f(0),f'(0),f''(0)$ albo podstaw $2x$ do rozwinięcia $e^x$.
= $1+2x+2x^2$
> $f(0)=1$, $f'(0)=2$, $f''(0)=4$.
> $1+2x+\frac42x^2$.
# 2 | f:2+(x-4)/4-(x-4)^2/64
Napisz wielomian Taylora stopnia 2 dla $f(x)=\sqrt x$ w $x_0=4$.
? $f'=\frac12x^{-1/2}$, $f''=-\frac14x^{-3/2}$.
= $2+\dfrac{x-4}4-\dfrac{(x-4)^2}{64}$
> $f(4)=2$, $f'(4)=\frac14$, $f''(4)=-\frac14\cdot\frac18=-\frac1{32}$.
> Drugi współczynnik dzielimy przez $2!$: $-\frac1{64}$.
# 2 | n:-1/2
Oblicz $\displaystyle\lim_{x\to0}\frac{\ln(1+x)-x}{x^2}$, używając rozwinięcia.
? $\ln(1+x)=x-\frac{x^2}2+\dots$
= $-\dfrac12$
> Po odjęciu $x$ zostaje $-\frac{x^2}2+\frac{x^3}3-\dots$
> Dzielimy przez $x^2$ i przechodzimy do granicy.
# 2 |
Wykaż, że równanie $x^3+3x+1=0$ ma dokładnie jedno rozwiązanie rzeczywiste.
? Istnienie z Darboux, jedyność ze znaku pochodnej.
= Jedno rozwiązanie, w $(-1,0)$
> $f(-1)=-3<0$, $f(0)=1>0$, więc jakieś rozwiązanie istnieje.
> $f'(x)=3x^2+3>0$, więc funkcja ściśle rośnie i drugi raz osi nie przetnie.
# 2 |
Oszacuj błąd przybliżenia $\sin x\approx x-\dfrac{x^3}6$ dla $|x|\le0{,}5$.
? Następny niezerowy wyraz jest stopnia 5, więc użyj reszty $R_4$.
= Błąd nie większy niż $\dfrac{0{,}5^5}{120}\approx0{,}00026$
> Wyraz stopnia 4 jest zerem, więc wielomian jest zarazem stopnia 4.
> $|R_4|=\frac{|\cos c|}{5!}|x|^5\le\frac{0{,}5^5}{120}=\frac{0{,}03125}{120}\approx0{,}00026$.
# 3 | n:-1/12
Oblicz $\displaystyle\lim_{x\to0}\frac{\cos x-e^{-x^2/2}}{x^4}$.
? Rozwiń obie funkcje do $x^4$.
= $-\dfrac1{12}$
> $\cos x=1-\frac{x^2}2+\frac{x^4}{24}-\dots$
> $e^{-x^2/2}=1-\frac{x^2}2+\frac{x^4}8-\dots$
> Różnica: $x^4\left(\frac1{24}-\frac18\right)=-\frac{x^4}{12}$.
# 3 |
Udowodnij, że dla $x>0$ zachodzi $\dfrac x{1+x}<\ln(1+x)<x$.
? Lagrange dla $\ln$ na przedziale $[1,1+x]$.
= Nierówność prawdziwa
> $\ln(1+x)-\ln1=\frac1c\cdot x$ dla pewnego $c\in(1,1+x)$.
> $\frac1{1+x}<\frac1c<1$. Mnożymy przez $x>0$.
# 3 |
Wykaż, że $\operatorname{arctg}x+\operatorname{arctg}\dfrac1x=\dfrac\pi2$ dla $x>0$.
? Policz pochodną lewej strony.
= Tożsamość prawdziwa
> $\frac1{1+x^2}+\frac1{1+\frac1{x^2}}\cdot\left(-\frac1{x^2}\right)=\frac1{1+x^2}-\frac1{x^2+1}=0$.
> Pochodna równa zero na przedziale $(0,\infty)$, więc funkcja jest stała.
> Wartość dla $x=1$: $\frac\pi4+\frac\pi4=\frac\pi2$.
# 4 |
Udowodnij, że $e$ jest liczbą niewymierną.
? Załóż $e=\frac pq$, pomnóż rozwinięcie $e$ przez $q!$ i obejrzyj resztę.
= Dowód nie wprost
> Niech $e=\frac pq$ i weźmy $n\ge\max(q,3)$. Ze wzoru Maclaurina: $e=\sum_{k=0}^n\frac1{k!}+\frac{e^c}{(n+1)!}$, $0<c<1$.
> Mnożymy przez $n!$: liczba $n!\,e$ jest całkowita (bo $q\mid n!$), a $\sum\frac{n!}{k!}$ też.
> Zatem $\frac{e^c}{n+1}$ byłoby całkowite. Ale $0<\frac{e^c}{n+1}<\frac3{4}<1$. Sprzeczność.
`
});

KURS.add('hospital', {
cel: 'Reguła de l’Hospitala: granice zero przez zero i nieskończoność przez nieskończoność robione pochodnymi.',
t: String.raw`
## Pomysł

Gdy licznik i mianownik jednocześnie dążą do zera, liczy się, ==który robi to szybciej==. A szybkość mierzy pochodna.

:: tw | Reguła de l’Hospitala
Jeżeli przy $x\to x_0$ mamy symbol $\dfrac00$ lub $\dfrac\infty\infty$, funkcje są różniczkowalne w pobliżu $x_0$ (i $g'\neq0$) oraz istnieje granica $\lim\dfrac{f'(x)}{g'(x)}$ (skończona lub nie), to
$$\lim_{x\to x_0}\frac{f(x)}{g(x)}=\lim_{x\to x_0}\frac{f'(x)}{g'(x)}.$$
Działa też dla $x\to\pm\infty$ i granic jednostronnych.
::

:: uwaga | Trzy klasyczne wpadki
- Liczysz pochodną **ilorazu**. Nie! Osobno pochodna licznika, osobno mianownika.
- Nie sprawdzasz symbolu. $\lim_{x\to0}\frac{\cos x}{x+1}=1$, a „z Hospitala” wyszłoby 0. Bzdura, bo to nie jest $\frac00$.
- Stosujesz regułę w kółko, choć wystarczy skrócić albo użyć $\frac{\sin x}x\to1$.
::

:: prz | Dwa razy pod rząd
$$\lim_{x\to0}\frac{e^x-1-x}{x^2}\overset{\left[\frac00\right]}=\lim_{x\to0}\frac{e^x-1}{2x}\overset{\left[\frac00\right]}=\lim_{x\to0}\frac{e^x}2=\frac12$$
Przed każdym użyciem zapisuj nad równością symbol. Na egzaminie to uzasadnienie, za które są punkty.
::

## Inne symbole: sprowadź do ułamka

| Symbol | Co zrobić |
| $0\cdot\infty$ | $f\cdot g=\dfrac{f}{1/g}$ albo $\dfrac{g}{1/f}$ |
| $\infty-\infty$ | wspólny mianownik lub wyłączenie przed nawias |
| $1^\infty,\ 0^0,\ \infty^0$ | $f^g=e^{g\ln f}$ i liczymy granicę wykładnika |

:: prz | Zero razy nieskończoność
$\displaystyle\lim_{x\to0^+}x\ln x=\lim_{x\to0^+}\frac{\ln x}{\frac1x}\overset{\left[\frac\infty\infty\right]}=\lim_{x\to0^+}\frac{\frac1x}{-\frac1{x^2}}=\lim_{x\to0^+}(-x)=0$

Logarytm zostaje w liczniku, bo jego pochodna jest prosta. Odwrotnie ($\frac{x}{1/\ln x}$) byłoby coraz gorzej.
::

:: prz | Zero do zera
$\displaystyle\lim_{x\to0^+}x^x=\lim_{x\to0^+}e^{x\ln x}=e^0=1$. Skorzystaliśmy z poprzedniego przykładu.
::

## Wyścig do nieskończoności

%% wyscig

Z reguły de l’Hospitala wynika hierarchia, którą znasz z ciągów. Dla każdego $k>0$:

$$\lim_{x\to\infty}\frac{\ln x}{x^k}=0,\qquad\lim_{x\to\infty}\frac{x^k}{e^x}=0$$

Każde różniczkowanie obniża potęgę o 1, a $e^x$ stoi niewzruszone. Po skończonej liczbie kroków potęga ginie.
`,
q: String.raw`
# Dla $\lim_{x\to0}\dfrac{x+1}{x+2}$ regułę de l’Hospitala
- stosujemy raz i wychodzi 1
+ nie wolno stosować, granica to $\frac12$
> Wystarczy podstawić, to nie jest symbol nieoznaczony.
# Symbol $0\cdot\infty$ w $x\ln x$ najlepiej zapisać jako
+ $\dfrac{\ln x}{1/x}$
- $\dfrac{x}{1/\ln x}$
> Chcemy, by po różniczkowaniu zrobiło się prościej.
# $\lim_{x\to\infty}\dfrac{x^{50}}{e^{x}}$ to
- $\infty$
+ $0$
- $50!$
> Funkcja wykładnicza wygrywa z każdą potęgą.
`,
z: String.raw`
# 1 | n:3
Oblicz $\displaystyle\lim_{x\to1}\frac{x^3-1}{\ln x}$.
? Symbol $\frac00$, różniczkuj osobno.
= $3$
> $\frac{3x^2}{\frac1x}=3x^3\to3$.
# 1 | n:0
Oblicz $\displaystyle\lim_{x\to\infty}\frac{\ln x}{\sqrt x}$.
? Symbol $\frac\infty\infty$.
= $0$
> $\frac{\frac1x}{\frac1{2\sqrt x}}=\frac2{\sqrt x}\to0$.
# 1 | n:1/2
Oblicz $\displaystyle\lim_{x\to0}\frac{1-\cos x}{x\sin x}$.
? Zamień w mianowniku $\sin x$ na $x$, korzystając z $\frac{\sin x}{x}\to1$.
= $\dfrac12$
> $\frac{1-\cos x}{x^2}\cdot\frac x{\sin x}$.
> Pierwszy czynnik z de l’Hospitala: $\frac{\sin x}{2x}\to\frac12$. Drugi dąży do 1.
# 2 | n:1/3
Oblicz $\displaystyle\lim_{x\to0}\frac{\operatorname{tg}x-x}{x^3}$.
? $\frac1{\cos^2x}-1=\operatorname{tg}^2x$.
= $\dfrac13$
> $\frac{\frac1{\cos^2x}-1}{3x^2}=\frac{\operatorname{tg}^2x}{3x^2}$.
> $\frac{\operatorname{tg}x}x\to1$, więc granica to $\frac13$.
# 2 | n:0
Oblicz $\displaystyle\lim_{x\to\infty}x^2e^{-x}$.
? $\frac{x^2}{e^x}$ i dwa razy reguła.
= $0$
> $\frac{2x}{e^x}$, potem $\frac2{e^x}\to0$.
# 2 | n:1/2
Oblicz $\displaystyle\lim_{x\to0}\left(\frac1x-\frac1{e^x-1}\right)$.
? Wspólny mianownik $x(e^x-1)$.
= $\dfrac12$
> $\frac{e^x-1-x}{x(e^x-1)}$, symbol $\frac00$.
> $\frac{e^x-1}{e^x-1+xe^x}$, znów $\frac00$.
> $\frac{e^x}{2e^x+xe^x}\to\frac12$.
# 2 | n:1
Oblicz $\displaystyle\lim_{x\to\infty}x\ln\left(1+\frac1x\right)$.
? Przenieś $x$ do mianownika jako $\frac1x$ i podstaw $t=\frac1x$.
= $1$
> $\frac{\ln(1+t)}t$ przy $t\to0^+$.
> To granica podstawowa, równa 1.
# 3 | n:1
Oblicz $\displaystyle\lim_{x\to\infty}x^{\frac1x}$.
? $x^{1/x}=e^{\frac{\ln x}x}$.
= $1$
> $\frac{\ln x}x\to0$ (reguła de l’Hospitala).
> $e^0=1$. Stąd też $\sqrt[n]n\to1$.
# 3 | n:e^(-1/2)
Oblicz $\displaystyle\lim_{x\to0}(\cos x)^{\frac1{x^2}}$.
? Typ $1^\infty$. Policz granicę $\frac{\ln\cos x}{x^2}$.
= $e^{-\frac12}$
> $\frac{\ln\cos x}{x^2}\to\frac{-\operatorname{tg}x}{2x}\to-\frac12$.
> Wracamy do wykładnika.
# 3 | n:1
Oblicz $\displaystyle\lim_{x\to\infty}\frac{x+\sin x}x$. Czemu reguła de l’Hospitala tu zawodzi?
? Zobacz, co stałoby się z pochodną licznika.
= $1$
> Iloraz pochodnych to $1+\cos x$, a on granicy nie ma. Reguła nic wtedy nie mówi, wbrew pozorom nie znaczy to, że granicy brak.
> Bezpośrednio: $1+\frac{\sin x}x\to1$.
# 3 | n:-2/3
Oblicz $\displaystyle\lim_{x\to0}\left(\frac{1}{\operatorname{tg}^2x}-\frac1{x^2}\right)$.
? Wspólny mianownik, a potem rozwinięcie $\operatorname{tg}x=x+\frac{x^3}3+\dots$
= $-\dfrac23$
> $\frac{x^2-\operatorname{tg}^2x}{x^2\operatorname{tg}^2x}$, a mianownik zachowuje się jak $x^4$.
> $\operatorname{tg}^2x=x^2+\frac23x^4+\dots$, więc licznik to $-\frac23x^4$.
> Zostaje $-\frac23$.
# 4 |
Udowodnij regułę de l’Hospitala dla $\frac00$, gdy $f,g$ mają ciągłe pochodne w $x_0$, $f(x_0)=g(x_0)=0$ i $g'(x_0)\ne0$.
? Podziel licznik i mianownik przez $x-x_0$.
= Dowód z definicji pochodnej
> $\frac{f(x)}{g(x)}=\frac{f(x)-f(x_0)}{g(x)-g(x_0)}=\dfrac{\frac{f(x)-f(x_0)}{x-x_0}}{\frac{g(x)-g(x_0)}{x-x_0}}$.
> Licznik dąży do $f'(x_0)$, mianownik do $g'(x_0)\neq0$.
> Z ciągłości pochodnych to samo daje $\lim\frac{f'(x)}{g'(x)}$.
`
});

KURS.add('ekstrema', {
cel: 'Gdzie funkcja rośnie, gdzie maleje i jak znaleźć najlepsze możliwe rozwiązanie zadania z życia.',
t: String.raw`
## Znak pochodnej mówi wszystko

%% pochodna

$f'>0$: funkcja rośnie. $f'<0$: maleje. Ekstremum jest tam, gdzie ==pochodna zmienia znak==:

- z plusa na minus: **maksimum lokalne**,
- z minusa na plus: **minimum lokalne**,
- bez zmiany znaku: ekstremum nie ma.

Kandydaci na ekstrema to punkty, w których $f'(x)=0$, oraz punkty dziedziny, w których pochodna nie istnieje.

## Algorytm

1. Wyznacz dziedzinę.
2. Policz $f'$ i rozłóż na czynniki.
3. Znajdź miejsca zerowe pochodnej i punkty, gdzie jej nie ma.
4. Zrób tabelkę znaków. Dopisz do osi także dziury w dziedzinie.
5. Odczytaj monotoniczność i ekstrema, policz wartości.

:: prz | Pełny schemat
$f(x)=x^3-3x^2-9x+5$, dziedzina $\mathbb R$.

$f'(x)=3x^2-6x-9=3(x-3)(x+1)$. Zera: $-1$ i $3$.

| Przedział | $(-\infty,-1)$ | $(-1,3)$ | $(3,\infty)$ |
| $f'$ | $+$ | $-$ | $+$ |
| $f$ | rośnie | maleje | rośnie |

Maksimum lokalne $f(-1)=10$, minimum lokalne $f(3)=-22$.
::

## Test drugiej pochodnej

Jeśli $f'(x_0)=0$, to $f''(x_0)>0$ daje minimum (miska), a $f''(x_0)<0$ maksimum (kopuła). Gdy $f''(x_0)=0$, test milczy i wracasz do znaku pierwszej pochodnej.

:: uwaga | Nie sklejaj przedziałów
Dla $f(x)=\frac1x$ pochodna $-\frac1{x^2}$ jest ujemna, ale funkcja **nie** maleje na całej dziedzinie: $f(-1)=-1<1=f(1)$. Maleje na $(-\infty,0)$ i osobno na $(0,\infty)$.
::

## Wartość największa i najmniejsza na $[a,b]$

Z twierdzenia Weierstrassa istnieją. Nie potrzebujesz tabelki. Policz wartości w punktach krytycznych leżących w środku i **na końcach**, a potem porównaj.

## Optymalizacja: od treści do pochodnej

Z kwadratowej blachy $6\times6$ dm wycinasz w rogach kwadraty i zaginasz ścianki. Jak głęboko ciąć, żeby pudełko było największe?

%% pudelko

:: prz | Pudełko z blachy
Podstawa ma bok $6-2x$, wysokość $x$, więc $V(x)=x(6-2x)^2$ dla $x\in(0,3)$.

$V'(x)=(6-2x)^2-4x(6-2x)=(6-2x)(6-6x)$. Wewnątrz przedziału zero jest tylko dla $x=1$.

Pochodna zmienia tam znak z plusa na minus, więc to maksimum: $V(1)=16\ \text{dm}^3$.
::

Schemat jest zawsze ten sam: nazwij jedną zmienną, zapisz przez nią to, co optymalizujesz, ustal dozwolony zakres, a dopiero potem różniczkuj.
`,
q: String.raw`
# $f'$ zmienia znak z minusa na plus. W tym punkcie jest
+ minimum
- maksimum
- punkt przegięcia
> Najpierw w dół, potem w górę.
# $f(x)=x^4$, $f''(0)=0$. W zerze
- nie ma ekstremum
+ jest minimum
> Test drugiej pochodnej milczy, ale $f'=4x^3$ zmienia znak z minusa na plus.
# Największej wartości na $[a,b]$ szukamy
- tylko tam, gdzie $f'=0$
+ w punktach krytycznych i na końcach
> Funkcja $x$ na $[0,1]$ ma największą wartość na końcu.
`,
z: String.raw`
# 1 | p:-1;1
Funkcja $f(x)=x^3-3x$. Podaj $x$ maksimum i $x$ minimum lokalnego (w tej kolejności).
? $f'=3(x-1)(x+1)$.
= maksimum w $x=-1$, minimum w $x=1$
> $f'>0$ poza $[-1,1]$, $f'<0$ w środku.
> W $-1$ zmiana z plusa na minus, w $1$ z minusa na plus. $f(-1)=2$, $f(1)=-2$.
# 1 |
Wyznacz przedziały monotoniczności $f(x)=x^2-8x+1$.
? Zero pochodnej to wierzchołek paraboli.
= maleje na $(-\infty,4]$, rośnie na $[4,\infty)$
> $f'=2x-8$, ujemna dla $x<4$, dodatnia dla $x>4$.
# 2 | n:1/e
Oblicz największą wartość funkcji $f(x)=xe^{-x}$.
? $f'=e^{-x}(1-x)$.
= $\dfrac1e$, dla $x=1$
> Znak pochodnej zależy tylko od $1-x$: plus przed jedynką, minus po niej.
> $f(1)=e^{-1}$ i jest to wartość największa na całej osi.
# 2 | n:-1/(2e)
Znajdź najmniejszą wartość $f(x)=x^2\ln x$ dla $x>0$.
? $f'=x(2\ln x+1)$.
= $-\dfrac1{2e}$, dla $x=e^{-1/2}$
> $f'=2x\ln x+x$. Zero, gdy $\ln x=-\frac12$.
> Przed tym punktem pochodna jest ujemna, po nim dodatnia, więc to minimum.
> $f(e^{-1/2})=e^{-1}\cdot\left(-\frac12\right)$.
# 2 | p:-7;13
Podaj najmniejszą i największą wartość $f(x)=2x^3-3x^2-12x+13$ na $[0,3]$. Wzór: min;max.
? Punkty krytyczne to $-1$ i $2$. Który leży w przedziale?
= najmniejsza $-7$, największa $13$
> $f'=6(x-2)(x+1)$, w środku leży tylko $2$.
> $f(0)=13$, $f(2)=16-12-24+13=-7$, $f(3)=54-27-36+13=4$.
> Porównujemy trzy liczby.
# 2 | z:-2;2
Podaj $x$ wszystkich ekstremów lokalnych $f(x)=x+\dfrac4x$.
? $f'=\frac{x^2-4}{x^2}$. Pamiętaj o dziurze w zerze.
= maksimum w $x=-2$ (wartość $-4$), minimum w $x=2$ (wartość $4$)
> Znaki $f'$: plus, minus (do zera), minus (od zera), plus.
> Maksimum lokalne jest mniejsze od minimum lokalnego. To możliwe, bo funkcja ma przerwę.
# 2 | n:0
Zbadaj, w jakim $x$ funkcja $f(x)=\sqrt[3]{x^2}$ ma minimum.
? Pochodna w tym punkcie nie istnieje, ale to też kandydat.
= $x=0$
> $f'=\frac2{3\sqrt[3]x}$: ujemna dla $x<0$, dodatnia dla $x>0$.
> Znak się zmienia, funkcja jest ciągła, więc minimum jest, choć pochodnej tam brak (ostrze).
# 3 | p:20;10
Z 40 m siatki grodzisz prostokątny plac przylegający jednym bokiem do ściany. Podaj wymiary o największym polu: bok wzdłuż ściany; bok prostopadły.
? Jeśli $x$ to bok prostopadły, to drugi ma $40-2x$.
= $20$ m wzdłuż ściany, $10$ m prostopadle, pole $200\ \text{m}^2$
> $P(x)=x(40-2x)$ dla $x\in(0,20)$.
> $P'=40-4x=0$ daje $x=10$. $P''=-4<0$, więc maksimum.
# 3 | n:1
Zamknięty walcowy zbiornik ma objętość $2\pi\ \text{m}^3$. Jaki promień (w metrach) daje najmniejsze zużycie blachy?
? Wysokość wylicz z objętości: $h=\frac2{r^2}$.
= $r=1$ m (wtedy $h=2$ m)
> $S(r)=2\pi r^2+2\pi rh=2\pi r^2+\frac{4\pi}r$.
> $S'=4\pi r-\frac{4\pi}{r^2}=0$, czyli $r^3=1$.
> $S''>0$, więc to minimum. Zauważ: wysokość równa się średnicy.
# 3 | n:sqrt(2/3)
Wytrzymałość belki prostokątnej na zginanie jest proporcjonalna do $bh^2$. Z kłody o średnicy $1$ wycinasz belkę. Jaka wysokość $h$ jest najlepsza?
? Przekątna belki to średnica: $b^2+h^2=1$.
= $h=\sqrt{\dfrac23}\approx0{,}816$, $b=\dfrac1{\sqrt3}$
> $W(b)=b(1-b^2)$, $b\in(0,1)$.
> $W'=1-3b^2=0$ daje $b=\frac1{\sqrt3}$ i jest to maksimum.
> $h^2=1-\frac13=\frac23$. Stosunek $h:b=\sqrt2$, czyli w przybliżeniu $7:5$.
# 4 |
Udowodnij, że $e^\pi>\pi^e$ bez kalkulatora.
? Zbadaj funkcję $\frac{\ln x}x$.
= Prawda, bo $\frac{\ln x}x$ ma największą wartość w $x=e$
> $g(x)=\frac{\ln x}x$, $g'=\frac{1-\ln x}{x^2}$: dodatnia dla $x<e$, ujemna dla $x>e$.
> Zatem $g(e)>g(\pi)$, czyli $\frac1e>\frac{\ln\pi}\pi$.
> Stąd $\pi>e\ln\pi=\ln\pi^e$, czyli $e^\pi>\pi^e$.
`
});

KURS.add('wypuklosc', {
cel: 'Druga pochodna: wypukłość, wklęsłość i punkty przegięcia, czyli kształt wykresu.',
t: String.raw`
## Miska i kopuła

Pierwsza pochodna mówi, czy idziesz w górę. Druga mówi, ==czy jest coraz stromiej, czy coraz łagodniej==.

:: def | Wypukłość
Funkcja jest **wypukła**, gdy jej wykres leży nad każdą swoją styczną (kształt miski $\cup$). Jest **wklęsła**, gdy leży pod styczną (kształt kopuły $\cap$).
::

%% wypuklosc

:: tw | Warunek z drugą pochodną
Jeżeli $f''>0$ na przedziale, to $f$ jest tam wypukła. Jeżeli $f''<0$, to jest wklęsła.
::

Rozumowanie jest krótkie: $f''>0$ znaczy, że $f'$ rośnie, czyli nachylenie stycznej stale się zwiększa i wykres odgina się w górę.

## Punkt przegięcia

:: def | Punkt przegięcia
Punkt wykresu, w którym funkcja przechodzi z wypukłej w wklęsłą lub odwrotnie. Druga pochodna **zmienia tam znak**.
::

:: uwaga | Samo $f''=0$ nie wystarcza
Dla $f(x)=x^4$ jest $f''(0)=0$, ale $f''=12x^2$ po obu stronach jest dodatnia. Przegięcia nie ma. Zawsze sprawdzaj zmianę znaku.
::

:: prz | Pełne badanie
$f(x)=x^4-6x^2+3x$. Liczymy $f''(x)=12x^2-12=12(x-1)(x+1)$.

| Przedział | $(-\infty,-1)$ | $(-1,1)$ | $(1,\infty)$ |
| $f''$ | $+$ | $-$ | $+$ |
| Kształt | wypukła | wklęsła | wypukła |

Punkty przegięcia: $(-1,f(-1))=(-1,-8)$ i $(1,f(1))=(1,-2)$. Podawaj zawsze obie współrzędne.
::

## Po co to w budownictwie

Dla belki o ugięciu $y(x)$ druga pochodna opisuje krzywiznę, a moment zginający spełnia w przybliżeniu $M=-EI\,y''$. Tam, gdzie $y''$ zmienia znak, belka przestaje być rozciągana z jednej strony, a zaczyna z drugiej. To punkt przegięcia, w którym moment jest równy zeru.

## Nierówność Jensena, czyli co wypukłość daje matematykom

Dla funkcji wypukłej cięciwa leży **nad** wykresem:

$$f\left(\frac{a+b}2\right)\le\frac{f(a)+f(b)}2$$

Podstaw $f(x)=x^2$ i masz: kwadrat średniej nie przekracza średniej kwadratów.
`,
q: String.raw`
# $f''(x)<0$ na całym przedziale. Wykres jest
- wypukły, jak miska
+ wklęsły, jak kopuła
> Nachylenie maleje.
# $f$ rośnie i jest wklęsła. To znaczy, że
+ rośnie coraz wolniej
- rośnie coraz szybciej
- za chwilę zacznie maleć
> Tak zachowuje się $\ln x$, który nigdy nie zaczyna maleć.
# Ile punktów przegięcia ma $f(x)=x^4+x^2$?
+ zero
- jeden
- dwa
> $f''=12x^2+2>0$ wszędzie.
`,
z: String.raw`
# 1 | n:2
Podaj $x$ punktu przegięcia $f(x)=x^3-6x^2+1$.
? $f''=6x-12$.
= $x=2$, punkt $(2,-15)$
> $f''=0$ dla $x=2$, wcześniej ujemna, później dodatnia.
> $f(2)=8-24+1=-15$.
# 1 |
Określ wypukłość $f(x)=\ln x$.
? Dwie pochodne i dziedzina.
= wklęsła na $(0,\infty)$
> $f'=\frac1x$, $f''=-\frac1{x^2}<0$.
# 2 | n:2
Podaj $x$ punktu przegięcia $f(x)=xe^{-x}$.
? $f'=e^{-x}(1-x)$, różniczkuj jeszcze raz.
= $x=2$, punkt $\left(2,\frac2{e^2}\right)$
> $f''=-e^{-x}(1-x)-e^{-x}=e^{-x}(x-2)$.
> Zmiana znaku w $x=2$: wklęsła przed, wypukła po.
# 2 | z:-1/sqrt(3);1/sqrt(3)
Podaj $x$ punktów przegięcia $f(x)=\dfrac1{1+x^2}$.
? $f'=\frac{-2x}{(1+x^2)^2}$. W drugiej pochodnej skróć jeden czynnik $1+x^2$.
= $x=\pm\dfrac1{\sqrt3}$
> $f''=\frac{-2(1+x^2)+8x^2}{(1+x^2)^3}=\frac{6x^2-2}{(1+x^2)^3}$.
> Zera: $x^2=\frac13$, znak się zmienia w obu punktach.
# 2 | z:-1;1
Podaj $x$ punktów przegięcia $f(x)=\ln(1+x^2)$.
? $f'=\frac{2x}{1+x^2}$.
= $x=\pm1$, wartość $\ln2$
> $f''=\frac{2(1+x^2)-4x^2}{(1+x^2)^2}=\frac{2(1-x^2)}{(1+x^2)^2}$.
> Wypukła na $(-1,1)$, wklęsła na zewnątrz.
# 2 |
Wyznacz przedziały wypukłości $f(x)=x\sqrt{x+3}$.
? Dziedzina to $x\ge-3$. Zapisz pochodną jednym ułamkiem.
= wypukła na całej dziedzinie $[-3,\infty)$
> $f'=\sqrt{x+3}+\frac x{2\sqrt{x+3}}=\frac{3x+6}{2\sqrt{x+3}}$.
> $f''=\frac{3x+12}{4(x+3)^{3/2}}$.
> Dla $x>-3$ licznik jest dodatni, więc funkcja jest wypukła. Zero licznika ($-4$) leży poza dziedziną.
# 3 | p:-3/2;9/2
Dobierz $a$ i $b$, aby $(1,3)$ był punktem przegięcia $f(x)=ax^3+bx^2$. Podaj $a;b$.
? Dwa warunki: $f(1)=3$ i $f''(1)=0$.
= $a=-\dfrac32,\ b=\dfrac92$
> $f''=6ax+2b$, więc $6a+2b=0$, czyli $b=-3a$.
> $a+b=3$ daje $-2a=3$.
> $a=-\frac32$, $b=\frac92$. Znak $f''=-9x+9$ rzeczywiście się zmienia.
# 3 |
Zbadaj wypukłość funkcji $f(x)=xe^{\frac1x}$. Czy ma ona punkt przegięcia?
? $f'=e^{1/x}\left(1-\frac1x\right)$.
= Wklęsła na $(-\infty,0)$, wypukła na $(0,\infty)$, punktu przegięcia nie ma
> $f'=e^{1/x}+x\cdot e^{1/x}\cdot\left(-\frac1{x^2}\right)=e^{1/x}\left(1-\frac1x\right)$.
> $f''=-\frac1{x^2}e^{1/x}\left(1-\frac1x\right)+\frac1{x^2}e^{1/x}=\frac{e^{1/x}}{x^3}$.
> Znak zmienia się w zerze, ale zero nie należy do dziedziny, więc przegięcia nie ma.
# 4 |
Udowodnij, że suma dwóch funkcji wypukłych jest wypukła. Czy iloczyn też musi być?
? Pierwsza część z nierówności na cięciwę. W drugiej szukaj kontrprzykładu z $x$.
= Suma tak, iloczyn niekoniecznie
> Dla $t\in[0,1]$: $f(ta+(1-t)b)\le tf(a)+(1-t)f(b)$ i to samo dla $g$. Dodajemy stronami.
> Iloczyn: $f(x)=x$ i $g(x)=x^2$ są wypukłe, a $x^3$ na $(-\infty,0)$ jest wklęsła.
`
});

KURS.add('asymptoty', {
cel: 'Zachowanie na krańcach dziedziny i pełne badanie przebiegu zmienności, czyli zadanie za najwięcej punktów.',
t: String.raw`
## Trzy rodzaje asymptot

Asymptota to prosta, do której wykres zbliża się dowolnie blisko.

**Pionowa** $x=x_0$. Szukasz jej w dziurach i na brzegach dziedziny. Wystarczy, że jedna z granic jednostronnych jest nieskończona.

**Pozioma** $y=b$, gdy $\displaystyle\lim_{x\to\infty}f(x)=b$. Osobno sprawdzasz $-\infty$.

**Ukośna** $y=ax+b$. Współczynniki liczysz po kolei:

$$a=\lim_{x\to\infty}\frac{f(x)}x,\qquad b=\lim_{x\to\infty}\bigl(f(x)-ax\bigr)$$

Obie granice muszą być skończone. Pozioma to po prostu ukośna z $a=0$, więc ==przy tym samym końcu osi nie mogą istnieć obie naraz==.

%% asymptoty

:: prz | Asymptota ukośna
$f(x)=\dfrac{x^2+1}{x-1}$. Dziedzina: $x\neq1$.

Pionowa: $\lim_{x\to1^+}f=\frac2{0^+}=\infty$, $\lim_{x\to1^-}f=-\infty$. Jest: $x=1$.

Ukośna: $a=\lim\frac{x^2+1}{x^2-x}=1$, a $b=\lim\left(\frac{x^2+1}{x-1}-x\right)=\lim\frac{x+1}{x-1}=1$. Jest: $y=x+1$, taka sama w $-\infty$.

Skrót: podziel wielomiany. $\frac{x^2+1}{x-1}=x+1+\frac2{x-1}$, a ostatni ułamek znika w nieskończoności.
::

:: uwaga | Dziura to nie zawsze asymptota
$f(x)=\dfrac{\sin x}x$ nie jest określona w zerze, ale granica wynosi 1. Asymptoty pionowej nie ma, jest tylko „dziurka” w wykresie.
::

## Pełne badanie przebiegu zmienności

1. Dziedzina, parzystość, miejsca zerowe.
2. Granice na krańcach dziedziny i asymptoty.
3. $f'$: monotoniczność i ekstrema.
4. $f''$: wypukłość i punkty przegięcia.
5. Tabela zbiorcza.
6. Wykres.

:: prz | Zadanie egzaminacyjne od A do Z
$$f(x)=\frac{x^2}{x-2}$$

**1.** $D=\mathbb R\setminus\{2\}$. Zero w $x=0$. Ani parzysta, ani nieparzysta.

**2.** $x\to2^\pm$: $\frac4{0^\pm}=\pm\infty$, więc asymptota pionowa $x=2$. Dzielenie: $\frac{x^2}{x-2}=x+2+\frac4{x-2}$, więc ukośna $y=x+2$ po obu stronach.

**3.** $f'(x)=\dfrac{2x(x-2)-x^2}{(x-2)^2}=\dfrac{x(x-4)}{(x-2)^2}$. Zera: $0$ i $4$.

**4.** $f''(x)=\dfrac8{(x-2)^3}$: ujemna dla $x<2$, dodatnia dla $x>2$. Zer nie ma, więc punktów przegięcia brak.

| $x$ | $(-\infty,0)$ | $0$ | $(0,2)$ | $(2,4)$ | $4$ | $(4,\infty)$ |
| $f'$ | $+$ | $0$ | $-$ | $-$ | $0$ | $+$ |
| $f''$ | $-$ | $-$ | $-$ | $+$ | $+$ | $+$ |
| $f$ | rośnie | max $0$ | maleje | maleje | min $8$ | rośnie |

**6.** Rysujesz najpierw asymptoty, potem punkty $(0,0)$ i $(4,8)$, a na końcu dwie gałęzie: lewa pod prostą, prawa nad nią.
::

Dobra kontrola na koniec: jeśli wykres kłóci się z tabelą, błąd jest niemal zawsze w granicach albo w znaku pochodnej.
`,
q: String.raw`
# Funkcja $\operatorname{arctg}x$ ma asymptoty
- pionowe $x=\pm\frac\pi2$
+ poziome $y=\pm\frac\pi2$
- żadnych
> W $+\infty$ dąży do $\frac\pi2$, w $-\infty$ do $-\frac\pi2$.
# Wykres może przeciąć swoją asymptotę
- pionową
+ poziomą lub ukośną
- żadną
> $\frac{\sin x}x$ przecina $y=0$ nieskończenie wiele razy.
# $f(x)=\dfrac{x^3}{x+1}$ ma asymptotę ukośną?
- tak
+ nie
> $\frac{f(x)}x\to\infty$, licznik jest o dwa stopnie wyższy.
`,
z: String.raw`
# 1 | n:3
Podaj $b$ w asymptocie poziomej $y=b$ funkcji $f(x)=\dfrac{3x^2-1}{x^2+4}$.
? Granica w nieskończoności.
= $y=3$
> Równe stopnie, iloraz współczynników 3. W $-\infty$ tak samo.
# 1 |
Wyznacz asymptoty $f(x)=\dfrac{2x}{x^2-9}$.
? Mianownik zeruje się w $\pm3$, a stopień licznika jest niższy.
= $x=-3$, $x=3$, $y=0$
> W $x=\pm3$ licznik jest różny od zera, więc granice są nieskończone.
> W $\pm\infty$ granica to 0.
# 2 | f:2x-3
Wyznacz asymptotę ukośną $f(x)=\dfrac{2x^2-x+1}{x+1}$. Wpisz prawą stronę $y=\dots$
? Podziel licznik przez mianownik.
= $y=2x-3$
> $2x^2-x+1=(x+1)(2x-3)+4$.
> $f(x)=2x-3+\frac4{x+1}$.
# 2 |
Wyznacz asymptoty $f(x)=\dfrac{x^2-1}{x^2-x}$.
? Najpierw skróć ułamek.
= $x=0$ oraz $y=1$ (w $x=1$ asymptoty nie ma)
> $\frac{(x-1)(x+1)}{x(x-1)}=\frac{x+1}x$ dla $x\ne1$.
> W $x=1$ granica to 2: dziurka. W $x=0$ granice są nieskończone.
> W $\pm\infty$: $1$.
# 2 | f:x
Wyznacz asymptotę ukośną funkcji $f(x)=xe^{\frac1{x^2}}$. Wpisz prawą stronę $y=\dots$
? $a=\lim e^{1/x^2}$, a w $b$ użyj $e^u-1\approx u$.
= $y=x$ (oraz pionowa $x=0$)
> $a=e^0=1$.
> $b=\lim x\left(e^{1/x^2}-1\right)=\lim x\cdot\frac1{x^2}=0$.
> W zerze $e^{1/x^2}$ rośnie tak szybko, że $f\to\pm\infty$.
# 3 |
Wyznacz asymptoty $f(x)=\sqrt{x^2+2x}$.
? Policz osobno $+\infty$ i $-\infty$. Dla ujemnych $\sqrt{x^2}=-x$.
= $y=x+1$ w $+\infty$, $y=-x-1$ w $-\infty$
> $+\infty$: $a=1$, $b=\lim\left(\sqrt{x^2+2x}-x\right)=\lim\frac{2x}{\sqrt{x^2+2x}+x}=1$.
> $-\infty$: $a=-1$, $b=\lim\left(\sqrt{x^2+2x}+x\right)=\lim\frac{2x}{\sqrt{x^2+2x}-x}=\frac2{-2}=-1$.
# 3 |
Zbadaj przebieg zmienności $f(x)=\dfrac{\ln x}x$ (dziedzina, granice, ekstrema, przegięcie).
? $f'=\frac{1-\ln x}{x^2}$, $f''=\frac{2\ln x-3}{x^3}$.
= $D=(0,\infty)$; asymptoty $x=0$, $y=0$; maksimum $\left(e,\frac1e\right)$; przegięcie $\left(e^{3/2},\frac3{2e^{3/2}}\right)$
> Granice: $x\to0^+$: $\frac{-\infty}{0^+}=-\infty$. $x\to\infty$: z de l’Hospitala $0$.
> $f'=\frac{\frac1x\cdot x-\ln x}{x^2}=\frac{1-\ln x}{x^2}$. Rośnie na $(0,e)$, maleje na $(e,\infty)$.
> $f''=\frac{-\frac1x x^2-2x(1-\ln x)}{x^4}=\frac{2\ln x-3}{x^3}$. Wklęsła do $e^{3/2}$, dalej wypukła.
> Miejsce zerowe: $x=1$.
# 3 |
Zbadaj przebieg zmienności $f(x)=xe^{-x}$.
? Większość rachunków masz w poprzednich lekcjach.
= $D=\mathbb R$; pozioma $y=0$ tylko w $+\infty$; maksimum $\left(1,\frac1e\right)$; przegięcie $\left(2,\frac2{e^2}\right)$
> $x\to\infty$: $\frac x{e^x}\to0$. $x\to-\infty$: $f\to-\infty$, a $\frac{f(x)}x=e^{-x}\to\infty$, więc ukośnej brak.
> $f'=e^{-x}(1-x)$: rośnie do 1, potem maleje.
> $f''=e^{-x}(x-2)$: wklęsła do 2, potem wypukła.
# 3 |
Zbadaj przebieg zmienności $f(x)=\dfrac{x^3}{x^2-3}$.
? Funkcja jest nieparzysta, wystarczy połowa pracy.
= Asymptoty $x=\pm\sqrt3$, $y=x$; maksimum $\left(-3,-\frac92\right)$, minimum $\left(3,\frac92\right)$; przegięcie $(0,0)$
> $\frac{x^3}{x^2-3}=x+\frac{3x}{x^2-3}$, więc ukośna $y=x$.
> $f'=\frac{3x^2(x^2-3)-2x^4}{(x^2-3)^2}=\frac{x^2(x^2-9)}{(x^2-3)^2}$. W $\pm3$ znak się zmienia, w $0$ nie.
> $f''=\frac{6x(x^2+9)}{(x^2-3)^3}$. W zerze zmiana znaku z plusa na minus, więc jest przegięcie.
> $f(3)=\frac{27}6=\frac92$, z nieparzystości $f(-3)=-\frac92$.
# 4 |
Udowodnij, że jeśli $y=ax+b$ jest asymptotą ukośną w $+\infty$ i istnieje $\displaystyle\lim_{x\to\infty}f'(x)$, to jest ona równa $a$. Czy samo istnienie asymptoty wystarcza?
? Użyj de l’Hospitala do $\frac{f(x)}x$ albo Lagrange’a na $[x,x+1]$. Kontrprzykład: szybkie drgania.
= Pierwsza część prawdziwa, samo istnienie asymptoty nie wystarcza
> Lagrange: $f(x+1)-f(x)=f'(c_x)$, $c_x\in(x,x+1)$. Lewa strona dąży do $a$, bo $f(x+1)-f(x)=a+o(1)$.
> Skoro $\lim f'$ istnieje i $c_x\to\infty$, to musi być równa $a$.
> Kontrprzykład: $f(x)=\frac{\sin x^2}x$ ma asymptotę $y=0$, ale $f'(x)=2\cos x^2-\frac{\sin x^2}{x^2}$ granicy nie ma.
`
});
