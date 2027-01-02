import type {
  BilingualText,
  MultipleChoiceQuestion,
  PracticeQuestion,
  Subchapter,
  WorkedExample,
} from "../types";

const bi = (en: string, id: string): BilingualText => ({ en, id });

const mcq = (
  id: string,
  prompt: BilingualText,
  options: [string, BilingualText][],
  answer: string,
  explanation: BilingualText,
): MultipleChoiceQuestion => ({
  id,
  type: "mcq",
  prompt,
  choices: options.map(([key, text]) => ({ id: key, text })),
  answer,
  explanation,
});

const short = (
  id: string,
  prompt: BilingualText,
  answer: string,
  explanation: BilingualText,
): PracticeQuestion => ({ id, type: "short", prompt, answer, explanation });

const tf = (
  id: string,
  prompt: BilingualText,
  answer: boolean,
  explanation: BilingualText,
): PracticeQuestion => ({ id, type: "true-false", prompt, answer, explanation });

const essay = (
  id: string,
  prompt: BilingualText,
  answer: BilingualText,
  steps: BilingualText[],
): PracticeQuestion => ({
  id,
  type: "essay",
  prompt,
  answer,
  steps,
  explanation: answer,
});

const example = (
  title: BilingualText,
  problem: BilingualText,
  steps: BilingualText[],
  answer: BilingualText,
): WorkedExample => ({ title, problem, steps, answer });

