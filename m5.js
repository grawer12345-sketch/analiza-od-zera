// Moduł 5: równania różniczkowe zwyczajne (punkty 16-17 z karty przedmiotu).
KURS.add('rr1', {
cel: 'Równania pierwszego rzędu: o zmiennych rozdzielonych, liniowe jednorodne i niejednorodne oraz Bernoulliego.',
t: String.raw`
## Niewiadomą jest funkcja

W zwykłym równaniu szukasz liczby. W **różniczkowym** szukasz funkcji, znając związek między nią a jej pochodną. „Stygnę tym szybciej, im jestem gorętszy” to równanie $T'=-k(T-T_0)$.

Rozwiązań jest cała rodzina (ze stałą $C$), a jedno konkretne wybiera **warunek początkowy** $y(x_0)=y_0$. Razem tworzą **zagadnienie Cauchy’ego**.

%% kierunki

Równanie $y'=f(x,y)$ rozdaje w każdym punkcie płaszczyzny drogowskaz z nachyleniem. Rozwiązanie to ścieżka, która zawsze idzie zgodnie z drogowskazami.

## Typ 1: zmienne rozdzielone

Poznasz po tym, że da się przenieść wszystko z $y$ na jedną stronę, a z $x$ na drugą:

$$y'=g(x)\,h(y)\quad\Rightarrow\quad\int\frac{dy}{h(y)}=\int g(x)\,dx$$

:: prz | Od początku do końca
$y'=2xy$, $y(0)=3$.

1. Piszemy $\frac{dy}{dx}=2xy$ i rozdzielamy: $\frac{dy}y=2x\,dx$ (dla $y\ne0$).
2. Całkujemy: $\ln|y|=x^2+C_1$.
3. Wyliczamy $y$: $|y|=e^{C_1}e^{x^2}$, czyli $y=Ce^{x^2}$.
4. Rozwiązanie $y=0$, zgubione przy dzieleniu, wraca dla $C=0$.
5. Warunek: $3=Ce^0$, więc $y=3e^{x^2}$.
::

:: uwaga | Dzieląc przez $h(y)$, możesz coś zgubić
Sprawdź osobno, czy $h(y)=0$ daje rozwiązania stałe. Dla $y'=y^2$ rodzina $y=-\frac1{x+C}$ nie zawiera rozwiązania $y=0$.
::

Stała $C$ pojawia się ==w chwili całkowania, a nie na końcu==. Dopisana na końcu daje błędny wynik.

## Typ 2: liniowe

$$y'+p(x)\,y=q(x)$$

Funkcja $y$ i jej pochodna występują tylko w pierwszej potędze i nie są przez siebie mnożone.

**Krok A, jednorodne** ($q=0$). Ma rozdzielone zmienne i gotowy wynik:

$$y_0=Ce^{-\int p(x)dx}$$

**Krok B, uzmiennianie stałej.** Zamiast liczby $C$ wpisujemy funkcję $C(x)$ i wstawiamy do pełnego równania. Składniki z samym $C(x)$ muszą się skrócić (to dobra kontrola) i zostaje proste równanie na $C'(x)$.

:: prz | Uzmiennianie stałej
$y'-\dfrac yx=x^2$ dla $x>0$.

**A.** $y'=\frac yx$, $\ln|y|=\ln x+C_1$, więc $y_0=Cx$.

**B.** $y=C(x)\,x$, $y'=C'x+C$. Wstawiamy: $C'x+C-\frac{Cx}x=x^2$. Składniki z $C$ się skracają: $C'x=x^2$.

$C'=x$, więc $C(x)=\frac{x^2}2+K$. Odpowiedź: $y=\left(\frac{x^2}2+K\right)x=\dfrac{x^3}2+Kx$.
::

:: int | Budowa rozwiązania
$y=y_0+y_s$: rozwiązanie ogólne jednorodnego plus **jedno** szczególne rozwiązanie pełnego równania. Tę samą zasadę zobaczysz w następnej lekcji.
::

## Typ 3: Bernoulliego

$$y'+p(x)\,y=q(x)\,y^n,\qquad n\ne0,1$$

Prawie liniowe, psuje je tylko $y^n$. Dzielimy przez $y^n$ i podstawiamy $z=y^{1-n}$. Wtedy $z'=(1-n)y^{-n}y'$ i dostajemy **równanie liniowe** na $z$:

$$z'+(1-n)p\,z=(1-n)q$$

:: prz | Bernoulli z kwadratem
$y'+y=y^2$. Tu $n=2$, więc $z=y^{-1}$ i $z'=-y^{-2}y'$.

Dzielimy przez $y^2$: $y^{-2}y'+y^{-1}=1$, czyli $-z'+z=1$, inaczej $z'-z=-1$.

Jednorodne: $z_0=Ce^x$. Szczególne widać od ręki: $z_s=1$. Zatem $z=1+Ce^x$ i
$$y=\frac1{1+Ce^x}\qquad\text{oraz }y=0.$$
::

## Jak rozpoznać typ

1. Dam radę rozdzielić $x$ i $y$? Zmienne rozdzielone.
2. $y$ i $y'$ w pierwszej potędze? Liniowe.
3. Liniowe z dodatkowym $y^n$? Bernoulli.

Na koniec wstaw wynik do równania. To zajmuje minutę, a daje pewność.
`,
q: String.raw`
# Równanie $y'+x^2y=\sin x$ jest
- o zmiennych rozdzielonych
+ liniowe niejednorodne
- Bernoulliego
> $p(x)=x^2$, $q(x)=\sin x$. Nieliniowość może siedzieć w $x$, byle nie w $y$.
# W $y'-y=xy^3$ podstawiamy
- $z=y^3$
+ $z=y^{-2}$
- $z=y^2$
> $1-n=1-3=-2$.
# Rozwiązaniem $y'=5y$ jest
- $y=e^{5x}+C$
+ $y=Ce^{5x}$
- $y=\frac{5y^2}2$
> Stała powstaje w wykładniku i po przekształceniu mnoży całość.
`,
z: String.raw`
# 1 |
Rozwiąż $y'=3x^2y$.
? Rozdziel: $\frac{dy}y=3x^2dx$.
= $y=Ce^{x^3}$
> $\ln|y|=x^3+C_1$.
> $y=\pm e^{C_1}e^{x^3}$, a $y=0$ odpowiada $C=0$.
# 1 | f:sqrt(x^2+4)
Rozwiąż $y'=\dfrac xy$, $y(0)=2$.
? $y\,dy=x\,dx$.
= $y=\sqrt{x^2+4}$
> $\frac{y^2}2=\frac{x^2}2+C$.
> $y(0)=2$ daje $C=2$, więc $y^2=x^2+4$.
> Warunek jest dodatni, więc bierzemy dodatni pierwiastek.
# 1 | f:4e^(-2x)
Rozwiąż $y'+2y=0$, $y(0)=4$.
? $y=Ce^{-\int2dx}$.
= $y=4e^{-2x}$
> $y=Ce^{-2x}$, a $C=4$.
# 2 | f:tan(x+pi/4)
Rozwiąż $y'=1+y^2$, $y(0)=1$.
? $\int\frac{dy}{1+y^2}$ jest w tabeli.
= $y=\operatorname{tg}\left(x+\dfrac\pi4\right)$
> $\operatorname{arctg}y=x+C$.
> $\operatorname{arctg}1=\frac\pi4=C$.
# 2 | f:e^(-x)*(x+1)
Rozwiąż $y'+y=e^{-x}$, $y(0)=1$.
? Jednorodne $Ce^{-x}$, potem uzmiennij stałą.
= $y=(x+1)e^{-x}$
> $y=C(x)e^{-x}$: $C'e^{-x}=e^{-x}$, więc $C'=1$ i $C=x+K$.
> $y(0)=K=1$.
# 2 |
Rozwiąż $xy'+2y=x^2$ dla $x>0$.
? Podziel przez $x$, żeby przy $y'$ stała jedynka.
= $y=\dfrac{x^2}4+\dfrac K{x^2}$
> $y'+\frac2xy=x$. Jednorodne: $y_0=\frac C{x^2}$.
> $y=\frac{C(x)}{x^2}$: $\frac{C'}{x^2}=x$, więc $C'=x^3$ i $C=\frac{x^4}4+K$.
# 2 | f:sin(x)
Rozwiąż $y'+y\operatorname{tg}x=\dfrac1{\cos x}$, $y(0)=0$, dla $|x|<\frac\pi2$.
? $\int\operatorname{tg}x\,dx=-\ln\cos x$, więc $y_0=C\cos x$.
= $y=\sin x$
> $y=C(x)\cos x$: $C'\cos x=\frac1{\cos x}$, więc $C'=\frac1{\cos^2x}$, $C=\operatorname{tg}x+K$.
> $y=\sin x+K\cos x$, a $y(0)=K=0$.
# 2 | f:2/(2-x^2)
Rozwiąż $y'=xy^2$, $y(0)=1$.
? $\int y^{-2}dy=-\frac1y$.
= $y=\dfrac2{2-x^2}$
> $-\frac1y=\frac{x^2}2+C$, $C=-1$.
> $\frac1y=1-\frac{x^2}2$. Rozwiązanie żyje tylko dla $|x|<\sqrt2$, potem ucieka do nieskończoności.
# 3 | f:1/(x+1)
Rozwiąż równanie Bernoulliego $y'+y=\dfrac{x}{x+1}\cdot y$ z warunkiem $y(0)=1$ dla $x>-1$. Sprawdź najpierw, czy to na pewno Bernoulli.
? Przenieś prawą stronę na lewą i zobacz, co zostaje.
= $y=\dfrac1{x+1}$ (równanie okazuje się zwykłym jednorodnym)
> $y'+y\left(1-\frac x{x+1}\right)=0$, czyli $y'=-\frac y{x+1}$.
> $\ln|y|=-\ln(x+1)+C_1$, $y=\frac C{x+1}$, $C=1$. Morał: najpierw uprość, potem klasyfikuj.
# 3 |
Rozwiąż równanie Bernoulliego $y'-\dfrac yx=-y^2$ dla $x>0$.
? $n=2$, $z=\frac1y$.
= $y=\dfrac{2x}{x^2+C}$ oraz $y=0$
> Dzielimy przez $y^2$: $y^{-2}y'-\frac1xy^{-1}=-1$, a $z'=-y^{-2}y'$, więc $z'+\frac zx=1$.
> Jednorodne: $z_0=\frac Kx$. Uzmiennianie: $\frac{K'}x=1$, $K=\frac{x^2}2+C_1$.
> $z=\frac x2+\frac{C_1}x=\frac{x^2+C}{2x}$, gdzie $C=2C_1$. Odwracamy.
# 3 | n:20*ln(3)/ln(2)
Beton o temperaturze $80^\circ$C stoi w otoczeniu $20^\circ$C. Po 20 minutach ma $50^\circ$C. Po ilu minutach od początku będzie miał $40^\circ$C? (Prawo stygnięcia $T'=-k(T-20)$.)
? $T=20+60e^{-kt}$.
= $20\cdot\dfrac{\ln3}{\ln2}\approx31{,}7$ minuty
> $30=60e^{-20k}$, więc $e^{-20k}=\frac12$, $k=\frac{\ln2}{20}$.
> $20=60e^{-kt}$, więc $kt=\ln3$.
> $t=\frac{\ln3}k$.
# 4 |
Udowodnij, że różnica dwóch rozwiązań równania liniowego $y'+p(x)y=q(x)$ spełnia równanie jednorodne. Wywnioskuj postać rozwiązania ogólnego.
? Zapisz równanie dla $y_1$ i $y_2$, odejmij stronami.
= $y=y_s+Ce^{-\int p\,dx}$
> $y_1'+py_1=q$ i $y_2'+py_2=q$ dają $(y_1-y_2)'+p(y_1-y_2)=0$.
> Każde rozwiązanie $w$ jednorodnego: $\left(we^{\int p}\right)'=e^{\int p}(w'+pw)=0$, więc $w=Ce^{-\int p}$.
> Ustalamy jedno $y_s$. Dowolne $y$ różni się od niego o takie $w$.
`
});

