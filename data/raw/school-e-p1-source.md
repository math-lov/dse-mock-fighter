# School E · Paper 1 原始轉錄與官方評分

> 來源：`School E/2526 S6 Yearly_P1_QA.pdf`（題目，24 頁含封面）＋
> `School E/2526S6MS_P1_marking.pdf`（官方逐步分數，20 頁）。
> 轉錄方法：`pdfjs-dist` + `@napi-rs/canvas` 逐頁渲染 PNG（`_work/render-e/p1-*.png`、
> `_work/render-e/ms-*.png`）→ 視覺模型逐頁轉錄（數式轉 LaTeX）；圖形另記頂點／虛實線／標籤。
> 日期：2026-12-05。

## 卷面資訊

- 卷別：SCHOOL E · YEARLY EXAMINATION (25/26) · MATHEMATICS Compulsory Part ·
  PAPER 1（Question-Answer Book）；頁腳 `25–26 / S6 / MS(1) / Yearly`
- 時限：2¼ 小時；作答語言：English
- 全卷：24 頁（含封面）；滿分 105；三節 A(1)、A(2)、B；19 題
- 分數表（封面）：A(1) Q1–Q9 = 3/3/3/4/4/4/4/5/5（共 35）；A(2) Q10–Q14 =
  6/6/6/8/9（共 35）；B Q15–Q19 = 4/6/6/7/12（共 35）；Total 105
- 數值答案：除非另有指明，答案須為準確值或準確至 3 位有效數字
- 圖「not necessarily drawn to scale」
- 官方評分核對：全卷逐步分數（M/A，含 `either`/`both`/`ft` 配對約定）加總
  與各題分數一致；未發現數學內容錯誤（見文末 Marking Erratum 一節）

---

## SECTION A(1)（35 分，Q1–Q9）

### Q1（3 marks）
Simplify $a^5(a^4b^{-2})^{-4}$ and express your answer with positive indices.

官方逐步分數：
- $a^5(a^4b^{-2})^{-4} = a^5 a^{-16} b^8$ —— **1M**（$ (a^h)^k = a^{hk}$ 或 $(ab)^r = a^r b^r$）
- $= a^{-11}b^8$ —— **1M**（$c^p c^q = c^{p+q}$ 或 $d^{-r} = \dfrac{1}{d^r}$）
- $= \dfrac{b^8}{a^{11}}$ —— **1A**

答案：$\dfrac{b^8}{a^{11}}$

### Q2（3 marks）
Simplify $\dfrac{5}{9h-3} - \dfrac{4}{5h-8}$.

官方逐步分數：
- $\dfrac{5(5h-8)-4(9h-3)}{(9h-3)(5h-8)}$ —— **1M**
- $= \dfrac{25h-40-36h+12}{(9h-3)(5h-8)}$ —— **1M**
- $= \dfrac{-11h-28}{(9h-3)(5h-8)} = \dfrac{11h+28}{3(1-3h)(5h-8)}$ —— **1A**

答案：$\dfrac{11h+28}{3(1-3h)(5h-8)}$（或等價寫法 $\dfrac{-11h-28}{(9h-3)(5h-8)}$）

### Q3（3 marks）
Make $x$ the subject of the formula $\dfrac{rx+t}{sx} = 5$.

官方逐步分數：
- $rx + t = 5sx$ —— **1M**
- $t = 5sx - rx = (5s-r)x$ —— **1M**（For putting $x$ on one side）
- $x = \dfrac{t}{5s-r}$ —— **1A**

答案：$x = \dfrac{t}{5s-r}$

### Q4（4 marks）
Factorize
(a) $12m^3 - 20m^2 n$,
(b) $12m^3 - 20m^2 n - 27m + 45n$.

官方逐步分數：
- (a) $12m^3 - 20m^2 n = 4m^2(3m - 5n)$ —— **1A**
- (b) $= 4m^2(3m-5n) - 9(3m-5n)$ —— **1M**
- $= (4m^2 - 9)(3m - 5n)$ —— **1M**
- $= (2m-3)(2m+3)(3m-5n)$ —— **1A**

答案：(a) $4m^2(3m-5n)$；(b) $(2m-3)(2m+3)(3m-5n)$

### Q5（4 marks）
Consider the compound inequality
$$\dfrac{2x+1}{3} - \dfrac{x-2}{5} < 4 \quad \text{or} \quad 10 - 3x \ge -11 \qquad\cdots\cdots\ (*)$$
(a) Solve (*).
(b) Write down the number of non-negative integers satisfying (*).

官方逐步分數：
- (a) $5(2x+1) - 3(x-2) < 60$ or $-3x \ge -21$ —— **1M**（For putting $x$ on one side）
- $10x - 3x < 60 - 5 - 6$ or $-3x \ge -21$
- $x < 7$ or $x \le 7$ —— **1A**
- Therefore, solution is $x \le 7$ —— **1A**
- (b) The number of non-negative integers which satisfying (*) is **8** —— **1A**

答案：(a) $x \le 7$；(b) 8（即 $0,1,\dots,7$）

