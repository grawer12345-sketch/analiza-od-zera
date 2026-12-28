// Moduł 0: od zera. Format: teoria w prostym znacznikowaniu, zadania od znaku #, podpowiedź ?, wynik =, kroki >.
KURS.add('rachunki', {
cel: 'Ułamki, potęgi, pierwiastki i wzory skróconego mnożenia. Większość błędów na kolokwium z analizy to błędy właśnie stąd, a nie z pochodnych.',
t: String.raw`
## Ułamki: jedna zasada na wszystko

Ułamek to dzielenie. Wartość się nie zmienia, gdy licznik i mianownik pomnożysz przez to samo (różne od zera). Z tego jednego faktu wynika całe dodawanie, skracanie i rozszerzanie.

$$\frac ab+\frac cd=\frac{ad+cb}{bd},\qquad \frac ab\cdot\frac cd=\frac{ac}{bd},\qquad \frac ab:\frac cd=\frac ab\cdot\frac dc$$

Dodawanie wymaga wspólnego mianownika, mnożenie nie. Dzielenie to mnożenie przez odwrotność.

:: prz | Ułamek piętrowy
Uprośćmy $\dfrac{\frac1x-\frac12}{x-2}$. Takie coś pojawi się przy granicach i pochodnych.

1. Wspólny mianownik w liczniku: $\frac1x-\frac12=\frac{2-x}{2x}$.
2. Dzielenie przez $x-2$ to mnożenie przez $\frac1{x-2}$: $\frac{2-x}{2x}\cdot\frac{1}{x-2}$.
3. Zauważ, że $2-x=-(x-2)$. Skracamy i zostaje $-\dfrac1{2x}$.
::

:: uwaga | Skracać wolno tylko czynniki
$\dfrac{x+3}{3}$ to **nie** jest $x$. Skracasz to, przez co *cały* licznik i *cały* mianownik są pomnożone. Składników sumy skracać nie wolno. Poprawnie: $\frac{x+3}3=\frac x3+1$.
::

## Potęgi i pierwiastki to jedno i to samo

Pierwiastek jest potęgą o wykładniku ułamkowym, a potęga ujemna to odwrotność:

$$\sqrt[n]{x^m}=x^{\frac mn},\qquad x^{-n}=\frac1{x^n},\qquad x^0=1\ (x\neq0)$$

| Działanie | Wzór | Przykład |
| Mnożenie | $x^a\cdot x^b=x^{a+b}$ | $x^2\sqrt x=x^{5/2}$ |
| Dzielenie | $\dfrac{x^a}{x^b}=x^{a-b}$ | $\dfrac{x}{\sqrt x}=x^{1/2}$ |
| Potęga potęgi | $(x^a)^b=x^{ab}$ | $(2^n)^2=4^n$ |
| Potęga iloczynu | $(xy)^a=x^ay^a$ | $(3x)^2=9x^2$ |

Zamiana pierwiastków na potęgi to ==pierwszy ruch przy każdej pochodnej i całce==. Na przykład $\dfrac{1}{\sqrt[3]{x^2}}=x^{-2/3}$.

:: uwaga | Pierwiastek z kwadratu
$\sqrt{x^2}=|x|$, a nie $x$. Dla $x=-5$ mamy $\sqrt{25}=5$. Ta pułapka wraca przy granicach w $-\infty$.
::

## Wzory skróconego mnożenia

$$(a\pm b)^2=a^2\pm2ab+b^2,\qquad a^2-b^2=(a-b)(a+b)$$

$$a^3-b^3=(a-b)(a^2+ab+b^2),\qquad a^3+b^3=(a+b)(a^2-ab+b^2)$$

Różnica kwadratów to najważniejszy z nich. Pozwala pozbyć się pierwiastków przez **mnożenie przez sprzężenie**:

$$\sqrt a-\sqrt b=\frac{(\sqrt a-\sqrt b)(\sqrt a+\sqrt b)}{\sqrt a+\sqrt b}=\frac{a-b}{\sqrt a+\sqrt b}$$

:: prz | Sprzężenie w akcji
$\sqrt{x+9}-3=\dfrac{(x+9)-9}{\sqrt{x+9}+3}=\dfrac{x}{\sqrt{x+9}+3}$.

Po co to komu? Przy $x$ bliskim zera lewa strona to „prawie zero minus prawie zero”, a prawa pokazuje od razu, że całość zachowuje się jak $\frac x6$.
::

## Uzupełnianie do kwadratu

Chcemy zapisać $x^2+bx+c$ jako kwadrat plus reszta. Bierzemy **połowę** współczynnika przy $x$:

$$x^2+bx+c=\Bigl(x+\frac b2\Bigr)^2+c-\frac{b^2}4$$

Na przykład $x^2+6x+13=(x+3)^2+4$. Ten ruch będzie potrzebny przy całkach funkcji wymiernych.
`,
q: String.raw`
# Ile to jest $\left(\frac{1}{x}+\frac1y\right)^{-1}$?
+ $\dfrac{xy}{x+y}$
- $x+y$
- $\dfrac{1}{x+y}$
> Najpierw suma: $\frac{x+y}{xy}$, dopiero potem odwrotność.
# Zapisz $\dfrac{1}{\sqrt[3]{x}}$ jako potęgę.
- $x^{3}$
- $x^{1/3}$
+ $x^{-1/3}$
> Pierwiastek trzeciego stopnia daje $\frac13$, a mianownik daje minus.
# Dla $x<0$ wyrażenie $\sqrt{x^2}$ jest równe
- $x$
+ $-x$
- nie istnieje
> $\sqrt{x^2}=|x|$, a dla ujemnych $|x|=-x$, czyli liczba dodatnia.
`,
z: String.raw`
# 1 | n:-1/12
Oblicz $\dfrac23-\dfrac34$.
? Wspólny mianownik to 12.
= $-\dfrac1{12}$
> $\frac23=\frac8{12}$, a $\frac34=\frac9{12}$.
> $\frac{8-9}{12}=-\frac1{12}$.
# 1 | n:6
Oblicz $\dfrac{\frac12+\frac13}{\frac14-\frac19}$.
? Policz osobno górę i dół, potem podziel.
= $6$
> Góra: $\frac12+\frac13=\frac56$.
> Dół: $\frac14-\frac19=\frac{9-4}{36}=\frac5{36}$.
> $\frac56:\frac5{36}=\frac56\cdot\frac{36}5=6$.
# 1 | f:x^(7/6)
Zapisz jako jedną potęgę: $\dfrac{x^2}{\sqrt x\cdot\sqrt[3]{x}}$ dla $x>0$.
? Zamień pierwiastki na potęgi i odejmij wykładniki.
= $x^{7/6}$
> $\sqrt x=x^{1/2}$, $\sqrt[3]x=x^{1/3}$, więc mianownik to $x^{1/2+1/3}=x^{5/6}$.
> $x^{2-5/6}=x^{7/6}$.
# 1 | n:1/4
Oblicz $8^{-2/3}$.
? Najpierw pierwiastek trzeciego stopnia, potem kwadrat, na końcu odwrotność.
= $\dfrac14$
> $8^{1/3}=2$, więc $8^{2/3}=4$.
> Minus w wykładniku oznacza odwrotność: $\frac14$.
# 2 | f:(x+3)/(x-2)
Uprość $\dfrac{x^2+6x+9}{x^2+x-6}$.
? Na górze pełny kwadrat, na dole poszukaj dwóch liczb o iloczynie $-6$ i sumie $1$.
= $\dfrac{x+3}{x-2}$ dla $x\ne-3,\ x\neq2$
> Licznik: $(x+3)^2$. Mianownik: $(x+3)(x-2)$, bo $3\cdot(-2)=-6$ i $3+(-2)=1$.
> Skracamy wspólny czynnik $x+3$.
# 2 | f:1/(sqrt(x+4)+2)
Usuń pierwiastek z licznika: $\dfrac{\sqrt{x+4}-2}{x}$.
? Pomnóż licznik i mianownik przez $\sqrt{x+4}+2$.
= $\dfrac{1}{\sqrt{x+4}+2}$
> Po pomnożeniu licznik to $(x+4)-4=x$.
> Zostaje $\dfrac{x}{x(\sqrt{x+4}+2)}$ i $x$ się skraca.
# 2 | f:-1/(x*(x+1))
Wykonaj odejmowanie i uprość: $\dfrac1{x+1}-\dfrac1x$.
? Wspólny mianownik to $x(x+1)$.
= $-\dfrac{1}{x(x+1)}$
> $\dfrac{x-(x+1)}{x(x+1)}=\dfrac{-1}{x(x+1)}$.
> Nawias przy odejmowaniu jest obowiązkowy: bez niego zgubisz minus przy jedynce.
# 2 |
Zapisz $x^2-5x+7$ w postaci $(x-p)^2+q$ i podaj najmniejszą wartość tego wyrażenia.
? Połowa z $-5$ to $-\frac52$.
= $\left(x-\frac52\right)^2+\frac34$, najmniejsza wartość $\frac34$
> $\left(x-\frac52\right)^2=x^2-5x+\frac{25}4$.
> Do $7$ brakuje: $7-\frac{25}4=\frac34$.
> Kwadrat jest nieujemny, więc najmniej wychodzi $\frac34$, dla $x=\frac52$.
# 3 | f:1/((x+1)^(2/3)+(x+1)^(1/3)+1)
Usuń pierwiastek z licznika: $\dfrac{\sqrt[3]{x+1}-1}{x}$.
? Użyj wzoru na różnicę sześcianów z $a=\sqrt[3]{x+1}$, $b=1$.
= $\dfrac{1}{\sqrt[3]{(x+1)^2}+\sqrt[3]{x+1}+1}$
> $a^3-b^3=(a-b)(a^2+ab+b^2)$, więc mnożymy górę i dół przez $a^2+a+1$.
> Licznik: $a^3-1=(x+1)-1=x$ i skraca się z $x$ w mianowniku.
# 3 | f:2*x*(x^2+1)^2*(4x^2+1)
Wyłącz przed nawias jak najwięcej: $2x(x^2+1)^3+6x^3(x^2+1)^2$.
? Wspólne czynniki to $2x$ i $(x^2+1)^2$.
= $2x(x^2+1)^2(4x^2+1)$
> $2x(x^2+1)^2\bigl[(x^2+1)+3x^2\bigr]$.
> W nawiasie zostaje $4x^2+1$. Tak wyglądają pochodne przed uporządkowaniem, więc ta umiejętność wróci.
# 4 |
Udowodnij, że dla $a,b\ge0$ zachodzi $\dfrac{a+b}2\ge\sqrt{ab}$. Kiedy jest równość?
? Kwadrat dowolnej liczby jest nieujemny. Weź $(\sqrt a-\sqrt b)^2$.
= Równość dokładnie wtedy, gdy $a=b$
> $(\sqrt a-\sqrt b)^2\ge0$, czyli $a-2\sqrt{ab}+b\ge0$.
> Przenosimy: $a+b\ge2\sqrt{ab}$ i dzielimy przez 2.
> Równość zachodzi tylko wtedy, gdy $\sqrt a=\sqrt b$, czyli $a=b$. To nierówność między średnią arytmetyczną a geometryczną.
`
});

