import type {
  BilingualText,
  MultipleChoiceQuestion,
  PracticeQuestion,
} from "./types";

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

export type DiagnosticAssessment = {
  slug: string;
  title: BilingualText;
  introduction: BilingualText;
  questions: PracticeQuestion[];
};

export const diagnosticAssessments: DiagnosticAssessment[] = [
  {
    slug: "algebra",
    title: bi("Algebra Diagnostic", "Diagnostik Aljabar"),
    introduction: bi(
      "Review exponent rules, radicals, factoring, rational expressions, equations, and inequalities. The question styles are adapted from the supplied algebra diagnostic; the exercises here use new values.",
      "Tinjau aturan eksponen, bentuk akar, pemfaktoran, ekspresi rasional, persamaan, dan pertidaksamaan. Ragam materi mengikuti diagnostik aljabar yang disediakan, dengan angka latihan yang berbeda.",
    ),
    questions: [
      mcq("alg-01", bi("Evaluate $2^3\\cdot2^{-1}$.", "Hitung $2^3\\cdot2^{-1}$."),
        [["a", bi("$2^2=4$", "$2^2=4$")], ["b", bi("$2^{-3}=1/8$", "$2^{-3}=1/8$")], ["c", bi("$2^4=16$", "$2^4=16$")], ["d", bi("$1$", "$1$")]],
        "a", bi("When multiplying powers with the same base, add exponents: $3+(-1)=2$.", "Saat mengalikan pangkat dengan basis sama, jumlahkan eksponennya: $3+(-1)=2$.")),
      mcq("alg-02", bi("Simplify $\\sqrt{72}-\\sqrt{8}$.", "Sederhanakan $\\sqrt{72}-\\sqrt{8}$."),
        [["a", bi("$8\\sqrt2$", "$8\\sqrt2$")], ["b", bi("$4\\sqrt2$", "$4\\sqrt2$")], ["c", bi("$\\sqrt{64}=8$", "$\\sqrt{64}=8$")], ["d", bi("$10\\sqrt2$", "$10\\sqrt2$")]],
        "b", bi("$\\sqrt{72}=6\\sqrt2$ and $\\sqrt8=2\\sqrt2$, so subtract like radicals.", "$\\sqrt{72}=6\\sqrt2$ dan $\\sqrt8=2\\sqrt2$, lalu kurangi suku sejenis.")),
      mcq("alg-03", bi("Factor $x^2-7x+12$.", "Faktorkan $x^2-7x+12$."),
        [["a", bi("$(x-2)(x-6)$", "$(x-2)(x-6)$")], ["b", bi("$(x+3)(x+4)$", "$(x+3)(x+4)$")], ["c", bi("$(x-3)(x-4)$", "$(x-3)(x-4)$")], ["d", bi("$(x-1)(x-12)$", "$(x-1)(x-12)$")]],
        "c", bi("The pair -3 and -4 multiplies to 12 and adds to -7.", "Pasangan -3 dan -4 menghasilkan 12 saat dikalikan dan -7 saat dijumlahkan.")),
      short("alg-04", bi("Rationalize $\\dfrac{3}{\\sqrt5-1}$.", "Rasionalkan $\\dfrac{3}{\\sqrt5-1}$."),
        "3(sqrt(5)+1)/4", bi("Multiply top and bottom by the conjugate $\\sqrt5+1$: the denominator becomes $5-1=4$.", "Kalikan pembilang dan penyebut dengan sekawan $\\sqrt5+1$: penyebut menjadi $5-1=4$.")),
      short("alg-05", bi("Complete the square: rewrite $x^2+6x+1$ as $(x+h)^2+k$.", "Lengkapi kuadrat: tulis $x^2+6x+1$ dalam bentuk $(x+h)^2+k$."),
        "(x+3)^2-8", bi("Half of 6 is 3; add and subtract $3^2$: $x^2+6x+9-8$.", "Setengah dari 6 adalah 3; tambahkan dan kurangi $3^2$: $x^2+6x+9-8$.")),
      short("alg-06", bi("Solve $-2\\le3x+1<10$. Give interval notation.", "Selesaikan $-2\\le3x+1<10$. Nyatakan dengan notasi interval."),
        "[-1,3)", bi("Subtract 1 throughout to get $-3\\le3x<9$, then divide by positive 3.", "Kurangi 1 pada semua ruas sehingga $-3\\le3x<9$, lalu bagi dengan 3 yang positif.")),
      tf("alg-07", bi("For $a\\ge0$ and $b\\ge0$, $\\sqrt{ab}=\\sqrt a\\,\\sqrt b$.", "Untuk $a\\ge0$ dan $b\\ge0$, $\\sqrt{ab}=\\sqrt a\\,\\sqrt b$."), true,
        bi("The nonnegative conditions make both square roots real, and the product rule applies.", "Syarat nonnegatif membuat kedua akar real dan aturan hasil kali berlaku.")),
      tf("alg-08", bi("For nonzero $a$ and $b$, $\\dfrac1{a+b}=\\dfrac1a+\\dfrac1b$.", "Untuk $a$ dan $b$ tak nol, $\\dfrac1{a+b}=\\dfrac1a+\\dfrac1b$."), false,
        bi("Reciprocals do not distribute over addition. For example, with $a=b=1$, the two sides are $1/2$ and 2.", "Operasi kebalikan tidak terdistribusi terhadap penjumlahan. Misalnya untuk $a=b=1$, kedua ruas bernilai $1/2$ dan 2.")),
      essay("alg-09", bi("Simplify $\\dfrac{x^2-9}{x^2+x-6}$ and state every excluded input.", "Sederhanakan $\\dfrac{x^2-9}{x^2+x-6}$ dan nyatakan semua input yang dikecualikan."), bi("Factor: $(x-3)(x+3)/((x+3)(x-2))=(x-3)/(x-2)$, with $x\\ne-3$ and $x\\ne2$ from the original denominator.", "Faktorkan: $(x-3)(x+3)/((x+3)(x-2))=(x-3)/(x-2)$, dengan $x\\ne-3$ dan $x\\ne2$ berdasarkan penyebut semula."), [
        bi("Factor numerator and denominator completely.", "Faktorkan pembilang dan penyebut sepenuhnya."),
        bi("Cancel the common factor only after noting its zero.", "Coret faktor yang sama hanya setelah mencatat nilainya yang membuat nol."),
        bi("Keep both original denominator restrictions in the final statement.", "Pertahankan kedua batasan penyebut awal dalam jawaban akhir."),
      ]),
      essay("alg-10", bi("Solve $\\sqrt{2x+3}=x$ over the real numbers and check for extraneous roots.", "Selesaikan $\\sqrt{2x+3}=x$ pada bilangan real dan periksa akar semu."), bi("Squaring gives $x^2-2x-3=0$, so $x=3$ or $x=-1$. Since the left side is nonnegative, $x$ must be nonnegative; checking the original equation leaves only $x=3$.", "Penguadratan menghasilkan $x^2-2x-3=0$, sehingga $x=3$ atau $x=-1$. Karena ruas kiri nonnegatif, $x$ harus nonnegatif; pemeriksaan pada persamaan awal menyisakan $x=3$."), [
        bi("Square both sides and move all terms to one side.", "Kuadratkan kedua ruas dan pindahkan semua suku ke satu ruas."),
        bi("Factor the quadratic and list both candidates.", "Faktorkan persamaan kuadrat dan catat kedua kandidat."),
        bi("Check candidates in the original equation; squaring may add invalid solutions.", "Uji kandidat pada persamaan awal; penguadratan dapat menambah solusi yang tidak sah."),
      ]),
      essay("alg-11", bi("Solve $x^2-4x+3<0$ and explain how the roots determine the intervals.", "Selesaikan $x^2-4x+3<0$ dan jelaskan bagaimana akar menentukan interval solusi."), bi("Factor as $(x-1)(x-3)<0$. The product is negative between the roots, so the solution is $(1,3)$.", "Faktorkan menjadi $(x-1)(x-3)<0$. Hasil kali bernilai negatif di antara kedua akar, sehingga solusinya $(1,3)$."), [
        bi("Find the zeros $x=1$ and $x=3$.", "Tentukan nolnya, $x=1$ dan $x=3$."),
        bi("These zeros divide the real line into three intervals.", "Kedua nol membagi garis bilangan menjadi tiga interval."),
        bi("Test a value in each interval or use the sign pattern; keep only the negative-product interval.", "Uji satu nilai pada setiap interval atau gunakan pola tanda; ambil interval dengan hasil kali negatif."),
      ]),
      essay("alg-12", bi("Solve $2x^2-5x-3=0$ by factoring and verify the roots.", "Selesaikan $2x^2-5x-3=0$ dengan pemfaktoran dan verifikasi akarnya."), bi("Factor as $(2x+1)(x-3)=0$. Thus $x=-1/2$ or $x=3$; substitution makes the original expression zero for both.", "Faktorkan menjadi $(2x+1)(x-3)=0$. Jadi $x=-1/2$ atau $x=3$; substitusi membuat ekspresi awal bernilai nol untuk keduanya."), [
        bi("Find two factors whose product gives $2x^2-5x-3$.", "Cari dua faktor yang hasil kalinya $2x^2-5x-3$."),
        bi("Set each factor equal to zero and solve.", "Samakan setiap faktor dengan nol lalu selesaikan."),
        bi("Substitute each root into the original polynomial.", "Substitusikan setiap akar ke polinom awal."),
      ]),
    ],
  },
  {
    slug: "analytic-geometry",
    title: bi("Analytic Geometry Diagnostic", "Diagnostik Geometri Analitik"),
    introduction: bi(
      "Review line equations, slopes, circles, distance, midpoint, and regions in the coordinate plane. These original exercises follow the topics in the supplied analytic geometry diagnostic.",
      "Tinjau persamaan garis, gradien, lingkaran, jarak, titik tengah, dan daerah pada bidang koordinat. Latihan orisinal ini mengikuti topik dalam diagnostik geometri analitik yang disediakan.",
    ),
    questions: [
      mcq("geo-01", bi("Find the line through $(2,-1)$ with slope $-2$.", "Tentukan garis melalui $(2,-1)$ dengan gradien $-2$."),
        [["a", bi("$y=-2x+3$", "$y=-2x+3$")], ["b", bi("$y=2x-5$", "$y=2x-5$")], ["c", bi("$y=-2x-1$", "$y=-2x-1$")], ["d", bi("$y=x-3$", "$y=x-3$")]],
        "a", bi("Use $y-y_1=m(x-x_1)$: $y+1=-2(x-2)$, so $y=-2x+3$.", "Gunakan $y-y_1=m(x-x_1)$: $y+1=-2(x-2)$, sehingga $y=-2x+3$.")),
      mcq("geo-02", bi("Which line through $(4,3)$ is parallel to the $x$-axis?", "Garis mana melalui $(4,3)$ yang sejajar sumbu $x$?"),
        [["a", bi("$x=4$", "$x=4$")], ["b", bi("$y=4$", "$y=4$")], ["c", bi("$y=3$", "$y=3$")], ["d", bi("$x=3$", "$x=3$")]],
        "c", bi("A horizontal line has constant $y$, equal to the point's $y$-coordinate.", "Garis horizontal memiliki nilai $y$ konstan, sama dengan koordinat $y$ titik tersebut.")),
      mcq("geo-03", bi("A circle has center $(2,-3)$ and radius 5. Which equation describes it?", "Lingkaran berpusat di $(2,-3)$ dan berjari-jari 5. Persamaan mana yang menyatakannya?"),
        [["a", bi("$(x+2)^2+(y-3)^2=25$", "$(x+2)^2+(y-3)^2=25$")], ["b", bi("$(x-2)^2+(y+3)^2=25$", "$(x-2)^2+(y+3)^2=25$")], ["c", bi("$(x-2)^2+(y+3)^2=5$", "$(x-2)^2+(y+3)^2=5$")], ["d", bi("$x^2+y^2=25$", "$x^2+y^2=25$")]],
        "b", bi("Use $(x-h)^2+(y-k)^2=r^2$ with center $(h,k)=(2,-3)$.", "Gunakan $(x-h)^2+(y-k)^2=r^2$ dengan pusat $(h,k)=(2,-3)$.")),
      mcq("geo-04", bi("What is the distance between $(0,0)$ and $(6,8)$?", "Berapa jarak antara $(0,0)$ dan $(6,8)$?"),
        [["a", bi("7", "7")], ["b", bi("8", "8")], ["c", bi("10", "10")], ["d", bi("14", "14")]],
        "c", bi("The distance is $\\sqrt{(6-0)^2+(8-0)^2}=\\sqrt{100}=10$.", "Jaraknya $\\sqrt{(6-0)^2+(8-0)^2}=\\sqrt{100}=10$.")),
      short("geo-05", bi("Find the slope through $(1,4)$ and $(5,-4)$.", "Tentukan gradien garis melalui $(1,4)$ dan $(5,-4)$."),
        "-2", bi("$m=(-4-4)/(5-1)=-8/4=-2$.", "$m=(-4-4)/(5-1)=-8/4=-2$.")),
      short("geo-06", bi("Find the midpoint of $(-2,6)$ and $(4,2)$.", "Tentukan titik tengah $(-2,6)$ dan $(4,2)$."),
        "(1,4)", bi("Average the coordinates: $((-2+4)/2,(6+2)/2)=(1,4)$.", "Rata-ratakan koordinat: $((-2+4)/2,(6+2)/2)=(1,4)$.")),
      short("geo-07", bi("Find the center of $x^2+y^2-4x+6y-12=0$.", "Tentukan pusat $x^2+y^2-4x+6y-12=0$."),
        "(2,-3)", bi("Complete squares: $(x-2)^2+(y+3)^2=25$, so the center is $(2,-3)$.", "Lengkapi kuadrat: $(x-2)^2+(y+3)^2=25$, jadi pusatnya $(2,-3)$.")),
      short("geo-08", bi("Find the $y$-intercept of $3x+2y=8$.", "Tentukan titik potong sumbu $y$ dari $3x+2y=8$."),
        "4", bi("Set $x=0$: $2y=8$, so $y=4$.", "Tetapkan $x=0$: $2y=8$, sehingga $y=4$.")),
      tf("geo-09", bi("The line $y=2$ is parallel to the $x$-axis.", "Garis $y=2$ sejajar dengan sumbu $x$."), true,
        bi("Its $y$-coordinate is constant, so it is horizontal and parallel to the $x$-axis.", "Koordinat $y$-nya konstan, sehingga garisnya horizontal dan sejajar sumbu $x$.")),
      tf("geo-10", bi("Every circle centered at the origin has equation $x^2+y^2=1$.", "Setiap lingkaran berpusat di titik asal memiliki persamaan $x^2+y^2=1$."), false,
        bi("The right side is $r^2$, which depends on the circle's radius; it equals 1 only when $r=1$.", "Ruas kanan adalah $r^2$, yang bergantung pada jari-jari; nilainya 1 hanya jika $r=1$.")),
      essay("geo-11", bi("Find the line through $A(-2,1)$ and $B(4,4)$, then find its perpendicular bisector.", "Tentukan garis melalui $A(-2,1)$ dan $B(4,4)$, lalu tentukan garis sumbu tegak lurus ruasnya."), bi("The slope is $1/2$, so the line is $y=x/2+2$. The midpoint is $(1,5/2)$ and the perpendicular slope is $-2$, giving $y=-2x+9/2$.", "Gradiennya $1/2$, sehingga garisnya $y=x/2+2$. Titik tengahnya $(1,5/2)$ dan gradien tegak lurusnya $-2$, sehingga diperoleh $y=-2x+9/2$."), [
        bi("Compute the slope: $(4-1)/(4-(-2))=1/2$.", "Hitung gradien: $(4-1)/(4-(-2))=1/2$."),
        bi("Use a point-slope equation and simplify to $y=x/2+2$.", "Gunakan persamaan titik-gradien dan sederhanakan menjadi $y=x/2+2$."),
        bi("Find the midpoint $(1,5/2)$; a perpendicular line has slope $-2$.", "Tentukan titik tengah $(1,5/2)$; garis tegak lurus memiliki gradien $-2$."),
        bi("Use that midpoint and slope to get $y-5/2=-2(x-1)$.", "Gunakan titik tengah dan gradien itu sehingga $y-5/2=-2(x-1)$."),
      ]),
      essay("geo-12", bi("Describe the region satisfying $x^2+y^2\\le25$ and $y\\ge x-1$.", "Jelaskan daerah yang memenuhi $x^2+y^2\\le25$ dan $y\\ge x-1$."),
        bi("It is the part of the closed disk of radius 5 centered at the origin that lies on or above the line $y=x-1$. The circle boundary and the line boundary are included.", "Daerah tersebut adalah bagian dari cakram tertutup berjari-jari 5 berpusat di titik asal yang berada pada atau di atas garis $y=x-1$. Batas lingkaran dan garis disertakan."), [
          bi("$x^2+y^2\\le25$ describes the filled circle centered at $(0,0)$ with radius 5.", "$x^2+y^2\\le25$ menyatakan daerah lingkaran penuh berpusat di $(0,0)$ dengan jari-jari 5."),
          bi("$y\\ge x-1$ selects the half-plane above and including the line.", "$y\\ge x-1$ memilih setengah bidang di atas dan termasuk garis tersebut."),
          bi("The solution is the intersection of those two regions.", "Solusinya adalah irisan kedua daerah tersebut."),
        ]),
    ],
  },
];