### Q6（4 marks）
The marked price of a smartphone is higher than its cost by \$640. The smartphone is
sold at a discount of 25% on its marked price. After selling the smartphone, the
percentage profit is 25%. Find the marked price of the smartphone.

官方逐步分數：
- Let \$x be the marked price. Cost of the smartphone $= \$(x - 640)$ —— **1M**
- Selling price of the smartphone $= \$x(1 - 25\%)$ —— **1M**
- $x(1-25\%) = (x-640)(1+25\%)$ —— **1M**（1 unknown）
- $0.75x = 1.25x - 800$；$x = 1600$ —— **1A**

答案：\$1600

### Q7（4 marks）
The length of a piece of plastic pipe is measured as 8.0 m correct to the nearest 0.1 m.
(a) Find the least possible length of the plastic pipe.
(b) Is it possible to cut this pipe into some pieces of shorter plastic pipes, with each
length measured as 28 cm correct to the nearest 0.1 cm? Explain your answer.

官方逐步分數：
- (a) The maximum absolute error = 0.05 m
  The least possible length $= (8.0 - 0.05)$ m $= 7.95$ m —— **1A**
- (b) Let $n$ be the number of pieces of shorter plastic pipes.
  $n < \dfrac{8.05\ \text{m}}{(28-0.05)\ \text{cm}}$ —— **1M**（both）
  $= \dfrac{805\ \text{cm}}{27.95\ \text{cm}}$ —— **1M**（either convert unit）
  $< 28.8014312\ (\approx 28.80143113)$
  $n > \dfrac{7.95\ \text{m}}{(28+0.05)\ \text{cm}}$ —— **1M**（both）
  $= \dfrac{795\ \text{cm}}{28.05\ \text{cm}}$ —— **1M**（either convert unit）
  $> 28.3422459\ (\approx 28.34224599)$
- ∵ There are no integers between 28.3422459 and 28.8014312.
  ∴ It is not possible to cut this plastic pipe in that way. —— **1A ft**

答案：(a) 7.95 m；(b) 不可能（$28.3422459 < n < 28.8014312$ 內無整數）

