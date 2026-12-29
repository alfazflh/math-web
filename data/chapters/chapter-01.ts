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

export const chapterOne: Subchapter[] = [
  {
    slug: "representasi-fungsi",
    number: "1.1",
    title: bi("Four Ways to Represent a Function", "Empat Cara Merepresentasikan Fungsi"),
    summary: bi(
      "Read a function as a rule that pairs every allowed input with exactly one output, then move confidently between words, tables, graphs, and formulas.",
      "Pahami fungsi sebagai aturan yang memasangkan setiap input yang diizinkan dengan tepat satu output, lalu berpindah dengan cermat antara uraian, tabel, grafik, dan rumus.",
    ),
    vocabulary: [
      bi("Function", "Fungsi"),
      bi("Input / independent variable", "Input / variabel bebas"),
      bi("Output / dependent variable", "Output / variabel terikat"),
      bi("Domain", "Domain"),
      bi("Range", "Range"),
      bi("Difference quotient", "Hasil bagi selisih"),
    ],
    concepts: [
      bi(
        "**A function is a rule, not just an equation.** For every input in its domain there must be one and only one output. Different inputs may share an output, but one input cannot point to two different outputs. The notation $f(a)$ names the output paired with input $a$; it does not mean multiplication.",
        "**Fungsi adalah aturan, bukan sekadar persamaan.** Setiap input di domain harus memiliki tepat satu output. Input berbeda boleh menghasilkan output yang sama, tetapi satu input tidak boleh memiliki dua output berbeda. Notasi $f(a)$ menyatakan output untuk input $a$, bukan perkalian.",
      ),
      bi(
        "**Four representations describe the same relationship.** A verbal model explains the rule in words, a numerical model lists selected input-output pairs, a visual model shows the graph, and an algebraic model gives a formula. Each form makes different features easy to see: a table gives exact samples, while a graph reveals overall behavior.",
        "**Empat representasi menjelaskan hubungan yang sama.** Model verbal menjabarkan aturan dengan kata-kata, model numerik mencantumkan beberapa pasangan input-output, model visual menampilkan grafik, dan model aljabar memberikan rumus. Tiap bentuk menonjolkan hal berbeda: tabel memberi contoh nilai tepat, sedangkan grafik memperlihatkan perilaku umum.",
      ),
      bi(
        "**Domain and range answer different questions.** The domain is the set of permitted inputs; the range is the set of outputs the function actually produces. For a formula with no stated domain, use real inputs for which every operation is defined. In particular, an even root needs a nonnegative radicand and a denominator cannot be zero.",
        "**Domain dan range menjawab pertanyaan berbeda.** Domain adalah himpunan input yang diizinkan; range adalah himpunan output yang benar-benar dihasilkan. Jika domain rumus tidak dinyatakan, gunakan input real yang membuat semua operasinya terdefinisi. Akar berderajat genap memerlukan radikan nonnegatif dan penyebut tidak boleh nol.",
      ),
      bi(
        "**A graph passes the vertical-line test exactly when it represents a function of $x$.** Imagine sliding a vertical line across the graph. If any position intersects it more than once, that $x$-value would have multiple outputs. Endpoints also matter: a filled point is included, while an open point is excluded.",
        "**Grafik lolos uji garis vertikal tepat ketika grafik itu menyatakan fungsi terhadap $x$.** Bayangkan garis vertikal digeser melintasi grafik. Jika pada suatu posisi garis memotong grafik lebih dari sekali, nilai $x$ tersebut memiliki beberapa output. Perhatikan juga titik ujung: titik penuh disertakan, titik kosong tidak.",
      ),
      bi(
        "**Piecewise rules use different formulas on different parts of the domain.** Check the condition before choosing a formula, and check whether boundary values are included. Intervals use parentheses for excluded endpoints and square brackets for included endpoints. Even functions satisfy $f(-x)=f(x)$; odd functions satisfy $f(-x)=-f(x)$.",
        "**Aturan piecewise memakai rumus berbeda pada bagian domain yang berbeda.** Periksa syarat sebelum memilih rumus dan pastikan apakah nilai batas disertakan. Notasi interval memakai kurung biasa untuk ujung yang tidak termasuk dan kurung siku untuk ujung yang termasuk. Fungsi genap memenuhi $f(-x)=f(x)$; fungsi ganjil memenuhi $f(-x)=-f(x)$.",
      ),
    ],
    mustKnow: [
      bi(
        "Each input in the domain has exactly one output; different inputs may share an output.",
        "Setiap input di domain memiliki tepat satu output; input yang berbeda boleh memiliki output yang sama.",
      ),
      bi(
        "For a real-valued formula, an even root needs a radicand $\\ge0$ and every denominator must be $\\ne0$.",
        "Untuk rumus bernilai real, radikan akar berderajat genap harus $\\ge0$ dan setiap penyebut harus $\\ne0$.",
      ),
      bi(
        "Use the vertical-line test: every vertical line must meet a function's graph at most once.",
        "Gunakan uji garis vertikal: setiap garis vertikal hanya boleh memotong grafik fungsi paling banyak satu kali.",
      ),
      bi(
        "Square brackets include interval endpoints; parentheses exclude them.",
        "Kurung siku memasukkan titik ujung interval; kurung biasa mengecualikannya.",
      ),
      bi(
        "Keep $h\\ne0$ in a difference quotient. For symmetry, compare $f(-x)$ with $f(x)$ or $-f(x)$.",
        "Pada hasil bagi selisih, syaratnya $h\\ne0$. Untuk memeriksa simetri, bandingkan $f(-x)$ dengan $f(x)$ atau $-f(x)$.",
      ),
    ],
    formulas: [
      bi("Function rule: each $x\\in D$ is paired with exactly one $f(x)$.", "Aturan fungsi: setiap $x\\in D$ dipasangkan dengan tepat satu $f(x)$."),
      bi("Graph: $\\{(x,f(x))\\mid x\\in D\\}$; range $=\\{f(x)\\mid x\\in D\\}$.", "Grafik: $\\{(x,f(x))\\mid x\\in D\\}$; range $=\\{f(x)\\mid x\\in D\\}$."),
      bi("Difference quotient: $\\dfrac{f(a+h)-f(a)}{h}$, where $h\\ne0$.", "Hasil bagi selisih: $\\dfrac{f(a+h)-f(a)}{h}$, dengan $h\\ne0$."),
      bi("Even: $f(-x)=f(x)$. Odd: $f(-x)=-f(x)$.", "Genap: $f(-x)=f(x)$. Ganjil: $f(-x)=-f(x)$."),
    ],
    examples: [
      example(
        bi("Evaluate a function from its formula", "Menghitung nilai fungsi dari rumus"),
        bi("If $f(x)=2x^2-3x+1$, find $f(-2)$.", "Jika $f(x)=2x^2-3x+1$, tentukan $f(-2)$."),
        [
          bi("Replace every occurrence of $x$ with $-2$: $2(-2)^2-3(-2)+1$.", "Ganti setiap $x$ dengan $-2$: $2(-2)^2-3(-2)+1$."),
          bi("Evaluate the power first, then multiply and add: $8+6+1=15$.", "Hitung pangkat lebih dahulu, lalu kalikan dan jumlahkan: $8+6+1=15$."),
        ],
        bi("$f(-2)=15$.", "$f(-2)=15$."),
      ),
      example(
        bi("Find a natural domain", "Menentukan domain alami"),
        bi("Find the real domain of $g(x)=\\dfrac{\\sqrt{x+2}}{x-1}$.", "Tentukan domain real $g(x)=\\dfrac{\\sqrt{x+2}}{x-1}$."),
        [
          bi("The square root requires $x+2\\ge0$, so $x\\ge-2$.", "Akar mensyaratkan $x+2\\ge0$, sehingga $x\\ge-2$."),
          bi("The denominator requires $x-1\\ne0$, so remove $x=1$.", "Penyebut mensyaratkan $x-1\\ne0$, jadi keluarkan $x=1$."),
        ],
        bi("$[-2,1)\\cup(1,\\infty)$.", "$[-2,1)\\cup(1,\\infty)$."),
      ),
      example(
        bi("Expand a difference quotient", "Menguraikan hasil bagi selisih"),
        bi("For $f(x)=x^2+2x$, simplify $\\dfrac{f(a+h)-f(a)}{h}$.", "Untuk $f(x)=x^2+2x$, sederhanakan $\\dfrac{f(a+h)-f(a)}{h}$."),
        [
          bi("$f(a+h)=(a+h)^2+2(a+h)=a^2+2ah+h^2+2a+2h$.", "$f(a+h)=(a+h)^2+2(a+h)=a^2+2ah+h^2+2a+2h$."),
          bi("Subtract $f(a)=a^2+2a$, cancel matching terms, and factor out $h$.", "Kurangi dengan $f(a)=a^2+2a$, coret suku yang sama, lalu keluarkan faktor $h$."),
          bi("The remaining numerator is $2ah+h^2+2h=h(2a+h+2)$.", "Pembilang yang tersisa adalah $2ah+h^2+2h=h(2a+h+2)$."),
        ],
        bi("$2a+h+2$, with $h\\ne0$.", "$2a+h+2$, dengan $h\\ne0$."),
      ),
    ],
    questions: [
      mcq("f11-01", bi("Which relation defines a function of $x$?", "Relasi mana yang mendefinisikan fungsi terhadap $x$?"), [
        ["a", bi("$\\{(1,2),(1,3)\\}$", "$\\{(1,2),(1,3)\\}$")],
        ["b", bi("$\\{(1,2),(2,2)\\}$", "$\\{(1,2),(2,2)\\}$")],
        ["c", bi("$\\{(1,2),(2,3),(2,4)\\}$", "$\\{(1,2),(2,3),(2,4)\\}$")],
        ["d", bi("$\\{(0,1),(0,-1)\\}$", "$\\{(0,1),(0,-1)\\}$")],
      ], "b", bi("Each input appears once in choice B. The two inputs are allowed to have the same output.", "Setiap input muncul satu kali pada pilihan B. Dua input berbeda boleh memiliki output yang sama.")),
      mcq("f11-02", bi("What does $f(4)$ represent?", "Apa arti $f(4)$?"), [
        ["a", bi("The input paired with output 4", "Input yang dipasangkan dengan output 4")],
        ["b", bi("The output paired with input 4", "Output yang dipasangkan dengan input 4")],
        ["c", bi("$f$ multiplied by 4", "$f$ dikalikan 4")],
        ["d", bi("The domain of $f$", "Domain $f$")],
      ], "b", bi("$f(4)$ names the function's output when the input is 4.", "$f(4)$ menyatakan output fungsi saat inputnya 4.")),
      mcq("f11-03", bi("Which graph test checks whether a curve is a function of $x$?", "Uji grafik mana yang memeriksa apakah kurva merupakan fungsi terhadap $x$?"), [
        ["a", bi("Horizontal-line test", "Uji garis horizontal")],
        ["b", bi("Vertical-line test", "Uji garis vertikal")],
        ["c", bi("Endpoint test", "Uji titik ujung")],
        ["d", bi("Symmetry test", "Uji simetri")],
      ], "b", bi("A vertical line must meet the graph at most once for each input $x$.", "Garis vertikal harus memotong grafik paling banyak satu kali untuk setiap input $x$.")),
      mcq("f11-04", bi("For $f(x)=\\sqrt{5-x}$, which is the real domain?", "Untuk $f(x)=\\sqrt{5-x}$, manakah domain realnya?"), [
        ["a", bi("$(-\\infty,5]$", "$(-\\infty,5]$")],
        ["b", bi("$[5,\\infty)$", "$[5,\\infty)$")],
        ["c", bi("$(-\\infty,5)$", "$(-\\infty,5)$")],
        ["d", bi("$\\mathbb R$", "$\\mathbb R$")],
      ], "a", bi("Require $5-x\\ge0$, which gives $x\\le5$; the endpoint is included.", "Syaratkan $5-x\\ge0$, sehingga $x\\le5$; titik ujungnya termasuk.")),
      short("f11-05", bi("If $f(x)=3x-2$, find $f(5)$.", "Jika $f(x)=3x-2$, tentukan $f(5)$."),
        "13", bi("Substitute 5: $3(5)-2=13$.", "Substitusikan 5: $3(5)-2=13$.")),
      short("f11-06", bi("Find the domain of $h(x)=\\dfrac{1}{x+4}$.", "Tentukan domain $h(x)=\\dfrac{1}{x+4}$."),
        "x!=-4", bi("The denominator is zero at $x=-4$, so every other real number is allowed.", "Penyebut bernilai nol saat $x=-4$, sehingga semua bilangan real selain itu diizinkan.")),
      short("f11-07", bi("For $p(x)=x^2$, simplify $\\dfrac{p(a+h)-p(a)}{h}$.", "Untuk $p(x)=x^2$, sederhanakan $\\dfrac{p(a+h)-p(a)}{h}$."),
        "2a+h", bi("Expand $(a+h)^2-a^2=2ah+h^2$, then divide by $h\\ne0$.", "Uraikan $(a+h)^2-a^2=2ah+h^2$, lalu bagi dengan $h\\ne0$.")),
      tf("f11-08", bi("A function may assign the same output to two different inputs.", "Fungsi boleh memasangkan output yang sama pada dua input berbeda."), true,
        bi("The one-output rule applies to each input separately; outputs do not have to be unique.", "Aturan satu output berlaku untuk setiap input; output tidak harus berbeda.")),
      tf("f11-09", bi("The range is the set of all inputs allowed in the formula.", "Range adalah himpunan semua input yang diizinkan dalam rumus."), false,
        bi("That is the domain. The range contains the outputs the function actually attains.", "Itu adalah domain. Range berisi output yang benar-benar dicapai fungsi.")),
      essay("f11-10", bi("Explain why $x=y^2$ is not a function of $x$ when viewed as a relation giving $y$ from $x$.", "Jelaskan mengapa $x=y^2$ bukan fungsi dari $x$ jika relasi itu digunakan untuk menentukan $y$ dari $x$."), bi("For any $x>0$, there are two outputs, $y=\\sqrt{x}$ and $y=-\\sqrt{x}$. For example, input 4 gives both 2 and -2, so the one-output rule fails.", "Untuk setiap $x>0$, terdapat dua output, $y=\\sqrt{x}$ dan $y=-\\sqrt{x}$. Misalnya input 4 menghasilkan 2 dan -2, sehingga aturan satu output dilanggar."), [
        bi("Choose a positive input such as $x=4$.", "Pilih input positif, misalnya $x=4$."),
        bi("Solve for $y$: $y=\\pm\\sqrt{4}=\\pm2$.", "Selesaikan untuk $y$: $y=\\pm\\sqrt{4}=\\pm2$."),
        bi("One input has two outputs, so this relation is not a function of $x$.", "Satu input memiliki dua output, jadi relasi ini bukan fungsi terhadap $x$."),
      ]),
      essay("f11-11", bi("A graph has domain $[-1,3)$ and range $(0,4]$. Explain what its endpoints say.", "Sebuah grafik memiliki domain $[-1,3)$ dan range $(0,4]$. Jelaskan makna titik ujungnya."), bi("The input -1 is included and 3 is excluded. The output 0 is not attained, while 4 is attained.", "Input -1 termasuk dan 3 tidak termasuk. Output 0 tidak dicapai, sedangkan 4 dicapai."), [
        bi("Square brackets include an endpoint; parentheses exclude it.", "Kurung siku memasukkan titik ujung; kurung biasa mengecualikannya."),
        bi("Apply that convention independently to the input interval and output interval.", "Terapkan konvensi itu secara terpisah pada interval input dan output."),
      ]),
      essay("f11-12", bi("Describe a practical way to check a proposed formula, table, and graph for consistency.", "Jelaskan cara praktis memeriksa kecocokan rumus, tabel, dan grafik yang diusulkan."), bi("Evaluate the formula at each tabulated input and compare its output with the table; then check that the graph contains those ordered pairs and respects the stated domain.", "Hitung rumus pada setiap input yang tercantum dan bandingkan outputnya dengan tabel; lalu pastikan grafik memuat pasangan berurutan tersebut dan mengikuti domain yang dinyatakan."), [
        bi("Compute a few exact input-output pairs from the formula.", "Hitung beberapa pasangan input-output secara tepat dari rumus."),
        bi("Compare each pair with its row in the table.", "Bandingkan setiap pasangan dengan baris tabelnya."),
        bi("Plot the pairs and check that no graph point contradicts the domain or one-output rule.", "Plot pasangan itu dan pastikan tidak ada titik grafik yang bertentangan dengan domain atau aturan satu output."),
      ]),
    ],
  },
  {
    slug: "fungsi-dasar",
    number: "1.2",
    title: bi("A Catalog of Essential Functions", "Katalog Fungsi-Fungsi Dasar"),
    summary: bi(
      "Recognize the standard families that act as building blocks, and use their shapes, domains, and ranges to predict how a model behaves.",
      "Kenali keluarga fungsi standar sebagai bahan penyusun, lalu gunakan bentuk, domain, dan range-nya untuk memperkirakan perilaku suatu model.",
    ),
    vocabulary: [
      bi("Polynomial function", "Fungsi polinom"),
      bi("Power function", "Fungsi pangkat"),
      bi("Rational function", "Fungsi rasional"),
      bi("Trigonometric function", "Fungsi trigonometri"),
      bi("Exponential function", "Fungsi eksponensial"),
    ],
    concepts: [
      bi(
        "**Linear and polynomial functions** are built from nonnegative integer powers of $x$. A linear function has constant rate of change; a quadratic has a parabolic graph and a turning point. Every polynomial is defined for all real inputs, which makes the family a useful starting point for models.",
        "**Fungsi linear dan polinom** dibentuk dari pangkat bulat tak negatif dari $x$. Fungsi linear memiliki laju perubahan konstan; fungsi kuadrat bergrafik parabola dan memiliki titik balik. Semua polinom terdefinisi untuk seluruh input real, sehingga keluarga ini berguna sebagai dasar model.",
      ),
      bi(
        "**Power and algebraic functions** include $x^n$, roots, and combinations of polynomial operations and roots. Even roots restrict the input to make the radicand nonnegative, while odd roots accept every real input. A negative power such as $x^{-1}$ is reciprocal and excludes zero.",
        "**Fungsi pangkat dan aljabar** mencakup $x^n$, akar, serta gabungan operasi polinom dan akar. Akar genap membatasi input agar radikannya tidak negatif, sedangkan akar ganjil menerima semua input real. Pangkat negatif seperti $x^{-1}$ adalah kebalikan dan mengecualikan nol.",
      ),
      bi(
        "**Rational functions** are quotients of polynomials. Their domain excludes every zero of the denominator, even when a factor later cancels algebraically. Cancellation can simplify values on the remaining domain but does not restore a point that was excluded in the original expression.",
        "**Fungsi rasional** adalah hasil bagi dua polinom. Domain-nya mengecualikan setiap nol penyebut, termasuk faktor yang kemudian dapat dicoret secara aljabar. Pencoretan menyederhanakan nilai pada domain yang tersisa, tetapi tidak memasukkan kembali titik yang dilarang pada rumus semula.",
      ),
      bi(
        "**Trigonometric functions** model periodic behavior. Sine and cosine have domain $\\mathbb R$, range $[-1,1]$, and repeat every $2\\pi$. **Exponential functions** $a^x$ for $a>0$, $a\\ne1$ stay positive; when $a>1$ they increase, and when $0<a<1$ they decrease.",
        "**Fungsi trigonometri** memodelkan perilaku periodik. Sinus dan kosinus berdomain $\\mathbb R$, ber-range $[-1,1]$, dan berulang setiap $2\\pi$. **Fungsi eksponensial** $a^x$ untuk $a>0$, $a\\ne1$ selalu positif; jika $a>1$ fungsi naik, dan jika $0<a<1$ fungsi turun.",
      ),
      bi(
        "To identify a family, inspect its defining operation first, then check domain restrictions and familiar landmarks. A graph is evidence, not a substitute for the formula: a few plotted points cannot prove the whole shape, and a restricted domain can hide part of a standard graph.",
        "Untuk mengenali keluarga fungsi, periksa operasi pembentuknya terlebih dahulu, lalu cek batasan domain dan titik-titik penting. Grafik adalah bukti, bukan pengganti rumus: beberapa titik plot tidak membuktikan keseluruhan bentuk, dan domain terbatas dapat menyembunyikan sebagian grafik standar.",
      ),
    ],
    mustKnow: [
      bi(
        "Polynomials have domain $\\mathbb R$. A rational function excludes every zero of its original denominator, even after cancellation.",
        "Polinom berdomain $\\mathbb R$. Fungsi rasional mengecualikan setiap nol penyebut awal, meskipun faktornya kemudian dicoret.",
      ),
      bi(
        "An even root requires a nonnegative radicand; a denominator must be nonzero.",
        "Akar berderajat genap mensyaratkan radikan nonnegatif; penyebut harus tidak nol.",
      ),
      bi(
        "Sine and cosine have range $[-1,1]$ and period $2\\pi$.",
        "Sinus dan kosinus memiliki range $[-1,1]$ dan periode $2\\pi$.",
      ),
      bi(
        "For $a^x$, require $a>0$ and $a\\ne1$. It increases for $a>1$ and decreases for $0<a<1$.",
        "Untuk $a^x$, syaratnya $a>0$ dan $a\\ne1$. Fungsi naik jika $a>1$ dan turun jika $0<a<1$.",
      ),
    ],
    formulas: [
      bi("Linear: $f(x)=mx+b$. Quadratic: $f(x)=ax^2+bx+c$, $a\\ne0$.", "Linear: $f(x)=mx+b$. Kuadrat: $f(x)=ax^2+bx+c$, $a\\ne0$."),
      bi("Power: $f(x)=x^p$. Reciprocal: $f(x)=x^{-1}=\\dfrac1x$, $x\\ne0$.", "Pangkat: $f(x)=x^p$. Kebalikan: $f(x)=x^{-1}=\\dfrac1x$, $x\\ne0$."),
      bi("Sine and cosine: domain $\\mathbb R$, range $[-1,1]$, period $2\\pi$.", "Sinus dan kosinus: domain $\\mathbb R$, range $[-1,1]$, periode $2\\pi$."),
      bi("Exponential: $f(x)=a^x$, $a>0$, $a\\ne1$; domain $\\mathbb R$, range $(0,\\infty)$.", "Eksponensial: $f(x)=a^x$, $a>0$, $a\\ne1$; domain $\\mathbb R$, range $(0,\\infty)$."),
    ],
    examples: [
      example(
        bi("Classify a rational function and its domain", "Mengklasifikasikan fungsi rasional dan domainnya"),
        bi("Classify $r(x)=\\dfrac{x+1}{x^2-9}$ and find its domain.", "Klasifikasikan $r(x)=\\dfrac{x+1}{x^2-9}$ dan tentukan domainnya."),
        [
          bi("It is a quotient of polynomials, so it is rational.", "Fungsi ini merupakan hasil bagi polinom, jadi termasuk fungsi rasional."),
          bi("Factor the denominator: $x^2-9=(x-3)(x+3)$.", "Faktorkan penyebut: $x^2-9=(x-3)(x+3)$."),
          bi("Exclude $x=3$ and $x=-3$.", "Keluarkan $x=3$ dan $x=-3$."),
        ],
        bi("Domain: $(-\\infty,-3)\\cup(-3,3)\\cup(3,\\infty)$.", "Domain: $(-\\infty,-3)\\cup(-3,3)\\cup(3,\\infty)$."),
      ),
      example(
        bi("Use a standard function's range", "Menggunakan range fungsi standar"),
        bi("Find the range of $q(x)=3\\cos x-2$.", "Tentukan range $q(x)=3\\cos x-2$."),
        [
          bi("Since $-1\\le\\cos x\\le1$, multiplying by 3 gives $-3\\le3\\cos x\\le3$.", "Karena $-1\\le\\cos x\\le1$, perkalian dengan 3 memberi $-3\\le3\\cos x\\le3$."),
          bi("Subtract 2 throughout: $-5\\le3\\cos x-2\\le1$.", "Kurangi 2 pada semua ruas: $-5\\le3\\cos x-2\\le1$."),
        ],
        bi("Range: $[-5,1]$.", "Range: $[-5,1]$."),
      ),
      example(
        bi("Find the domain of a root function", "Menentukan domain fungsi akar"),
        bi("Find the real domain of $s(x)=\\sqrt{2x-6}$.", "Tentukan domain real $s(x)=\\sqrt{2x-6}$."),
        [
          bi("The radicand must be nonnegative: $2x-6\\ge0$.", "Radikan harus nonnegatif: $2x-6\\ge0$."),
          bi("Solve the inequality to get $x\\ge3$.", "Selesaikan pertidaksamaan sehingga diperoleh $x\\ge3$."),
        ],
        bi("Domain: $[3,\\infty)$.", "Domain: $[3,\\infty)$."),
      ),
    ],
    questions: [
      mcq("f12-01", bi("Which family contains $p(x)=x^4-2x+7$?", "Keluarga fungsi mana yang memuat $p(x)=x^4-2x+7$?"), [
        ["a", bi("Polynomial", "Polinom")], ["b", bi("Rational only", "Khusus rasional")],
        ["c", bi("Exponential", "Eksponensial")], ["d", bi("Trigonometric", "Trigonometri")],
      ], "a", bi("It is a finite sum of nonnegative integer powers of $x$ with constant coefficients.", "Fungsi ini merupakan jumlah berhingga pangkat bulat tak negatif dari $x$ dengan koefisien konstan.")),
      mcq("f12-02", bi("What is the domain of $\\dfrac{1}{x^2-4}$?", "Apa domain $\\dfrac{1}{x^2-4}$?"), [
        ["a", bi("$\\mathbb R$", "$\\mathbb R$")], ["b", bi("$\\mathbb R\\setminus\\{-2,2\\}$", "$\\mathbb R\\setminus\\{-2,2\\}$")],
        ["c", bi("$(-2,2)$", "$(-2,2)$")], ["d", bi("$[2,\\infty)$", "$[2,\\infty)$")],
      ], "b", bi("Factor $x^2-4=(x-2)(x+2)$ and exclude both denominator zeros.", "Faktorkan $x^2-4=(x-2)(x+2)$ dan keluarkan kedua nol penyebut.")),
      mcq("f12-03", bi("Which statement about $y=\\sin x$ is correct?", "Pernyataan mana tentang $y=\\sin x$ yang benar?"), [
        ["a", bi("Domain $[0,\\infty)$, range $\\mathbb R$", "Domain $[0,\\infty)$, range $\\mathbb R$")],
        ["b", bi("Domain $\\mathbb R$, range $[-1,1]$", "Domain $\\mathbb R$, range $[-1,1]$")],
        ["c", bi("Domain $\\mathbb R$, range $(0,\\infty)$", "Domain $\\mathbb R$, range $(0,\\infty)$")],
        ["d", bi("Domain $(-\\infty,0]$, range $[-1,1]$", "Domain $(-\\infty,0]$, range $[-1,1]$")],
      ], "b", bi("Sine is defined for every real angle and its values stay between -1 and 1.", "Sinus terdefinisi untuk setiap sudut real dan nilainya berada antara -1 dan 1.")),
      mcq("f12-04", bi("For $a>1$, how does $a^x$ behave as $x$ increases?", "Untuk $a>1$, bagaimana perilaku $a^x$ saat $x$ bertambah?"), [
        ["a", bi("It decreases and becomes negative", "Turun dan menjadi negatif")],
        ["b", bi("It increases and remains positive", "Naik dan tetap positif")],
        ["c", bi("It is constant", "Konstan")], ["d", bi("It alternates sign", "Tandanya berganti-ganti")],
      ], "b", bi("An exponential with base greater than 1 is increasing and always positive.", "Fungsi eksponensial dengan basis lebih dari 1 bersifat naik dan selalu positif.")),
      short("f12-05", bi("Find the domain of $\\sqrt{x+7}$.", "Tentukan domain $\\sqrt{x+7}$."),
        "[-7,infinity)", bi("Require $x+7\\ge0$, so $x\\ge-7$.", "Syaratkan $x+7\\ge0$, sehingga $x\\ge-7$.")),
      short("f12-06", bi("Find the range of $2\\sin x+1$.", "Tentukan range $2\\sin x+1$."),
        "[-1,3]", bi("Scale $[-1,1]$ by 2 to get $[-2,2]$, then shift by 1.", "Kalikan $[-1,1]$ dengan 2 sehingga menjadi $[-2,2]$, lalu geser 1.")),
      short("f12-07", bi("For $f(x)=x^{-1}$, which real input is excluded?", "Untuk $f(x)=x^{-1}$, input real mana yang dikecualikan?"),
        "0", bi("The reciprocal $1/x$ is undefined when $x=0$.", "Fungsi kebalikan $1/x$ tidak terdefinisi saat $x=0$.")),
      tf("f12-08", bi("Every polynomial function has domain $\\mathbb R$.", "Setiap fungsi polinom berdomain $\\mathbb R$."), true,
        bi("Adding, multiplying, and taking nonnegative integer powers of real numbers are defined for every real input.", "Penjumlahan, perkalian, dan pemangkatan bulat tak negatif terdefinisi untuk setiap input real.")),
      tf("f12-09", bi("The range of $\\cos x$ is all real numbers.", "Range $\\cos x$ adalah seluruh bilangan real."), false,
        bi("Cosine is bounded: its range is $[-1,1]$.", "Kosinus terbatas: range-nya adalah $[-1,1]$.")),
      essay("f12-10", bi("Explain why simplifying $(x^2-1)/(x-1)$ does not make the original domain all real numbers.", "Jelaskan mengapa penyederhanaan $(x^2-1)/(x-1)$ tidak membuat domain rumus semula menjadi semua bilangan real."), bi("The original denominator is zero at $x=1$, so that input is excluded. Factoring gives $(x-1)(x+1)/(x-1)=x+1$ only for $x\\ne1$; the simplified rule retains the original restriction.", "Penyebut awal bernilai nol saat $x=1$, jadi input tersebut dikecualikan. Faktorisasi memberi $(x-1)(x+1)/(x-1)=x+1$ hanya untuk $x\\ne1$; aturan yang disederhanakan tetap mengikuti batasan awal."), [
        bi("Factor the numerator and identify the cancellation.", "Faktorkan pembilang dan kenali faktor yang dapat dicoret."),
        bi("Check the denominator in the original expression before cancelling.", "Periksa penyebut pada ekspresi awal sebelum mencoret."),
        bi("State the simplified rule together with $x\\ne1$.", "Nyatakan aturan yang disederhanakan beserta syarat $x\\ne1$."),
      ]),
      essay("f12-11", bi("Compare the domain and range of $f(x)=\\sqrt{x}$ and $g(x)=x^2$.", "Bandingkan domain dan range $f(x)=\\sqrt{x}$ dan $g(x)=x^2$."), bi("Both ranges are $[0,\\infty)$. The square-root function has domain $[0,\\infty)$, while the square function has domain $\\mathbb R$.", "Keduanya memiliki range $[0,\\infty)$. Fungsi akar berdomain $[0,\\infty)$, sedangkan fungsi kuadrat berdomain $\\mathbb R$."), [
        bi("For $\\sqrt{x}$, require $x\\ge0$ and note outputs are nonnegative.", "Untuk $\\sqrt{x}$, syaratkan $x\\ge0$ dan perhatikan outputnya nonnegatif."),
        bi("For $x^2$, any real input is allowed and squares are nonnegative.", "Untuk $x^2$, semua input real diizinkan dan hasil kuadrat tidak negatif."),
      ]),
      essay("f12-12", bi("Choose a standard function family for periodic motion and justify the choice.", "Pilih keluarga fungsi standar untuk gerak periodik dan berikan alasannya."), bi("Sine or cosine is appropriate because its values repeat at a fixed period and remain bounded, making it suitable for repeating motion such as an idealized oscillation.", "Fungsi sinus atau kosinus sesuai karena nilainya berulang dengan periode tetap dan terbatas, sehingga cocok untuk gerak berulang seperti osilasi ideal."), [
        bi("Identify that a repeating process needs a periodic model.", "Kenali bahwa proses berulang memerlukan model periodik."),
        bi("Use sine or cosine and state that its period is $2\\pi$ before any horizontal scaling.", "Gunakan sinus atau kosinus dan nyatakan periodenya $2\\pi$ sebelum peregangan horizontal."),
      ]),
    ],
  },
  {
    slug: "transformasi-fungsi",
    number: "1.3",
    title: bi("New Functions from Old Functions", "Membentuk Fungsi Baru dari Fungsi Lama"),
    summary: bi(
      "Build and analyze new functions by shifting, reflecting, scaling, combining, and composing familiar parent functions.",
      "Bentuk dan analisis fungsi baru dengan menggeser, mencerminkan, mengalikan skala, menggabungkan, dan menyusun fungsi dasar yang dikenal.",
    ),
    vocabulary: [
      bi("Vertical / horizontal shift", "Pergeseran vertikal / horizontal"),
      bi("Reflection", "Refleksi"),
      bi("Vertical / horizontal scaling", "Penskalaan vertikal / horizontal"),
      bi("Function combination", "Kombinasi fungsi"),
      bi("Composite function", "Fungsi komposisi"),
    ],
    concepts: [
      bi(
        "**Vertical changes act outside the input.** In $f(x)+c$, every output moves by $c$: positive $c$ shifts upward and negative $c$ downward. Multiplying by a factor changes vertical scale; a negative factor also reflects the graph across the $x$-axis.",
        "**Perubahan vertikal bekerja di luar input.** Pada $f(x)+c$, setiap output bergeser sebesar $c$: $c$ positif menggeser ke atas dan $c$ negatif ke bawah. Perkalian dengan faktor mengubah skala vertikal; faktor negatif juga mencerminkan grafik terhadap sumbu $x$.",
      ),
      bi(
        "**Horizontal changes act inside the input and their direction can feel reversed.** The graph of $f(x-c)$ shifts right by $c$, while $f(x+c)$ shifts left. Replacing $x$ with $-x$ reflects across the $y$-axis. For $f(kx)$ with $k>1$, horizontal distances shrink by a factor of $k$.",
        "**Perubahan horizontal bekerja di dalam input dan arahnya sering terasa terbalik.** Grafik $f(x-c)$ bergeser ke kanan sebesar $c$, sedangkan $f(x+c)$ bergeser ke kiri. Penggantian $x$ dengan $-x$ mencerminkan grafik terhadap sumbu $y$. Untuk $f(kx)$ dengan $k>1$, jarak horizontal menyusut dengan faktor $k$.",
      ),
      bi(
        "**Combinations use ordinary arithmetic point by point.** The domain of $f+g$, $f-g$, and $fg$ is the intersection of the two domains. For $f/g$, also remove inputs where $g(x)=0$. Never cancel a restriction merely because an algebraic expression simplifies.",
        "**Kombinasi memakai operasi aritmetika biasa pada tiap input.** Domain $f+g$, $f-g$, dan $fg$ adalah irisan kedua domain. Untuk $f/g$, keluarkan juga input yang memenuhi $g(x)=0$. Jangan menghapus batasan domain hanya karena rumusnya dapat disederhanakan.",
      ),
      bi(
        "**Composition means substitution, in a specific order.** $(f\\circ g)(x)=f(g(x))$: apply $g$ first, then feed its output into $f$. Its domain contains inputs in the domain of $g$ whose outputs also lie in the domain of $f$. In general, $f\\circ g$ and $g\\circ f$ are different.",
        "**Komposisi berarti substitusi dengan urutan tertentu.** $(f\\circ g)(x)=f(g(x))$: terapkan $g$ lebih dahulu, lalu masukkan outputnya ke $f$. Domain komposisi memuat input yang berada di domain $g$ dan menghasilkan output dalam domain $f$. Secara umum, $f\\circ g$ berbeda dari $g\\circ f$.",
      ),
      bi(
        "**Decompose a complicated formula by reversing its operations.** If $F(x)=(\\cos(x+2))^2$, the input is shifted first, cosine is applied next, and the result is squared last. Naming these simple stages helps avoid reversing the composition order.",
        "**Uraikan rumus rumit dengan membalik urutan operasinya.** Untuk $F(x)=(\\cos(x+2))^2$, input digeser lebih dahulu, lalu diterapkan kosinus, kemudian hasilnya dikuadratkan. Menamai tahapan sederhana membantu mencegah urutan komposisi terbalik.",
      ),
    ],
    mustKnow: [
      bi(
        "For $c>0$, $f(x)+c$ shifts up. In $af(x)$, $|a|$ scales outputs and $a<0$ also reflects across the $x$-axis.",
        "Untuk $c>0$, $f(x)+c$ bergeser ke atas. Pada $af(x)$, $|a|$ mengubah skala output dan $a<0$ juga mencerminkan grafik terhadap sumbu $x$.",
      ),
      bi(
        "For $c>0$, $f(x-c)$ shifts right by $c$, while $f(x+c)$ shifts left by $c$.",
        "Untuk $c>0$, $f(x-c)$ bergeser ke kanan sejauh $c$, sedangkan $f(x+c)$ bergeser ke kiri sejauh $c$.",
      ),
      bi(
        "Use the intersection of domains for sums, differences, and products. For $f/g$, also require $g(x)\\ne0$.",
        "Gunakan irisan domain untuk penjumlahan, pengurangan, dan perkalian. Untuk $f/g$, syaratkan juga $g(x)\\ne0$.",
      ),
      bi(
        "For $(f\\circ g)(x)=f(g(x))$, apply $g$ first; require $x$ in the domain of $g$ and $g(x)$ in the domain of $f$.",
        "Untuk $(f\\circ g)(x)=f(g(x))$, terapkan $g$ lebih dahulu; syaratnya $x$ berada di domain $g$ dan $g(x)$ berada di domain $f$.",
      ),
      bi(
        "For $a\\ne0$, vertex form $y=a(x-h)^2+k$ has vertex $(h,k)$; the sign inside the parentheses can look reversed.",
        "Untuk $a\\ne0$, bentuk puncak $y=a(x-h)^2+k$ memiliki titik puncak $(h,k)$; tanda di dalam kurung dapat terlihat berlawanan.",
      ),
    ],
    formulas: [
      bi("Up/down: $f(x)+c$. Right/left: $f(x-c)$ / $f(x+c)$, for $c>0$.", "Atas/bawah: $f(x)+c$. Kanan/kiri: $f(x-c)$ / $f(x+c)$, untuk $c>0$."),
      bi("Vertical scale: $af(x)$. Reflection across $x$-axis: $-f(x)$.", "Skala vertikal: $af(x)$. Refleksi terhadap sumbu $x$: $-f(x)$."),
      bi("Combination: $(f+g)(x)=f(x)+g(x)$; quotient also requires $g(x)\\ne0$.", "Kombinasi: $(f+g)(x)=f(x)+g(x)$; hasil bagi juga mensyaratkan $g(x)\\ne0$."),
      bi("Composition: $(f\\circ g)(x)=f(g(x))$; apply $g$ first.", "Komposisi: $(f\\circ g)(x)=f(g(x))$; terapkan $g$ lebih dahulu."),
    ],
    examples: [
      example(
        bi("Read a translated graph", "Membaca grafik yang digeser"),
        bi("Describe the change from $y=x^2$ to $y=(x-3)^2+2$.", "Jelaskan perubahan dari $y=x^2$ menjadi $y=(x-3)^2+2$."),
        [
          bi("Replacing $x$ with $x-3$ shifts the parabola 3 units right.", "Penggantian $x$ dengan $x-3$ menggeser parabola 3 satuan ke kanan."),
          bi("Adding 2 outside shifts it 2 units up.", "Penambahan 2 di luar rumus menggesernya 2 satuan ke atas."),
        ],
        bi("The vertex moves from $(0,0)$ to $(3,2)$; the parabola keeps its shape.", "Titik puncak berpindah dari $(0,0)$ ke $(3,2)$; bentuk parabola tetap."),
      ),
      example(
        bi("Compute a composition", "Menghitung komposisi"),
        bi("If $f(x)=x^2+1$ and $g(x)=2x-3$, find $(f\\circ g)(x)$.", "Jika $f(x)=x^2+1$ dan $g(x)=2x-3$, tentukan $(f\\circ g)(x)$."),
        [
          bi("Apply $g$ first and substitute its entire output into $f$: $f(2x-3)$.", "Terapkan $g$ lebih dahulu dan substitusikan seluruh outputnya ke $f$: $f(2x-3)$."),
          bi("Square the input of $f$ and add 1: $(2x-3)^2+1$.", "Kuadratkan input $f$ dan tambahkan 1: $(2x-3)^2+1$."),
          bi("Expand only if useful: $4x^2-12x+10$.", "Uraikan hanya jika diperlukan: $4x^2-12x+10$."),
        ],
        bi("$(f\\circ g)(x)=4x^2-12x+10$.", "$(f\\circ g)(x)=4x^2-12x+10$."),
      ),
      example(
        bi("Find a quotient domain", "Menentukan domain hasil bagi"),
        bi("For $f(x)=\\sqrt{x}$ and $g(x)=x-2$, find the domain of $f/g$.", "Untuk $f(x)=\\sqrt{x}$ dan $g(x)=x-2$, tentukan domain $f/g$."),
        [
          bi("The shared domain requires $x\\ge0$.", "Domain bersama mensyaratkan $x\\ge0$."),
          bi("The denominator also cannot be zero, so exclude $x=2$.", "Penyebut juga tidak boleh nol, jadi keluarkan $x=2$."),
        ],
        bi("$[0,2)\\cup(2,\\infty)$.", "$[0,2)\\cup(2,\\infty)$."),
      ),
    ],
    questions: [
      mcq("f13-01", bi("How does $f(x)+4$ change the graph of $f(x)$?", "Bagaimana $f(x)+4$ mengubah grafik $f(x)$?"), [
        ["a", bi("Shift 4 units left", "Geser 4 satuan ke kiri")], ["b", bi("Shift 4 units up", "Geser 4 satuan ke atas")],
        ["c", bi("Reflect across the $y$-axis", "Cerminkan terhadap sumbu $y$")], ["d", bi("Shrink vertically by 4", "Susutkan secara vertikal dengan faktor 4")],
      ], "b", bi("The constant is added to each output, so all $y$-values increase by 4.", "Konstanta ditambahkan ke setiap output, sehingga semua nilai $y$ bertambah 4.")),
      mcq("f13-02", bi("Which transformation shifts $f(x)$ right by 5?", "Transformasi mana yang menggeser $f(x)$ ke kanan sejauh 5?"), [
        ["a", bi("$f(x+5)$", "$f(x+5)$")], ["b", bi("$f(x)-5$", "$f(x)-5$")],
        ["c", bi("$f(x-5)$", "$f(x-5)$")], ["d", bi("$f(-x)+5$", "$f(-x)+5$")],
      ], "c", bi("A horizontal shift right by 5 is made by replacing $x$ with $x-5$.", "Pergeseran horizontal ke kanan sejauh 5 dilakukan dengan mengganti $x$ menjadi $x-5$.")),
      mcq("f13-03", bi("If $f(x)=x+1$ and $g(x)=x^2$, what is $(f\\circ g)(x)$?", "Jika $f(x)=x+1$ dan $g(x)=x^2$, berapakah $(f\\circ g)(x)$?"), [
        ["a", bi("$x^2+1$", "$x^2+1$")], ["b", bi("$x+2$", "$x+2$")],
        ["c", bi("$(x+1)^2$", "$(x+1)^2$")], ["d", bi("$2x+1$", "$2x+1$")],
      ], "a", bi("Apply $g$ first: $f(g(x))=f(x^2)=x^2+1$.", "Terapkan $g$ lebih dahulu: $f(g(x))=f(x^2)=x^2+1$.")),
      mcq("f13-04", bi("What additional restriction applies to the domain of $f(x)/g(x)$?", "Batasan tambahan apa yang berlaku pada domain $f(x)/g(x)$?"), [
        ["a", bi("$f(x)\\ne0$", "$f(x)\\ne0$")], ["b", bi("$g(x)\\ne0$", "$g(x)\\ne0$")],
        ["c", bi("$x\\ne0$ always", "$x\\ne0$ untuk semua kasus")], ["d", bi("$f(x)=g(x)$", "$f(x)=g(x)$")],
      ], "b", bi("A quotient is undefined wherever its denominator $g(x)$ equals zero.", "Hasil bagi tidak terdefinisi saat penyebutnya $g(x)$ bernilai nol.")),
      short("f13-05", bi("What is the vertex of $y=(x+2)^2-3$?", "Berapakah titik puncak $y=(x+2)^2-3$?"),
        "(-2,-3)", bi("The form $(x-h)^2+k$ has vertex $(h,k)$; here $h=-2$ and $k=-3$.", "Bentuk $(x-h)^2+k$ memiliki titik puncak $(h,k)$; di sini $h=-2$ dan $k=-3$.")),
      short("f13-06", bi("For $f(x)=2x$ and $g(x)=x+1$, find $(g\\circ f)(3)$.", "Untuk $f(x)=2x$ dan $g(x)=x+1$, tentukan $(g\\circ f)(3)$."),
        "7", bi("$f(3)=6$, then $g(6)=7$.", "$f(3)=6$, lalu $g(6)=7$.")),
      short("f13-07", bi("Write the transformed rule for reflecting $f(x)$ across the $x$-axis.", "Tuliskan aturan hasil refleksi $f(x)$ terhadap sumbu $x$."),
        "-f(x)", bi("Every output changes sign, reflecting the graph across the $x$-axis.", "Setiap output berubah tanda, sehingga grafik dicerminkan terhadap sumbu $x$.")),
      tf("f13-08", bi("In general, $(f\\circ g)(x)=(g\\circ f)(x)$.", "Secara umum, $(f\\circ g)(x)=(g\\circ f)(x)$."), false,
        bi("Composition order matters because the output of the first-applied function becomes the next input.", "Urutan komposisi berpengaruh karena output fungsi pertama menjadi input berikutnya.")),
      tf("f13-09", bi("The domain of $f+g$ is the intersection of the domains of $f$ and $g$.", "Domain $f+g$ adalah irisan domain $f$ dan $g$."), true,
        bi("Both values must exist at the same input before they can be added.", "Kedua nilai harus terdefinisi pada input yang sama agar dapat dijumlahkan.")),
      essay("f13-10", bi("Describe a reliable order for graphing $y=-2f(x-1)+3$ from the graph of $f$.", "Jelaskan urutan yang dapat diandalkan untuk menggambar $y=-2f(x-1)+3$ dari grafik $f$."), bi("Shift right 1, stretch vertically by factor 2 and reflect across the $x$-axis, then shift up 3. Applying inside changes before outside changes keeps the transformations organized.", "Geser ke kanan 1, regangkan vertikal dengan faktor 2 dan cerminkan terhadap sumbu $x$, lalu geser ke atas 3. Mengerjakan perubahan di dalam sebelum perubahan di luar menjaga urutan transformasi."), [
        bi("The input $x-1$ shifts the graph right by 1.", "Input $x-1$ menggeser grafik ke kanan sejauh 1."),
        bi("The factor $-2$ doubles vertical distances and reflects across the $x$-axis.", "Faktor $-2$ menggandakan jarak vertikal dan mencerminkan grafik terhadap sumbu $x$."),
        bi("The outer $+3$ shifts the result upward by 3.", "Penambahan luar $+3$ menggeser hasil ke atas sejauh 3."),
      ]),
      essay("f13-11", bi("Let $f(x)=\\sqrt{x}$ and $g(x)=x-4$. Find $(f\\circ g)(x)$ and its domain.", "Misalkan $f(x)=\\sqrt{x}$ dan $g(x)=x-4$. Tentukan $(f\\circ g)(x)$ dan domainnya."), bi("$(f\\circ g)(x)=\\sqrt{x-4}$. The radicand must satisfy $x-4\\ge0$, so the domain is $[4,\\infty)$.", "$(f\\circ g)(x)=\\sqrt{x-4}$. Radikan harus memenuhi $x-4\\ge0$, sehingga domainnya $[4,\\infty)$."), [
        bi("Substitute $g(x)$ into $f$: $f(g(x))=\\sqrt{x-4}$.", "Substitusikan $g(x)$ ke dalam $f$: $f(g(x))=\\sqrt{x-4}$."),
        bi("Require the radicand to be nonnegative and solve.", "Syaratkan radikan nonnegatif lalu selesaikan."),
      ]),
      essay("f13-12", bi("If $f$ is defined for $x\\ge0$ and $g$ is defined for every real number, state the domain of $f+g$ and explain.", "Jika $f$ terdefinisi untuk $x\\ge0$ dan $g$ terdefinisi untuk semua bilangan real, nyatakan domain $f+g$ dan jelaskan."), bi("The domain is $[0,\\infty)$, the intersection of the two domains. Both terms must be defined to form their sum.", "Domainnya adalah $[0,\\infty)$, yaitu irisan kedua domain. Kedua suku harus terdefinisi agar jumlahnya dapat dibentuk."), [
        bi("Write the domains as $[0,\\infty)$ and $\\mathbb R$.", "Tuliskan domainnya sebagai $[0,\\infty)$ dan $\\mathbb R$."),
        bi("Intersect them: $[0,\\infty)\\cap\\mathbb R=[0,\\infty)$.", "Iris keduanya: $[0,\\infty)\\cap\\mathbb R=[0,\\infty)$."),
      ]),
    ],
  },
];
