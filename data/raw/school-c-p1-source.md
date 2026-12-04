# School C · Paper 1 原始轉錄與官方評分

> 來源：`School C/Paper 1.pdf`（題目，26 頁）＋ `School C/Paper 1 MS.pdf`（Suggested Marking Scheme，12 頁）。
> 學校：SKH Bishop Mok Sau Tseng Secondary School · S6 MOCK EXAMINATION 2025/26。
> 轉錄方法：數位 PDF 逐頁渲染成 PNG → 視覺模型逐頁轉錄（數式轉 LaTeX；圖形照原卷描述），
> 並以 `tools/_pdf_extract.py` 的文字層交叉核對。日期：2026-12-04。

## 卷面資訊

- 卷別：F.6 Mathematics Compulsory Part · Paper 1（Question-Answer Book）
- 日期／時間：8:30 a.m. – 10:45 a.m.；時限 2 小時 15 分（2¼ hours）
- 全卷：26 頁（含封面）；滿分 105；三節 A(1)、A(2)、B；19 題
- 作答語言：English；所有 working 須清楚顯示
- 數值答案：除非另有指明，答案須為準確值或準確至 3 位有效數字
- 圖「not necessarily drawn to scale」

---

## SECTION A(1)（35 分，Q1–Q9）

### Q1（3 marks）
Simplify $\left(\alpha\beta^{-8}\right)\left(-3\alpha^{-4}\beta^3\right)^2$ and express your answer with positive indices.

官方逐步分數（Suggested Marking Scheme）：
- $\left(\alpha\beta^{-8}\right)\left(9\alpha^{-8}\beta^6\right)$ —— **1M**
- $= 9\alpha^{-7}\beta^{-2}$ —— **1M**（both index law on $\alpha$, $\beta$）
- $= \dfrac{9}{\alpha^7\beta^2}$ —— **1A**

答案：$\dfrac{9}{\alpha^7\beta^2}$

### Q2（3 marks）
Factorize (a) $16a^2-40ab+25b^2$，(b) $12a-15b-16a^2+40ab-25b^2$.

官方逐步分數：
- (a) $16a^2-40ab+25b^2=(4a-5b)^2$ —— **1A**
- (b) $=3(4a-5b)-(4a-5b)^2$ —— **1M**（using (a)）
- (b) $=(4a-5b)(3-4a+5b)$ —— **1A**

答案：(a) $(4a-5b)^2$；(b) $(4a-5b)(3-4a+5b)$

### Q3（3 marks）
A pack of sugar is termed *regular* if its weight is measured as $160$ g correct to the nearest $5$ g. Mr. Cheung claims that the total weight of $128$ *regular* packs of sugar can be measured as $20.1$ kg correct to the nearest $0.1$ kg. Is the claim correct? Explain your answer.

官方逐步分數：
- The least possible weight of $128$ *regular* packs of sugar $=(160-2.5)\times128$ —— **1A**
- $=20160$ g
- $=20.16$ kg —— **1A**
- $>20.15$ kg
- $\therefore$ The claim is not correct. —— **1A f.t.**

答案：The claim is not correct（最少總重 $20.16$ kg $>20.15$ kg，不可能量得 $20.1$ kg 準確至最近 $0.1$ kg）。

**評分稿勘誤備註（Q3）**：官方評分稿文字行印作「the least possible weight of **126** *regular* packs」，屬筆誤——原卷及計算均為 $128$（$(160-2.5)\times128=20160$ g）。數學內容無誤。

### Q4（4 marks）
In a farm, the ratio of the number of cows to the number of pigs is $7:4$. If $50$ cows and $30$ pigs are sold, then the ratio of the number of cows to the number of pigs remained in the farm is $11:6$. Find the total number of cows and pigs remained in the farm.

官方逐步分數（主法）：
- 設原本 cows $=7k$、pigs $=4k$ —— **1A**
- $\dfrac{7k-50}{4k-30}=\dfrac{11}{6}$ —— **1M**（accept mistakes in $7k$ and $4k$ only）
- $42k-300=44k-330$；$k=15$ —— **1A**（equivalent with cows $=105$、pigs $=60$）
- Total $=7(15)-50+4(15)-30=85$ —— **1A**

Alternative（官方提供）：
- 設 cows $=c$、pigs $=p$：$\dfrac{c}{p}=\dfrac74$ —— **1A**
- $\dfrac{c-50}{p-30}=\dfrac{11}{6}$ —— **1M**；$6(c-50)=11(p-30)$
- 代入 $c=\frac74p$：$6\left(\frac74p-50\right)=11(p-30)$ —— **1M**
- $p=60$、$c=105$ —— **1A**；Total $=60+105-50-30=85$ —— **1A**

答案：$85$

### Q5（4 marks）
(a) Find the range of values of $x$ which satisfy both $\dfrac{4x}{3}-\dfrac{x-1}{2}>-6$ and $-7(x-2)\ge35$.
(b) How many integers satisfy both inequalities in (a)?