KURS.add('rownania', {
cel: 'Równania i nierówności bez zgadywania. Będziesz ich używać do dziedzin, ekstremów i badania znaku pochodnej.',
t: String.raw`
## Równanie kwadratowe

Dla $ax^2+bx+c=0$ liczymy $\Delta=b^2-4ac$. Gdy $\Delta>0$, są dwa pierwiastki, gdy $\Delta=0$ jeden podwójny, a gdy $\Delta<0$ nie ma rzeczywistych.

$$x_{1,2}=\frac{-b\mp\sqrt\Delta}{2a},\qquad ax^2+bx+c=a(x-x_1)(x-x_2)$$

:: def | Wzory Viète’a
$x_1+x_2=-\dfrac ba$ oraz $x_1x_2=\dfrac ca$. Dzięki nim $x^2-7x+12=0$ rozwiązujesz w pamięci: suma 7, iloczyn 12, więc 3 i 4.
::

## Nierówności: metoda znaków

Nierówność wielomianową lub wymierną rozwiązuj zawsze tak samo:

1. Przenieś wszystko na jedną stronę, żeby po drugiej było zero.
2. Rozłóż na czynniki.
3. Zaznacz miejsca zerowe licznika i mianownika na osi.
4. W każdym przedziale sprawdź znak, podstawiając jedną liczbę.

:: prz | Nierówność wymierna
Rozwiąż $\dfrac{x+1}{x-2}\ge2$.

Przenosimy dwójkę i sprowadzamy do wspólnego mianownika:
$$\frac{x+1-2(x-2)}{x-2}\ge0\iff\frac{5-x}{x-2}\ge0.$$

Ważne punkty to $2$ i $5$. Dla $x=0$: $\frac{5}{-2}<0$. Dla $x=3$: $\frac{2}{1}>0$. Dla $x=6$: $\frac{-1}{4}<0$. Zostaje przedział $(2,5]$. Dwójka odpada, bo zeruje mianownik.
::

:: uwaga | Nie mnóż przez mianownik
Mnożenie nierówności przez $x-2$ jest błędem, bo nie wiesz, czy to liczba dodatnia. Przy ujemnej znak nierówności się odwraca. Dlatego przenosimy na jedną stronę.
::

## Wartość bezwzględna to odległość

$|x-a|$ to odległość liczby $x$ od $a$ na osi. Dlatego dla $r>0$:

$$|x-a|<r\iff a-r<x<a+r,\qquad |x-a|>r\iff x<a-r\ \text{ lub }\ x>a+r$$

Zapis $|a_n-g|<\varepsilon$ z definicji granicy czytaj po ludzku: „$a_n$ leży bliżej niż $\varepsilon$ od $g$”.

## Wielomiany wyższych stopni

Jeżeli wielomian o współczynnikach całkowitych ma pierwiastek całkowity, to jest on ==dzielnikiem wyrazu wolnego==. Sprawdzasz dzielniki, a po znalezieniu pierwiastka $r$ dzielisz przez $(x-r)$.

:: prz | Schemat Hornera
$x^3-4x^2+x+6=0$. Kandydaci: $\pm1,\pm2,\pm3,\pm6$. Dla $x=-1$: $-1-4-1+6=0$. Mamy trafienie.

Dzielimy przez $x+1$. Przepisujemy pierwszy współczynnik, potem mnożymy przez $-1$ i dodajemy:

| $1$ | $-4$ | $1$ | $6$ |
| $1$ | $-5$ | $6$ | $0$ |

Zostaje $x^2-5x+6=(x-2)(x-3)$. Pierwiastki: $-1,2,3$.
::
`,
q: String.raw`
# Rozwiązaniem $|x-3|<2$ jest
- $(-2,2)$
+ $(1,5)$
- $(-\infty,1)\cup(5,\infty)$
> Liczby odległe od 3 o mniej niż 2.
# $x^2>9$ oznacza, że
- $x>3$
- $x>\pm3$
+ $x<-3$ lub $x>3$
> $\sqrt{x^2}=|x|$, więc $|x|>3$.
# Ile rozwiązań rzeczywistych ma $x^2+x+1=0$?
+ zero
- jedno
- dwa
> $\Delta=1-4=-3<0$. Ten trójmian jest zawsze dodatni.
`,
z: String.raw`
# 1 | z:-2;5
Rozwiąż $x^2-3x-10=0$.
? Suma pierwiastków 3, iloczyn $-10$.
= $x=-2$ lub $x=5$
> $\Delta=9+40=49$, $\sqrt\Delta=7$.
> $x=\frac{3\mp7}2$, czyli $-2$ i $5$.
# 1 | z:-1/2;3
Rozwiąż $2x^2-5x-3=0$.
? $\Delta=25+24$.
= $x=-\frac12$ lub $x=3$
> $\Delta=49$.
> $x=\frac{5\mp7}4$, czyli $-\frac12$ i $3$.
# 1 |
Rozwiąż nierówność $x^2-4x+3\le0$.
? Znajdź pierwiastki i pomyśl o paraboli z ramionami w górę.
= $x\in[1,3]$
> $(x-1)(x-3)\le0$.
> Ramiona w górę, więc parabola jest pod osią między pierwiastkami. Końce wchodzą, bo jest $\le$.
# 1 | z:-1;4
Rozwiąż $|2x-3|=5$.
? Wyrażenie w środku jest równe 5 lub $-5$.
= $x=-1$ lub $x=4$
> $2x-3=5$ daje $x=4$.
> $2x-3=-5$ daje $x=-1$.
# 2 | z:-2;1;3
Rozwiąż $x^3-2x^2-5x+6=0$.
? Sprawdź $x=1$.
= $x\in\{-2,1,3\}$
> Dla $x=1$: $1-2-5+6=0$.
> Horner: $1,\,-1,\,-6,\,0$, więc zostaje $x^2-x-6=(x-3)(x+2)$.
# 2 |
Rozwiąż $\dfrac{x-1}{x+3}<0$.
? Zaznacz na osi 1 i $-3$.
= $x\in(-3,1)$
> Znaki: dla $x<-3$ plus, między minus, dla $x>1$ plus.
> Interesuje nas minus.
# 2 |
Wyznacz dziedzinę $f(x)=\sqrt{\dfrac{4-x}{x+1}}$.
? Pod pierwiastkiem musi być liczba $\ge0$, a mianownik różny od zera.
= $D=(-1,4]$
> Rozwiązujemy $\frac{4-x}{x+1}\ge0$. Ważne punkty: $-1$ i $4$.
> Dla $x=0$ wychodzi $4>0$, po bokach minus.
> $-1$ odpada (mianownik), $4$ zostaje.
# 2 | z:-2;-1;1;2
Rozwiąż $x^4-5x^2+4=0$.
? Podstaw $t=x^2$, $t\ge0$.
= $x\in\{-2,-1,1,2\}$
> $t^2-5t+4=0$ daje $t=1$ lub $t=4$.
> $x^2=1$ lub $x^2=4$.
# 3 |
Rozwiąż $\dfrac{2}{x}\le x-1$.
? Przenieś na jedną stronę, wspólny mianownik, metoda znaków.
= $x\in[-1,0)\cup[2,\infty)$
> $\frac{2-x(x-1)}x\le0$, czyli $\frac{-x^2+x+2}x\le0$. Mnożymy przez $-1$: $\frac{(x-2)(x+1)}{x}\ge0$.
> Punkty: $-1,0,2$. Znaki kolejno: minus, plus, minus, plus.
> Bierzemy plusy z końcami, bez zera.
# 3 |
Rozwiąż $|x-1|+|x+2|\le5$.
? Rozbij na trzy przedziały: do $-2$, od $-2$ do $1$, od $1$.
= $x\in[-3,2]$
> Dla $x<-2$: $-(x-1)-(x+2)\le5$, czyli $x\ge-3$.
> Dla $-2\le x\le1$: suma równa $3\le5$, zawsze prawda.
> Dla $x>1$: $2x+1\le5$, czyli $x\le2$. Sklejamy części.
# 4 |
Dla jakich $m$ równanie $x^2-2mx+m+2=0$ ma dwa różne pierwiastki dodatnie?
? Trzy warunki: $\Delta>0$, suma dodatnia, iloczyn dodatni.
= $m>2$
> $\Delta=4m^2-4(m+2)>0$, czyli $m^2-m-2>0$, więc $m<-1$ lub $m>2$.
> Suma $2m>0$ daje $m>0$. Iloczyn $m+2>0$ daje $m>-2$.
> Część wspólna: $m>2$.
`
});