KURS.add('rrn', {
cel: 'Równania liniowe wyższych rzędów o stałych współczynnikach: równanie charakterystyczne, przewidywania i drgania budynku.',
t: String.raw`
## Zgadnij wykładniczą

$$y''+py'+qy=0$$

Szukamy funkcji, która po różniczkowaniu wygląda jak ona sama. To $e^{rx}$. Wstawiamy: $r^2e^{rx}+pre^{rx}+qe^{rx}=0$ i po skróceniu zostaje **równanie charakterystyczne**:

$$r^2+pr+q=0$$

==Równanie różniczkowe zamieniło się w kwadratowe.== Reszta zależy od delty.

| Pierwiastki | Rozwiązanie ogólne |
| $r_1\ne r_2$ rzeczywiste | $C_1e^{r_1x}+C_2e^{r_2x}$ |
| $r$ podwójny | $(C_1+C_2x)e^{rx}$ |
| $\alpha\pm\beta i$ | $e^{\alpha x}(C_1\cos\beta x+C_2\sin\beta x)$ |

:: prz | Trzy przypadki obok siebie
$y''-5y'+6y=0$: $r^2-5r+6=0$, $r=2,3$. $y=C_1e^{2x}+C_2e^{3x}$.

$y''+4y'+4y=0$: $(r+2)^2=0$, $r=-2$ podwójny. $y=(C_1+C_2x)e^{-2x}$.

$y''+2y'+5y=0$: $\Delta=4-20=-16$, $\sqrt\Delta=4i$, $r=-1\pm2i$. $y=e^{-x}(C_1\cos2x+C_2\sin2x)$.
::

:: int | Skąd sinus i cosinus z liczb zespolonych?
Ze wzoru Eulera $e^{i\beta x}=\cos\beta x+i\sin\beta x$. Część rzeczywista i urojona osobno też spełniają równanie, więc bierzemy je jako dwa rozwiązania rzeczywiste. Jednostka $i$ to liczba, dla której $i^2=-1$.
::

## Budynek na wietrze

Dach wychylony podmuchem spełnia $y''+2\zeta\omega y'+\omega^2y=0$. Trzy przypadki z tabeli to trzy sposoby, w jakie budynek wraca do pionu.

%% drgania

## Rząd n

Tak samo. Równanie charakterystyczne ma stopień $n$ i $n$ pierwiastków (z krotnościami, także zespolonych). Pierwiastek $k$-krotny daje $k$ rozwiązań: $e^{rx},xe^{rx},\dots,x^{k-1}e^{rx}$.

:: prz | Trzeci rząd
$y'''-y''-4y'+4y=0$: $r^3-r^2-4r+4=r^2(r-1)-4(r-1)=(r-1)(r-2)(r+2)$.
$$y=C_1e^x+C_2e^{2x}+C_3e^{-2x}$$
::

## Niejednorodne: metoda przewidywań

$y''+py'+qy=f(x)$. Rozwiązanie to $y=y_0+y_s$. Jeśli $f$ jest wielomianem, wykładniczą, sinusem lub cosinusem (albo iloczynem takich), to $y_s$ ma **taki sam kształt**.

| Prawa strona $f(x)$ | Przewidywanie $y_s$ |
| wielomian stopnia $m$ | $Ax^m+\dots+B$ (wszystkie potęgi) |
| $e^{ax}$ | $Ae^{ax}$ |
| $\sin bx$ lub $\cos bx$ | $A\cos bx+B\sin bx$ (zawsze oba) |
| $(\text{wielomian})\cdot e^{ax}$ | $(\text{wielomian})\cdot e^{ax}$ |

:: uwaga | Rezonans
Jeśli przewidywanie (lub jego składnik) już siedzi w $y_0$, po wstawieniu dostaniesz zero. Pomnóż je wtedy przez $x$, a przy pierwiastku podwójnym przez $x^2$.
::

:: prz | Zwykłe i z rezonansem
$y''-3y'+2y=e^{3x}$. $r=1,2$, więc $y_0=C_1e^x+C_2e^{2x}$. Przewidujemy $Ae^{3x}$: $9A-9A+2A=1$, $A=\frac12$. $y=y_0+\frac12e^{3x}$.

$y''-3y'+2y=e^{x}$. Teraz $e^x$ jest w $y_0$. Przewidujemy $Axe^x$: $y_s'=Ae^x(x+1)$, $y_s''=Ae^x(x+2)$. Po wstawieniu $A(x+2-3x-3+2x)=-A=1$, więc $y_s=-xe^x$.
::

Rezonans to nie tylko kłopot rachunkowy. $y''+\omega^2y=\cos\omega x$ ma rozwiązanie szczególne $\frac{x}{2\omega}\sin\omega x$, którego amplituda ==rośnie bez końca==. Dlatego konstrukcji nie projektuje się tak, by jej częstość drgań własnych pokrywała się z częstością wymuszenia.

## Warunki początkowe

Rząd $n$ to $n$ stałych, więc potrzeba $n$ warunków: $y(x_0)$, $y'(x_0)$ i tak dalej. Podstawiasz je na samym końcu, do **pełnego** rozwiązania $y_0+y_s$, a nie do samego $y_0$.
`,
q: String.raw`
# $y''+9y=0$ ma rozwiązanie ogólne
- $C_1e^{3x}+C_2e^{-3x}$
+ $C_1\cos3x+C_2\sin3x$
- $(C_1+C_2x)e^{3x}$
> $r^2=-9$, $r=\pm3i$, więc $\alpha=0$, $\beta=3$.
# Dla $y''-y=x^2$ przewidujemy
- $Ax^2$
+ $Ax^2+Bx+C$
- $Ax^2e^x$
> Pełny wielomian, ze wszystkimi niższymi potęgami.
# Dla $y''-4y=e^{2x}$ przewidujemy
- $Ae^{2x}$
+ $Axe^{2x}$
- $Ax^2e^{2x}$
> $r=\pm2$, więc $e^{2x}$ jest w $y_0$ raz. Mnożymy przez $x$.
`,
z: String.raw`
# 1 |
Rozwiąż $y''-y'-6y=0$.
? $r^2-r-6=0$.
= $y=C_1e^{3x}+C_2e^{-2x}$
> $(r-3)(r+2)=0$.
# 1 |
Rozwiąż $y''-6y'+9y=0$.
? Pełny kwadrat.
= $y=(C_1+C_2x)e^{3x}$
> $(r-3)^2=0$, pierwiastek podwójny.
# 1 |
Rozwiąż $y''-4y'+13y=0$.
? $\Delta=16-52=-36$.
= $y=e^{2x}(C_1\cos3x+C_2\sin3x)$
> $r=\frac{4\pm6i}2=2\pm3i$.
# 2 | f:2e^x-e^(2x)
Rozwiąż $y''-3y'+2y=0$, $y(0)=1$, $y'(0)=0$.
? $y=C_1e^x+C_2e^{2x}$, dwa równania na stałe.
= $y=2e^x-e^{2x}$
> $C_1+C_2=1$, $C_1+2C_2=0$.
> $C_2=-1$, $C_1=2$.
# 2 | f:3*cos(2x)+sin(2x)
Rozwiąż $y''+4y=0$, $y(0)=3$, $y'(0)=2$.
? $r=\pm2i$.
= $y=3\cos2x+\sin2x$
> $y=C_1\cos2x+C_2\sin2x$, $C_1=3$.
> $y'(0)=2C_2=2$.
# 2 |
Rozwiąż $y''+y'-2y=4x$.
? Przewidujesz $Ax+B$.
= $y=C_1e^x+C_2e^{-2x}-2x-1$
> $r=1,-2$.
> $A-2Ax-2B=4x$: $A=-2$, $A-2B=0$, więc $B=-1$.
# 2 |
Rozwiąż $y''+y=e^{2x}$.
? $Ae^{2x}$.
= $y=C_1\cos x+C_2\sin x+\frac15e^{2x}$
> $4A+A=1$, $A=\frac15$.
# 2 |
Rozwiąż $y'''-3y''+2y'=0$.
? Wyłącz $r$ przed nawias.
= $y=C_1+C_2e^x+C_3e^{2x}$
> $r(r-1)(r-2)=0$.
> Pierwiastek $0$ daje $e^{0}=1$, czyli samą stałą.
# 3 |
Rozwiąż $y''-2y'+y=e^x$.
? $r=1$ podwójny, więc mnożysz przez $x^2$.
= $y=\left(C_1+C_2x+\dfrac{x^2}2\right)e^x$
> $y_s=Ax^2e^x$, $y_s'=A(x^2+2x)e^x$, $y_s''=A(x^2+4x+2)e^x$.
> Po wstawieniu: $A(x^2+4x+2-2x^2-4x+x^2)=2A=1$.
# 3 | f:x*sin(x)/2
Rozwiąż $y''+y=\cos x$, $y(0)=0$, $y'(0)=0$.
? Rezonans: $x(A\cos x+B\sin x)$.
= $y=\dfrac{x\sin x}2$
> $y_s''+y_s=-2A\sin x+2B\cos x$, więc $A=0$, $B=\frac12$.
> $y=C_1\cos x+C_2\sin x+\frac x2\sin x$. Z warunków $C_1=0$, $C_2=0$.
> Amplituda $\frac x2$ rośnie liniowo. Tak wygląda rezonans.
# 3 |
Rozwiąż $y''+2y'+5y=10\cos x$.
? Przewidujesz $A\cos x+B\sin x$, nawet jeśli po prawej jest sam cosinus.
= $y=e^{-x}(C_1\cos2x+C_2\sin2x)+2\cos x+\sin x$
> Wstawiamy i porównujemy: przy $\cos x$: $4A+2B=10$, przy $\sin x$: $4B-2A=0$.
> $A=2B$, więc $10B=10$: $B=1$, $A=2$.
> Pierwszy składnik z czasem gaśnie, zostaje drganie wymuszone.
# 3 |
Rozwiąż $y^{(4)}-y=0$.
? $r^4-1=(r^2-1)(r^2+1)$.
= $y=C_1e^x+C_2e^{-x}+C_3\cos x+C_4\sin x$
> $r=\pm1$ oraz $r=\pm i$. Podobne równanie opisuje drgania belki.
# 4 |
Udowodnij, że dla pierwiastka podwójnego $r$ równania $r^2+pr+q=0$ funkcja $y=xe^{rx}$ spełnia $y''+py'+qy=0$.
? Wstaw i zbierz osobno składniki z $x$ i bez $x$. Dla pierwiastka podwójnego $r=-\frac p2$.
= Tożsamość prawdziwa
> $y'=(1+rx)e^{rx}$, $y''=(2r+r^2x)e^{rx}$.
> $y''+py'+qy=e^{rx}\bigl[x(r^2+pr+q)+(2r+p)\bigr]$.
> Pierwszy nawias znika, bo $r$ jest pierwiastkiem, a drugi, bo $r=-\frac p2$. Przy pierwiastku pojedynczym drugi by nie zniknął.
`
});