官方逐步分數：
- (a) $\dfrac{4x}{3}-\dfrac{x-1}{2}>-6$：$8x-3x+3>-36$ —— **1M**（removing fractions）
- $x>-\dfrac{39}{5}$ —— **1A**（or *）
- $-7(x-2)\ge35$：$x-2\le-5$；$x\le-3$ ——（*）
- $\therefore$ The solution is $-\dfrac{39}{5}<x\le-3$ —— **1A**
- (b) $5$ integers —— **1A**（only awarded when (a) is correct, or the conclusion in (a) is not attempted）

答案：(a) $-\dfrac{39}{5}<x\le-3$；(b) $5$（即 $-7,-6,-5,-4,-3$）

### Q6（4 marks）
The cost of a bottle of wine is $55\%$ below its marked price. If the bottle of wine is sold at a discount of $40\%$ on its marked price, then the profit is $\$1\,200$.
(a) Find the cost of the bottle of wine.
(b) The owner of the bottle of wine would like to increase the percentage profit to $80\%$. What should be the new discount percentage?

官方逐步分數：
- (a) Let the marked price be $\$m$. Then the cost is $\$0.45m$.
- $m(1-40\%)-0.45m=1200$ —— **1M**（selling $-$ cost $=1200$）
- $0.15m=1200$；$m=8000$
- $\therefore$ The cost is $0.45(8000)=\$3600$ —— **1A**
- (b) The new selling price $=\$3600\times(1+80\%)=\$6480$
- The required discount percentage $=\dfrac{8000-6480}{8000}\times100\%$ —— **1M**
- $=19\%$ —— **1A**

答案：(a) $\$3600$；(b) $19\%$

### Q7（4 marks）
The coordinates of the points $S$ and $T$ are $(3,-6)$ and $(-7,-10)$ respectively. $S$ is rotated clockwise about $O$ through $270^\circ$ to $P$, where $O$ is the origin. $Q$ is the reflection image of $T$ with respect to the vertical line $x=3$.
(a) Write down the coordinates of $P$ and $Q$.
(b) Suppose that $Q$ is translated leftwards by $k$ units to the point $A$ such that $\angle POA=90^\circ$. Find $k$.

官方逐步分數：
- (a) $P(6,3)$ and $Q(13,-10)$ —— **1A + 1A**
- (b) Let the coordinates of $A$ be $(c,-10)$.
- slope of $OP\times$ slope of $OA=-1$（垂直條件）
- $\dfrac{3-0}{6-0}\times\dfrac{-10-0}{c-0}=-1$ —— **1M**（all "$-0$" can be absorbed）
- $c=5$
- $k=13-5=8$ —— **1A**

答案：(a) $P(6,3)$、$Q(13,-10)$；(b) $k=8$

### Q8（5 marks）
In Figure 1, $AC$ and $BD$ intersect at the point $E$. It is given that $AE=BE$ and $\angle DAE=\angle CBE$.
(a) Prove that $\triangle ABC\cong\triangle BAD$.
(b) Let $P$ be a point lying on $EC$ such that $\triangle BEP\sim\triangle DEA$. If $EP=27$ cm, $BC=60$ cm and $ED=75$ cm, find the area of $\triangle BEP$.

官方逐步分數：
- (a) $AB=BA$（common side）；$\angle BAC=\angle ABD$（base $\angle$s, isos. $\triangle$）；$\angle DAE=\angle CBE$（given）
- $\angle BAC+\angle DAE=\angle ABD+\angle CBE$，即 $\angle DAB=\angle CBA$
- $\therefore\ \triangle ABC\cong\triangle BAD$（ASA）
- **Case 1**：Any correct proof with correct reasons —— **2**；**Case 2**：without reasons —— **1**
- (b) 由 (a)：$BC=AD=60$、$BE=AE$
- $\dfrac{BE}{DE}=\dfrac{EP}{EA}$（corr. sides, $\sim\triangle$s）：$\dfrac{BE}{75}=\dfrac{27}{BE}$ —— **1M**
- $BE^2=2025$；$BE=45$ cm
- Note that $\triangle DEA$ is a right-angled triangle（$45^2+60^2=75^2$，$\angle DAE=90^\circ$）。
- $\therefore\ \triangle BEP$ is a right-angled triangle（$\angle BPE=\angle DAE=90^\circ$，corr. $\angle$s, $\sim\triangle$s）。
- $BP=\sqrt{45^2-27^2}=36$
- Area of $\triangle BEP=\dfrac{27\times36}{2}$ —— **1M\***
- $=486$ cm$^2$ —— **1A**
- \* Heron's formula is also accepted（$s=\frac{27+36+45}{2}$、Area $=\sqrt{s(s-27)(s-36)(s-45)}$ with substitution）

答案：(a) ASA 全等；(b) $486$ cm$^2$

**圖形描述（Q8，Figure 1）**：蝶形／沙漏狀，兩三角形共用頂點 $E$。
- $A$ 左上、$B$ 右上（$AB$ 為上邊短邊）、$E$ 中央（$AC$ 與 $BD$ 交點）、$D$ 左下、$C$ 右下。
- 實線：$AB$（上）、$AD$（左斜）、$BC$（右斜）、$AC$（斜貫 $E$）、$BD$（斜貫 $E$）。
- 原圖未畫刻號／角度記號；「not necessarily drawn to scale」。