KURS.add('funkcje', {
cel: 'Czym jest funkcja, jak czytać i przesuwać wykresy, co robi logarytm i kiedy istnieje funkcja odwrotna.',
t: String.raw`
## Funkcja to maszynka

Wkładasz $x$, wychodzi dokładnie jedna wartość $f(x)$. **Dziedzina** to zbiór liczb, które wolno włożyć. Przy szukaniu dziedziny pilnuj trzech rzeczy:

- mianownik $\neq0$,
- pod pierwiastkiem parzystego stopnia liczba $\ge0$,
- pod logarytmem liczba $>0$.

## Przesuwanie i rozciąganie wykresów

Mając wykres $f(x)$, od ręki rysujesz $a\,f(x-p)+q$. Pobaw się suwakami, zanim przeczytasz dalej.

%% przeksztalcenia

:: int | Dlaczego $f(x-3)$ idzie w prawo, a nie w lewo?
Bo żeby dostać tę samą wartość co kiedyś w zerze, musisz teraz włożyć $x=3$. Wszystko dzieje się o 3 później, czyli dalej w prawo.
::

## Funkcja wykładnicza i logarytm

Logarytm odpowiada na pytanie: ==do jakiej potęgi podnieść podstawę, żeby dostać daną liczbę==.

$$\log_ab=c\iff a^c=b\qquad(a>0,\ a\neq1,\ b>0)$$

W analizie króluje jedna podstawa: $e\approx2{,}718$. Logarytm o tej podstawie to **logarytm naturalny** $\ln x$. Skąd się bierze $e$, zobaczysz w lekcji 7.

%% wykladnicza

$$\ln(xy)=\ln x+\ln y,\qquad \ln\frac xy=\ln x-\ln y,\qquad \ln x^k=k\ln x$$

$$e^{\ln x}=x,\qquad \ln e^x=x,\qquad \log_ab=\frac{\ln b}{\ln a},\qquad a^x=e^{x\ln a}$$

Ostatni wzór jest złoty. Zamienia każdą potęgę na potęgę $e$, a z nią pochodne i granice liczą się najłatwiej.

:: uwaga | Czego logarytm nie umie
$\ln(x+y)$ **nie** równa się $\ln x+\ln y$. Suma w środku logarytmu nie rozkłada się na nic.
::

## Składanie funkcji

$(f\circ g)(x)=f(g(x))$: najpierw działa $g$ (środek), potem $f$ (zewnętrze). Dla $\sqrt{\ln x}$ środkiem jest $\ln x$, a zewnętrzem pierwiastek. Umiejętność wskazania środka to połowa sukcesu przy pochodnej funkcji złożonej i całkowaniu przez podstawienie.

## Funkcja odwrotna

Jeżeli różne $x$ dają różne wartości (funkcja jest **różnowartościowa**), to maszynkę da się puścić wstecz. Przepis: zapisz $y=f(x)$, wylicz $x$, zamień litery. Wykres $f^{-1}$ to odbicie wykresu $f$ względem prostej $y=x$.

:: prz | Odwracanie
$f(x)=e^{2x}-3$. Piszemy $y+3=e^{2x}$, logarytmujemy: $\ln(y+3)=2x$. Stąd $f^{-1}(x)=\frac12\ln(x+3)$, z dziedziną $x>-3$.
::

:: def | Parzysta i nieparzysta
$f$ jest **parzysta**, gdy $f(-x)=f(x)$ (symetria względem osi $OY$, np. $x^2,\cos x$). Jest **nieparzysta**, gdy $f(-x)=-f(x)$ (symetria względem punktu $(0,0)$, np. $x^3,\sin x$).
::
`,
q: String.raw`
# Wykres $f(x+2)$ to wykres $f$ przesunięty o 2
- w prawo
+ w lewo
- w górę
> Tę samą wartość dostajesz dla $x$ mniejszego o 2.
# $\log_2 32$ to
- 16
+ 5
- 6
> $2^5=32$.
# Która równość jest prawdziwa dla $x>0$?
- $\ln(x+1)=\ln x+\ln1$
+ $\ln(x^3)=3\ln x$
- $(\ln x)^3=3\ln x$
> Wykładnik wychodzi przed logarytm tylko wtedy, gdy stoi przy argumencie.
`,
z: String.raw`
# 1 | n:-3
Oblicz $\log_{2}\frac18$.
? Do jakiej potęgi podnieść 2, żeby dostać $\frac18$?
= $-3$
> $\frac18=2^{-3}$.
# 1 | n:12
Oblicz $e^{\ln3+2\ln2}$.
? $2\ln2=\ln4$, a suma logarytmów to logarytm iloczynu.
= $12$
> $\ln3+\ln4=\ln12$.
> $e^{\ln12}=12$.
# 1 | n:2
Rozwiąż $3^{2x-1}=27$.
? Zapisz 27 jako potęgę trójki.
= $x=2$
> $27=3^3$, więc $2x-1=3$.
# 1 |
Wyznacz dziedzinę $f(x)=\ln(x^2-4)$.
? Argument logarytmu musi być dodatni.
= $D=(-\infty,-2)\cup(2,\infty)$
> $x^2>4$, czyli $|x|>2$.
# 2 | n:4
Rozwiąż $\log_2x+\log_2(x-2)=3$.
? Złącz logarytmy, ale zapamiętaj dziedzinę $x>2$.
= $x=4$
> $\log_2\bigl(x(x-2)\bigr)=3$, czyli $x^2-2x=8$.
> $x^2-2x-8=0$ daje $x=4$ lub $x=-2$.
> $-2$ nie należy do dziedziny, zostaje $4$.
# 2 | z:0;ln(2)
Rozwiąż $e^{2x}-3e^x+2=0$.
? Podstaw $t=e^x>0$.
= $x=0$ lub $x=\ln2$
> $t^2-3t+2=0$ daje $t=1$ lub $t=2$.
> $e^x=1$ daje $x=0$, $e^x=2$ daje $x=\ln2$.
# 2 | f:(3x+1)/(x-2)
Wyznacz funkcję odwrotną do $f(x)=\dfrac{2x+1}{x-3}$.
? Zapisz $y(x-3)=2x+1$ i zbierz wyrazy z $x$.
= $f^{-1}(x)=\dfrac{3x+1}{x-2}$
> $yx-3y=2x+1$, więc $x(y-2)=3y+1$.
> $x=\frac{3y+1}{y-2}$. Zamieniamy litery.
# 2 |
Czy funkcja $f(x)=\dfrac{x^3}{x^2+1}\cdot\cos x$ jest parzysta, nieparzysta, czy żadna z nich?
? Policz $f(-x)$.
= Nieparzysta
> $f(-x)=\frac{-x^3}{x^2+1}\cos(-x)$.
> Cosinus jest parzysty, więc $f(-x)=-f(x)$.
# 2 |
Zapisz $h(x)=\sin^3(x^2+1)$ jako złożenie trzech funkcji.
? Zapytaj, co liczysz najpierw, mając konkretny $x$.
= $x\mapsto x^2+1\mapsto\sin(\cdot)\mapsto(\cdot)^3$
> Najpierw $u=x^2+1$.
> Potem $v=\sin u$, na końcu $v^3$. Zapis $\sin^3u$ to $(\sin u)^3$.
# 3 |
Wyznacz dziedzinę $f(x)=\sqrt{1-\ln x}+\dfrac1{x-1}$.
? Trzy warunki naraz: logarytm, pierwiastek, mianownik.
= $D=(0,1)\cup(1,e]$
> Logarytm: $x>0$. Mianownik: $x\ne1$.
> Pierwiastek: $1-\ln x\ge0$, czyli $\ln x\le1$, czyli $x\le e$.
# 3 | f:ln(x+sqrt(x^2+1))
Znajdź funkcję odwrotną do $f(x)=\dfrac{e^x-e^{-x}}2$.
? Pomnóż $2y=e^x-e^{-x}$ przez $e^x$ i podstaw $t=e^x$.
= $f^{-1}(x)=\ln\left(x+\sqrt{x^2+1}\right)$
> $t^2-2yt-1=0$, więc $t=y\pm\sqrt{y^2+1}$.
> $t>0$, a $\sqrt{y^2+1}>|y|$, więc bierzemy plus.
> $x=\ln t$. To funkcja area sinus hiperboliczny, pojawi się w całkach.
# 4 |
Udowodnij, że każdą funkcję $f:\mathbb R\to\mathbb R$ da się zapisać jako sumę funkcji parzystej i nieparzystej.
? Spróbuj zbudować je z $f(x)$ i $f(-x)$.
= $f(x)=\frac{f(x)+f(-x)}2+\frac{f(x)-f(-x)}2$
> Niech $p(x)=\frac{f(x)+f(-x)}2$. Wtedy $p(-x)=p(x)$, więc jest parzysta.
> Niech $n(x)=\frac{f(x)-f(-x)}2$. Wtedy $n(-x)=-n(x)$, więc jest nieparzysta.
> Suma $p+n=f$. Dla $f=e^x$ dostajesz cosinus i sinus hiperboliczny.
`
});

