// Ściąga ze wzorami, ten sam zapis co w lekcjach.
KURS.add('wzory', { t: String.raw`
## Algebra

$$(a\pm b)^2=a^2\pm2ab+b^2\qquad a^2-b^2=(a-b)(a+b)\qquad a^3\pm b^3=(a\pm b)(a^2\mp ab+b^2)$$
$$x_{1,2}=\frac{-b\mp\sqrt{b^2-4ac}}{2a}\qquad x_1+x_2=-\frac ba\qquad x_1x_2=\frac ca$$
$$\ln(xy)=\ln x+\ln y\qquad\ln x^k=k\ln x\qquad\log_ab=\frac{\ln b}{\ln a}\qquad a^x=e^{x\ln a}$$

## Trygonometria

$$\sin^2x+\cos^2x=1\qquad\sin2x=2\sin x\cos x\qquad\cos2x=\cos^2x-\sin^2x$$
$$\sin^2x=\frac{1-\cos2x}2\qquad\cos^2x=\frac{1+\cos2x}2\qquad1+\operatorname{tg}^2x=\frac1{\cos^2x}$$

| $x$ | $0$ | $\frac\pi6$ | $\frac\pi4$ | $\frac\pi3$ | $\frac\pi2$ |
| $\sin x$ | $0$ | $\frac12$ | $\frac{\sqrt2}2$ | $\frac{\sqrt3}2$ | $1$ |
| $\cos x$ | $1$ | $\frac{\sqrt3}2$ | $\frac{\sqrt2}2$ | $\frac12$ | $0$ |

## Granice

$$\lim_{n\to\infty}\left(1+\frac1n\right)^n=e\qquad\lim_{n\to\infty}\sqrt[n]n=1\qquad\lim_{n\to\infty}\sqrt[n]a=1\ (a>0)$$
$$\lim_{x\to0}\frac{\sin x}x=1\qquad\lim_{x\to0}\frac{e^x-1}x=1\qquad\lim_{x\to0}\frac{\ln(1+x)}x=1\qquad\lim_{x\to0}\frac{1-\cos x}{x^2}=\frac12$$

Typ $1^\infty$: jeśli $u\to0$ i $u\cdot w\to k$, to $(1+u)^w\to e^k$. Symbole nieoznaczone: $\frac00,\ \frac\infty\infty,\ 0\cdot\infty,\ \infty-\infty,\ 1^\infty,\ 0^0,\ \infty^0$.

## Pochodne

| Funkcja | Pochodna | Funkcja | Pochodna |
| $x^n$ | $nx^{n-1}$ | $e^x$ | $e^x$ |
| $\sqrt x$ | $\frac1{2\sqrt x}$ | $a^x$ | $a^x\ln a$ |
| $\sin x$ | $\cos x$ | $\ln x$ | $\frac1x$ |
| $\cos x$ | $-\sin x$ | $\arcsin x$ | $\frac1{\sqrt{1-x^2}}$ |
| $\operatorname{tg}x$ | $\frac1{\cos^2x}$ | $\arccos x$ | $-\frac1{\sqrt{1-x^2}}$ |
| $\operatorname{ctg}x$ | $-\frac1{\sin^2x}$ | $\operatorname{arctg}x$ | $\frac1{1+x^2}$ |

$$(fg)'=f'g+fg'\qquad\left(\frac fg\right)'=\frac{f'g-fg'}{g^2}\qquad\bigl(f(g(x))\bigr)'=f'(g(x))\,g'(x)$$

Styczna: $y=f(x_0)+f'(x_0)(x-x_0)$. Różniczka: $f(x_0+dx)\approx f(x_0)+f'(x_0)dx$.

## Taylor i Maclaurin

$$f(x)=\sum_{k=0}^n\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k+\frac{f^{(n+1)}(c)}{(n+1)!}(x-x_0)^{n+1}$$
$$e^x=1+x+\frac{x^2}2+\frac{x^3}6+\dots\qquad\ln(1+x)=x-\frac{x^2}2+\frac{x^3}3-\dots$$
$$\sin x=x-\frac{x^3}6+\frac{x^5}{120}-\dots\qquad\cos x=1-\frac{x^2}2+\frac{x^4}{24}-\dots$$

## Badanie funkcji

Asymptota ukośna $y=ax+b$: $\ a=\lim\frac{f(x)}x,\ b=\lim(f(x)-ax)$, osobno w $+\infty$ i $-\infty$. $f'>0$ rośnie, $f'<0$ maleje, $f''>0$ wypukła, $f''<0$ wklęsła. Ekstremum: $f'$ zmienia znak. Przegięcie: $f''$ zmienia znak.

## Całki

| Funkcja | Całka | Funkcja | Całka |
| $x^a,\ a\ne-1$ | $\frac{x^{a+1}}{a+1}$ | $\frac1x$ | $\ln\lvert x\rvert$ |
| $e^x$ | $e^x$ | $a^x$ | $\frac{a^x}{\ln a}$ |
| $\sin x$ | $-\cos x$ | $\cos x$ | $\sin x$ |
| $\frac1{\cos^2x}$ | $\operatorname{tg}x$ | $\frac1{\sin^2x}$ | $-\operatorname{ctg}x$ |
| $\frac1{x^2+a^2}$ | $\frac1a\operatorname{arctg}\frac xa$ | $\frac1{\sqrt{a^2-x^2}}$ | $\arcsin\frac xa$ |
| $\frac{f'}f$ | $\ln\lvert f\rvert$ | $\frac1{\sqrt{x^2+k}}$ | $\ln\lvert x+\sqrt{x^2+k}\rvert$ |

$$\int uv'\,dx=uv-\int u'v\,dx\qquad\int f(g(x))g'(x)\,dx=\int f(t)\,dt$$

Podstawienie uniwersalne $t=\operatorname{tg}\frac x2$: $\ \sin x=\frac{2t}{1+t^2},\ \cos x=\frac{1-t^2}{1+t^2},\ dx=\frac{2dt}{1+t^2}$.

## Dwie zmienne

$$z=f(P)+f'_x(P)(x-x_0)+f'_y(P)(y-y_0)\qquad df=f'_xdx+f'_ydy\qquad W=f''_{xx}f''_{yy}-(f''_{xy})^2$$

$W>0$ i $f''_{xx}>0$: minimum. $W>0$ i $f''_{xx}<0$: maksimum. $W<0$: siodło. $W=0$: badać ręcznie.

## Równania różniczkowe

| Typ | Sposób |
| $y'=g(x)h(y)$ | $\int\frac{dy}{h(y)}=\int g(x)dx$ |
| $y'+p\,y=0$ | $y=Ce^{-\int p\,dx}$ |
| $y'+p\,y=q$ | uzmiennianie stałej $C\to C(x)$ |
| $y'+p\,y=q\,y^n$ | $z=y^{1-n}$, wychodzi liniowe |
| $y''+py'+qy=0$ | $r^2+pr+q=0$ |

Pierwiastki $r_1\ne r_2$: $C_1e^{r_1x}+C_2e^{r_2x}$. Podwójny $r$: $(C_1+C_2x)e^{rx}$. Zespolone $\alpha\pm\beta i$: $e^{\alpha x}(C_1\cos\beta x+C_2\sin\beta x)$. Przy rezonansie przewidywanie mnożysz przez $x$ (lub $x^2$).
` });