### Q9（5 marks）
The table below shows the distribution of the numbers of books read by a group of students in last month.

| Number of books read | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|
| Number of students | 11 | 9 | 8 | 8 | 4 |

(a) Write down the mode and the standard deviation of the distribution.
(b) Two students now join the group. It is known that the sum of the number of books they read is $7$ and the range of the distribution remains unchanged.
&nbsp;&nbsp;(i) Mr. Cho claims that the median remains unchanged. Do you agree? Explain your answer.
&nbsp;&nbsp;(ii) Find the mean of the distribution.

官方逐步分數：
- (a) Mode $=2$ —— **1A**
- Standard Deviation $=1.338805001$ —— **1A**（r.t. $1.34$）
- (b)(i) Original median $=3.5$
- Case 1：they read 2 books and 5 books respectively. New median $=3.5$ —— **1M**（consider either case）
- Case 2：they read 3 books and 4 books respectively. New median $=3.5$
- The median remains unchanged. The claim is agreed. —— **1A f.t.**
- (ii) Mean $=\dfrac{2\times11+3\times9+4\times8+5\times8+6\times4+7}{40+2}=\dfrac{76}{21}$ —— **1A** r.t. $3.62$
- \*\* both mean $=\dfrac{76}{21}$ in case 1 and case 2, accepted.

答案：(a) mode $=2$、s.d. $=1.34$（3 s.f.）；(b)(i) 同意；(ii) $\dfrac{76}{21}\approx3.62$

**評分稿勘誤備註（Q9）**：官方評分稿把 s.d. 印作「1.33**88**05001」，數位次序有誤；正確值為
$\sqrt{1.784375}=1.33\mathbf{58}05001\ldots$（取 3 位有效數字同為 $1.34$，答案不變）。
驗算：$\sum fx^2=597$、mean $=3.625$、variance $=\frac{597}{40}-3.625^2=1.784375$。

---

## SECTION A(2)（35 分，Q10–Q14）

### Q10（6 marks）
The stem-and-leaf diagram below shows the distribution of the long jump results (in cm) of some kindergarten students.

| Stem (tens) | Leaf (units) |
|---|---|
| 6 | $a$ &nbsp; 4 &nbsp; 5 &nbsp; 7 &nbsp; 9 &nbsp; 9 |
| 7 | 3 &nbsp; 8 &nbsp; 8 &nbsp; 8 |
| 8 | 0 &nbsp; 0 &nbsp; 4 &nbsp; 4 &nbsp; 7 &nbsp; 9 |
| 9 | 1 &nbsp; 2 &nbsp; 5 &nbsp; $b$ |

It is given that the range of the distribution is half of its mode.
(a) Find the values of $a$ and $b$.（2 marks）
(b) The box-and-whisker diagram below shows the distribution of the long jump results (in cm) of some kindergarten students after the training.
（五數摘要：min $68$、$Q_1$ $78$、median $86$、$Q_3$ $100$、max $107$；軸標籤「Long jump result (cm)」）
&nbsp;&nbsp;(i) Find the change in the inter-quartile range of the distribution due to the training.
&nbsp;&nbsp;(ii) Mr. Lam claims that at least $25\%$ of these students jump longer after the training. Do you agree? Explain your answer.（4 marks）

官方逐步分數：
- (a) Mode $=78$
- Range $=(90+b)-(60+a)=39$ —— **1A**（range $=39$）
- $b-a=9$；$\therefore\ b=9$ and $a=0$ —— **1A**（both）
- (b)(i) Original IQR $=88-69=19$ —— **1A**（either one）
- New IQR $=100-78=22$
- IQR is increased by $3$ —— **1A**（accept $+3$, accept $3$）
- (ii) The upper quartile after training $=100$ cm —— **1A**（for UQ $=100$, $Q_4=99$）
- The longest record before training $=99$ cm $<100$ cm
- $\therefore$ There are at least $25\%$ of the students jump longer.
- $\therefore$ The claim is agreed. —— **1A f.t.**

答案：(a) $a=0$、$b=9$；(b)(i) IQR 增加 $3$；(b)(ii) 同意。

**驗算備註（Q10）**：$a=0$、$b=9$ 時數據為 $60,64,65,67,69,69,73,78,78,78,80,80,84,84,87,89,91,92,95,99$（20 個）。
$Q_1=\frac{69+69}{2}=69$、$Q_3=\frac{87+89}{2}=88$、IQR $=19$；mode $=78$、range $=99-60=39=\frac{78}{2}$ ✓。

### Q11（6 marks）
It is given that $g(x)$ is partly varies as $x^2$ and partly varies as $x$. Suppose that $g(6)=g(12)=-24$.
(a) Find $g(x)$.（3 marks）
(b) Write down the equation of the axis of symmetry of the graph of $y=g(x)$.（1 mark）
(c) Let $k$ be a constant. It is given that the graph of $y=g(x)+k$ is above the $x$-axis. Find the range of the values of $k$.（2 marks）