export const chapterThree: Subchapter[] = [
  {
    slug: "derivatives-polynomials-exponentials",
    number: "3.1",
    title: bi("Derivatives of Polynomials and Exponential Functions", "Turunan Polinom dan Fungsi Eksponensial"),
    summary: bi(
      "Build derivative rules for constants, powers, sums, differences, and exponential functions, then apply them to polynomials and rates of growth.",
      "Bangun aturan turunan untuk konstanta, pangkat, jumlah, selisih, dan fungsi eksponensial, lalu terapkan pada polinom serta laju pertumbuhan.",
    ),
    vocabulary: [
      bi("Power rule", "Aturan pangkat"),
      bi("Constant function", "Fungsi konstan"),
      bi("Exponential function", "Fungsi eksponensial"),
      bi("Natural exponential function", "Fungsi eksponensial natural"),
    ],
    concepts: [
      bi("A derivative measures instantaneous rate of change; for a power $x^n$, the power rule reduces the exponent and leaves $n$ as a multiplier.", "Turunan mengukur laju perubahan sesaat; untuk pangkat $x^n$, aturan pangkat menurunkan eksponen dan menjadikan $n$ sebagai pengali."),
      bi("Differentiation is linear: constants may be factored out, and the derivative of a sum or difference is the sum or difference of the derivatives.", "Pendiferensialan bersifat linear: konstanta dapat dikeluarkan, dan turunan jumlah atau selisih sama dengan jumlah atau selisih turunannya."),
      bi("For $a>0$ and $a\\ne1$, the function $a^x$ changes by a factor $a$ per unit, with derivative $a^x\\ln a$.", "Untuk $a>0$ dan $a\\ne1$, fungsi $a^x$ berubah dengan faktor $a$ per satuan, dengan turunan $a^x\\ln a$."),
      bi("The natural base $e$ is defined by the property that $e^x$ has slope exactly $e^x$ at every $x$, so $(e^x)'=e^x$.", "Basis natural $e$ ditentukan oleh sifat $e^x$ memiliki kemiringan tepat $e^x$ pada setiap $x$, sehingga $(e^x)'=e^x$."),
    ],
    mustKnow: [
      bi("$(c)'=0$ and $(cx)'=c$.", "$(c)'=0$ dan $(cx)'=c$."),
      bi("$(x^n)'=nx^{n-1}$ for real exponents where the power is differentiable.", "$(x^n)'=nx^{n-1}$ untuk eksponen real di mana pangkat itu terdiferensialkan."),
      bi("$(cf)'=cf'$ and $(f\\pm g)'=f'\\pm g'$.", "$(cf)'=cf'$ dan $(f\\pm g)'=f'\\pm g'$."),
      bi("$(e^x)'=e^x$ and $(a^x)'=a^x\\ln a$.", "$(e^x)'=e^x$ dan $(a^x)'=a^x\\ln a$."),
    ],
    formulas: [
      bi("Constant rule: $\\dfrac{d}{dx}(c)=0$.", "Aturan konstanta: $\\dfrac{d}{dx}(c)=0$."),
      bi("Power rule: $\\dfrac{d}{dx}(x^n)=nx^{n-1}$.", "Aturan pangkat: $\\dfrac{d}{dx}(x^n)=nx^{n-1}$."),
      bi("Linear combination: $\\dfrac{d}{dx}(cf(x)+g(x))=cf'(x)+g'(x)$.", "Kombinasi linear: $\\dfrac{d}{dx}(cf(x)+g(x))=cf'(x)+g'(x)$."),
      bi("Exponential rule: $\\dfrac{d}{dx}(a^x)=a^x\\ln a$.", "Aturan eksponensial: $\\dfrac{d}{dx}(a^x)=a^x\\ln a$."),
      bi("Natural exponential: $\\dfrac{d}{dx}(e^x)=e^x$.", "Eksponensial natural: $\\dfrac{d}{dx}(e^x)=e^x$."),
    ],
    examples: [
      example(
        bi("Differentiate a polynomial", "Mendiferensialkan polinom"),
        bi("Find $f'(x)$ for $f(x)=4x^5-3x^2+7x-10$.", "Tentukan $f'(x)$ untuk $f(x)=4x^5-3x^2+7x-10$."),
        [
          bi("Differentiate $4x^5$: $4(5x^4)=20x^4$.", "Turunkan $4x^5$: $4(5x^4)=20x^4$."),
          bi("Differentiate $-3x^2+7x-10$: $-6x+7+0$.", "Turunkan $-3x^2+7x-10$: $-6x+7+0$."),
          bi("Combine the terms without changing exponents in the original function.", "Gabungkan suku-sukunya tanpa mengubah eksponen pada fungsi asal."),
        ],
        bi("$f'(x)=20x^4-6x+7$.", "$f'(x)=20x^4-6x+7$."),
      ),
      example(
        bi("Use exponential derivative rules", "Menggunakan aturan turunan eksponensial"),
        bi("Find $g'(x)$ for $g(x)=3e^x+2^x$.", "Tentukan $g'(x)$ untuk $g(x)=3e^x+2^x$."),
        [
          bi("The factor $3$ remains with $e^x$: $(3e^x)'=3e^x$.", "Faktor $3$ tetap bersama $e^x$: $(3e^x)'=3e^x$."),
          bi("Apply the general exponential rule: $(2^x)'=2^x\\ln2$.", "Gunakan aturan eksponensial umum: $(2^x)'=2^x\\ln2$."),
          bi("Add the two differentiated terms.", "Jumlahkan kedua suku hasil turunan."),
        ],
        bi("$g'(x)=3e^x+2^x\\ln2$.", "$g'(x)=3e^x+2^x\\ln2$."),
      ),
    ],
    questions: [
      mcq("c31-01", bi("What is the derivative of $f(x)=x^7$?", "Berapa turunan $f(x)=x^7$?"), [["a",bi("$7x^6$","$7x^6$")],["b",bi("$x^6$","$x^6$")],["c",bi("$7x^7$","$7x^7$")],["d",bi("$x^8/8$","$x^8/8$")]], "a", bi("The power rule gives $7x^{7-1}=7x^6$.","Aturan pangkat memberi $7x^{7-1}=7x^6$.")),
      mcq("c31-02", bi("What is $(d/dx)(5x^3-2x+9)$?", "Berapa $(d/dx)(5x^3-2x+9)$?"), [["a",bi("$15x^2-2$","$15x^2-2$")],["b",bi("$5x^2-2$","$5x^2-2$")],["c",bi("$15x^2-2x$","$15x^2-2x$")],["d",bi("$15x^3-2$","$15x^3-2$")]], "a", bi("Differentiate term by term; the derivative of $9$ is zero.","Turunkan suku demi suku; turunan $9$ adalah nol.")),
      mcq("c31-03", bi("Which expression is $(d/dx)(e^x+4^x)$?", "Manakah yang merupakan $(d/dx)(e^x+4^x)$?"), [["a",bi("$e^x+4^x$","$e^x+4^x$")],["b",bi("$e^x+4^x\\ln4$","$e^x+4^x\\ln4$")],["c",bi("$xe^x+4^x$","$xe^x+4^x$")],["d",bi("$e^x+4x^3$","$e^x+4x^3$")]], "b", bi("$e^x$ keeps $e^x$, and $(4^x)'=4^x\\ln4$.","$e^x$ tetap $e^x$, sedangkan $(4^x)'=4^x\\ln4$.")),
      short("c31-04", bi("Evaluate $f'(2)$ if $f(x)=3x^2-5x+1$.","Hitung $f'(2)$ jika $f(x)=3x^2-5x+1$."), "7", bi("$f'(x)=6x-5$, so $f'(2)=12-5=7$.","$f'(x)=6x-5$, sehingga $f'(2)=12-5=7$.")),
      short("c31-05", bi("What is $g'(0)$ for $g(x)=5e^x+2x^4$?","Berapa $g'(0)$ untuk $g(x)=5e^x+2x^4$?"), "5", bi("$g'(x)=5e^x+8x^3$, and $g'(0)=5$.","$g'(x)=5e^x+8x^3$, sehingga $g'(0)=5$.")),
      tf("c31-06", bi("For $h(x)=x^3+x^{-2}$, $h'(x)=3x^2-2x^{-3}$.","Untuk $h(x)=x^3+x^{-2}$, $h'(x)=3x^2-2x^{-3}$."), true, bi("Apply the power rule to both exponents: $3x^2$ and $-2x^{-3}$.","Terapkan aturan pangkat pada kedua eksponen: $3x^2$ dan $-2x^{-3}$.")),
      tf("c31-07", bi("The derivative of $a^x$ is $a^x$ for every positive base $a$.","Turunan $a^x$ adalah $a^x$ untuk setiap basis positif $a$."), false, bi("Only the natural base $e$ satisfies $(e^x)'=e^x$; in general $(a^x)'=a^x\\ln a$.","Hanya basis natural $e$ yang memenuhi $(e^x)'=e^x$; umumnya $(a^x)'=a^x\\ln a$.")),
      essay("c31-08", bi("Explain why $(f+g)'=f'+g'$ without differentiating both functions as a single product.","Jelaskan mengapa $(f+g)'=f'+g'$ tanpa memandang kedua fungsi sebagai satu perkalian."), bi("The difference quotient separates by addition. Each part approaches $f'(x)$ or $g'(x)$, so the sum approaches $f'(x)+g'(x)$.","Hasil bagi selisih dapat dipisahkan menurut penjumlahan. Masing-masing bagian mendekati $f'(x)$ atau $g'(x)$, sehingga jumlahnya mendekati $f'(x)+g'(x)$."), [bi("Write the sum difference quotient.","Tuliskan hasil bagi selisih untuk jumlah."),bi("Split it into two difference quotients.","Pisahkan menjadi dua hasil bagi selisih."),bi("Take the limit of each quotient and add the limits.","Ambil limit setiap hasil bagi lalu jumlahkan limitnya.")]),
      essay("c31-09", bi("Create a polynomial $p(x)$ with $p'(x)=6x^2-8x+3$, and verify it.","Buat polinom $p(x)$ dengan $p'(x)=6x^2-8x+3$, lalu verifikasi."), bi("One antiderivative is $p(x)=2x^3-4x^2+3x+C$. Differentiating gives the requested derivative; $C$ may be any constant.","Salah satu antiturunan adalah $p(x)=2x^3-4x^2+3x+C$. Pendiferensialan menghasilkan turunan yang diminta; $C$ boleh konstanta apa pun."), [bi("Integrate each power backward.","Integralkan setiap pangkat secara mundur."),bi("Add an arbitrary constant.","Tambahkan konstanta sembarang."),bi("Differentiate to verify.","Turunkan untuk memverifikasi.")]),
      mcq("c31-10", bi("If $y=10$, what is $y'$?","Jika $y=10$, berapa $y'$?"), [["a",bi("$10$","$10$")],["b",bi("$1$","$1$")],["c",bi("$0$","$0$")],["d",bi("$x$","$x$")]], "c", bi("A constant graph is horizontal, so its slope is zero.","Grafik konstanta mendatar, sehingga kemiringannya nol.")),
    ],
  },
  {
    slug: "product-quotient-rules",
    number: "3.2",
    title: bi("The Product and Quotient Rules", "Aturan Produk dan Aturan Hasil Bagi"),
    summary: bi(
      "Differentiate products and quotients by using both factors, preserving their order in products and the denominator-subtraction structure in quotients.",
      "Turunkan perkalian dan pembagian dengan memakai kedua faktornya, mempertahankan urutan pada perkalian serta struktur pengurangan penyebut pada hasil bagi.",
    ),
    vocabulary: [
      bi("Product rule", "Aturan perkalian"),
      bi("Quotient rule", "Aturan hasil bagi"),
      bi("Numerator", "Pembilang"),
      bi("Denominator", "Penyebut"),
    ],
    concepts: [
      bi("The product rule adds the derivative of the first factor times the second factor and the first factor times the derivative of the second.", "Aturan perkalian menjumlahkan turunan faktor pertama dikali faktor kedua dengan faktor pertama dikali turunan faktor kedua."),
      bi("The quotient rule differentiates a fraction but never simply differentiates numerator and denominator separately.", "Aturan hasil bagi membedakan pecahan, tetapi tidak sekadar membedakan pembilang dan penyebut secara terpisah."),
      bi("Before choosing a rule, simplify constants or rewrite an algebraic fraction; simplification can avoid unnecessary quotient-rule work.", "Sebelum memilih aturan, sederhanakan konstanta atau tulis ulang pecahan aljabar; penyederhanaan dapat menghindari pekerjaan aturan hasil bagi."),
      bi("Every quotient requires the denominator to be nonzero at the input being evaluated.", "Setiap hasil bagi mensyaratkan penyebut tidak nol pada input yang dihitung."),
    ],
    mustKnow: [
      bi("$(fg)'=f'g+fg'$.", "$(fg)'=f'g+fg'$."),
      bi("$(f/g)'=(gf'-fg')/g^2$ in the form $(g f'-f g')/g^2$.", "$(f/g)'=(gf'-fg')/g^2$, atau $(g f'-f g')/g^2$."),
      bi("Keep factor order in product-rule terms.", "Pertahankan urutan faktor pada suku-suku aturan perkalian."),
      bi("The quotient rule has derivative of numerator first and derivative of denominator second.", "Aturan hasil bagi memuat turunan pembilang dahulu dan turunan penyebut sesudahnya."),
    ],
    formulas: [
      bi("Product rule: $(fg)'=f'g+fg'$.", "Aturan perkalian: $(fg)'=f'g+fg'$."),
      bi("Quotient rule: $\\left(\\dfrac f g\\right)'=\\dfrac{gf'-fg'}{g^2}$.", "Aturan hasil bagi: $\\left(\\dfrac f g\\right)'=\\dfrac{gf'-fg'}{g^2}$."),
      bi("When $c$ is constant, $(cf)'=cf'$ and $(c/g)'=-cg'/g^2$.", "Saat $c$ konstan, $(cf)'=cf'$ dan $(c/g)'=-cg'/g^2$."),
      bi("A quotient is differentiable wherever numerator and denominator are differentiable and $g\\ne0$.", "Suatu hasil bagi terdiferensialkan ketika pembilang dan penyebut terdiferensialkan serta $g\\ne0$."),
    ],
    examples: [
      example(
        bi("Apply the product rule", "Menerapkan aturan perkalian"),
        bi("Find $F'(x)$ for $F(x)=(x^2+1)e^x$.", "Tentukan $F'(x)$ untuk $F(x)=(x^2+1)e^x$."),
        [
          bi("Set $f=x^2+1$ and $g=e^x$, so $f'=2x$ and $g'=e^x$.", "Misalkan $f=x^2+1$ dan $g=e^x$, sehingga $f'=2x$ dan $g'=e^x$."),
          bi("Apply $(fg)'=f'g+fg'$: $F'=2xe^x+(x^2+1)e^x$.", "Terapkan $(fg)'=f'g+fg'$: $F'=2xe^x+(x^2+1)e^x$."),
          bi("Factor $e^x$: $F'=e^x(x^2+2x+1)=e^x(x+1)^2$.", "Faktorkan $e^x$: $F'=e^x(x^2+2x+1)=e^x(x+1)^2$."),
        ],
        bi("$F'(x)=e^x(x+1)^2$.", "$F'(x)=e^x(x+1)^2$."),
      ),
      example(
        bi("Apply the quotient rule", "Menerapkan aturan hasil bagi"),
        bi("Find $H'(x)$ for $H(x)=\\dfrac{x^2+1}{x-3}$.", "Tentukan $H'(x)$ untuk $H(x)=\\dfrac{x^2+1}{x-3}$."),
        [
          bi("Let $f=x^2+1$ and $g=x-3$, giving $f'=2x$ and $g'=1$.", "Misalkan $f=x^2+1$ dan $g=x-3$, sehingga $f'=2x$ dan $g'=1$."),
          bi("Use $H'=(gf'-fg')/g^2$: $H'=\\dfrac{(x-3)(2x)-(x^2+1)(1)}{(x-3)^2}$.", "Gunakan $H'=(gf'-fg')/g^2$: $H'=\\dfrac{(x-3)(2x)-(x^2+1)(1)}{(x-3)^2}$."),
          bi("Expand and simplify: $H'=\\dfrac{x^2-6x-1}{(x-3)^2}$.", "Kembangkan dan sederhanakan: $H'=\\dfrac{x^2-6x-1}{(x-3)^2}$."),
        ],
        bi("$H'(x)=\\dfrac{x^2-6x-1}{(x-3)^2}$, $x\\ne3$.", "$H'(x)=\\dfrac{x^2-6x-1}{(x-3)^2}$, $x\\ne3$."),
      ),
    ],
    questions: [
      mcq("c32-01",bi("For $F(x)=x^2e^x$, which expression is $F'(x)$?","Untuk $F(x)=x^2e^x$, manakah $F'(x)$?"),[["a",bi("$2xe^x$","$2xe^x$")],["b",bi("$x^2e^x$","$x^2e^x$")],["c",bi("$e^x(x^2+2x)$","$e^x(x^2+2x)$")],["d",bi("$e^x(x^2-2x)$","$e^x(x^2-2x)$")]],"c",bi("The product rule gives $(2x)e^x+x^2e^x$.","Aturan perkalian memberi $(2x)e^x+x^2e^x$.")),
      mcq("c32-02",bi("What is the quotient-rule numerator for $f(x)/g(x)$?","Berapa pembilang aturan hasil bagi untuk $f(x)/g(x)$?"),[["a",bi("$f'g-fg'$","$f'g-fg'$")],["b",bi("$gf'-fg'$","$gf'-fg'$")],["c",bi("$f'g'+fg$","$f'g'+fg$")],["d",bi("$f'g'+fg'$","$f'g'+fg'$")]],"b",bi("The quotient rule is $(gf'-fg')/g^2$.","Aturan hasil bagi adalah $(gf'-fg')/g^2$.")),
      mcq("c32-03",bi("What is $H'(1)$ if $H(x)=\\dfrac{x+2}{x}$?","Berapa $H'(1)$ jika $H(x)=\\dfrac{x+2}{x}$?"),[["a",bi("$-2$","$-2$")],["b",bi("$2$","$2$")],["c",bi("$-1/4$","$-1/4$")],["d",bi("$-2$","$-2$")]],"d",bi("$H'(x)=-(2)/x^2=-2/x^2$, so $H'(1)=-2$.","$H'(x)=-(2)/x^2=-2/x^2$, sehingga $H'(1)=-2$.")),
      short("c32-04",bi("Evaluate $G'(0)$ for $G(x)=x(x^2+3)$.","Hitung $G'(0)$ untuk $G(x)=x(x^2+3)$."),"3",bi("Using the product rule, $G'=x^2+3+2x^2=3x^2+3$, so $G'(0)=3$.","Dengan aturan perkalian, $G'=x^2+3+2x^2=3x^2+3$, sehingga $G'(0)=3$.")),
      short("c32-05",bi("If $q(x)=5/(x+1)$, what is $q'(1)$?","Jika $q(x)=5/(x+1)$, berapa $q'(1)$?"),"-5/4",bi("$q'(x)=-5/(x+1)^2$, so $q'(1)=-5/4$.","$q'(x)=-5/(x+1)^2$, sehingga $q'(1)=-5/4$.")),
      tf("c32-06",bi("The derivative of $fg$ is $f'g+fg'$.","Turunan $fg$ adalah $f'g+fg'$."),true,bi("This is the product rule.","Ini adalah aturan perkalian.")),
      tf("c32-07",bi("The quotient rule may be used at $g(x)=0$.","Aturan hasil bagi boleh digunakan pada $g(x)=0$."),false,bi("The function itself is undefined at a zero of the denominator.","Fungsi itu sendiri tidak terdefinisi pada nol penyebut.")),
      essay("c32-08",bi("Compare the product and quotient rules in words.","Bandingkan aturan perkalian dan aturan hasil bagi dalam kata-kata."),bi("Both rules combine derivatives of both factors. Product rule adds two products; quotient rule subtracts $f g'$ from $g f'$ and divides by $g^2$.","Kedua aturan menggabungkan turunan kedua faktor. Aturan perkalian menjumlahkan dua perkalian; aturan hasil bagi mengurangkan $f g'$ dari $g f'$ lalu membagi $g^2$."),[bi("State $f'g+fg'$.","Nyatakan $f'g+fg'$."),bi("State $(gf'-fg')/g^2$.","Nyatakan $(gf'-fg')/g^2$."),bi("Identify which factor is the denominator.","Identifikasi faktor mana yang menjadi penyebut.")]),
      essay("c32-09",bi("Explain why simplifying $f(x)=x^3/x$ before differentiating can be useful.","Jelaskan mengapa menyederhanakan $f(x)=x^3/x$ sebelum menurunkan dapat berguna."),bi("For $x\\ne0$, $x^3/x=x^2$, whose derivative is $2x$, avoiding the quotient rule. The original expression remains excluded at $x=0$.","Untuk $x\\ne0$, $x^3/x=x^2$, turunan yang $2x$, sehingga aturan hasil bagi tidak perlu. Fungsi asli tetap tidak terdefinisi di $x=0$."),[bi("Determine the common domain.","Tentukan domain persekutuan."),bi("Cancel only factors permitted on that domain.","Coret hanya faktor yang diperbolehkan pada domain tersebut."),bi("Differentiate the simpler expression.","Turunkan ekspresi yang lebih sederhana.")]),
      mcq("c32-10",bi("Which function should be written as a product before differentiation if needed?","Fungsi mana yang sebaiknya ditulis sebagai perkalian sebelum diturunkan jika diperlukan?"),[["a",bi("$x^2+x$","$x^2+x$")],["b",bi("$x(x-1)e^x$","$x(x-1)e^x$")],["c",bi("$1/x^2$","$1/x^2$")],["d",bi("$x^5$","$x^5$")]],"b",bi("It is a product of factors and the product rule can be applied as needed.","Ini merupakan perkalian faktor-faktor, sehingga aturan perkalian dapat diterapkan jika perlu.")),
    ],
  },
  {
    slug: "derivatives-trigonometric-functions",
    number: "3.3",
    title: bi("Derivatives of Trigonometric Functions", "Turunan Fungsi Trigonometri"),
    summary: bi(
      "Learn the standard derivatives of sine, cosine, tangent, and reciprocal trigonometric functions, using radians and combined differentiation rules.",
      "Pelajari turunan baku sinus, kosinus, tangen, serta fungsi trigonometri resiprokal, dengan radian dan aturan pendiferensialan gabungan.",
    ),
    vocabulary: [
      bi("Radian", "Radian"),
      bi("Sine", "Sinus"),
      bi("Cosine", "Kosinus"),
      bi("Reciprocal trigonometric function", "Fungsi trigonometri resiprokal"),
    ],
    concepts: [
      bi("Angles in calculus derivatives must be measured in radians; degree units introduce an unwanted constant factor.", "Sudut pada turunan kalkulus harus diukur dalam radian; satuan derajat akan memperkenalkan faktor konstanta yang tidak diinginkan."),
      bi("Sine and cosine derivatives cycle: $(\\sin x)'=\\cos x$ and $(\\cos x)'=-\\sin x$.", "Turunan sinus dan kosinus membentuk siklus: $(\\sin x)'=\\cos x$ dan $(\\cos x)'=-\\sin x$."),
      bi("Reciprocal and quotient identities generate derivatives such as $(\\tan x)'=\\sec^2x$.", "Identitas resiprokal dan hasil bagi menghasilkan turunan seperti $(\\tan x)'=\\sec^2x$."),
      bi("Trigonometric differentiation may combine product, quotient, sum, or chain rules; the inner function must not be omitted.", "Pendiferensialan trigonometri dapat menggabungkan aturan perkalian, hasil bagi, jumlah, atau rantai; fungsi dalam tidak boleh diabaikan."),
    ],
    mustKnow: [
      bi("$(\\sin x)'=\\cos x$ and $(\\cos x)'=-\\sin x$.", "$(\\sin x)'=\\cos x$ dan $(\\cos x)'=-\\sin x$."),
      bi("$(\\tan x)'=\\sec^2x$, $(\\sec x)'=\\sec x\\tan x$.", "$(\\tan x)'=\\sec^2x$, $(\\sec x)'=\\sec x\\tan x$."),
      bi("$(\\cot x)'=-\\csc^2x$, $(\\csc x)'=-\\csc x\\cot x$.", "$(\\cot x)'=-\\csc^2x$, $(\\csc x)'=-\\csc x\\cot x$."),
      bi("Use radians for $x$ in all trigonometric derivatives.", "Gunakan radian untuk $x$ pada semua turunan trigonometri."),
    ],
    formulas: [
      bi("$(\\sin x)'=\\cos x$, $(\\cos x)'=-\\sin x$.", "$(\\sin x)'=\\cos x$, $(\\cos x)'=-\\sin x$."),
      bi("$(\\tan x)'=\\sec^2x$, $(\\cot x)'=-\\csc^2x$.", "$(\\tan x)'=\\sec^2x$, $(\\cot x)'=-\\csc^2x$."),
      bi("$(\\sec x)'=\\sec x\\tan x$, $(\\csc x)'=-\\csc x\\cot x$.", "$(\\sec x)'=\\sec x\\tan x$, $(\\csc x)'=-\\csc x\\cot x$."),
      bi("For $g(x)=u$, $(\\sin u)'=\\cos u\\cdot u'$ and $(\\cos u)'=-\\sin u\\cdot u'$.", "Untuk $g(x)=u$, $(\\sin u)'=\\cos u\\cdot u'$ dan $(\\cos u)'=-\\sin u\\cdot u'.$"),
    ],
    examples: [
      example(
        bi("Differentiate sine and cosine terms", "Mendiferensialkan suku sinus dan kosinus"),
        bi("Find $f'(x)$ for $f(x)=3\\sin x-4\\cos x+x^2$.", "Tentukan $f'(x)$ untuk $f(x)=3\\sin x-4\\cos x+x^2$."),
        [
          bi("Differentiate $3\\sin x$ to $3\\cos x$.", "Turunkan $3\\sin x$ menjadi $3\\cos x$."),
          bi("Differentiate $-4\\cos x$ to $4\\sin x$.", "Turunkan $-4\\cos x$ menjadi $4\\sin x$."),
          bi("Add the power-rule term $2x$.", "Tambahkan suku aturan pangkat $2x$."),
        ],
        bi("$f'(x)=3\\cos x+4\\sin x+2x$.", "$f'(x)=3\\cos x+4\\sin x+2x$."),
      ),
      example(
        bi("Differentiate a tangent quotient", "Mendiferensialkan hasil bagi tangen"),
        bi("Find $g'(x)$ for $g(x)=\\dfrac{\\sin x}{x}$.", "Tentukan $g'(x)$ untuk $g(x)=\\dfrac{\\sin x}{x}$."),
        [
          bi("Set $f=\\sin x$, $g=x$, so $f'=\\cos x$, $g'=1$.", "Misalkan $f=\\sin x$, $g=x$, sehingga $f'=\\cos x$, $g'=1$."),
          bi("Apply the quotient rule: $g'=\\dfrac{x\\cos x-\\sin x}{x^2}$.", "Terapkan aturan hasil bagi: $g'=\\dfrac{x\\cos x-\\sin x}{x^2}$."),
          bi("Check the domain: $x\\ne0$.", "Periksa domain: $x\\ne0$."),
        ],
        bi("$g'(x)=\\dfrac{x\\cos x-\\sin x}{x^2}$ for $x\\ne0$.", "$g'(x)=\\dfrac{x\\cos x-\\sin x}{x^2}$ untuk $x\\ne0$."),
      ),
    ],
    questions: [
      mcq("c33-01",bi("What is $(d/dx)(\\sin x)$?","Berapa $(d/dx)(\\sin x)$?"),[["a",bi("$\\cos x$","$\\cos x$")],["b",bi("$-\\cos x$","$-\\cos x$")],["c",bi("$\\sin x$","$\\sin x$")],["d",bi("$-\\sin x$","$-\\sin x$")]],"a",bi("The derivative of sine is cosine.","Turunan sinus adalah kosinus.")),
      mcq("c33-02",bi("What is $(d/dx)(\\tan x)$?","Berapa $(d/dx)(\\tan x)$?"),[["a",bi("$\\sec x$","$\\sec x$")],["b",bi("$\\sec^2x$","$\\sec^2x$")],["c",bi("$\\csc^2x$","$\\csc^2x$")],["d",bi("$-\\sec^2x$","$-\\sec^2x$")]],"b",bi("The standard tangent derivative is $\\sec^2x$.","Turunan baku tangen adalah $\\sec^2x$.")),
      mcq("c33-03",bi("If $f(x)=x\\sin x$, what is $f'(x)$?","Jika $f(x)=x\\sin x$, berapa $f'(x)$?"),[["a",bi("$\\sin x+x\\cos x$","$\\sin x+x\\cos x$")],["b",bi("$\\cos x$","$\\cos x$")],["c",bi("$x\\cos x$","$x\\cos x$")],["d",bi("$\\sin x-x\\cos x$","$\\sin x-x\\cos x$")]],"a",bi("Use the product rule: $1\\cdot\\sin x+x\\cos x$.","Gunakan aturan perkalian: $1\\cdot\\sin x+x\\cos x$.")),
      short("c33-04",bi("Evaluate $f'(\\pi)$ if $f(x)=\\sin x$.","Hitung $f'(\\pi)$ jika $f(x)=\\sin x$."),"-1",bi("$f'(x)=\\cos x$, and $\\cos\\pi=-1$.","$f'(x)=\\cos x$, dan $\\cos\\pi=-1$.")),
      short("c33-05",bi("Evaluate $g'(0)$ if $g(x)=3\\cos x$.","Hitung $g'(0)$ jika $g(x)=3\\cos x$."),"0",bi("$g'(x)=-3\\sin x$, and $\\sin0=0$.","$g'(x)=-3\\sin x$, dan $\\sin0=0$.")),
      tf("c33-06",bi("$(\\cos x)'=-\\sin x$.","$(\\cos x)'=-\\sin x$."),true,bi("This is the standard derivative of cosine.","Ini adalah turunan baku kosinus.")),
      tf("c33-07",bi("The derivative of $\\sin x$ is $-\\cos x$.","Turunan $\\sin x$ adalah $-\\cos x$."),false,bi("The derivative of sine is $\\cos x$, not negative cosine.","Turunan sinus adalah $\\cos x$, bukan negatif kosinus.")),
      essay("c33-08",bi("Explain how the quotient identity for tangent produces $(\\tan x)'=\\sec^2x$.","Jelaskan bagaimana identitas hasil bagi tangen menghasilkan $(\\tan x)'=\\sec^2x$."),bi("Write $\\tan x=\\sin x/\\cos x$ and apply the quotient rule. Then simplify the numerator using $\\sin^2x+\\cos^2x=1$.","Tuliskan $\\tan x=\\sin x/\\cos x$ dan terapkan aturan hasil bagi. Kemudian sederhanakan pembilang memakai $\\sin^2x+\\cos^2x=1$."),[bi("Set numerator and denominator.","Tetapkan pembilang dan penyebut."),bi("Apply the quotient rule.","Terapkan aturan hasil bagi."),bi("Use $\\sin^2x+\\cos^2x=1$.","Gunakan $\\sin^2x+\\cos^2x=1$.")]),
      essay("c33-09",bi("Find $h'(x)$ for $h(x)=\\sin x\\cos x$ and explain the simplification.","Tentukan $h'(x)$ untuk $h(x)=\\sin x\\cos x$ dan jelaskan penyederhanaannya."),bi("By the product rule, $h'=\\cos^2x-\\sin^2x=\\cos2x$.","Dengan aturan perkalian, $h'=\\cos^2x-\\sin^2x=\\cos2x$."),[bi("Differentiate both factors.","Turunkan kedua faktor."),bi("Write $\\cos x\\cos x-\\sin x\\sin x$.","Tuliskan $\\cos x\\cos x-\\sin x\\sin x$."),bi("Recognize the double-angle identity.","Kenali identitas sudut ganda.")]),
      mcq("c33-10",bi("What is $(d/dx)(\\sec x)$?","Berapa $(d/dx)(\\sec x)$?"),[["a",bi("$\\sec x\\tan x$","$\\sec x\\tan x$")],["b",bi("$-\\sec x\\tan x$","$-\\sec x\\tan x$")],["c",bi("$\\sec^2x$","$\\sec^2x$")],["d",bi("$\\tan x$","$\\tan x$")]],"a",bi("The derivative of secant is $\\sec x\\tan x$.","Turunan sekan adalah $\\sec x\\tan x$.")),
    ],
  },
  {
    slug: "chain-rule",
    number: "3.4",
    title: bi("The Chain Rule", "Aturan Rantai"),
    summary: bi(
      "Differentiate composite functions by multiplying the derivative of the outer function by the derivative of the inner function.",
      "Turunkan fungsi komposit dengan mengalikan turunan fungsi luar dan turunan fungsi dalam.",
    ),
    vocabulary: [
      bi("Composite function", "Fungsi komposit"),
      bi("Inner function", "Fungsi dalam"),
      bi("Outer function", "Fungsi luar"),
      bi("Chain rule", "Aturan rantai"),
    ],
    concepts: [
      bi("A composite $y=f(g(x))$ changes in two stages: $g$ changes $x$, then $f$ changes $g(x)$.", "Komposisi $y=f(g(x))$ berubah dalam dua tahap: $g$ mengubah $x$, lalu $f$ mengubah $g(x)$."),
      bi("The chain rule multiplies the rates of these stages: $dy/dx=(dy/dg)(dg/dx)$.", "Aturan rantai mengalikan laju kedua tahap itu: $dy/dx=(dy/dg)(dg/dx)$."),
      bi("A nested chain may contain several inner functions, so differentiate from outside to inside without skipping factors.", "Rantai bersarang dapat memuat beberapa fungsi dalam, sehingga diferensialkan dari luar ke dalam tanpa melewatkan faktor."),
      bi("The power-of-a-function form $(u^n)'=nu^{n-1}u'$ is the chain rule specialized to powers.", "Bentuk pangkat-fungsi $(u^n)'=nu^{n-1}u'$ adalah aturan rantai khusus untuk pangkat."),
    ],
    mustKnow: [
      bi("$(f(g(x)))'=f'(g(x))g'(x)$.", "$(f(g(x)))'=f'(g(x))g'(x)$."),
      bi("$(u^n)'=nu^{n-1}u'$.", "$(u^n)'=nu^{n-1}u'$."),
      bi("$(e^u)'=e^uu'$ and $(\\sin u)'=(\\cos u)u'$.", "$(e^u)'=e^uu'$ dan $(\\sin u)'=(\\cos u)u'$."),
      bi("For more than two stages, multiply every link of the chain.", "Untuk lebih dari dua tahap, kalikan setiap tautan rantai."),
    ],
    formulas: [
      bi("Chain rule: $\\dfrac{dy}{dx}=\\dfrac{dy}{du}\\dfrac{du}{dx}$.", "Aturan rantai: $\\dfrac{dy}{dx}=\\dfrac{dy}{du}\\dfrac{du}{dx}$."),
      bi("Power form: $\\dfrac{d}{dx}(u^n)=nu^{n-1}\\dfrac{du}{dx}$.", "Bentuk pangkat: $\\dfrac{d}{dx}(u^n)=nu^{n-1}\\dfrac{du}{dx}$."),
      bi("$\\dfrac{d}{dx}(\\sin u)=\\cos u\\cdot u'$ and $\\dfrac{d}{dx}(\\cos u)=-\\sin u\\cdot u'$.", "$\\dfrac{d}{dx}(\\sin u)=\\cos u\\cdot u'$ dan $\\dfrac{d}{dx}(\\cos u)=-\\sin u\\cdot u'$."),
      bi("$\\dfrac{d}{dx}(e^u)=e^u u'$.", "$\\dfrac{d}{dx}(e^u)=e^u u'$."),
    ],
    examples: [
      example(
        bi("Use a power-chain composition", "Menggunakan komposisi rantai pangkat"),
        bi("Find $f'(x)$ for $f(x)=(3x^2+1)^5$.", "Tentukan $f'(x)$ untuk $f(x)=(3x^2+1)^5$."),
        [
          bi("Identify outer power $u^5$ and inner $u=3x^2+1$, with $u'=6x$.", "Kenali pangkat luar $u^5$ dan dalam $u=3x^2+1$, dengan $u'=6x$."),
          bi("Apply $(u^5)'=5u^4u'$: $5(3x^2+1)^4(6x)$.", "Terapkan $(u^5)'=5u^4u'$: $5(3x^2+1)^4(6x)$."),
          bi("Multiply coefficients.", "Kalikan koefisiennya."),
        ],
        bi("$f'(x)=30x(3x^2+1)^4$.", "$f'(x)=30x(3x^2+1)^4$."),
      ),
      example(
        bi("Chain through exponential and sine", "Rantai melalui eksponensial dan sinus"),
        bi("Find $g'(x)$ for $g(x)=e^{\\sin x}$.", "Tentukan $g'(x)$ untuk $g(x)=e^{\\sin x}$."),
        [
          bi("Treat $e^u$ as outer and $u=\\sin x$ as inner.", "Anggap $e^u$ sebagai fungsi luar dan $u=\\sin x$ sebagai fungsi dalam."),
          bi("Derivative of the outer piece is $e^u$, and $u'=\\cos x$.", "Turunan bagian luar adalah $e^u$, sedangkan $u'=\\cos x$."),
          bi("Substitute $u=\\sin x$ back.", "Substitusikan kembali $u=\\sin x$."),
        ],
        bi("$g'(x)=e^{\\sin x}\\cos x$.", "$g'(x)=e^{\\sin x}\\cos x$."),
      ),
    ],
    questions: [
      mcq("c34-01",bi("What is $f'(x)$ for $f(x)= (2x+1)^4$?","Berapa $f'(x)$ untuk $f(x)= (2x+1)^4$?"),[["a",bi("$4(2x+1)^3$","$4(2x+1)^3$")],["b",bi("$8(2x+1)^3$","$8(2x+1)^3$")],["c",bi("$2(2x+1)^3$","$2(2x+1)^3$")],["d",bi("$8x(2x+1)^3$","$8x(2x+1)^3$")]],"b",bi("Multiply $4(2x+1)^3$ by the inner derivative $2$.","Kalikan $4(2x+1)^3$ dengan turunan dalam $2$.")),
      mcq("c34-02",bi("What is $(d/dx)e^{3x}$?","Berapa $(d/dx)e^{3x}$?"),[["a",bi("$e^{3x}$","$e^{3x}$")],["b",bi("$3e^{3x}$","$3e^{3x}$")],["c",bi("$3xe^{3x}$","$3xe^{3x}$")],["d",bi("$e^{3x}/3$","$e^{3x}/3$")]],"b",bi("The chain rule adds inner derivative $3$.","Aturan rantai menambahkan turunan dalam $3$.")),
      mcq("c34-03",bi("What is $h'(x)$ for $h(x)=\\sin(5x)$?","Berapa $h'(x)$ untuk $h(x)=\\sin(5x)$?"),[["a",bi("$\\cos(5x)$","$\\cos(5x)$")],["b",bi("$5\\cos(5x)$","$5\\cos(5x)$")],["c",bi("$-5\\cos(5x)$","$-5\\cos(5x)$")],["d",bi("$5\\sin(5x)$","$5\\sin(5x)$")]],"b",bi("The outer derivative is $\\cos(5x)$ and the inner derivative is $5$.","Turunan luar adalah $\\cos(5x)$ dan turunan dalam adalah $5$.")),
      short("c34-04",bi("Evaluate $f'(1)$ if $f(x)= (x^2+1)^3$.","Hitung $f'(1)$ jika $f(x)= (x^2+1)^3$."),"24",bi("$f'=3(x^2+1)^2(2x)$, so $f'(1)=24$.","$f'=3(x^2+1)^2(2x)$, sehingga $f'(1)=24$.")),
      short("c34-05",bi("Evaluate $g'(0)$ if $g(x)=\\cos(2x)$.","Hitung $g'(0)$ jika $g(x)=\\cos(2x)$."),"0",bi("$g'(x)=-2\\sin(2x)$, so $g'(0)=0$.","$g'(x)=-2\\sin(2x)$, sehingga $g'(0)=0$.")),
      tf("c34-06",bi("For $y= (u(x))^n$, $y'=n(u(x))^{n-1}u'(x)$.","Untuk $y= (u(x))^n$, $y'=n(u(x))^{n-1}u'(x)$."),true,bi("This is the power form of the chain rule.","Ini adalah bentuk pangkat dari aturan rantai.")),
      tf("c34-07",bi("In $(\\sin(3x))^2$, only the sine derivative is needed, while the inner derivative may be ignored.","Pada $(\\sin(3x))^2$, hanya turunan sinus yang diperlukan, sedangkan turunan dalam boleh diabaikan."),false,bi("Both the outer square and inner sine and $3x$ links contribute derivatives.","Baik pangkat luar maupun sinus dalam beserta $3x$ memberikan turunan.")),
      essay("c34-08",bi("Explain how to identify outer and inner functions before using the chain rule.","Jelaskan cara mengenali fungsi luar dan dalam sebelum memakai aturan rantai."),bi("Look for a full expression being operated on. The expression is the inner function; the operation applied to it is the outer function.","Cari ekspresi utuh yang dikenai operasi. Ekspresi itu adalah fungsi dalam; operasi yang diterapkan padanya adalah fungsi luar."),[bi("Name the inner expression $u$.","Namakan ekspresi dalam sebagai $u$."),bi("Write the outer expression in terms of $u$.","Tuliskan ekspresi luar dalam $u$."),bi("Multiply outer and inner derivatives.","Kalikan turunan luar dan dalam.")]),
      essay("c34-09",bi("Differentiate $y=\\cos(x^3)$ and describe each chain link.","Turunkan $y=\\cos(x^3)$ dan deskripsikan setiap tautan rantai."),bi("$y'=-\\sin(x^3)(3x^2)=-3x^2\\sin(x^3)$.","$y'=-\\sin(x^3)(3x^2)=-3x^2\\sin(x^3)$."),[bi("Outer link: derivative of cosine.","Tautan luar: turunan kosinus."),bi("Middle link: substitute $x^3$.","Tautan tengah: substitusikan $x^3$."),bi("Inner link: derivative $x^3$ is $3x^2$.","Tautan dalam: turunan $x^3$ adalah $3x^2$.")]),
      mcq("c34-10",bi("What is $(d/dx)\\sqrt{1+x^2}$?","Berapa $(d/dx)\\sqrt{1+x^2}$?"),[["a",bi("$1/(2\\sqrt{1+x^2})$","$1/(2\\sqrt{1+x^2})$")],["b",bi("$x/\\sqrt{1+x^2}$","$x/\\sqrt{1+x^2}$")],["c",bi("$2x/\\sqrt{1+x^2}$","$2x/\\sqrt{1+x^2}$")],["d",bi("$\\sqrt{1+x^2}$","$\\sqrt{1+x^2}$")]],"b",bi("Rewrite as $(1+x^2)^{1/2}$ and apply the power chain rule.","Tulis ulang menjadi $(1+x^2)^{1/2}$ lalu terapkan aturan rantai pangkat.")),
    ],
  },
  {
    slug: "implicit-differentiation",
    number: "3.5",
    title: bi("Implicit Differentiation", "Pendiferensialan Implisit"),
    summary: bi(
      "Find $dy/dx$ for curves defined implicitly by equations, differentiating every $y$-dependent term and applying the chain rule.",
      "Tentukan $dy/dx$ untuk kurva yang didefinisikan secara implisit oleh persamaan, dengan menurunkan setiap suku bergantung pada $y$ dan menerapkan aturan rantai.",
    ),
    vocabulary: [
      bi("Explicit equation", "Persamaan eksplisit"),
      bi("Implicit equation", "Persamaan implisit"),
      bi("Folium of Descartes", "Folium Descartes"),
      bi("Tangent line", "Garis singgung"),
    ],
    concepts: [
      bi("An implicit equation relates $x$ and $y$ without necessarily solving for $y$ as a function of $x$.", "Persamaan implisit menghubungkan $x$ dan $y$ tanpa harus menyelesaikan $y$ sebagai fungsi $x$."),
      bi("When differentiating a term in $y$, multiply by $dy/dx$ because $y$ depends on $x$.", "Saat menurunkan suku dalam $y$, kalikan dengan $dy/dx$ karena $y$ bergantung pada $x$."),
      bi("After differentiation, collect terms containing $dy/dx$ on one side and factor it before solving.", "Sesudah pendiferensialan, kumpulkan suku yang memuat $dy/dx$ di satu ruas dan faktorkan sebelum menyelesaikannya."),
      bi("The resulting slope may depend on both coordinates, so evaluate it at a point on the curve.", "Kemiringan hasil dapat bergantung pada kedua koordinat, sehingga evaluasikan pada titik yang terletak pada kurva."),
    ],
    mustKnow: [
      bi("Treat $x$ normally and add $y'$ when differentiating $y$ or a function of $y$.", "Perlakukan $x$ biasa dan tambahkan $y'$ saat menurunkan $y$ atau fungsi dari $y$."),
      bi("$d/dx(y^n)=ny^{n-1}y'$.", "$d/dx(y^n)=ny^{n-1}y'$."),
      bi("Use the product rule for terms such as $xy$.", "Gunakan aturan perkalian untuk suku seperti $xy$."),
      bi("Factor $y'$ before solving for it.", "Faktorkan $y'$ sebelum menyelesaikannya."),
    ],
    formulas: [
      bi("$\\dfrac{d}{dx}(y^n)=ny^{n-1}\\dfrac{dy}{dx}$.", "$\\dfrac{d}{dx}(y^n)=ny^{n-1}\\dfrac{dy}{dx}$."),
      bi("$\\dfrac{d}{dx}(xy)=y+x\\dfrac{dy}{dx}$.", "$\\dfrac{d}{dx}(xy)=y+x\\dfrac{dy}{dx}$."),
      bi("Tangent slope at $(a,b)$: substitute $x=a$, $y=b$ into $dy/dx$.", "Kemiringan garis singgung di $(a,b)$: substitusikan $x=a$, $y=b$ ke $dy/dx$."),
      bi("A tangent line is $y-b=m(x-a)$ when $m=dy/dx|_{(a,b)}$ exists.", "Garis singgung adalah $y-b=m(x-a)$ saat $m=dy/dx|_{(a,b)}$ ada."),
    ],
    examples: [
      example(
        bi("Differentiate a circle implicitly", "Mendiferensialkan lingkaran secara implisit"),
        bi("Find $dy/dx$ for $x^2+y^2=25$.", "Tentukan $dy/dx$ untuk $x^2+y^2=25$."),
        [
          bi("Differentiate $x^2$ and $y^2$: $2x+2yy'=0$.", "Turunkan $x^2$ dan $y^2$: $2x+2yy'=0$."),
          bi("Move $2x$ to the other side: $2yy'=-2x$.", "Pindahkan $2x$ ke ruas lain: $2yy'=-2x$."),
          bi("Divide by $2y$, assuming $y\\ne0$: $y'=-x/y$.", "Bagi dengan $2y$, dengan asumsi $y\\ne0$: $y'=-x/y$."),
        ],
        bi("$dy/dx=-x/y$ where $y\\ne0$.", "$dy/dx=-x/y$ untuk $y\\ne0$."),
      ),
      example(
        bi("Find an implicit tangent slope", "Menentukan kemiringan garis singgung implisit"),
        bi("Find the tangent slope to $x^2+y^2=25$ at $(3,4)$.", "Tentukan kemiringan garis singgung untuk $x^2+y^2=25$ di $(3,4)$."),
        [
          bi("Differentiate both sides: $2x+2yy'=0$.", "Turunkan kedua ruas: $2x+2yy'=0$."),
          bi("Solve for $y'$: $y'=-x/y$.", "Selesaikan untuk $y'$: $y'=-x/y$."),
          bi("Substitute $(3,4)$: $y'=-(3)/(4)$.", "Substitusikan $(3,4)$: $y'=-(3)/(4)$."),
        ],
        bi("Use $dy/dx=-x/y$, hence $m=-3/4$ at $(3,4)$.", "Gunakan $dy/dx=-x/y$, sehingga $m=-3/4$ di $(3,4)$."),
      ),
    ],
    questions: [
      mcq("c35-01",bi("If $x^2+y^2=25$, what is $dy/dx$?","Jika $x^2+y^2=25$, berapa $dy/dx$?"),[["a",bi("$x/y$","$x/y$")],["b",bi("$-x/y$","$-x/y$")],["c",bi("$y/x$","$y/x$")],["d",bi("$-y/x$","$-y/x$")]],"b",bi("Differentiating gives $2x+2yy'=0$, so $y'=-x/y$.","Pendiferensialan memberi $2x+2yy'=0$, sehingga $y'=-x/y$.")),
      mcq("c35-02",bi("What is $d/dx(xy)$?","Berapa $d/dx(xy)$?"),[["a",bi("$y+x y'$","$y+x y'$")],["b",bi("$x y'$","$x y'$")],["c",bi("$y'$","$y'$")],["d",bi("$y-y'$","$y-y'$")]],"a",bi("Use the product rule, noting $d/dx(y)=y'$.","Gunakan aturan perkalian, dengan $d/dx(y)=y'$.")),
      mcq("c35-03",bi("For $y^3=8x$, what is $y'$?","Untuk $y^3=8x$, berapa $y'$?"),[["a",bi("$8/(3y^2)$","$8/(3y^2)$")],["b",bi("$3y^2/8$","$3y^2/8$")],["c",bi("$8/y^2$","$8/y^2$")],["d",bi("$24y^2$","$24y^2$")]],"a",bi("Differentiate to $3y^2y'=8$.","Turunkan menjadi $3y^2y'=8$.")),
      short("c35-04",bi("At $(3,4)$ on $x^2+y^2=25$, what is $dy/dx$?","Di $(3,4)$ pada $x^2+y^2=25$, berapa $dy/dx$?"),"-3/4",bi("$dy/dx=-x/y=-3/4$.","$dy/dx=-x/y=-3/4$.")),
      short("c35-05",bi("For $xy=4$, find $y'$ at $(2,2)$.","Untuk $xy=4$, tentukan $y'$ di $(2,2)$."),"-1",bi("$dy/dx=-y/x$, so $y'(2)=-1$.","$dy/dx=-y/x$, sehingga $y'(2)=-1$.")),
      tf("c35-06",bi("In implicit differentiation, $(d/dx)(y^2)=2yy'$.","Dalam pendiferensialan implisit, $(d/dx)(y^2)=2yy'$."),true,bi("The power-chain rule gives $2y$ times $dy/dx$.","Aturan rantai pangkat memberi $2y$ dikali $dy/dx$.")),
      tf("c35-07",bi("An implicit derivative never depends on $y$.","Turunan implisit tidak pernah bergantung pada $y$."),false,bi("Many implicit derivatives are functions of both $x$ and $y$, such as $-x/y$.","Banyak turunan implisit adalah fungsi $x$ dan $y$, seperti $-x/y$.")),
      essay("c35-08",bi("Describe the steps for implicit differentiation.","Deskripsikan langkah-langkah pendiferensialan implisit."),bi("Differentiate both sides, add $y'$ to derivatives of $y$, collect $y'$ terms, factor, and divide.","Turunkan kedua ruas, tambahkan $y'$ pada turunan $y$, kumpulkan suku $y'$, faktorkan, lalu bagi."),[bi("Differentiate both sides with respect to $x$.","Turunkan kedua ruas terhadap $x$."),bi("Apply chain and product rules.","Terapkan aturan rantai dan perkalian."),bi("Collect and solve for $y'$.","Kumpulkan dan selesaikan untuk $y'$.")]),
      essay("c35-09",bi("Use implicit differentiation to find the tangent slope at $(1,2)$ for $x^2+xy+y^2=7$.","Gunakan pendiferensialan implisit untuk mencari kemiringan garis singgung di $(1,2)$ pada $x^2+xy+y^2=7$."),bi("Differentiating gives $2x+y+xy'+2yy'=0$, so $y'=-(2x+y)/(x+2y)=-(4)/5$ at $(1,2)$.","Pendiferensialan memberi $2x+y+xy'+2yy'=0$, sehingga $y'=-(2x+y)/(x+2y)=-(4)/5$ di $(1,2)$."),[bi("Differentiate $xy$ and $y^2$.","Turunkan $xy$ dan $y^2$."),bi("Solve for $y'$.","Selesaikan untuk $y'$."),bi("Substitute $(1,2)$.","Substitusikan $(1,2)$."),]),
      mcq("c35-10",bi("Which expression is $d/dx(\sin y)$?","Manakah $d/dx(\sin y)$?"),[["a",bi("$\\cos y$","$\\cos y$")],["b",bi("$\\cos y\\cdot y'$","$\\cos y\\cdot y'$")],["c",bi("$-\\cos y\\cdot y'$","$-\\cos y\\cdot y'$")],["d",bi("$y\\cos y$","$y\\cos y$")]],"b",bi("Use the trigonometric chain rule: $(\\cos y)y'$.","Gunakan aturan rantai trigonometri: $(\\cos y)y'$."))
    ],
  },
  {
    slug: "derivatives-logarithmic-functions",
    number: "3.6",
    title: bi("Derivatives of Logarithmic Functions", "Turunan Fungsi Logaritma"),
    summary: bi(
      "Differentiate natural and general logarithms and exponential bases, and use logarithmic differentiation for complicated products or powers.",
      "Turunkan logaritma natural dan umum serta basis eksponensial, serta gunakan pendiferensialan logaritmik untuk hasil kali atau pangkat yang rumit.",
    ),
    vocabulary: [
      bi("Natural logarithm", "Logaritma natural"),
      bi("General logarithm", "Logaritma umum"),
      bi("Logarithmic differentiation", "Pendiferensialan logaritmik"),
      bi("Base", "Basis"),
    ],
    concepts: [
      bi("The natural logarithm and exponential function are inverses, yielding $(\\ln x)'=1/x$ for $x>0$.", "Logaritma natural dan fungsi eksponensial saling invers, menghasilkan $(\\ln x)'=1/x$ untuk $x>0$."),
      bi("A general logarithm follows $(\\log_a x)'=1/(x\\ln a)$; it is most convenient when written in terms of natural logarithms.", "Logaritma umum memenuhi $(\\log_a x)'=1/(x\\ln a)$; bentuk ini paling mudah digunakan dengan logaritma natural."),
      bi("For $u=u(x)$, $d/dx(\\ln u)=u'/u$ wherever $u>0$; absolute values extend the formula to $|u|$ on intervals away from zero.", "Untuk $u=u(x)$, $d/dx(\\ln u)=u'/u$ selama $u>0$; nilai mutlak memperluas rumus ke $|u|$ pada interval yang tidak memuat nol."),
      bi("Logarithmic differentiation takes $\\ln$ of both sides, uses log properties, and then solves for $y'$; it is especially useful for variable exponents.", "Pendiferensialan logaritmik mengambil $\\ln$ kedua ruas, memakai sifat logaritma, lalu menyelesaikan $y'$; metode ini sangat berguna untuk eksponen variabel."),
    ],
    mustKnow: [
      bi("$(\\ln x)'=1/x$ for $x>0$.", "$(\\ln x)'=1/x$ untuk $x>0$."),
      bi("$(\\ln u)'=u'/u$.", "$(\\ln u)'=u'/u$."),
      bi("$(\\log_a x)'=1/(x\\ln a)$.", "$(\\log_a x)'=1/(x\\ln a)$."),
      bi("$(a^x)'=a^x\\ln a$, and $(a^u)'=a^u\\ln(a)u'$.", "$(a^x)'=a^x\\ln a$, serta $(a^u)'=a^u\\ln(a)u'$."),
    ],
    formulas: [
      bi("$\\dfrac{d}{dx}(\\ln x)=\\dfrac1x$, $x>0$.", "$\\dfrac{d}{dx}(\\ln x)=\\dfrac1x$, $x>0$."),
      bi("$\\dfrac{d}{dx}(\\ln u)=\\dfrac{u'}u$.", "$\\dfrac{d}{dx}(\\ln u)=\\dfrac{u'}u$."),
      bi("$\\dfrac{d}{dx}(\\log_a x)=\\dfrac1{x\\ln a}$.", "$\\dfrac{d}{dx}(\\log_a x)=\\dfrac1{x\\ln a}$."),
      bi("$\\dfrac{d}{dx}(a^x)=a^x\\ln a$.", "$\\dfrac{d}{dx}(a^x)=a^x\\ln a$."),
      bi("$\\ln(ab)=\\ln a+\\ln b$, $\\ln(a/b)=\\ln a-\\ln b$, $\\ln(a^r)=r\\ln a$.", "$\\ln(ab)=\\ln a+\\ln b$, $\\ln(a/b)=\\ln a-\\ln b$, $\\ln(a^r)=r\\ln a$."),
    ],
    examples: [
      example(
        bi("Differentiate a composed logarithm", "Mendiferensialkan logaritma komposit"),
        bi("Find $f'(x)$ for $f(x)=\\ln(3x^2+1)$.", "Tentukan $f'(x)$ untuk $f(x)=\\ln(3x^2+1)$."),
        [
          bi("Set $u=3x^2+1$, so $u'=6x$.", "Misalkan $u=3x^2+1$, sehingga $u'=6x$."),
          bi("Use $(\\ln u)'=u'/u$: $f'=6x/(3x^2+1)$.", "Gunakan $(\\ln u)'=u'/u$: $f'=6x/(3x^2+1)$."),
          bi("The argument $3x^2+1$ is positive, so the derivative is valid for every real $x$.", "Argumen $3x^2+1$ positif, sehingga turunannya berlaku untuk semua $x$ real."),
        ],
        bi("$f'(x)=\\dfrac{6x}{3x^2+1}$.", "$f'(x)=\\dfrac{6x}{3x^2+1}$."),
      ),
      example(
        bi("Use logarithmic differentiation", "Menggunakan pendiferensialan logaritmik"),
        bi("Find $y'$ for $y=x^x$, $x>0$.", "Tentukan $y'$ untuk $y=x^x$, $x>0$."),
        [
          bi("Take natural logarithms: $\\ln y=\\ln(x^x)=x\\ln x$.", "Ambil logaritma natural: $\\ln y=\\ln(x^x)=x\\ln x$."),
          bi("Differentiate: $y'/y=\\ln x+1$.", "Turunkan: $y'/y=\\ln x+1$."),
          bi("Multiply by $y=x^x$: $y'=x^x(\\ln x+1)$.", "Kalikan dengan $y=x^x$: $y'=x^x(\\ln x+1)$."),
        ],
        bi("$y'=x^x(\\ln x+1)$ for $x>0$.", "$y'=x^x(\\ln x+1)$ untuk $x>0$."),
      ),
    ],
    questions: [
      mcq("c36-01",bi("What is $(d/dx)(\\ln x)$?","Berapa $(d/dx)(\\ln x)$?"),[["a",bi("$x$","$x$")],["b",bi("$1/x$","$1/x$")],["c",bi("$e^x$","$e^x$")],["d",bi("$\\ln x$","$\\ln x$")]],"b",bi("The natural-log derivative is $1/x$.","Turunan logaritma natural adalah $1/x$.")),
      mcq("c36-02",bi("What is $(d/dx)(\\log_{10}x)$?","Berapa $(d/dx)(\\log_{10}x)$?"),[["a",bi("$1/(x\\ln10)$","$1/(x\\ln10)$")],["b",bi("$10/x$","$10/x$")],["c",bi("$1/x$","$1/x$")],["d",bi("$\\ln10/x$","$\\ln10/x$")]],"a",bi("Use $(\\log_a x)'=1/(x\\ln a)$.","Gunakan $(\\log_a x)'=1/(x\\ln a)$.")),
      mcq("c36-03",bi("What is $f'(x)$ for $f(x)=\\ln(x^2+1)$?","Berapa $f'(x)$ untuk $f(x)=\\ln(x^2+1)$?"),[["a",bi("$1/(x^2+1)$","$1/(x^2+1)$")],["b",bi("$2x/(x^2+1)$","$2x/(x^2+1)$")],["c",bi("$2x\\ln(x^2+1)$","$2x\\ln(x^2+1)$")],["d",bi("$x/(x^2+1)$","$x/(x^2+1)$")]],"b",bi("The derivative is $u'/u=(2x)/(x^2+1)$.","Turunannya adalah $u'/u=(2x)/(x^2+1)$.")),
      short("c36-04",bi("Evaluate $f'(1)$ if $f(x)=\\ln(2x+1)$.","Hitung $f'(1)$ jika $f(x)=\\ln(2x+1)$."),"2/3",bi("$f'(x)=2/(2x+1)$, so $f'(1)=2/3$.","$f'(x)=2/(2x+1)$, sehingga $f'(1)=2/3$.")),
      short("c36-05",bi("Evaluate $g'(0)$ if $g(x)=3^x$.","Hitung $g'(0)$ jika $g(x)=3^x$."),"ln3",bi("$g'(x)=3^x\\ln3$, so $g'(0)=\\ln3$.","$g'(x)=3^x\\ln3$, sehingga $g'(0)=\\ln3$.")),
      tf("c36-06",bi("$(\\ln u)'=u'/u$.","$(\\ln u)'=u'/u$."),true,bi("This is the chain-rule form of the natural-log derivative.","Ini adalah bentuk aturan rantai untuk turunan logaritma natural.")),
      tf("c36-07",bi("$\\ln x$ is differentiable for every real $x$.","$\\ln x$ terdiferensialkan untuk semua bilangan real $x$."),false,bi("The natural logarithm is real only for positive $x$ in this context.","Logaritma natural bernilai real hanya untuk $x$ positif dalam konteks ini.")),
      essay("c36-08",bi("Explain the steps of logarithmic differentiation for $y=x^x$.","Jelaskan langkah pendiferensialan logaritmik untuk $y=x^x$."),bi("Take natural logs, simplify $x\\ln x$, differentiate both sides, and solve for $y'$, giving $x^x(\\ln x+1)$.","Ambil logaritma natural, sederhanakan menjadi $x\\ln x$, turunkan kedua ruas, lalu selesaikan $y'$, menghasilkan $x^x(\\ln x+1)$."),[bi("Take $\\ln$ of both sides.","Ambil $\\ln$ kedua ruas."),bi("Use $\\ln(x^x)=x\\ln x$.","Gunakan $\\ln(x^x)=x\\ln x$."),bi("Differentiate implicitly and solve for $y'$.","Turunkan secara implisit dan selesaikan untuk $y'$.")]),
      essay("c36-09",bi("Why can logarithms turn a product into a sum for differentiation?","Mengapa logaritma dapat mengubah perkalian menjadi penjumlahan untuk pendiferensialan?"),bi("The log property $\\ln(ab)=\\ln a+\\ln b$ separates factors. After differentiation, the result can be combined and substituted back.","Sifat logaritma $\\ln(ab)=\\ln a+\\ln b$ memisahkan faktor. Sesudah diturunkan, hasil dapat digabungkan dan disubstitusikan kembali."),[bi("Take the natural log of the product.","Ambil logaritma natural dari perkalian."),bi("Separate it into a sum.","Pisahkan menjadi penjumlahan."),bi("Differentiate and simplify.","Turunkan dan sederhanakan.")]),
      mcq("c36-10",bi("Which rule helps differentiate $y=2^x$?","Aturan mana yang membantu menurunkan $y=2^x$?"),[["a",bi("$\\dfrac{d}{dx}(a^x)=a^x\\ln a$","$\\dfrac{d}{dx}(a^x)=a^x\\ln a$")],["b",bi("$\\dfrac{d}{dx}(x^n)=nx^{n-1}$","$\\dfrac{d}{dx}(x^n)=nx^{n-1}$")],["c",bi("$\\dfrac{d}{dx}(\\sin x)=\\cos x$","$\\dfrac{d}{dx}(\\sin x)=\\cos x$")],["d",bi("$\\dfrac{d}{dx}(\\ln x)=1/x$","$\\dfrac{d}{dx}(\\ln x)=1/x$")]],"a",bi("Here $a=2$, so $y'=2^x\\ln2$.","Di sini $a=2$, sehingga $y'=2^x\\ln2$.")),
    ],
  },
];