KURS.add('trygonometria', {
cel: 'Radiany, koło jednostkowe, najważniejsze tożsamości oraz arcsin i arctg, które wyskakują w co drugiej całce.',
t: String.raw`
## Radiany

W analizie kąty mierzymy zawsze w radianach. Radian to długość łuku na okręgu o promieniu 1. Pełny obrót to $2\pi$, więc $180^\circ=\pi$. Wzór $(\sin x)'=\cos x$ jest prawdziwy ==tylko w radianach==.

## Sinus i cosinus to współrzędne

Zapomnij na chwilę o trójkątach. Idź po okręgu o promieniu 1 o kąt $x$. Miejsce, w którym stoisz, ma współrzędne $(\cos x,\sin x)$.

%% kolo

Z tego obrazka odczytujesz od razu jedynkę trygonometryczną (Pitagoras) i to, że wartości nie wychodzą poza $[-1,1]$:

$$\sin^2x+\cos^2x=1$$

| $x$ | $0$ | $\frac\pi6$ | $\frac\pi4$ | $\frac\pi3$ | $\frac\pi2$ |
| $\sin x$ | $0$ | $\frac12$ | $\frac{\sqrt2}2$ | $\frac{\sqrt3}2$ | $1$ |
| $\cos x$ | $1$ | $\frac{\sqrt3}2$ | $\frac{\sqrt2}2$ | $\frac12$ | $0$ |
| $\operatorname{tg}x$ | $0$ | $\frac{\sqrt3}3$ | $1$ | $\sqrt3$ | brak |

## Tożsamości, które naprawdę się przydają

$$\sin2x=2\sin x\cos x,\qquad \cos2x=\cos^2x-\sin^2x=1-2\sin^2x=2\cos^2x-1$$

Z ostatniej wyprowadzasz wzory na obniżanie potęgi, bez których nie policzysz $\int\sin^2x\,dx$:

$$\sin^2x=\frac{1-\cos2x}2,\qquad \cos^2x=\frac{1+\cos2x}2$$

$$\sin(a\pm b)=\sin a\cos b\pm\cos a\sin b,\qquad \cos(a\pm b)=\cos a\cos b\mp\sin a\sin b$$

:: prz | Równanie trygonometryczne
Rozwiąż $\sin x=\frac12$. Na okręgu wysokość $\frac12$ mają dwa punkty: $\frac\pi6$ i $\pi-\frac\pi6=\frac{5\pi}6$. Każdy powtarza się co pełny obrót:
$$x=\frac\pi6+2k\pi\quad\text{lub}\quad x=\frac{5\pi}6+2k\pi,\qquad k\in\mathbb Z.$$
::

## Funkcje cyklometryczne: jaki to kąt?

Skoro $\sin\frac\pi6=\frac12$, to $\arcsin\frac12=\frac\pi6$. Sinus powtarza wartości, więc trzeba się umówić, który kąt podajemy.

| Funkcja | Dziedzina | Wartości |
| $\arcsin x$ | $[-1,1]$ | $\left[-\frac\pi2,\frac\pi2\right]$ |
| $\arccos x$ | $[-1,1]$ | $[0,\pi]$ |
| $\operatorname{arctg}x$ | $\mathbb R$ | $\left(-\frac\pi2,\frac\pi2\right)$ |

:: uwaga | arcsin to nie $\frac1{\sin}$
Na kalkulatorze zapis $\sin^{-1}$ oznacza funkcję odwrotną, czyli arcsin. Odwrotność $\frac1{\sin x}$ to zupełnie inna rzecz.
::

Zapamiętaj zachowanie arkusa tangensa na końcach: $\operatorname{arctg}x\to\frac\pi2$ przy $x\to\infty$ i $\to-\frac\pi2$ przy $x\to-\infty$. Przyda się przy granicach i asymptotach.
`,
q: String.raw`
# $150^\circ$ to w radianach
- $\frac{2\pi}3$
+ $\frac{5\pi}6$
- $\frac{3\pi}4$
> $150/180=5/6$.
# $\arccos(-1)$ to
- $-\pi$
- $0$
+ $\pi$
> Szukamy kąta z $[0,\pi]$, którego cosinus to $-1$.
# $\arcsin(\sin\pi)$ jest równe
+ $0$
- $\pi$
- $1$
> $\sin\pi=0$, a $\arcsin0=0$. Wynik musi leżeć w $[-\frac\pi2,\frac\pi2]$.
`,
z: String.raw`
# 1 | n:-1/2
Oblicz $\cos\dfrac{2\pi}3$.
? To $120^\circ$, druga ćwiartka.
= $-\dfrac12$
> $\cos\left(\pi-\frac\pi3\right)=-\cos\frac\pi3$.
# 1 | n:3/4*pi
Oblicz $\operatorname{arctg}1+\arcsin1$. Wpisz wynik z pi.
? Jaki kąt ma tangens 1? A jaki ma sinus 1?
= $\dfrac{3\pi}4$
> $\operatorname{arctg}1=\frac\pi4$, $\arcsin1=\frac\pi2$.
> Suma to $\frac{3\pi}4$.
# 1 | n:-4/5
Wiadomo, że $\sin x=\frac35$ i $x\in\left(\frac\pi2,\pi\right)$. Oblicz $\cos x$.
? Jedynka trygonometryczna, a potem znak z ćwiartki.
= $-\dfrac45$
> $\cos^2x=1-\frac9{25}=\frac{16}{25}$.
> W drugiej ćwiartce cosinus jest ujemny.
# 2 |
Rozwiąż $2\cos x+1=0$.
? Gdzie na okręgu pierwsza współrzędna to $-\frac12$?
= $x=\pm\dfrac{2\pi}3+2k\pi$
> $\cos x=-\frac12$.
> Punkty symetryczne względem osi $OX$: $\frac{2\pi}3$ i $-\frac{2\pi}3$, każdy co $2\pi$.
# 2 |
Rozwiąż $\sin2x=\sin x$ w przedziale $[0,2\pi)$.
? Zamień $\sin2x$ i wyłącz $\sin x$. Nie dziel przez $\sin x$!
= $x\in\left\{0,\frac\pi3,\pi,\frac{5\pi}3\right\}$
> $2\sin x\cos x-\sin x=0$, czyli $\sin x(2\cos x-1)=0$.
> $\sin x=0$ daje $0,\pi$.
> $\cos x=\frac12$ daje $\frac\pi3,\frac{5\pi}3$.
# 2 | n:4/5
Oblicz $\cos\left(\arcsin\frac35\right)$.
? Nazwij kąt $t=\arcsin\frac35$ i zapytaj o $\cos t$.
= $\dfrac45$
> $\sin t=\frac35$, $t\in[-\frac\pi2,\frac\pi2]$, więc $\cos t\ge0$.
> $\cos t=\sqrt{1-\frac9{25}}=\frac45$.
# 2 | f:1/cos(x)^2
Uprość $1+\operatorname{tg}^2x$ do jednego ułamka.
? Wspólny mianownik $\cos^2x$.
= $\dfrac1{\cos^2x}$
> $\frac{\cos^2x+\sin^2x}{\cos^2x}=\frac1{\cos^2x}$.
# 2 |
Wyznacz dziedzinę $f(x)=\arcsin(2x-1)$.
? Argument arcsin musi leżeć w $[-1,1]$.
= $D=[0,1]$
> $-1\le2x-1\le1$, czyli $0\le2x\le2$.
# 3 | n:1/4
Oblicz $\sin\frac{\pi}{12}\cos\frac\pi{12}$.
? To połowa sinusa podwojonego kąta.
= $\dfrac14$
> $\sin x\cos x=\frac12\sin2x$.
> $\frac12\sin\frac\pi6=\frac14$.
# 3 | f:3/8+cos(2x)/2+cos(4x)/8
Zapisz $\cos^4x$ bez potęg, używając $\cos2x$ i $\cos4x$.
? Dwa razy użyj wzoru na $\cos^2$.
= $\dfrac38+\dfrac12\cos2x+\dfrac18\cos4x$
> $\cos^4x=\left(\frac{1+\cos2x}2\right)^2=\frac{1+2\cos2x+\cos^22x}4$.
> $\cos^22x=\frac{1+\cos4x}2$.
> Razem: $\frac14+\frac12\cos2x+\frac18+\frac18\cos4x$.
# 4 |
Udowodnij, że $\arcsin x+\arccos x=\dfrac\pi2$ dla $x\in[-1,1]$.
? Oznacz $t=\arcsin x$ i policz $\cos\left(\frac\pi2-t\right)$.
= Tożsamość prawdziwa na całym $[-1,1]$
> $\cos\left(\frac\pi2-t\right)=\sin t=x$.
> $t\in\left[-\frac\pi2,\frac\pi2\right]$, więc $\frac\pi2-t\in[0,\pi]$, a to dokładnie zakres arccos.
> Zatem $\arccos x=\frac\pi2-t=\frac\pi2-\arcsin x$.
`
});