官方逐步分數：
- (a) Let $g(x)=ax^2+bx$ —— **1A**
- $36a+6b=-24$；$144a+12b=-24$ —— **1M**（either one）
- By solving, $a=\dfrac13$ and $b=-6$ —— **1A**
- $\therefore\ g(x)=\dfrac13x^2-6x$
- (b) $x=9$ —— **1A**
- (c) $\Delta=(-6)^2-4\left(\dfrac13\right)k<0$ —— **1M**（$\Delta<0$，只接受 $\Delta$ 為負；基於錯 (a) 的 $\Delta$ 不給分）
- $k>27$ —— **1A**

答案：(a) $g(x)=\dfrac13x^2-6x$；(b) $x=9$；(c) $k>27$

### Q12（7 marks）
The coordinates of the points $A$ and $B$ are $(-14,0)$ and $(34,0)$ respectively. The circle $\mathcal C$ passes through $A$ and $B$. The radius of $\mathcal C$ is $30$. Denote the centre of $\mathcal C$ by $G$ and $G$ lies in Quadrant I.
(a) Find the equation of $\mathcal C$.（3 marks）
(b) $P$ is a moving point in the rectangular plane such that $AP=GP$. Denote the locus of $P$ by $\Gamma$.
&nbsp;&nbsp;(i) Describe the geometric relationship between $\Gamma$ and $AG$.
&nbsp;&nbsp;(ii) If $\Gamma$ cuts $\mathcal C$ at $Q$ and $R$, Mr. Cheng claims that the area of the quadrilateral $QARG$ is less than $780$. Do you agree? Explain your answer.（4 marks）

官方逐步分數：
- (a) Let the coordinates of $G$ be $(10,k)$ —— **1A**（x-coordinate $=10$）
- $24^2+k^2=30^2$ —— **1M**
- $k=18$（or $k=-18$ rejected）
- The required equation：$(x-10)^2+(y-18)^2=900$ —— **1A**
- (b)(i) $\Gamma$ is the perpendicular bisector of $AG$ —— **1A**
- (ii) $QARG$ is a rhombus. Let $\Gamma$ cuts $AG$ at $M$.
- $MG=15$，$MQ=\sqrt{30^2-15^2}=\sqrt{675}$ —— **1M**
- Area of $QARG=4\left(\dfrac{15\sqrt{675}}{2}\right)\approx779.4228634<780$ —— **1M**
- $\therefore$ The claim is agreed. —— **1A f.t.**
- **Alternative**：解聯立 $\begin{cases}4x+3y=19\\(x-10)^2+(y-18)^2=900\end{cases}$：$R,Q=(-2+9\sqrt3,\,9-12\sqrt3)$ 及 $(-2-9\sqrt3,\,9+12\sqrt3)$ —— **1M**；$RQ=\sqrt{2700}$；Area $=\dfrac{30\times\sqrt{2700}}{2}$（$PQ\times$ radius $\div\,2$）$=779.4228634<780$ —— **1M**；claim agreed —— **1A f.t.**

答案：(a) $(x-10)^2+(y-18)^2=900$；(b)(i) $\Gamma$ 是 $AG$ 的垂直平分線；(b)(ii) 同意（$450\sqrt3\approx779.42<780$）。

**驗算備註（Q12）**：$A(-14,0)$、$B(34,0)$ 中點 $(10,0)$，$G(10,18)$（Quadrant I）；$GA=GB=\sqrt{24^2+18^2}=30$ ✓。
$\Gamma$：$AP=GP$ ⟹ 垂直平分線；$M$ 為 $AG$ 中點、$MG=15$、$MQ=15\sqrt3$；$QARG$ 菱形面積 $=\frac12(AG)(QR)=\frac12(30)(30\sqrt3)=450\sqrt3\approx779.42$ ✓。

### Q13（8 marks）
Let $f(x)=6x^4+ax^3+bx^2+cx-528$, where $a$, $b$ and $c$ are constants. It is given that $f(x)\equiv(x^2+kx-16)(mx^2+11x+n)$, where $k$, $m$ and $n$ are constants. When $f(x)$ is divided by $x+1$ and when $f(x)$ is divided by $x+2$, the two remainders are equal.
(a) Find the values of $k$, $m$ and $n$.（5 marks）
(b) Mr. Cheng claims that the equation $f(x)=0$ has at least 2 irrational roots. Do you agree? Explain your answer.（3 marks）

官方逐步分數：
- (a) $f(x)=mx^4+x^3(kn+11)+x^2(-16m+11k+n)+x(-176+nk)-16n$
- We have $m=6$ and $-16n=-528$ —— **1M**（for $-16n=-528$）
- $n=33$ —— **1A**（both $m$ and $n$）
- $f(-1)=(-k-15)(6-11+33)$，$f(-2)=(-2k-12)(24-22+33)$
- $f(-1)=f(-2)$ —— **1M**（equate）
- $-28k-420=-70k-420$ —— **1A**
- $42k=0$；$k=0$ —— **1A**
- (b) $f(x)=0$：$(x^2-16)(6x^2+11x+33)=0$ —— **1A**
- $(x+4)(x-4)(6x^2+11x+33)=0$ —— **1A**
- $x=-4$ or $x=4$ or $6x^2+11x+33=0$
- $x=\dfrac{-11\pm\sqrt{11^2-4(6)(33)}}{2(6)}$ —— **1M**
- $x=\dfrac{-11\pm\sqrt{-671}}{12}$ which are not real.
- $x=-4$ and $x=4$ are rational roots；$x=\dfrac{-11\pm\sqrt{-671}}{12}$ are not irrational.
- $\therefore$ There are 0 irrational roots. The claim is disagreed. —— **1A f.t.**