### Q8（5 marks；原卷附圖）
In the figure, $O$ is the centre of the circle $ABDC$. It is given that $AB \mathbin{//} CD$,
$\angle BOC = 168^\circ$, $\angle OCD = 29^\circ$ and the radius of the circle is 18 cm.

原卷圖形（必須照抄）：
- 圓心 $O$ 偏右；圓上四點：$A$（頂）、$B$（右上）、$D$（右下）、$C$（左）。
- 實線：弦 $AB$、弦 $AC$、弦 $CD$；半徑 $CO$、半徑 $OB$。
- 無角度記號、無虛線、無 tick mark。

(a) Find $\angle ACO$.
(b) Express the area of the sector $AOC$ in terms of $\pi$.

官方逐步分數：
- (a) Reflex $\angle COB = 360^\circ - 168^\circ = 192^\circ$
  $\angle BAC = \dfrac{1}{2}(\text{reflex } \angle COB) = 96^\circ$ —— **1M**（angle at centre）
- $\angle BAC + \angle ACD = 180^\circ$ —— **1M**（co-interior $\angle$s, $AB \mathbin{//} CD$）
- $\angle ACO + 29^\circ + 96^\circ = 180^\circ$；$\angle ACO = 55^\circ$ —— **1A**
- (b) In $\triangle AOC$，$\angle CAO = \angle ACO = 55^\circ$（isosceles）；
  $\angle AOC = 180^\circ - 2(55^\circ) = 70^\circ$
  Required area $= \dfrac{70^\circ}{360^\circ}(\pi)(18)^2$ —— **1M**
  $= 63\pi\ \text{cm}^2$ —— **1A**

答案：(a) $\angle ACO = 55^\circ$；(b) $63\pi\ \text{cm}^2$

### Q9（5 marks；原卷附圖）
The figure shows the graphs for Andy and Billy running on the same straight road
between town $A$ and town $B$ during the period 9:00 to 11:00 in a morning. Billy runs
at a constant speed during the period. It is given that town $A$ and town $B$ are 30 km apart.

原卷圖形（必須照抄）：
- 直角坐標圖：x 軸 Time（9:00 → 11:00）、y 軸 Distance from town $A$ (km)
  （左軸下方標 $A$（0）、上方標 $B$（30）；刻度 18、24、30）。
- Andy：折線，由 (9:00, 30) 先下降至約 (9:40, 24)，水平段（約至 10:20），
  再下降至 (11:00, 0)；標籤「Andy」在最後下降段下方。
- Billy：由 (9:00, 0) 直線上升至 (11:00, 24)；標籤「Billy」在終點右側。
- 虛線：y = 24 由軸至 Billy 終點；y = 18 由軸至兩線交點（約 10:30, 18）；
  x = 11:00 由軸向上至 Billy 終點。

(a) When do Andy and Billy meet during the period?
(b) Find the average speed for Andy running from town $B$ to town $A$.
(c) Use the average speed during the period to determine who runs faster. Explain your answer.

官方逐步分數：
- (a) Suppose that Andy and Billy meet at the time $t$ hours after 9:00 in the morning.
  $\dfrac{18}{t} = \dfrac{24}{11-9}$ —— **1M**（Billy 常速比例）
  $t = 1.5$；They meet at **10:30** in the morning —— **1A**
- (b) The average speed of Andy $= \dfrac{30}{2}$ km/h —— **1M** $= 15$ km/h —— **1A**
- (c) The average speed of Billy $= \dfrac{24}{2}$ km/h $= 12$ km/h
  $< 15$ km/h = the average speed of Andy
  ∴ **Andy runs faster.** —— **1A ft**

答案：(a) 10:30 a.m.；(b) 15 km/h；(c) Andy（15 > 12）

---

## SECTION A(2)（35 分，Q10–Q14）

### Q10（6 marks）
It is given that $f(x)$ partly varies as $x^2$ and partly varies as $x$. Suppose that
$f(3) = 42$ and $f(-5) = 50$.
(a) Find $f(x)$.（3 marks）
(b) Write down the $x$-intercept(s) of the graph of $y = -4f(x)$.（1 mark）
(c) Let $k$ be a real constant. Find the range of values of $k$ such that the equation
$f(x) = k$ has two distinct real roots.（2 marks）

官方逐步分數：
- (a) Let $f(x) = ax^2 + bx$, where $a$ and $b$ are nonzero constants —— **1M**
  $f(3) = 9a + 3b = 42$，$3a + b = 14 \cdots ①$；$f(-5) = 25a - 5b = 50$，$5a - b = 10 \cdots ②$
  —— **1M**（either）
  Solving ① and ②：$a = 3,\ b = 5$ —— **1A**（both）；$f(x) = 3x^2 + 5x$
- (b) $x$-intercepts are $0$ and $-\dfrac{5}{3}$ —— **1A**
- (c) $3x^2 + 5x - k = 0$；$\Delta = 5^2 - 4(3)(-k) > 0$ —— **1M**；$k > -\dfrac{25}{12}$ —— **1A**

答案：(a) $f(x) = 3x^2 + 5x$；(b) $x = 0$、$x = -\dfrac{5}{3}$；(c) $k > -\dfrac{25}{12}$

### Q11（6 marks；原卷附圖）
In the figure, $ABCD$ is a trapezium with $AB \mathbin{//} DC$. $AC$ and $BD$ intersect at $E$.

原卷圖形（必須照抄）：
- 梯形：$A$（左上）、$B$（右上）、$D$（左下）、$C$（右下）；
  上底 $AB$ 短、下底 $DC$ 長；實線 $AB$、$BC$、$CD$、$DA$、對角線 $AC$、$BD$，
  交點 $E$（中上位置）。無角度記號、無 tick mark。

(a) Prove that $\triangle ABE \sim \triangle CDE$.（2 marks）
(b) It is given that $AB = 45$ cm, $CD = 105$ cm, $DE = 63$ cm and $AC = 120$ cm.
　(i) Is $\triangle CDE$ a right-angled triangle? Explain your answer.
　(ii) Is there a point $F$ lying on $AD$ such that the distance between $C$ and $F$ is
　　less than 100 cm? Explain your answer.（4 marks）

官方逐步分數：
- (a) In $\triangle ABE$ and $\triangle CDE$：$\angle ABE = \angle CDE$（alt. ∠s, $AB \mathbin{//} DC$）、
  $\angle BAE = \angle DCE$（alt. ∠s）→ $\triangle ABE \sim \triangle CDE$（AA）
  Marking Scheme 表：Case 1 任何正確證明連理由 —— **2**；Case 2 無理由 —— **1**
- (b)(i) Let $CE = x$ cm. Then $AE = (120 - x)$ cm.
  $\dfrac{AE}{CE} = \dfrac{AB}{CD}$ —— **1M**（相似比）
  $\dfrac{120-x}{x} = \dfrac{45}{105}$ → $840 - 7x = 3x$ → $x = 84$
  $CE^2 + DE^2 = 84^2 + 63^2 = 11025 = 105^2 = CD^2$
  ∴ $\triangle CDE$ is a right-angled triangle, where $\angle CED = 90^\circ$ —— **1A ft**
- (b)(ii) Let $h$ cm be the shortest distance from $C$ to $AD$.
  $AE = 120 - 84 = 36$；In $\triangle AED$：$AD^2 = AE^2 + DE^2 = 36^2 + 63^2 = 5265$；
  $AD = \sqrt{5265}\ ( = 9\sqrt{65})$
  Consider the area of $\triangle ACD$：$\dfrac{h\sqrt{5265}}{2} = \dfrac{120(63)}{2}$ —— **1M**
  $h = \dfrac{7560}{\sqrt{5265}}\ ( = \dfrac{840}{\sqrt{65}}) \approx 104.1891771$；$h > 100$
  ∴ There is no point $F$ lying on $AD$ such that the distance between $C$ and $F$
  is less than 100 cm. —— **1A ft**

評分示意圖：MS (ii) 附梯形圖，$\triangle ACD$ 內由 $AD$ 上垂足畫紅色虛線 $h$ 至 $C$，
並在 $AD$ 上標直角記號。

答案：(a) AA 相似；(b)(i) 是（$84^2 + 63^2 = 105^2$，$\angle CED = 90^\circ$）；
(b)(ii) 否（最短距離 $\dfrac{840}{\sqrt{65}} \approx 104.2$ cm > 100 cm）

### Q12（6 marks）
Let $p(x)$ be a cubic polynomial. When $p(x)$ is divided by $x + 1$, the remainder is
$-15$. When $p(x)$ is divided by $x - 2$, the remainder is $-12$. It is given that
$p(x)$ is divisible by $4x^2 - 6x - 7$.
(a) Find the quotient when $p(x)$ is divided by $4x^2 - 6x - 7$.（3 marks）
(b) Someone claims that all the roots of the equation $p(x) = 0$ are rational numbers.
Do you agree? Explain your answer.（3 marks）

官方逐步分數：
- (a) Let $p(x) = (4x^2 - 6x - 7)(ax + b)$, where $a$ and $b$ are constants —— **1M**
  By the remainder theorem：$p(-1) = -15$：$[4(-1)^2 - 6(-1) - 7][a(-1) + b] = -15$，
  $-a + b = -5 \cdots ①$；$p(2) = -12$：$[4(2)^2 - 6(2) - 7][a(2) + b] = -12$，
  $2a + b = 4 \cdots ②$ —— **1M**（either）
  Solving ① and ②：$a = 3,\ b = -2$
  The required quotient is $3x - 2$ —— **1A**
- (b) $p(x) = 0$：$(3x - 2)(4x^2 - 6x - 7) = 0$ —— **1M**
  $3x - 2 = 0$ or $4x^2 - 6x - 7 = 0$；$x = \dfrac{2}{3}$ or $x = \dfrac{6 \pm \sqrt{(-6)^2 - 4(4)(-7)}}{2(4)}$
  —— **1M**
  $x = \dfrac{2}{3}$ or $x = \dfrac{3 \pm \sqrt{37}}{4}$
  Note that $\dfrac{3 \pm \sqrt{37}}{4}$ are not rational.
  ∴ The claim is disagreed —— **1A ft**

答案：(a) $3x - 2$；(b) 不同意（$x = \dfrac{3 \pm \sqrt{37}}{4}$ 為無理數）

### Q13（8 marks；原卷附圖）
The stem-and-leaf diagram below shows the distribution of the heights (in cm) of the
students in group $A$.

原卷圖形（必須照抄）：
- 表格兩欄：Stem (tens)｜Leaf (units)；欄間直線分隔、橫線在表頭下。
- 13 行葉：$a\ \ 3\ \ 7\ \ b\ \ 9$（未知數 $a$、$b$ 混入葉中）
- 14 行葉：$4\ \ 5\ \ 5\ \ 8\ \ 9\ \ 9$
- 15 行葉：$2\ \ 2\ \ 6\ \ 7\ \ 8$

It is given that the mean and the range of the above distribution are 146 cm and 25 cm
respectively.
(a) Find the inter-quartile range of the above distribution.（4 marks）
(b) The box-and-whisker diagram below shows the distribution of the heights (in cm) of
the students in group $B$.

原卷圖形（必須照抄）：
- 盒鬚圖，軸標「Height (cm)」，五數：148、153、160、168、180
  （左鬚 148–153、盒 153–168、中線 160、右鬚 168–180）。

　(i) Is the distribution of the heights of the students in group $B$ more dispersed than
　　that in group $A$? Explain your answer.
　(ii) Someone claims that at least half of the students in group $B$ are taller than the
　　students in group $A$. Do you agree? Explain your answer.（4 marks）

官方逐步分數：
- (a) $158 - (130 + a) = 25$ —— **1M**；$a = 3$
  $\dfrac{133(2) + 137 + (130 + b) + 139 + 144 + 145(2) + 148 + 149(2) + 152(2) + 156 + 157 + 158}{16} = 146$
  —— **1M**；$b = 9$ —— **1A**（for both $a$ and $b$）
  Inter-quartile range $= 152 - 139 = 13$ cm —— **1A**
  ⚠️ 官方原文把 $157$ 印成 $167$（見 Marking Erratum）；本轉錄已改用正確的 $157$。
- (b)(i) IQR in group $B = 168 - 153 = 15$ cm —— **1M**；$> 13$ cm = IQR in group $A$
  ∴ group $B$ is more dispersed —— **1A ft**
  （另一款：Range in group $B = 180 - 148 = 32$ cm —— **1M**；$> 25$ cm = range in
  group $A$ ∴ more dispersed —— **1A ft**）
- (b)(ii) The median in group $B = 160$ cm —— **1M**；$> 158$ cm = maximum height in
  group $A$ ∴ The claim is agreed —— **1A ft**
  （claim 的意思：B 組中位數 160 高於 A 組最高 158，故 B 至少一半人比 A 全部人高）

答案：(a) $a = 3$、$b = 9$、IQR = 13 cm；(b)(i) 是（IQR 15 > 13；或 range 32 > 25）；
(b)(ii) 同意（median B 160 > max A 158）

### Q14（9 marks）
The slant height and the curved surface area of a solid metal right circular cone $X$
are 97 cm and $6984\pi\ \text{cm}^2$ respectively.
(a) Find the volume of $X$ in terms of $\pi$.（3 marks）
(b) $X$ is melted and recast into two similar solid right circular cones $Y$ and $Z$.
The ratio of the curved surface area of $Y$ to the curved surface area of $Z$ is $4:49$.
　(i) Find the volume of $Y$ in terms of $\pi$.
　(ii) It is found that the total surface area of $Y$ is $1352\pi\ \text{cm}^2$. Are $X$ and $Y$
　　similar? Explain your answer.（6 marks）

官方逐步分數：
- (a) Let $r$ cm be the base radius of $X$：$\pi(r)(97) = 6984\pi$ —— **1M**；$r = 72$
  Height of $X = \sqrt{97^2 - 72^2} = 65$
  Volume of $X = \dfrac{1}{3}\pi(72)^2(65)$ —— **1M** $= 112320\pi\ \text{cm}^3$ —— **1A**
- (b)(i) $\dfrac{\text{curved area of } Y}{\text{curved area of } Z} = \dfrac{4}{49}$
  ∴ $\dfrac{\text{Volume of } Y}{\text{Volume of } Z} = \left(\dfrac{4}{49}\right)^{\frac{3}{2}} = \dfrac{8}{343}$ —— **1M**
  Volume of $Y = \dfrac{8}{8 + 343}(112320\pi)$ —— **1M** $= 2560\pi\ \text{cm}^3$ —— **1A**
- (b)(ii) $\dfrac{\text{Volume of } X}{\text{Volume of } Y} = \dfrac{112320\pi}{2560\pi} = \dfrac{351}{8}$
  Total surface area of $X = 6984\pi + 72^2\pi = 12168\pi\ \text{cm}^2$ —— **1M**
  $\left(\sqrt{\dfrac{\text{TSA of } X}{\text{TSA of } Y}}\right)^3 = \left(\dfrac{12168\pi}{1352\pi}\right)^3 = 27$
  ∵ $\dfrac{\text{Volume of } X}{\text{Volume of } Y} \ne \left(\sqrt{\dfrac{\text{TSA of } X}{\text{TSA of } Y}}\right)^3$ —— **1M**
  ∴ $X$ and $Y$ are not similar —— **1A ft**

答案：(a) $112320\pi\ \text{cm}^3$；(b)(i) $2560\pi\ \text{cm}^3$；(b)(ii) 不相似
（體積比 $\frac{351}{8} \ne$ 表面積比開方三次 $27$）

---

## SECTION B（35 分，Q15–Q19）

### Q15（4 marks）
In a bag, there are 17 red cups and 5 green cups. If 6 cups are randomly drawn from
the bag at the same time, find
(a) the probability that exactly 1 green cup is drawn;（2 marks）
(b) the probability that at most 4 red cups are drawn.（2 marks）

官方逐步分數：
- (a) $\dfrac{C_5^{17} C_5^1}{C_6^{22}}$ —— **1M** for denominator；$= \dfrac{260}{627}$ —— **1A**
  （另一款：$6\left(\dfrac{17}{22}\right)\left(\dfrac{16}{21}\right)\left(\dfrac{15}{20}\right)\left(\dfrac{14}{19}\right)\left(\dfrac{13}{18}\right)\left(\dfrac{5}{17}\right) = \dfrac{260}{627}$）
- (b) $\dfrac{\text{required probability}}{} = 1 - \dfrac{260}{627} - \dfrac{C_6^{17}}{C_6^{22}}$ —— **1M**
  （for $1 -$ (a) $- p$, where $0 < p < 1$）；$= \dfrac{263}{627}$ —— **1A**
  （另一款：$1 - \dfrac{260}{627} - \left(\dfrac{17}{22}\right)\cdots\left(\dfrac{12}{17}\right) = \dfrac{263}{627}$）

答案：(a) $\dfrac{260}{627}$；(b) $\dfrac{263}{627}$

### Q16（6 marks）
The sum of the first 3 terms and the sum to infinity of a geometric sequence are
6775 and 25 000 respectively.
(a) Find the first term of the sequence.（3 marks）
(b) Find the greatest value of $n$ such that the difference between the $(n+1)$th term
and the $(2n+1)$th term of the geometric sequence is greater than 250.（3 marks）

官方逐步分數：
- (a) Let $a$ and $r$ be the first term and the common ratio：
  $\dfrac{a(1-r^3)}{1-r} = 6775 \cdots ①$ —— **1M**（either）
  $\dfrac{a}{1-r} = 25000 \cdots ②$ —— **1M**（either）
  $\dfrac{①}{②}$：$1 - r^3 = \dfrac{6775}{25000}$ —— **1M**；$r^3 = 0.729$；$r = 0.9$
  The first term is $25000(1 - 0.9) = 2500$ —— **1A**
- (b) $2500(0.9)^n - 2500(0.9)^{2n} > 250$
  $10(0.9^n)^2 - 10(0.9^n) + 1 < 0$
  $\dfrac{5 - \sqrt{15}}{10} < (0.9)^n < \dfrac{5 + \sqrt{15}}{10}$
  （$0.1127016654 < (0.9)^n < 0.8872983346$）—— **1M**
  $\log\left(\frac{5-\sqrt{15}}{10}\right) < n \log 0.9 < \log\left(\frac{5+\sqrt{15}}{10}\right)$ —— **1M**
  $\dfrac{\log\left(\frac{5-\sqrt{15}}{10}\right)}{\log 0.9} > n > \dfrac{\log\left(\frac{5+\sqrt{15}}{10}\right)}{\log 0.9}$
  （$20.71944188 > n > 1.134903444$）
  ∴ The greatest value of $n$ is **20** —— **1A**

答案：(a) 首項 $2500$（$r = 0.9$）；(b) $n = 20$

### Q17（6 marks）
Let $f(x) = 3x^2 + 12x - 6kx + 3k^2 - 13k + 19$, where $k$ is a negative constant.
Denote the origin and the vertex of the graph of $y = f(x)$ by $O$ and $U$ respectively.
(a) Using the method of completing the square, express the coordinates of $U$ in terms
of $k$.（2 marks）
(b) On the same rectangular coordinate system, denote the vertex of the graph of
$y = 13 - f(x)$ by $V$. Find the coordinates of the orthocentre of $\triangle OUV$ in
terms of $k$.（4 marks）

官方逐步分數：
- (a) $f(x) = 3x^2 + 12x - 6kx + 3k^2 - 13k + 19$
  $= 3[x^2 + (4 - 2k)x] + 3k^2 - 13k + 19$
  $= 3[x^2 - 2(k-2)x + (k-2)^2] - 3(k-2)^2 + 3k^2 - 13k + 19$ —— **1M**
  $= 3[x - (k-2)]^2 + 7 - k$
  ∴ The coordinates of $U$ are $(k-2,\ 7-k)$ —— **1A**
- (b) The coordinates of $V$ are $(k-2,\ k+6)$ —— **1M**
  Note that $UV$ is a vertical line. Let the orthocentre of $\triangle OUV$ be $(a, 0)$ —— **1M**
  $\dfrac{k+6}{k-2} \times \dfrac{7-k}{k-2-a} = -1$ —— **1M**（兩斜率相乘 = −1）
  $42 + k - k^2 = -k^2 + 4k - 4 + a(k-2)$；$a(k-2) = 46 - 3k$
  $a = \dfrac{46 - 3k}{k - 2}$ —— **1A**
  The orthocentre of $\triangle OUV$ is $\left(\dfrac{46 - 3k}{k-2},\ 0\right)$

答案：(a) $U(k-2,\ 7-k)$；(b) $\left(\dfrac{46-3k}{k-2},\ 0\right)$

### Q18（7 marks）
The equation of the circle $C$ is $x^2 + y^2 + 14x - 120 = 0$. The coordinates of the
point $A$ are $(-2, -12)$.
(a) Prove that $A$ lies on $C$.（1 mark）
(b) It is given that the straight lines $L_1: 5x - 12y - 134 = 0$ and $L_2$ are tangents to
$C$ at the points $A$ and $B$ respectively. $L_2$ is perpendicular to $L_1$, and cuts $L_1$
and the positive $y$-axis at the points $D$ and $E$ respectively. $P$ is a moving point
in the rectangular coordinate plane such that the perpendicular distance from $P$ to
$DA$ is equal to the perpendicular distance from $P$ to $DB$. Denote the locus of $P$
by $\Gamma$.
　(i) Describe the geometric relationship between $\Gamma$ and $\angle ADB$.
　(ii) Find the equation of $\Gamma$.（6 marks）

官方逐步分數：
- (a) Put $(-2, -12)$ into $x^2 + y^2 + 14x - 120 = 0$：
  L.H.S. $= (-2)^2 + (-12)^2 + 14(-2) - 120 = 0 =$ R.H.S. ∴ $A$ lies on $C$ —— **1**
- (b)(i) $\Gamma$ is the angle bisector of $\angle ADB$ —— **1M**
- (b)(ii) Denote the centre of $C$ by $G$：$G = (-7, 0)$
  Slope of $L_1 = \dfrac{-5}{-12} = \dfrac{5}{12}$；$L_1 \perp L_2$ ∴ slope of $L_2 = -\dfrac{12}{5}$
  Let $L_2$ be $y = -\dfrac{12}{5}x + k$, where $k$ is a positive constant —— **1M**
  Put into circle：$x^2 + \left(-\dfrac{12}{5}x + k\right)^2 + 14x - 120 = 0$ —— **1M**
  $169x^2 + (350 - 120k)x + (25k^2 - 3000) = 0 \cdots (*)$
  ∵ $L_2$ is a tangent to $C$，$\Delta = 0$ —— **1M**
  $(350 - 120k)^2 - 4(169)(25k^2 - 3000) = 0$
  $14400k^2 - 16900k^2 - 84000k + 2150500 = 0$；$5k^2 + 168k - 4301 = 0$
  $k = 17$ or $k = -\dfrac{253}{5}$（rejected，須為正）
  ∴ The equation of $L_2$ is $y = -\dfrac{12}{5}x + 17$（即 $E(0, 17)$）
  By solving $\begin{cases} 5x - 12y - 134 = 0 \cdots ① \\ y = -\dfrac{12}{5}x + 17 \cdots ② \end{cases}$，
  the coordinates of $D$ are $(10, -7)$ —— **1M**
  Note that $\Gamma$ must pass through $G$（$DA = DB$（切線長），$GA = GB$（半徑），
  $GD$ 公共邊 → $\triangle GAD \cong \triangle GBD$（SSS）→ $GD$ 平分 $\angle ADB$）
  The equation of $\Gamma$：$y - 0 = \dfrac{-7 - 0}{10 - (-7)}(x + 7)$
  $7x + 17y + 49 = 0\ \left(y = -\dfrac{7}{17}x - \dfrac{49}{17}\right)$ —— **1A**
  （另一款：Put $k = 17$ into $(*)$：$169x^2 - 1690x + 4225 = 0$ → $x = 5$，$B(5, 5)$；
  Mid-point of $AB = \left(\frac{3}{2}, -\frac{7}{2}\right)$ —— **1M**；$\Gamma$ 過 $G(-7,0)$ 與中點，
  斜率 $\dfrac{-7/2 - 0}{3/2 - (-7)} = -\dfrac{7}{17}$ → $7x + 17y + 49 = 0$ —— **1A**）

MS 附圖（作者加圖時可參照）：坐標平面畫圓 $C$（圓心 $(-7,0)$、半徑 13）、切線
$L_1$（左下至右上）、$L_2$（過 $E(0,17)$ 往右下）、切點 $A$（圓下方）、$B$（圓右上）、
交點 $D$（右下）、$E$（正 y 軸上）、$\Gamma$（往右下延伸的直線）。

答案：(a) 代入得 0；(b)(i) $\Gamma$ 是 $\angle ADB$ 的角平分線；(b)(ii) $7x + 17y + 49 = 0$

### Q19（12 marks；原卷附兩圖）
(a) In Figure (a), $ABCD$ is a paper card in the form of a quadrilateral. It is given
that $\angle ABC = 120^\circ$, $AB = AD = 13$ cm and $BC = CD = 35$ cm.

原卷 Figure (a)（必須照抄）：
- 四邊形：$C$（頂）、$D$（左）、$A$（底）、$B$（右）。
- 實線邊：$CD$、$DA$、$AB$、$BC$；**虛線（dotted）對角線 $CA$**（由 $C$ 垂直向下至 $A$）。
- 標籤：$C$、$D$、$B$、$A$；圖下方「Figure (a)」。無角度記號。

Find $AC$ and $\angle CAB$.（4 marks）

(b) The paper card in Figure (a) is folded along $AC$ such that $AB$ and $AD$ lie on the
horizontal ground as shown in Figure (b). It is given that the angle between the plane
$ABC$ and the horizontal ground is $38^\circ$.

原卷 Figure (b)（必須照抄）：
- 地面：大平行四邊形，邊界 dash-dot（鏈線）。
- $A$（左，地面）、$B$（前中偏下，地面）、$D$（$B$ 右後方，地面）、$C$（右上，地面之上）。
- 實線：$AB$、$BC$、$CD$、$AC$（摺線）；**虛線：$AD$**（地面被遮邊）。
- 圖下方「Figure (b)」。無角度記號。

　(i) Find the shortest distance from $C$ to the horizontal ground.
　(ii) Find the volume of the tetrahedron $ABDC$.
　(iii) Someone claims that the angle between $CD$ and the plane $ABC$ is at most
　　$12^\circ$. Do you agree? Explain your answer.（8 marks）

官方逐步分數：
- (a) In $\triangle ABC$, by the cosine formula,
  $AC^2 = AB^2 + BC^2 - 2(AB)(BC)\cos\angle ABC$ —— **1M**
  $AC = \sqrt{13^2 + 35^2 - 2(13)(35)\cos 120^\circ} = 43$ cm —— **1A**
  By the sine formula, $\dfrac{AC}{\sin\angle ABC} = \dfrac{BC}{\sin\angle CAB}$ —— **1M**
  $\sin\angle CAB = \dfrac{35\sin 120^\circ}{43}$；$\angle CAB = 44.8^\circ$（$44.82182106^\circ$）—— **1A**
- (b)(i) Let $E$ be the foot of the perpendicular from $C$ to $AB$ produced.
  $CE = AC\sin\angle CAB$ —— **1M**（either）
  $\approx 43\sin 44.82182106^\circ \approx 30.31088913$ cm
  Denote the projection of $C$ on the horizontal ground by $F$.
  By the theorem of three perpendiculars, the angle between the plane $ABC$ and the
  horizontal ground is $\angle CEF$ —— **1M**
  $CF = CE\sin\angle CEF$ —— **1M**（either）
  $\approx 30.31088913\sin 38^\circ = 18.7$ cm（$18.66124672$）—— **1A**
  ∴ The shortest distance from $C$ to the horizontal ground is 18.7 cm.
- (b)(ii) $AE = AC\cos\angle CAB \approx 43\cos 44.82182106^\circ$；
  $AF = \sqrt{AC^2 - CF^2} \approx \sqrt{43^2 - 18.66124672^2}$
  $\cos\angle FAE = \dfrac{AE}{AF}$；$\angle FAE = 38.06537678^\circ$
  $\angle BAD = 2\angle FAE \approx 76.13075357^\circ$
  Volume of the tetrahedron $ABDC$
  $= \dfrac{1}{3}\left[\dfrac{1}{2}(AB)(AD)\sin\angle BAD\right]CF$ —— **1M**
  $\approx \dfrac{1}{6}(13)^2(\sin 76.13075357^\circ)(18.66124672)$
  $= 510\ \text{cm}^3$（$510.3006652$）—— **1A**
- (b)(iii) Area of $\triangle ABC = \dfrac{1}{2}(AB)(BC)\sin\angle ABC = \dfrac{1}{2}(13)(35)\sin 120^\circ$
  $= \dfrac{455\sqrt{3}}{4}\ \text{cm}^2$ —— **1M**
  Denote the projection of $D$ on the plane $ABC$ by $G$.
  $\dfrac{1}{3}(\text{area of }\triangle ABC)(DG) = \text{volume of the tetrahedron } ABDC$
  → $DG \approx 7.770256521$ cm
  Let $\theta$ be the angle between $CD$ and the plane $ABC$：$\sin\theta = \dfrac{DG}{CD}$ —— **1M**
  $\approx \dfrac{7.770256521}{35}$；$\theta \approx 12.8269605^\circ > 12^\circ$
  ∴ The claim is disagreed —— **1A ft**

MS (iii) 附圖：Figure (b) 加上作圖點——$E$（$AB$ 延長線上，$C$ 垂足，直角記號）、
$F$（地面、$C$ 的投影）、$G$（平面 $ABC$ 上、$D$ 的投影，直角記號在 $D$ 處）；
虛線連 $C$–$F$、$D$–$G$、$A$–$E$ 等。

答案：(a) $AC = 43$ cm、$\angle CAB = 44.8^\circ$；(b)(i) 18.7 cm；(b)(ii) 510 cm³；
(b)(iii) 不同意（$\theta \approx 12.8^\circ > 12^\circ$）

---

## Marking Erratum（官方評分勘誤）

**Q13(a)：官方平均數方程把 $157$ 印成 $167$（已核實）。**

- MS 原文：$\dfrac{133(2)+137+(130+b)+139+144+145(2)+148+149(2)+152(2)+156+\mathbf{167}+158}{16} = 146$
- 莖 15 的葉只有 $2,2,6,7,8$，最大值是 $158$；$167$ 不是任何數據值。
- 若用 $167$：分子 $= 2337 + b$，$= 146\times16 = 2336$ 會得 $b = -1$，與官方自己寫的 $b = 9$ 矛盾。
- 改用 $157$：分子 $= 2327 + b = 2336$，得 $b = 9$，與官方答案一致。故正確轉錄為 $157$。
- 本站 Worked Solution 採用正確的 $157$，並在 Q13 的詳解第 2 步（中英雙語）明確標示此勘誤；常見錯誤一欄維持學生常犯錯誤，不混入評分勘誤。

以下為其餘核對紀錄與兩處值得留意的官方評分約定（非錯誤）：

1. 全部 19 題逐步分數（按 `either`/`both` 配對約定合併後）加總 = 題分 =
   105 分，與封面分數表一致。
2. **Q7(b)** 官方印「1M(both)」與「1M(either convert unit)」各兩次——依 HKEAA
   慣例兩次合共各 1 分（n < 與 n > 兩式合共 1M、單位換算合共 1M），
   (a) 1A + (b) 1M + 1M + 1A ft = 4 分，與題分一致。
3. **Q10(a)／Q12(a)／Q16(a)／Q19(b)(i)** 的「1M(either)」成對出現，同樣合共
   1 分；不如此解讀的話 (a) 會超過題面標明的分數。
4. **Q13(b)(ii)** 官方把 claim 解讀為「B 組至少一半人比 A 組**全部**學生高」
   （median B 160 > max A 158）——題面字眼含糊，作者須在 Common Trap 說明
   這個官方解讀，但數學內容無誤。
5. **Q18(b)(ii)** 官方主解「Γ 必過 $G(-7,0)$」一句帶過（證明靠 $DA = DB$、
   $GA = GB$、SSS 全等）；作者須把理由寫明，避免學生以為角平分線天然過圓心。