答案：(a) $k=0$、$m=6$、$n=33$；(b) 不同意（$0$ 個無理根：$x=\pm4$ 為有理根，$6x^2+11x+33$ 判別式 $<0$ 無實根）。

### Q14（8 marks）
The base of a solid right pyramid $A$ is a square of side $45$ cm. The volume of $A$ is $20\,250$ cm$^3$.
(a) Find the height of the pyramid.（2 marks）
(b) The pyramid is divided into a frustum $P$ and a pyramid $Q$ by a plane which is parallel to its base. It is given that the volume of $P$ is $9\,882$ cm$^3$.
&nbsp;&nbsp;(i) Find the height of $Q$.
&nbsp;&nbsp;(ii) Find the total surface area of $Q$.
&nbsp;&nbsp;(iii) The base of another solid right pyramid $X$ is a square. The height and the total surface area of $X$ are $16$ cm and $1024$ cm$^2$ respectively. Are $Q$ and $X$ similar? Explain your answer.（6 marks）

官方逐步分數：
- (a) Let the required height be $h$ cm. $\dfrac13(45)^2h=20250$ —— **1A**；$h=30$ —— **1A**
- (b)(i) The volume of $Q=20250-9882=10368$ cm$^3$
- Let the height of $Q$ be $H$ cm. $\left(\dfrac{H}{30}\right)^3=\dfrac{10368}{20250}$ —— **1M**（for $\left(\frac{H}{a}\right)^3=\frac{64}{125}$）
- $H=24$ —— **1A**。The height of $Q$ is 24 cm.
- (ii) The length of the side of the base of $Q=45\times\frac45=36$
- Total surface area of $Q=36^2+4\times\dfrac12\times36\times\sqrt{\left(\dfrac{36}{2}\right)^2+24^2}$ —— **1M**（finding the height of a lateral face）
- $=3456$ cm$^2$ —— **1A**
- (iii) $\dfrac{\text{total surface area of X}}{\text{total surface area of Q}}=\dfrac{1024}{3456}=\dfrac{8}{27}$ —— **1M**（either fraction）
- $\left(\dfrac{\text{height of X}}{\text{height of Q}}\right)^2=\left(\dfrac{16}{24}\right)^2=\dfrac49\ne\dfrac{8}{27}$
- $\therefore\ X$ and $Q$ are not similar. —— **1A f.t.**

答案：(a) $30$ cm；(b)(i) $24$ cm；(ii) $3456$ cm$^2$；(iii) 不相似（$\frac{8}{27}\ne\frac49$）。

---

## SECTION B（35 分，Q15–Q19）

### Q15（4 marks）
In a bag, there are 3 white marbles and 5 grey marbles. From the bag, 2 marbles are randomly chosen at the same time.
(a) Find the probability that the 2 marbles chosen are of the same colour.（2 marks）
(b) In a box, there are 7 white marbles and 2 grey marbles. The 2 marbles chosen from the bag are put into the box and then 4 marbles are randomly chosen at the same time from the box. Find the probability that the 4 marbles chosen are of the same colour.（2 marks）

官方逐步分數：
- (a) Required Probability $=\dfrac{C_2^3+C_2^5}{C_2^8}$ —— **1A**；$=\dfrac{13}{28}$ —— **1A**（r.t. $0.464$）
- (b) Required Probability
  $=\dfrac{C_2^3}{C_2^8}\times\dfrac{C_4^9}{C_4^{11}}+\dfrac{C_2^5}{C_2^8}\times\dfrac{C_4^7+C_4^4}{C_4^{11}}+\dfrac{C_1^3C_1^5}{C_2^8}\times\dfrac{C_4^8}{C_4^{11}}$（等價寫法之一，另見 $(1-\frac{13}{28})\times\frac{C_4^8}{C_4^{11}}$ 作第三項）—— **1M**（correct p1 or p2 or p3+p, where $0<p<1$）
- $=\dfrac{9}{220}+\dfrac{3}{77}+\dfrac{5}{44}$
- $=\dfrac{149}{770}$ —— **1A**（r.t. $0.194$）

答案：(a) $\dfrac{13}{28}$；(b) $\dfrac{149}{770}$

**驗算備註（Q15）**：盒內原 7 白 2 灰。袋抽兩白 → 9白2灰：$P=\frac{3}{28}\cdot\frac{C_4^9}{C_4^{11}}=\frac9{220}$；
兩灰 → 7白4灰：$P=\frac{5}{14}\cdot\frac{C_4^7+C_4^4}{C_4^{11}}=\frac3{77}$；一白一灰 → 8白3灰：$P=\frac{15}{28}\cdot\frac{C_4^8}{C_4^{11}}=\frac5{44}$。
合計 $\frac9{220}+\frac3{77}+\frac5{44}=\frac{149}{770}$ ✓。

### Q16（5 marks）
Two straight lines $L_1$ and $L_2$ cut the $y$-axis at points $A$ and $B$ respectively. $L_1$ and $L_2$ intersect at $C(12,28)$. The equation of $L_2$ is $2x-y+4=0$. It is given that $AC=AB$.
(a) Find the equation of $L_1$.（2 marks）
(b) Let $D$ be the region (including the boundary) bounded by $L_1$, $L_2$, $x=8$ and the $y$-axis.
&nbsp;&nbsp;(i) It is given that $D$ represents the solution of a system of inequalities. Find the system of inequalities.
&nbsp;&nbsp;(ii) Let $F=-4x+5y$, where $(x,y)$ is a point lying in $D$. Find the greatest value of $F$.（3 marks）

官方逐步分數：
- (a) Let the coordinates of $A$ be $(0,k)$.
- $(k-4)^2=12^2+(28-k)^2$ —— **1M**
- $k^2-8k+16=144+784-56k+k^2$；$k=19$
- Equation of $L_1$：$y=\dfrac{28-19}{12-0}x+19$，即 $y=\dfrac34x+19$ —— **1A**（or $3x-4y+76=0$）
- (b)(i) The required system of inequalities：$\begin{cases}2x-y+4\le0\\3x-4y+76\ge0\\0\le x\le8\end{cases}$ —— **1A**（or equivalent）
- (ii) Note that the vertices of $D$ are $(0,4)$, $(0,19)$, $(8,20)$ and $(8,25)$.
- When $x=0,y=4$：$F=20$；$x=0,y=19$：$F=95$；$x=8,y=20$：$F=68$；$x=8,y=25$：$F=93$ —— **1M**（test either one point^）
- $\therefore$ The greatest value of $F$ is $95$ —— **1A f.t.**（only awarded after testing all 4 vertices）
- ^ don't accept any point in Quadrant II, III, IV and $(0,0)$

答案：(a) $y=\dfrac34x+19$；(b)(i) $2x-y+4\le0$、$3x-4y+76\ge0$、$0\le x\le8$；(b)(ii) $95$

### Q17（7 marks）
It is given that $\begin{cases}\log_2x+\log_2y=1\\[2pt] \log_x16-\log_4y=-5\end{cases}$.
(a) Let $u=\log_4y$. Prove that $2u^2-11u+9=0$.（2 marks）
(b) The 1st term, the 2nd term and the 3rd term of an arithmetic sequence are $\dfrac1x$, $384$ and $y$ respectively.
&nbsp;&nbsp;(i) Find the values of $x$ and $y$.
&nbsp;&nbsp;(ii) Find the least value of $n$ such that the sum of the first $n$ terms of the sequence is greater than $10^5$.（5 marks）

官方逐步分數：
- (a) 換底：$\log_2x+\dfrac{\log_2y}{\log_42}=1$（即 $\log_2x+2\log_4y=1$）及 $\dfrac{\log_4{16}}{\log_4{x}}-\log_4y=-5$ —— **1M**（changing base）
- Let $u=\log_4y$. We then have $\log_2x=1-2u$
- $\dfrac{4}{1-2u}-u=-5$（因 $\dfrac{\log_4{16}}{\log_4{x}}=\dfrac{2}{(1-2u)/2}$）
- $4+2u^2-u=-5+10u$
- $2u^2-11u+9=0$ —— **1**
- (b)(i) $(2u-9)(u-1)=0$；$u=\dfrac92$ or $u=1$
- When $u=\dfrac92$：$x=\dfrac1{256}$ and $y=2^9$；$256,384,512$ is an arithmetic sequence. —— **1M**（either pair）
- When $u=1$：$x=\dfrac12$ and $y=4$；$2,384,4$ is impossible to be an arithmetic sequence.
- $\therefore\ x=\dfrac1{256}$ and $y=512$ —— **1A f.t.**
- (ii) 首項 $256$、公差 $128$。
- $\dfrac n2\left[2(256)+128(n-1)\right]>10^5$ —— **1M**（accept 256, 128 is wrong）
- $128n^2+384n-2\times10^5>0$
- $n>38.05692101$ or $n<-41.05692101$ —— **1M**（for solving quadratic inequality）
- $\therefore$ The least possible value of $n$ is $39$ —— **1A**

答案：(b)(i) $x=\dfrac1{256}$、$y=512$；(ii) $39$

**驗算備註（Q17）**：$u=\frac92$ 時 $\log_2x=1-9=-8\Rightarrow x=2^{-8}=\frac1{256}$、$y=4^{9/2}=512$；
等差檢驗 $256,384,512$（公差 128）✓。$S_n=\frac n2[512+128(n-1)]=64n^2+192n>10^5$
$\Rightarrow n^2+3n-1562.5>0\Rightarrow n>\frac{-3+\sqrt{6259}}{2}\approx38.057\Rightarrow n_{\min}=39$ ✓。

### Q18（8 marks）
(a) $ABC$ is a thin triangular metal sheet, where $AC=34$ cm and $\angle CAB=75^\circ$ and $\angle ACB=58^\circ$. Find $AB$.（2 marks）
(b) The metal sheet $ABC$ described in (a) is now given. Let $D$ and $E$ be the points on $AC$ and $BC$ respectively where $CD<AD$. The metal sheet is folded along $DE$ such that $CD$ is perpendicular to the plane $ABED$. Three metal sheets are placed to this folded metal sheet to form a pyramid (see Figure 2). If the distance between $A$ and $C$ is $26$ cm and $P$ is a point on $AB$ such that $CP\perp AB$.
&nbsp;&nbsp;(i) Find the angle between the plane $CAB$ and $ABED$.
&nbsp;&nbsp;(ii) Does the angle between $CB$ and $ABED$ exceed $14^\circ$? Explain your answer.（6 marks）

官方逐步分數：
- (a) $\dfrac{34}{\sin(180^\circ-75^\circ-58^\circ)}=\dfrac{AB}{\sin58^\circ}$ —— **1A**
- $AB=39.42502131$ cm —— **1A**（r.t. $39.4$）
- (b)(i) $CD$ is perpendicular to the plane $ABED$；$CP\perp AB$。
- By the theorem of three perpendiculars, $DP\perp AB$.
- $\therefore\ \angle CPD$ is the required angle —— **1A**
- $AD^2+CD^2=AC^2$：$(34-CD)^2+CD^2=26^2$ —— **1M**
- $2CD^2-68CD+480=0$；$CD=24$ cm（rejected）or $CD=10$ cm；$AD=34-10=24$ cm
- $\dfrac{DP}{24}=\sin75^\circ$ —— **1A**；$DP=23.18221983$
- $\tan\angle CPD=\dfrac{10}{23.18221983}$；$\angle CPD=23.33368024^\circ$ —— **1A**（r.t. $23.3^\circ$）
- (ii) $BD^2=AD^2+AB^2-2(AD)(AB)\cos75^\circ$ —— **1A**；$BD=40.50361564$
- The required angle is $\angle CBD$.
- $\tan\angle CBD=\dfrac{10}{40.50361564}$；$\angle CBD=13.86849613^\circ<14^\circ$
- $\therefore$ It does not exceed $14^\circ$ —— **1A f.t.**

答案：(a) $AB=39.4$ cm（3 s.f.）；(b)(i) $23.3^\circ$（3 s.f.）；(b)(ii) 不超過（$13.9^\circ<14^\circ$）。

**評分稿勘誤備註（Q18）**：官方評分稿 (b)(ii) 把所求角印作「$\tan\angle CPD=\frac{10}{40.50361564}$、$\angle CPD=13.86849613^\circ$」，屬標註筆誤——該兩式實為 $\angle CBD$（$CB$ 與平面 $ABED$ 的夾角；$\angle CPD$ 是 (b)(i) 的 $23.3^\circ$）。計算與答案（$13.9^\circ<14^\circ$，不超過）不受影響。

**圖形描述（Q18，Figure 2）**：摺疊後的金屬片金字塔。
- $C$ 頂點（最高）；$A$ 左下、$B$ 右下（$AB$ 為底邊）；$D$ 在內側偏上（摺線端點，$D$ 在 $AC$ 上）；$E$ 右側偏下（$E$ 在 $BC$ 上）。
- 實線：$AC$（左長稜）、$CB$（中間稜）、$AB$（底）、$CE$（右上稜）、$EB$（右稜）。
- 虛線（被遮）：$AD$、$DE$（摺線）、$CD$（垂直於平面 $ABED$ 的摺起稜）。

### Q19（11 marks）
Let $f(x)=2x^2-8mx+12x+8m^2-4m+13$, where $m$ is a real constant. Denote the vertex of the graph of $y=f(x)$ by $P$.
(a) Using the method of completing the square, express the coordinates of $P$ in terms of $m$.（2 marks）
(b) Describe the geometric meaning represented by transforming $f(x)$ to $\mathrm f\left(-\dfrac14x\right)$.（1 mark）
(c) Denote the vertex of the graph of $y=\mathrm f\left(-\dfrac14x\right)$ by $Q$. Let $(a_1,b_1)$ and $(a_2,b_2)$ be the coordinates of $P$ and $Q$ respectively. It is given that $a_1$, $a_2$, $(b_1+a_1)$ is a geometric sequence. Find the coordinates of $P$ and $Q$.（3 marks）
(d) The coordinates of $A$ and $B$ are $(t,96)$ and $(t^2+16,0)$, where $t$ is a positive constant. It is given that $P$ is the in-centre of $\triangle QAB$.
&nbsp;&nbsp;(i) Find the value of $t$.
&nbsp;&nbsp;(ii) Denote the radius of the inscribed circle and circumcircle of $\triangle QAB$ by $r$ and $R$. Mr. Tsang claims that $R>4r$. Is the claim correct? Explain your answer.（5 marks）

官方逐步分數：
- (a) $f(x)=2\left[x^2+2(-2m+3)x+(-2m+3)^2-(-2m+3)^2\right]+8m^2-4m+13$ —— **1M**
- $=2\left[x+(-2m+3)\right]^2+20m-5$
- The coordinates of $P$ are $(2m-3,\ 20m-5)$ —— **1A**（$x_P,y_P$）
- (b) $f(x)$ is reflected about the $y$-axis and enlarged along the $x$-axis to 4 times the original —— **1A**（or vice versa；Accept: with respect to）
- (c) The coordinates of $Q$ are $(-8m+12,\ 20m-5)$ —— **1M**（$-4x_a,\ y_a$）
- $-4=\dfrac{20m-5+2m-3}{-8m+12}$ —— **1M**（公比 $=-4$：$-8m+12=-4(2m-3)$）
- $32m-48=22m-8$；$10m=40$；$m=4$
- $\therefore$ We have $P(5,75)$ and $Q(-20,75)$ —— **1A**（both）
- **Alternative**（did not realize common ratio $=-4$）：$\dfrac{-8m+12}{2m-3}=\dfrac{20m-5+2m-3}{-8m+12}$ —— **1M**；$(8m-12)^2=(22m-8)(2m-3)$；$20m^2-110m+120=0$；$m=4$ or $m=1.5$（rejected，from denominator）—— $\therefore P(5,75)$、$Q(-20,75)$ —— **1A**（both）
- (d)(i) Note that $PQ$ is horizontal（兩頂點 $y$ 相同）。
- $\tan\angle AQP=\dfrac{96-75}{t-(-20)}$，$\tan\angle BQP=\dfrac{75-0}{t^2+16-(-20)}$ —— **1M**（either one）
- $PQ$ 是 $\angle AQB$ 的角平分線（$P$ 為 $\triangle QAB$ 內心，內心在頂點 $Q$ 的角平分線上）：$\angle AQP=\angle BQP$
- $\dfrac{21}{t+20}=\dfrac{75}{t^2+36}$ —— **1A**
- $21t^2+756=75t+1500$；$21t^2-75t-744=0$；$t=8$ or $t=-\dfrac{31}{7}$（rejected）—— **1A**
- (ii) $\tan\angle AQP=\dfrac34$，故 $\sin\angle AQP=\dfrac35$
- $\dfrac{r}{QP}=\sin\angle AQP$：$\dfrac r{25}=\dfrac35$，$r=15$ —— **1A**（either radius）
  （$QP=25$ 由 $P(5,75)$、$Q(-20,75)$；即內半徑 $=P$ 到直線 $QA$ 的距離 $=QP\sin\angle AQP$）
- Note that $\triangle QAB$ is a right-angled triangle where $\angle QAB=90^\circ$（$\vec{QA}\cdot\vec{AB}=28\times72+21\times(-96)=0$）。
- The circumcentre of $\triangle QAB$ is the mid-point of $QB$.
- $\therefore\ R=\dfrac{\sqrt{75^2+100^2}}{2}=\dfrac{125}{2}>4(15)$ —— **1A f.t.**
- $\therefore$ The claim is agreed.

答案：(a) $P(2m-3,\ 20m-5)$；(b) 沿 $y$ 軸反射並沿 $x$ 軸放大至 4 倍；(c) $P(5,75)$、$Q(-20,75)$；(d)(i) $t=8$；(ii) 同意（$R=\frac{125}{2}=62.5>4r=60$）。

**評分稿勘誤／標註備註（Q19）**：
1. 官方評分稿 (d)(i) 把兩個角印作「$\angle APQ$」「$\angle BPQ$」，但所比較的其實是頂點 $Q$ 處的角（$\angle AQP$ 與 $\angle BQP$；$P$ 為內心 ⟹ $QP$ 平分 $\angle AQB$）。分子分母的數值與方程 $\frac{21}{t+20}=\frac{75}{t^2+36}$ 正確，$t=8$ 不受影響。
2. (d)(ii) 的 $\frac r{25}=\frac35$ 中，$25$ 為 $QP$ 之長（$P(5,75)$、$Q(-20,75)$）；完整表述為內半徑 $r=QP\sin\angle AQP=25\times\frac35=15$。
3. 官方 (d)(ii) 稱「$\triangle QAB$ 為直角三角形，$\angle QAB=90^\circ$」——驗算成立（$\vec{QA}=(28,21)$、$\vec{AB}=(72,-96)$，點積為 0）。

---

## 全卷核對

- 題數：19；總分：A(1) 3+3+3+4+4+4+4+5+5 = 35；A(2) 6+6+7+8+8 = 35；B 4+5+7+8+11 = 35；合計 105 ✓
- 評分稿標記加總與各題分數一致（Q7 曾疑有 1M 重複，放大核對後確認為單一 1M，共 4 分 ✓）。
- 官方評分備註／勘誤：Q3（文字 126 應為 128，計算無誤）、Q9（s.d. 印刷數位錯序，3 s.f. 答案不變）、
  Q18（(b)(ii) 角標註 $\angle CPD$ 應為 $\angle CBD$，計算無誤）、Q19（(d) 角標註 $\angle APQ/\angle BPQ$ 實為 $\angle AQP/\angle BQP$，計算無誤）。
