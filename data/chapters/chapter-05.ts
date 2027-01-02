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

export const chapterFive: Subchapter[] = [
  {
    slug: "areas-distance",
    number: "5.1",
    title: bi("Areas and Distances", "Luas dan Jarak"),
    summary: bi(
      "Approximate area and distance by adding thin rectangles, then refine the approximation as the subintervals become narrower.",
      "Perkirakan luas dan jarak dengan menjumlahkan persegi panjang tipis, lalu perbaiki perkiraan saat subinterval makin kecil.",
    ),
    vocabulary: [
      bi("Partition", "Partisi"),
      bi("Subinterval", "Subinterval"),
      bi("Riemann sum", "Jumlah Riemann"),
      bi("Left-endpoint sum", "Jumlah titik ujung kiri"),
      bi("Right-endpoint sum", "Jumlah titik ujung kanan"),
      bi("Midpoint sum", "Jumlah titik tengah"),
      bi("Displacement", "Perpindahan"),
    ],
    concepts: [
      bi(
        "To estimate the area under a nonnegative curve on $[a,b]$, partition the interval and approximate each narrow strip by a rectangle. Adding rectangle areas gives a Riemann sum.",
        "Untuk memperkirakan luas di bawah kurva nonnegatif pada $[a,b]$, bagi interval menjadi beberapa bagian lalu hampiri setiap pita tipis dengan persegi panjang. Jumlah luas persegi panjang tersebut disebut jumlah Riemann.",
      ),
      bi(
        "A rectangle's width is the subinterval width $\\Delta x$. Its height is a sampled function value, chosen at a left endpoint, a right endpoint, or another point in that subinterval.",
        "Lebar persegi panjang adalah lebar subinterval $\\Delta x$. Tingginya berupa nilai fungsi yang dipilih di titik ujung kiri, titik ujung kanan, atau titik lain dalam subinterval tersebut.",
      ),
      bi(
        "For an increasing function, left-endpoint rectangles tend to underestimate area and right-endpoint rectangles tend to overestimate it. For a decreasing function, these roles reverse. A midpoint sum is not automatically an overestimate or an underestimate.",
        "Untuk fungsi naik, persegi panjang bertitik ujung kiri cenderung meremehkan luas dan yang bertitik ujung kanan cenderung melebihkannya. Untuk fungsi turun, kecenderungan ini berbalik. Jumlah titik tengah tidak selalu merupakan taksiran atas atau taksiran bawah.",
      ),
      bi(
        "Distance from a nonnegative velocity can be estimated with the same rectangle sums: each rectangle uses speed for its height and elapsed time for its width. If velocity changes sign, the integral of velocity gives displacement, not total distance.",
        "Jarak dari kecepatan nonnegatif dapat diperkirakan dengan jumlah persegi panjang yang sama: tinggi menyatakan laju dan lebar menyatakan selang waktu. Jika kecepatan berubah tanda, integral kecepatan menyatakan perpindahan, bukan jarak total.",
      ),
    ],
    mustKnow: [
      bi(
        "For equal subintervals, $\\Delta x=(b-a)/n$; the sample point determines the rectangle height.",
        "Untuk subinterval sama panjang, $\\Delta x=(b-a)/n$; titik sampel menentukan tinggi persegi panjang.",
      ),
      bi(
        "A Riemann sum has the form $\\sum_{i=1}^{n} f(x_i^*)\\Delta x_i$.",
        "Jumlah Riemann berbentuk $\\sum_{i=1}^{n} f(x_i^*)\\Delta x_i$.",
      ),
      bi(
        "More, narrower rectangles usually improve an estimate for a continuous curve, and the limiting sum defines the exact accumulated quantity.",
        "Lebih banyak persegi panjang yang lebih tipis biasanya memperbaiki taksiran untuk kurva kontinu, dan limit jumlahnya mendefinisikan besaran akumulasi yang tepat.",
      ),
      bi(
        "When velocity stays nonnegative, distance equals the area under the velocity graph. When velocity changes sign, separate the intervals to find total distance.",
        "Jika kecepatan selalu nonnegatif, jarak sama dengan luas di bawah grafik kecepatan. Jika kecepatan berubah tanda, pisahkan interval untuk menghitung jarak total.",
      ),
    ],
    formulas: [
      bi(
        "Equal width: $\\Delta x=\\dfrac{b-a}{n}$, with partition points $x_i=a+i\\Delta x$.",
        "Lebar sama: $\\Delta x=\\dfrac{b-a}{n}$, dengan titik partisi $x_i=a+i\\Delta x$.",
      ),
      bi(
        "Left sum: $L_n=\\sum_{i=1}^{n} f(x_{i-1})\\Delta x$; right sum: $R_n=\\sum_{i=1}^{n} f(x_i)\\Delta x$.",
        "Jumlah kiri: $L_n=\\sum_{i=1}^{n} f(x_{i-1})\\Delta x$; jumlah kanan: $R_n=\\sum_{i=1}^{n} f(x_i)\\Delta x$.",
      ),
      bi(
        "Midpoint sum: $M_n=\\sum_{i=1}^{n} f\\!\\left(\\dfrac{x_{i-1}+x_i}{2}\\right)\\Delta x$.",
        "Jumlah titik tengah: $M_n=\\sum_{i=1}^{n} f\\!\\left(\\dfrac{x_{i-1}+x_i}{2}\\right)\\Delta x$.",
      ),
      bi(
        "If $v(t)\\ge 0$, a distance estimate on $[a,b]$ is $\\sum v(t_i^*)\\Delta t$.",
        "Jika $v(t)\\ge 0$, taksiran jarak pada $[a,b]$ adalah $\\sum v(t_i^*)\\Delta t$.",
      ),
    ],
    examples: [
      example(
        bi("Estimate area with midpoint rectangles", "Memperkirakan luas dengan persegi panjang titik tengah"),
        bi(
          "Use four midpoint rectangles to estimate the area under $f(x)=x^2$ on $[0,2]$.",
          "Gunakan empat persegi panjang titik tengah untuk memperkirakan luas di bawah $f(x)=x^2$ pada $[0,2]$.",
        ),
        [
          bi(
            "The width is $\\Delta x=(2-0)/4=0.5$. The four midpoints are $0.25$, $0.75$, $1.25$, and $1.75$.",
            "Lebarnya $\\Delta x=(2-0)/4=0.5$. Keempat titik tengahnya adalah $0.25$, $0.75$, $1.25$, dan $1.75$.",
          ),
          bi(
            "Evaluate the function there: $f(0.25)=0.0625$, $f(0.75)=0.5625$, $f(1.25)=1.5625$, and $f(1.75)=3.0625$.",
            "Hitung nilai fungsi di sana: $f(0.25)=0.0625$, $f(0.75)=0.5625$, $f(1.25)=1.5625$, dan $f(1.75)=3.0625$.",
          ),
          bi(
            "Multiply their sum by the width: $M_4=0.5(0.0625+0.5625+1.5625+3.0625)=2.625$.",
            "Kalikan jumlah nilai tersebut dengan lebar: $M_4=0.5(0.0625+0.5625+1.5625+3.0625)=2.625$.",
          ),
        ],
        bi(
          "The midpoint estimate is $2.625$ square units. The exact area is close to this estimate, but the rectangle sum is still an approximation.",
          "Taksiran titik tengahnya adalah $2.625$ satuan luas. Luas tepatnya berdekatan dengan taksiran ini, tetapi jumlah persegi panjang tetap merupakan perkiraan.",
        ),
      ),
      example(
        bi("Estimate distance from velocity data", "Memperkirakan jarak dari data kecepatan"),
        bi(
          "An object moves with velocity $v(t)=3t+1$ meters per second on $0\\le t\\le2$. Use two right-endpoint rectangles to estimate its distance.",
          "Sebuah benda bergerak dengan kecepatan $v(t)=3t+1$ meter per detik pada $0\\le t\\le2$. Gunakan dua persegi panjang bertitik ujung kanan untuk memperkirakan jaraknya.",
        ),
        [
          bi(
            "The time width is $\\Delta t=(2-0)/2=1$ second, so the right endpoints are $t=1$ and $t=2$.",
            "Lebar waktunya $\\Delta t=(2-0)/2=1$ detik, sehingga titik ujung kanannya adalah $t=1$ dan $t=2$.",
          ),
          bi(
            "The sampled velocities are $v(1)=4$ m/s and $v(2)=7$ m/s. Both are nonnegative, so velocity equals speed here.",
            "Kecepatan sampelnya $v(1)=4$ m/s dan $v(2)=7$ m/s. Keduanya nonnegatif, sehingga pada kasus ini kecepatan sama dengan laju.",
          ),
          bi(
            "Add each rectangle's area: $R_2=(4+7)(1)=11$ meters.",
            "Jumlahkan luas setiap persegi panjang: $R_2=(4+7)(1)=11$ meter.",
          ),
        ],
        bi(
          "The right-endpoint estimate of distance is $11$ m. Since the velocity increases, this right sum is an overestimate.",
          "Taksiran jarak dengan titik ujung kanan adalah $11$ m. Karena kecepatannya naik, jumlah kanan ini merupakan taksiran berlebih.",
        ),
      ),
    ],
    questions: [
      mcq(
        "c51-01",
        bi(
          "For $n$ equal subintervals of $[a,b]$, what is the width of each rectangle?",
          "Untuk $n$ subinterval sama panjang pada $[a,b]$, berapa lebar setiap persegi panjang?",
        ),
        [
          ["a", bi("$\\dfrac{b-a}{n}$", "$\\dfrac{b-a}{n}$")],
          ["b", bi("$n(b-a)$", "$n(b-a)$")],
          ["c", bi("$\\dfrac{n}{b-a}$", "$\\dfrac{n}{b-a}$")],
          ["d", bi("$a+b$", "$a+b$")],
        ],
        "a",
        bi(
          "The total interval length is $b-a$. Dividing it into $n$ equal pieces gives $\\Delta x=(b-a)/n$.",
          "Panjang seluruh interval adalah $b-a$. Membaginya menjadi $n$ bagian sama panjang menghasilkan $\\Delta x=(b-a)/n$.",
        ),
      ),
      mcq(
        "c51-02",
        bi(
          "If $f$ is increasing, which endpoint sum generally overestimates the area under its graph?",
          "Jika $f$ naik, jumlah titik ujung mana yang umumnya melebihkan luas di bawah grafiknya?",
        ),
        [
          ["a", bi("The left-endpoint sum", "Jumlah titik ujung kiri")],
          ["b", bi("The right-endpoint sum", "Jumlah titik ujung kanan")],
          ["c", bi("Both endpoint sums are always exact", "Kedua jumlah titik ujung selalu tepat")],
          ["d", bi("Neither sum can be compared to the area", "Kedua jumlah tidak dapat dibandingkan dengan luas")],
        ],
        "b",
        bi(
          "On each subinterval an increasing function reaches its largest endpoint value on the right, so right-endpoint rectangles tend to be too tall.",
          "Pada setiap subinterval, fungsi naik mencapai nilai ujung terbesar di sebelah kanan, sehingga persegi panjang titik ujung kanan cenderung terlalu tinggi.",
        ),
      ),
      short(
        "c51-03",
        bi(
          "Find the left-endpoint sum for $f(x)=x$ on $[0,4]$ using four equal subintervals.",
          "Tentukan jumlah titik ujung kiri untuk $f(x)=x$ pada $[0,4]$ dengan empat subinterval sama panjang.",
        ),
        "6",
        bi(
          "The width is $1$ and the left endpoint values are $0,1,2,3$. Thus $L_4=(0+1+2+3)(1)=6$.",
          "Lebarnya $1$ dan nilai di titik ujung kiri adalah $0,1,2,3$. Jadi $L_4=(0+1+2+3)(1)=6$.",
        ),
      ),
      short(
        "c51-04",
        bi(
          "Find the right-endpoint sum for the constant speed $v(t)=2$ m/s on $[1,5]$ using four equal time intervals.",
          "Tentukan jumlah titik ujung kanan untuk laju konstan $v(t)=2$ m/s pada $[1,5]$ dengan empat interval waktu sama panjang.",
        ),
        "8",
        bi(
          "Each interval is one second wide. The four rectangles each have area $2(1)$ meters, so the sum is $8$ m.",
          "Setiap interval lebarnya satu detik. Luas masing-masing dari empat persegi panjang adalah $2(1)$ meter, sehingga jumlahnya $8$ m.",
        ),
      ),
      short(
        "c51-05",
        bi(
          "Use two midpoint rectangles to estimate the area under $f(x)=x^2$ on $[0,2]$.",
          "Gunakan dua persegi panjang titik tengah untuk memperkirakan luas di bawah $f(x)=x^2$ pada $[0,2]$.",
        ),
        "2.5",
        bi(
          "The width is $1$ and the midpoints are $0.5$ and $1.5$. The sum is $1(0.5^2+1.5^2)=2.5$.",
          "Lebarnya $1$ dan titik tengahnya $0.5$ serta $1.5$. Jumlahnya $1(0.5^2+1.5^2)=2.5$.",
        ),
      ),
      short(
        "c51-06",
        bi(
          "A velocity is $v(t)=t+1$ m/s on $[0,2]$. What distance estimate comes from two left-endpoint rectangles?",
          "Kecepatan suatu benda adalah $v(t)=t+1$ m/s pada $[0,2]$. Berapa taksiran jarak dari dua persegi panjang titik ujung kiri?",
        ),
        "3",
        bi(
          "The width is $1$ second and the sampled velocities are $v(0)=1$ and $v(1)=2$. The estimate is $(1+2)(1)=3$ m.",
          "Lebarnya satu detik dan kecepatan sampelnya $v(0)=1$ serta $v(1)=2$. Taksirannya adalah $(1+2)(1)=3$ m.",
        ),
      ),
      tf(
        "c51-07",
        bi(
          "If velocity is nonnegative throughout an interval, its area estimate from velocity rectangles estimates distance traveled.",
          "Jika kecepatan selalu nonnegatif pada suatu interval, taksiran luas persegi panjang kecepatan memperkirakan jarak tempuh.",
        ),
        true,
        bi(
          "With nonnegative velocity, speed equals velocity, so each rectangle estimates distance over its time interval.",
          "Untuk kecepatan nonnegatif, laju sama dengan kecepatan, sehingga setiap persegi panjang memperkirakan jarak selama interval waktunya.",
        ),
      ),
      tf(
        "c51-08",
        bi(
          "For an increasing function, a left-endpoint sum is generally an overestimate.",
          "Untuk fungsi naik, jumlah titik ujung kiri umumnya merupakan taksiran berlebih.",
        ),
        false,
        bi(
          "Left endpoint values are smaller than values to their right on each subinterval, so the left sum generally underestimates.",
          "Pada setiap subinterval, nilai di titik ujung kiri lebih kecil daripada nilai di sebelah kanannya, sehingga jumlah kiri umumnya meremehkan luas.",
        ),
      ),
      essay(
        "c51-09",
        bi(
          "Describe how rectangle sums approximate the area under a continuous, nonnegative function and how the exact area is obtained.",
          "Jelaskan cara jumlah persegi panjang memperkirakan luas di bawah fungsi kontinu nonnegatif dan cara memperoleh luas tepatnya.",
        ),
        bi(
          "Partition the interval into narrow pieces and choose a sample height in each piece. Multiply each height by its width and add the rectangle areas. As the widths shrink and the number of pieces grows, the sums approach the exact area.",
          "Bagi interval menjadi bagian-bagian tipis lalu pilih tinggi sampel pada setiap bagian. Kalikan setiap tinggi dengan lebarnya dan jumlahkan luas persegi panjang. Saat lebar bagian menyusut dan jumlah bagian bertambah, jumlah tersebut mendekati luas tepat.",
        ),
        [
          bi("Partition $[a,b]$ and record each subinterval width.", "Bagi $[a,b]$ dan catat lebar setiap subinterval."),
          bi("Choose a sample point and use its function value as the rectangle height.", "Pilih titik sampel dan gunakan nilai fungsinya sebagai tinggi persegi panjang."),
          bi("Add the rectangle areas, then take the limit as the largest width approaches zero.", "Jumlahkan luas persegi panjang, lalu ambil limit saat lebar terbesar mendekati nol."),
        ],
      ),
      essay(
        "c51-10",
        bi(
          "Explain why an integral of velocity gives displacement while total distance must account for changes in direction.",
          "Jelaskan mengapa integral kecepatan menyatakan perpindahan, sedangkan jarak total harus memperhitungkan perubahan arah.",
        ),
        bi(
          "Velocity has a sign that records direction. Positive and negative portions cancel in the net change, so integrating velocity gives displacement. Distance counts motion in either direction as positive and is found by integrating speed, or by splitting the interval wherever velocity changes sign.",
          "Kecepatan memiliki tanda yang menunjukkan arah. Bagian positif dan negatif saling menghapus dalam perubahan bersih, sehingga integral kecepatan memberi perpindahan. Jarak menghitung gerak ke kedua arah sebagai positif dan diperoleh dengan mengintegralkan laju, atau dengan memisahkan interval di setiap titik perubahan tanda kecepatan.",
        ),
        [
          bi("Identify the intervals where velocity is positive or negative.", "Tentukan interval ketika kecepatan positif atau negatif."),
          bi("Add signed changes for displacement, allowing opposite directions to cancel.", "Jumlahkan perubahan bertanda untuk perpindahan sehingga gerak berlawanan arah saling menghapus."),
          bi("For distance, add the magnitudes of the changes on those intervals.", "Untuk jarak, jumlahkan besar perubahan pada interval-interval tersebut."),
        ],
      ),
    ],
  },
  {
    slug: "definite-integral",
    number: "5.2",
    title: bi("The Definite Integral", "Integral Tentu"),
    summary: bi(
      "Define the definite integral as the limit of Riemann sums, interpret its sign, and use its algebraic and comparison properties.",
      "Definisikan integral tentu sebagai limit jumlah Riemann, tafsirkan tandanya, dan gunakan sifat aljabar serta perbandingannya.",
    ),
    vocabulary: [
      bi("Definite integral", "Integral tentu"),
      bi("Integrand", "Integran"),
      bi("Lower limit", "Batas bawah"),
      bi("Upper limit", "Batas atas"),
      bi("Net area", "Luas bersih"),
      bi("Integrable function", "Fungsi yang dapat diintegralkan"),
      bi("Comparison property", "Sifat perbandingan"),
    ],
    concepts: [
      bi(
        "For an integrable function, the definite integral is the limit of Riemann sums as the largest subinterval width approaches zero. The limit does not depend on the sample points when the function is continuous.",
        "Untuk fungsi yang dapat diintegralkan, integral tentu adalah limit jumlah Riemann saat lebar subinterval terbesar mendekati nol. Jika fungsinya kontinu, limit ini tidak bergantung pada pilihan titik sampel.",
      ),
      bi(
        "The definite integral is a signed accumulation, also called net area. Graph portions above the $x$-axis contribute positively, while portions below it contribute negatively.",
        "Integral tentu adalah akumulasi bertanda, yang juga disebut luas bersih. Bagian grafik di atas sumbu $x$ berkontribusi positif, sedangkan bagian di bawahnya berkontribusi negatif.",
      ),
      bi(
        "Reversing the limits changes the sign. Splitting an interval at an intermediate point adds the integrals over the two pieces, and constant multiples and sums can be handled term by term.",
        "Membalik batas mengubah tanda integral. Membagi interval di sebuah titik antara menghasilkan jumlah integral pada kedua bagian, sedangkan kelipatan konstanta dan penjumlahan dapat diuraikan per suku.",
      ),
      bi(
        "If $m\\le f(x)\\le M$ on an interval of length $b-a$, then the integral lies between $m(b-a)$ and $M(b-a)$. This gives useful bounds without finding an exact value.",
        "Jika $m\\le f(x)\\le M$ pada interval sepanjang $b-a$, integralnya berada di antara $m(b-a)$ dan $M(b-a)$. Batas ini berguna meskipun nilai tepatnya belum diketahui.",
      ),
    ],
    mustKnow: [
      bi(
        "A definite integral is a number; its value is not an antiderivative.",
        "Integral tentu adalah sebuah bilangan; nilainya bukan antiturunan.",
      ),
      bi(
        "The integral records signed area, not the total geometric area when the graph crosses the axis.",
        "Integral mencatat luas bertanda, bukan seluruh luas geometris jika grafik memotong sumbu.",
      ),
      bi(
        "Check orientation before using an integral: $\\int_a^b f(x)\\,dx=-\\int_b^a f(x)\\,dx$.",
        "Periksa urutan batas sebelum menghitung integral: $\\int_a^b f(x)\\,dx=-\\int_b^a f(x)\\,dx$.",
      ),
      bi(
        "Linearity, interval additivity, and comparison let you simplify or bound an integral.",
        "Linearitas, penjumlahan interval, dan perbandingan membantu menyederhanakan atau membatasi integral.",
      ),
    ],
    formulas: [
      bi(
        "Riemann definition: $\\displaystyle\\int_a^b f(x)\\,dx=\\lim_{n\\to\\infty}\\sum_{i=1}^{n} f(x_i^*)\\Delta x_i$, when the limit exists.",
        "Definisi Riemann: $\\displaystyle\\int_a^b f(x)\\,dx=\\lim_{n\\to\\infty}\\sum_{i=1}^{n} f(x_i^*)\\Delta x_i$, jika limitnya ada.",
      ),
      bi(
        "Orientation and constants: $\\int_a^b f=-\\int_b^a f$ and $\\int_a^b c\\,dx=c(b-a)$.",
        "Orientasi dan konstanta: $\\int_a^b f=-\\int_b^a f$ dan $\\int_a^b c\\,dx=c(b-a)$.",
      ),
      bi(
        "Linearity: $\\int_a^b(cf+dg)\\,dx=c\\int_a^b f\\,dx+d\\int_a^b g\\,dx$.",
        "Linearitas: $\\int_a^b(cf+dg)\\,dx=c\\int_a^b f\\,dx+d\\int_a^b g\\,dx$.",
      ),
      bi(
        "Additivity: $\\int_a^b f\\,dx=\\int_a^c f\\,dx+\\int_c^b f\\,dx$.",
        "Penjumlahan interval: $\\int_a^b f\\,dx=\\int_a^c f\\,dx+\\int_c^b f\\,dx$.",
      ),
      bi(
        "Bounds: if $m\\le f\\le M$, then $m(b-a)\\le\\int_a^b f(x)\\,dx\\le M(b-a)$ for $a\\le b$.",
        "Batas: jika $m\\le f\\le M$, maka $m(b-a)\\le\\int_a^b f(x)\\,dx\\le M(b-a)$ untuk $a\\le b$.",
      ),
    ],
    examples: [
      example(
        bi("Find an integral from its Riemann sums", "Menentukan integral dari jumlah Riemann"),
        bi(
          "Use right endpoints and equal subintervals to evaluate $\\displaystyle\\int_0^3 x\\,dx$ from the definition.",
          "Gunakan titik ujung kanan dan subinterval sama panjang untuk menghitung $\\displaystyle\\int_0^3 x\\,dx$ dari definisinya.",
        ),
        [
          bi(
            "For $n$ subintervals, $\\Delta x=3/n$ and the right endpoints are $x_i=3i/n$.",
            "Untuk $n$ subinterval, $\\Delta x=3/n$ dan titik ujung kanannya adalah $x_i=3i/n$.",
          ),
          bi(
            "The Riemann sum is $\\sum_{i=1}^n (3i/n)(3/n)=9n^{-2}\\sum_{i=1}^n i$.",
            "Jumlah Riemannnya adalah $\\sum_{i=1}^n (3i/n)(3/n)=9n^{-2}\\sum_{i=1}^n i$.",
          ),
          bi(
            "Use $\\sum_{i=1}^n i=n(n+1)/2$. The sum becomes $9(n+1)/(2n)$, whose limit is $9/2$.",
            "Gunakan $\\sum_{i=1}^n i=n(n+1)/2$. Jumlahnya menjadi $9(n+1)/(2n)$, dengan limit $9/2$.",
          ),
        ],
        bi(
          "Therefore $\\displaystyle\\int_0^3 x\\,dx=\\frac{9}{2}$. Geometrically, this is the area of a triangle with base $3$ and height $3$.",
          "Jadi $\\displaystyle\\int_0^3 x\\,dx=\\frac{9}{2}$. Secara geometris, nilainya adalah luas segitiga dengan alas $3$ dan tinggi $3$.",
        ),
      ),
      example(
        bi("Use signed areas and interval properties", "Menggunakan luas bertanda dan sifat interval"),
        bi(
          "A graph consists of a triangle below the axis on $[0,2]$ with base $2$ and height $3$, followed by a triangle above the axis on $[2,5]$ with base $3$ and height $2$. Find its integral from $0$ to $5$.",
          "Grafik terdiri atas segitiga di bawah sumbu pada $[0,2]$ dengan alas $2$ dan tinggi $3$, lalu segitiga di atas sumbu pada $[2,5]$ dengan alas $3$ dan tinggi $2$. Tentukan integralnya dari $0$ sampai $5$.",
        ),
        [
          bi(
            "The first region lies below the axis, so its signed integral is $-\\frac12(2)(3)=-3$.",
            "Daerah pertama berada di bawah sumbu, sehingga integral bertandanya adalah $-\\frac12(2)(3)=-3$.",
          ),
          bi(
            "The second region lies above the axis, so its signed integral is $\\frac12(3)(2)=3$.",
            "Daerah kedua berada di atas sumbu, sehingga integral bertandanya adalah $\\frac12(3)(2)=3$.",
          ),
          bi(
            "Add the two interval contributions: $\\int_0^5 f(x)\\,dx=-3+3=0$.",
            "Jumlahkan kontribusi kedua interval: $\\int_0^5 f(x)\\,dx=-3+3=0$.",
          ),
        ],
        bi(
          "The definite integral is $0$, although the total geometric area is $6$. Positive and negative signed areas cancel.",
          "Integral tentu bernilai $0$, meskipun luas geometris totalnya $6$. Luas bertanda positif dan negatif saling menghapus.",
        ),
      ),
    ],
    questions: [
      mcq(
        "c52-01",
        bi(
          "What does $\\displaystyle\\int_a^b f(x)\\,dx$ represent?",
          "Apa arti $\\displaystyle\\int_a^b f(x)\\,dx$?",
        ),
        [
          ["a", bi("An antiderivative function", "Sebuah fungsi antiturunan")],
          ["b", bi("A signed accumulated quantity", "Besaran akumulasi bertanda")],
          ["c", bi("The largest value of $f$", "Nilai terbesar $f$")],
          ["d", bi("The interval width only", "Hanya lebar interval")],
        ],
        "b",
        bi(
          "The definite integral is the limit of signed rectangle sums, so it records net accumulation.",
          "Integral tentu adalah limit jumlah persegi panjang bertanda, sehingga mencatat akumulasi bersih.",
        ),
      ),
      mcq(
        "c52-02",
        bi(
          "Which equality correctly reverses the limits of integration?",
          "Persamaan mana yang benar saat urutan batas integrasi dibalik?",
        ),
        [
          ["a", bi("$\\int_a^b f=\\int_b^a f$", "$\\int_a^b f=\\int_b^a f$")],
          ["b", bi("$\\int_a^b f=-\\int_b^a f$", "$\\int_a^b f=-\\int_b^a f$")],
          ["c", bi("$\\int_a^b f=0$", "$\\int_a^b f=0$")],
          ["d", bi("$\\int_a^b f=\\int_a^a f$", "$\\int_a^b f=\\int_a^a f$")],
        ],
        "b",
        bi(
          "Reversing the orientation changes the sign of the accumulated quantity.",
          "Membalik orientasi mengubah tanda besaran akumulasi.",
        ),
      ),
      short(
        "c52-03",
        bi(
          "Evaluate $\\displaystyle\\int_1^4 3\\,dx$.",
          "Hitung $\\displaystyle\\int_1^4 3\\,dx$.",
        ),
        "9",
        bi(
          "A constant integrates to its height times the interval length: $3(4-1)=9$.",
          "Integral konstanta sama dengan tinggi dikali panjang interval: $3(4-1)=9$.",
        ),
      ),
      short(
        "c52-04",
        bi(
          "A graph is a triangle above the axis on $[0,2]$ with base $2$ and height $4$. Find its definite integral.",
          "Grafik berupa segitiga di atas sumbu pada $[0,2]$ dengan alas $2$ dan tinggi $4$. Tentukan integral tentunya.",
        ),
        "4",
        bi(
          "The signed area is positive and equals $\\frac12(2)(4)=4$.",
          "Luas bertandanya positif dan sama dengan $\\frac12(2)(4)=4$.",
        ),
      ),
      short(
        "c52-05",
        bi(
          "If $\\int_0^2 f(x)\\,dx=3$ and $\\int_2^5 f(x)\\,dx=4$, find $\\int_0^5 f(x)\\,dx$.",
          "Jika $\\int_0^2 f(x)\\,dx=3$ dan $\\int_2^5 f(x)\\,dx=4$, tentukan $\\int_0^5 f(x)\\,dx$.",
        ),
        "7",
        bi(
          "Use additivity over adjacent intervals: $\\int_0^5 f=\\int_0^2 f+\\int_2^5 f=3+4=7$.",
          "Gunakan sifat penjumlahan pada interval bersebelahan: $\\int_0^5 f=\\int_0^2 f+\\int_2^5 f=3+4=7$.",
        ),
      ),
      short(
        "c52-06",
        bi(
          "Given $\\int_1^3 f(x)\\,dx=5$, find $\\int_3^1 2f(x)\\,dx$.",
          "Diketahui $\\int_1^3 f(x)\\,dx=5$. Tentukan $\\int_3^1 2f(x)\\,dx$.",
        ),
        "-10",
        bi(
          "First reverse the limits to get $\\int_3^1 f=-5$, then multiply by $2$ to obtain $-10$.",
          "Balik batas terlebih dahulu sehingga $\\int_3^1 f=-5$, lalu kalikan dengan $2$ dan peroleh $-10$.",
        ),
      ),
      tf(
        "c52-07",
        bi(
          "If $f(x)\\le0$ on $[a,b]$ with $a<b$, then $\\int_a^b f(x)\\,dx\\le0$.",
          "Jika $f(x)\\le0$ pada $[a,b]$ dengan $a<b$, maka $\\int_a^b f(x)\\,dx\\le0$.",
        ),
        true,
        bi(
          "All sampled heights are nonpositive, and their limiting signed sum cannot be positive.",
          "Semua tinggi sampelnya nonpositif, sehingga limit jumlah bertandanya tidak mungkin positif.",
        ),
      ),
      tf(
        "c52-08",
        bi(
          "A definite integral is always equal to the total geometric area between the graph and the axis.",
          "Integral tentu selalu sama dengan seluruh luas geometris antara grafik dan sumbu.",
        ),
        false,
        bi(
          "The integral is signed. Regions below the axis contribute negatively and can cancel regions above it.",
          "Integral memiliki tanda. Daerah di bawah sumbu berkontribusi negatif dan dapat menghapus kontribusi daerah di atas sumbu.",
        ),
      ),
      essay(
        "c52-09",
        bi(
          "Explain the difference between signed integral and total geometric area when a graph crosses the $x$-axis.",
          "Jelaskan perbedaan integral bertanda dan luas geometris total ketika grafik memotong sumbu $x$.",
        ),
        bi(
          "The definite integral adds signed contributions: areas above the axis are positive and areas below are negative. Total geometric area counts both as positive, so take absolute area on each region before adding. The two totals agree only when the graph stays on one side of the axis.",
          "Integral tentu menjumlahkan kontribusi bertanda: luas di atas sumbu positif dan luas di bawah sumbu negatif. Luas geometris total menghitung keduanya sebagai positif, jadi gunakan besar luas setiap daerah sebelum menjumlahkan. Kedua nilai sama hanya jika grafik berada pada satu sisi sumbu.",
        ),
        [
          bi("Locate where the graph crosses the axis.", "Tentukan titik saat grafik memotong sumbu."),
          bi("Give each region above the axis a positive sign and each region below it a negative sign for the integral.", "Beri tanda positif pada daerah di atas sumbu dan tanda negatif pada daerah di bawah sumbu untuk integral."),
          bi("For total area, add the absolute areas instead of the signed areas.", "Untuk luas total, jumlahkan besar luasnya, bukan luas bertandanya."),
        ],
      ),
      essay(
        "c52-10",
        bi(
          "Describe how linearity and interval additivity can simplify a definite integral.",
          "Jelaskan cara linearitas dan penjumlahan interval menyederhanakan integral tentu.",
        ),
        bi(
          "Linearity lets a sum or constant multiple pass through the integral sign. Additivity lets an interval be split at a convenient point, with the pieces added to recover the original integral. Together these properties can reduce a complicated integral to known values on simpler pieces.",
          "Linearitas membolehkan penjumlahan atau kelipatan konstanta dikeluarkan melalui tanda integral. Sifat penjumlahan interval membolehkan interval dibagi di titik yang sesuai, lalu hasil pada setiap bagian dijumlahkan untuk mendapatkan integral semula. Kedua sifat ini dapat menguraikan integral rumit menjadi bagian sederhana yang nilainya diketahui.",
        ),
        [
          bi("Split the interval at a point where the function or known data changes.", "Bagi interval pada titik tempat fungsi atau data yang diketahui berubah."),
          bi("Separate sums and constant factors using linearity.", "Pisahkan penjumlahan dan faktor konstanta dengan linearitas."),
          bi("Evaluate or combine each simpler integral, preserving its limits and sign.", "Hitung atau gabungkan setiap integral yang lebih sederhana dengan tetap menjaga batas dan tandanya."),
        ],
      ),
    ],
  },
  {
    slug: "fundamental-theorem-calculus",
    number: "5.3",
    title: bi("The Fundamental Theorem of Calculus", "Teorema Dasar Kalkulus"),
    summary: bi(
      "Connect accumulation and differentiation, then evaluate definite integrals by finding any antiderivative of the integrand.",
      "Hubungkan akumulasi dengan diferensiasi, lalu hitung integral tentu dengan mencari sembarang antiturunan integrannya.",
    ),
    vocabulary: [
      bi("Accumulation function", "Fungsi akumulasi"),
      bi("Antiderivative", "Antiturunan"),
      bi("Fundamental Theorem of Calculus", "Teorema Dasar Kalkulus"),
      bi("Variable upper limit", "Batas atas variabel"),
      bi("Net accumulation", "Akumulasi bersih"),
    ],
    concepts: [
      bi(
        "If $f$ is continuous and $G(x)=\\int_a^x f(t)\\,dt$, then $G$ measures accumulated signed area from the fixed starting point to $x$. The Fundamental Theorem says $G'(x)=f(x)$.",
        "Jika $f$ kontinu dan $G(x)=\\int_a^x f(t)\\,dt$, maka $G$ mengukur akumulasi luas bertanda dari titik awal tetap hingga $x$. Teorema Dasar menyatakan $G'(x)=f(x)$.",
      ),
      bi(
        "The derivative of an accumulation function recovers the current rate. If the moving upper limit is $g(x)$ instead of $x$, the chain rule contributes the factor $g'(x)$.",
        "Turunan fungsi akumulasi menghasilkan laju saat ini. Jika batas atas yang bergerak adalah $g(x)$, bukan $x$, aturan rantai menambahkan faktor $g'(x)$.",
      ),
      bi(
        "For continuous $f$, any antiderivative $F$ can evaluate the definite integral: subtract the value at the lower limit from the value at the upper limit. The constant of integration cancels.",
        "Untuk $f$ kontinu, sembarang antiturunan $F$ dapat digunakan untuk menghitung integral tentu: kurangi nilai di batas bawah dari nilai di batas atas. Konstanta integrasi saling menghapus.",
      ),
      bi(
        "The theorem links two processes that initially look different: taking a derivative measures a local rate, while integration accumulates that rate over an interval.",
        "Teorema ini menghubungkan dua proses yang tampak berbeda: turunan mengukur laju lokal, sedangkan integral mengakumulasi laju tersebut pada suatu interval.",
      ),
    ],
    mustKnow: [
      bi(
        "For continuous $f$, $\\dfrac{d}{dx}\\int_a^x f(t)\\,dt=f(x)$.",
        "Untuk $f$ kontinu, $\\dfrac{d}{dx}\\int_a^x f(t)\\,dt=f(x)$.",
      ),
      bi(
        "For a differentiable upper limit, $\\dfrac{d}{dx}\\int_a^{g(x)} f(t)\\,dt=f(g(x))g'(x)$.",
        "Untuk batas atas yang dapat diturunkan, $\\dfrac{d}{dx}\\int_a^{g(x)} f(t)\\,dt=f(g(x))g'(x)$.",
      ),
      bi(
        "If $F'=f$, then $\\int_a^b f(x)\\,dx=F(b)-F(a)$.",
        "Jika $F'=f$, maka $\\int_a^b f(x)\\,dx=F(b)-F(a)$.",
      ),
      bi(
        "Use a dummy variable such as $t$ inside an integral so it is not confused with the outside variable $x$.",
        "Gunakan variabel semu seperti $t$ di dalam integral agar tidak tertukar dengan variabel luar $x$.",
      ),
    ],
    formulas: [
      bi(
        "Part 1: $G(x)=\\int_a^x f(t)\\,dt\\quad\\Longrightarrow\\quad G'(x)=f(x)$, if $f$ is continuous.",
        "Bagian 1: $G(x)=\\int_a^x f(t)\\,dt\\quad\\Longrightarrow\\quad G'(x)=f(x)$, jika $f$ kontinu.",
      ),
      bi(
        "Chain rule form: $\\dfrac{d}{dx}\\int_a^{g(x)} f(t)\\,dt=f(g(x))g'(x)$.",
        "Bentuk aturan rantai: $\\dfrac{d}{dx}\\int_a^{g(x)} f(t)\\,dt=f(g(x))g'(x)$.",
      ),
      bi(
        "Part 2: $\\displaystyle\\int_a^b f(x)\\,dx=F(b)-F(a)$ whenever $F'=f$ on $[a,b]$.",
        "Bagian 2: $\\displaystyle\\int_a^b f(x)\\,dx=F(b)-F(a)$ jika $F'=f$ pada $[a,b]$.",
      ),
    ],
    examples: [
      example(
        bi("Evaluate a definite integral", "Menghitung integral tentu"),
        bi(
          "Evaluate $\\displaystyle\\int_1^3 (2x+1)\\,dx$ using the Fundamental Theorem.",
          "Hitung $\\displaystyle\\int_1^3 (2x+1)\\,dx$ dengan Teorema Dasar.",
        ),
        [
          bi(
            "Find an antiderivative: $F(x)=x^2+x$, since $F'(x)=2x+1$.",
            "Cari antiturunan: $F(x)=x^2+x$, karena $F'(x)=2x+1$.",
          ),
          bi(
            "Apply the upper value minus the lower value: $F(3)-F(1)$.",
            "Gunakan nilai batas atas dikurangi nilai batas bawah: $F(3)-F(1)$.",
          ),
          bi(
            "Compute $(9+3)-(1+1)=12-2=10$.",
            "Hitung $(9+3)-(1+1)=12-2=10$.",
          ),
        ],
        bi(
          "The definite integral is $10$.",
          "Integral tentu tersebut bernilai $10$.",
        ),
      ),
      example(
        bi("Differentiate an accumulation function", "Menurunkan fungsi akumulasi"),
        bi(
          "Find the derivative of $H(x)=\\displaystyle\\int_1^{x^2}\\cos t\\,dt$.",
          "Tentukan turunan $H(x)=\\displaystyle\\int_1^{x^2}\\cos t\\,dt$.",
        ),
        [
          bi(
            "The upper limit is $g(x)=x^2$, so its derivative is $g'(x)=2x$.",
            "Batas atasnya $g(x)=x^2$, sehingga turunannya $g'(x)=2x$.",
          ),
          bi(
            "By the chain rule form of the theorem, evaluate the integrand at the upper limit and multiply by $g'(x)$: $H'(x)=\\cos(x^2)(2x)$.",
            "Dengan bentuk aturan rantai teorema, hitung integran di batas atas lalu kalikan dengan $g'(x)$: $H'(x)=\\cos(x^2)(2x)$.",
          ),
          bi(
            "The fixed lower limit contributes no derivative because it does not depend on $x$.",
            "Batas bawah tetap tidak menyumbang turunan karena nilainya tidak bergantung pada $x$.",
          ),
        ],
        bi(
          "Thus $H'(x)=2x\\cos(x^2)$.",
          "Jadi $H'(x)=2x\\cos(x^2)$.",
        ),
      ),
    ],
    questions: [
      mcq(
        "c53-01",
        bi(
          "If $G(x)=\\int_2^x f(t)\\,dt$ and $f$ is continuous, what is $G'(x)$?",
          "Jika $G(x)=\\int_2^x f(t)\\,dt$ dan $f$ kontinu, berapa $G'(x)$?",
        ),
        [
          ["a", bi("$f(2)$", "$f(2)$")],
          ["b", bi("$f(x)$", "$f(x)$")],
          ["c", bi("$\\int_2^x f(t)\\,dt$", "$\\int_2^x f(t)\\,dt$")],
          ["d", bi("$xf(x)$", "$xf(x)$")],
        ],
        "b",
        bi(
          "The first part of the Fundamental Theorem states that the derivative of this accumulation function is its current integrand value, $f(x)$.",
          "Bagian pertama Teorema Dasar menyatakan bahwa turunan fungsi akumulasi ini adalah nilai integran saat ini, yaitu $f(x)$.",
        ),
      ),
      mcq(
        "c53-02",
        bi(
          "What is $\\dfrac{d}{dx}\\int_0^{3x} f(t)\\,dt$ for continuous $f$?",
          "Berapakah $\\dfrac{d}{dx}\\int_0^{3x} f(t)\\,dt$ untuk $f$ kontinu?",
        ),
        [
          ["a", bi("$f(3x)$", "$f(3x)$")],
          ["b", bi("$3f(3x)$", "$3f(3x)$")],
          ["c", bi("$f(x)+3$", "$f(x)+3$")],
          ["d", bi("$3f(x)$", "$3f(x)$")],
        ],
        "b",
        bi(
          "The chain rule multiplies the integrand at $3x$ by the derivative of the upper limit, which is $3$.",
          "Aturan rantai mengalikan integran di $3x$ dengan turunan batas atas, yaitu $3$.",
        ),
      ),
      short(
        "c53-03",
        bi(
          "Evaluate $\\displaystyle\\int_0^2 3x^2\\,dx$.",
          "Hitung $\\displaystyle\\int_0^2 3x^2\\,dx$.",
        ),
        "8",
        bi(
          "An antiderivative is $x^3$. The endpoint difference is $2^3-0^3=8$.",
          "Salah satu antiturunannya adalah $x^3$. Selisih nilai ujungnya $2^3-0^3=8$.",
        ),
      ),
      short(
        "c53-04",
        bi(
          "Find $\\dfrac{d}{dx}\\displaystyle\\int_0^{3x} t^2\\,dt$.",
          "Tentukan $\\dfrac{d}{dx}\\displaystyle\\int_0^{3x} t^2\\,dt$.",
        ),
        "27x^2",
        bi(
          "Evaluate the integrand at $3x$ and multiply by the derivative $3$: $(3x)^2(3)=27x^2$.",
          "Hitung integran di $3x$ dan kalikan dengan turunannya, yaitu $3$: $(3x)^2(3)=27x^2$.",
        ),
      ),
      short(
        "c53-05",
        bi(
          "Evaluate $\\displaystyle\\int_{-1}^{1} 2x\\,dx$.",
          "Hitung $\\displaystyle\\int_{-1}^{1} 2x\\,dx$.",
        ),
        "0",
        bi(
          "An antiderivative is $x^2$, and the endpoint difference is $1-1=0$.",
          "Salah satu antiturunannya adalah $x^2$, dan selisih nilai ujungnya $1-1=0$.",
        ),
      ),
      short(
        "c53-06",
        bi(
          "If $K(x)=\\int_4^x (t+1)\\,dt$, find $K'(2)$.",
          "Jika $K(x)=\\int_4^x (t+1)\\,dt$, tentukan $K'(2)$.",
        ),
        "3",
        bi(
          "The theorem gives $K'(x)=x+1$, so $K'(2)=3$.",
          "Teorema memberi $K'(x)=x+1$, sehingga $K'(2)=3$.",
        ),
      ),
      tf(
        "c53-07",
        bi(
          "If $f$ is continuous, then $\\dfrac{d}{dx}\\int_a^x f(t)\\,dt=f(x)$.",
          "Jika $f$ kontinu, maka $\\dfrac{d}{dx}\\int_a^x f(t)\\,dt=f(x)$.",
        ),
        true,
        bi(
          "This is the accumulation-function form of the first part of the Fundamental Theorem.",
          "Inilah bentuk fungsi akumulasi dari bagian pertama Teorema Dasar.",
        ),
      ),
      tf(
        "c53-08",
        bi(
          "To evaluate a definite integral using an antiderivative, subtract the upper endpoint value from the lower endpoint value.",
          "Untuk menghitung integral tentu dengan antiturunan, kurangi nilai batas atas dari nilai batas bawah.",
        ),
        false,
        bi(
          "The correct order is upper value minus lower value: $F(b)-F(a)$.",
          "Urutan yang benar adalah nilai batas atas dikurangi nilai batas bawah: $F(b)-F(a)$.",
        ),
      ),
      essay(
        "c53-09",
        bi(
          "Explain how the two parts of the Fundamental Theorem connect differentiation and integration.",
          "Jelaskan cara kedua bagian Teorema Dasar menghubungkan diferensiasi dan integrasi.",
        ),
        bi(
          "The first part says that differentiating accumulated signed area returns the integrand, the local rate. The second part says that accumulating a continuous rate over an interval equals the change in any antiderivative across the endpoints. Together they show that differentiation and integration undo one another in these settings.",
          "Bagian pertama menyatakan bahwa turunan akumulasi luas bertanda menghasilkan integran, yaitu laju lokal. Bagian kedua menyatakan bahwa akumulasi laju kontinu pada interval sama dengan perubahan antiturunannya di kedua ujung. Bersama-sama, keduanya menunjukkan bahwa diferensiasi dan integrasi saling membalik dalam keadaan tersebut.",
        ),
        [
          bi("Define an accumulation function using a variable upper limit.", "Definisikan fungsi akumulasi dengan batas atas variabel."),
          bi("Differentiate it to recover the continuous integrand.", "Turunkan fungsi tersebut untuk memperoleh kembali integran kontinu."),
          bi("Use any antiderivative's endpoint change to evaluate the accumulated integral.", "Gunakan perubahan antiturunan di kedua ujung untuk menghitung integral akumulasi."),
        ],
      ),
      essay(
        "c53-10",
        bi(
          "Outline how to differentiate $J(x)=\\int_c^{g(x)} f(t)\\,dt$ when $f$ is continuous and $g$ is differentiable.",
          "Uraikan cara menurunkan $J(x)=\\int_c^{g(x)} f(t)\\,dt$ ketika $f$ kontinu dan $g$ dapat diturunkan.",
        ),
        bi(
          "The moving upper limit makes the accumulated quantity change at the rate $f$ evaluated at that limit. Because the limit itself changes at rate $g'(x)$, the chain rule multiplies those factors. The result is $J'(x)=f(g(x))g'(x)$.",
          "Batas atas yang bergerak membuat besaran akumulasi berubah dengan laju $f$ yang dihitung pada batas tersebut. Karena batasnya sendiri berubah dengan laju $g'(x)$, aturan rantai mengalikan kedua faktor itu. Hasilnya $J'(x)=f(g(x))g'(x)$.",
        ),
        [
          bi("Identify the integrand $f$ and the moving upper limit $g(x)$.", "Identifikasi integran $f$ dan batas atas bergerak $g(x)$."),
          bi("Substitute $g(x)$ into the integrand to get $f(g(x))$.", "Substitusikan $g(x)$ ke integran sehingga diperoleh $f(g(x))$."),
          bi("Multiply by $g'(x)$ to account for the changing upper limit.", "Kalikan dengan $g'(x)$ untuk memperhitungkan perubahan batas atas."),
        ],
      ),
    ],
  },
  {
    slug: "indefinite-integrals-total-change",
    number: "5.4",
    title: bi(
      "Indefinite Integrals and Total Change",
      "Integral Tak Tentu dan Perubahan Total",
    ),
    summary: bi(
      "Find families of antiderivatives and use the integral of a rate to compute net change, displacement, and total distance.",
      "Tentukan keluarga antiturunan dan gunakan integral laju untuk menghitung perubahan bersih, perpindahan, dan jarak total.",
    ),
    vocabulary: [
      bi("Indefinite integral", "Integral tak tentu"),
      bi("Family of antiderivatives", "Keluarga antiturunan"),
      bi("Constant of integration", "Konstanta integrasi"),
      bi("Initial condition", "Kondisi awal"),
      bi("Net change theorem", "Teorema perubahan bersih"),
      bi("Total distance", "Jarak total"),
    ],
    concepts: [
      bi(
        "An indefinite integral $\\int f(x)\\,dx$ represents all antiderivatives of $f$ on an interval. Antiderivatives differ by a constant, so include $+C$ in a general answer.",
        "Integral tak tentu $\\int f(x)\\,dx$ menyatakan semua antiturunan $f$ pada suatu interval. Antiturunan berbeda sebesar konstanta, jadi sertakan $+C$ pada jawaban umum.",
      ),
      bi(
        "The power rule for antiderivatives increases the exponent by one and divides by the new exponent. It does not apply when the original exponent is $-1$; that case gives a logarithm.",
        "Aturan pangkat untuk antiturunan menaikkan eksponen satu tingkat lalu membagi dengan eksponen baru. Aturan ini tidak berlaku jika eksponen awal $-1$; kasus itu menghasilkan logaritma.",
      ),
      bi(
        "If a rate is $Q'(t)$, integrating it from $a$ to $b$ gives the net change $Q(b)-Q(a)$. An initial condition selects one member of the antiderivative family.",
        "Jika suatu laju adalah $Q'(t)$, mengintegralkannya dari $a$ ke $b$ menghasilkan perubahan bersih $Q(b)-Q(a)$. Kondisi awal memilih satu anggota dari keluarga antiturunan.",
      ),
      bi(
        "For motion on a line, integrating velocity gives displacement. Total distance instead integrates speed $|v(t)|$, so split the interval wherever velocity changes sign.",
        "Untuk gerak pada garis, integral kecepatan menghasilkan perpindahan. Jarak total mengintegralkan laju $|v(t)|$, sehingga interval perlu dipisah di setiap titik perubahan tanda kecepatan.",
      ),
    ],
    mustKnow: [
      bi(
        "Write $+C$ for an indefinite integral, but do not add $C$ to a definite integral's numerical value.",
        "Tuliskan $+C$ pada integral tak tentu, tetapi jangan menambahkan $C$ pada nilai numerik integral tentu.",
      ),
      bi(
        "The power rule requires exponent $n\\ne-1$; use $\\ln|x|$ for the antiderivative of $1/x$ on intervals that avoid zero.",
        "Aturan pangkat mensyaratkan eksponen $n\\ne-1$; gunakan $\\ln|x|$ sebagai antiturunan $1/x$ pada interval yang tidak melewati nol.",
      ),
      bi(
        "An initial value determines the integration constant after finding a general antiderivative.",
        "Nilai awal menentukan konstanta integrasi setelah antiturunan umum diperoleh.",
      ),
      bi(
        "Net change can be zero even when substantial motion occurs; total distance never cancels motion in opposite directions.",
        "Perubahan bersih dapat bernilai nol meskipun benda bergerak cukup jauh; jarak total tidak menghapus gerak yang berlawanan arah.",
      ),
    ],
    formulas: [
      bi(
        "Power rule: $\\displaystyle\\int x^n\\,dx=\\frac{x^{n+1}}{n+1}+C$ for $n\\ne-1$.",
        "Aturan pangkat: $\\displaystyle\\int x^n\\,dx=\\frac{x^{n+1}}{n+1}+C$ untuk $n\\ne-1$.",
      ),
      bi(
        "Logarithm: $\\displaystyle\\int \\frac{1}{x}\\,dx=\\ln|x|+C$ on an interval not containing $0$.",
        "Logaritma: $\\displaystyle\\int \\frac{1}{x}\\,dx=\\ln|x|+C$ pada interval yang tidak memuat $0$.",
      ),
      bi(
        "Basic rules: $\\int e^x\\,dx=e^x+C$, $\\int\\cos x\\,dx=\\sin x+C$, and $\\int\\sin x\\,dx=-\\cos x+C$.",
        "Aturan dasar: $\\int e^x\\,dx=e^x+C$, $\\int\\cos x\\,dx=\\sin x+C$, dan $\\int\\sin x\\,dx=-\\cos x+C$.",
      ),
      bi(
        "Net change: $\\displaystyle\\int_a^b Q'(t)\\,dt=Q(b)-Q(a)$.",
        "Perubahan bersih: $\\displaystyle\\int_a^b Q'(t)\\,dt=Q(b)-Q(a)$.",
      ),
      bi(
        "Motion: displacement $=\\int_a^b v(t)\\,dt$; total distance $=\\int_a^b |v(t)|\\,dt$.",
        "Gerak: perpindahan $=\\int_a^b v(t)\\,dt$; jarak total $=\\int_a^b |v(t)|\\,dt$.",
      ),
    ],
    examples: [
      example(
        bi("Use an initial condition to find a function", "Menggunakan kondisi awal untuk menentukan fungsi"),
        bi(
          "Find $F(x)$ if $F'(x)=6x^2-4x+3$ and $F(0)=2$.",
          "Tentukan $F(x)$ jika $F'(x)=6x^2-4x+3$ dan $F(0)=2$.",
        ),
        [
          bi(
            "Integrate each term: $F(x)=2x^3-2x^2+3x+C$.",
            "Integralkan setiap suku: $F(x)=2x^3-2x^2+3x+C$.",
          ),
          bi(
            "Substitute $x=0$ into the general form: $F(0)=C$.",
            "Substitusikan $x=0$ ke bentuk umum: $F(0)=C$.",
          ),
          bi(
            "Use the initial condition $F(0)=2$, so $C=2$.",
            "Gunakan kondisi awal $F(0)=2$, sehingga $C=2$.",
          ),
        ],
        bi(
          "The required function is $F(x)=2x^3-2x^2+3x+2$.",
          "Fungsi yang dicari adalah $F(x)=2x^3-2x^2+3x+2$.",
        ),
      ),
      example(
        bi("Compare displacement and total distance", "Membandingkan perpindahan dan jarak total"),
        bi(
          "An object has velocity $v(t)=t-1$ m/s on $0\\le t\\le3$. Find its displacement and total distance.",
          "Sebuah benda memiliki kecepatan $v(t)=t-1$ m/s pada $0\\le t\\le3$. Tentukan perpindahan dan jarak totalnya.",
        ),
        [
          bi(
            "Velocity changes sign at $t=1$. An antiderivative is $S(t)=\\frac12t^2-t$.",
            "Kecepatan berubah tanda pada $t=1$. Salah satu antiturunannya adalah $S(t)=\\frac12t^2-t$.",
          ),
          bi(
            "The displacement is $S(3)-S(0)=\\frac32-0=\\frac32$ meters.",
            "Perpindahannya adalah $S(3)-S(0)=\\frac32-0=\\frac32$ meter.",
          ),
          bi(
            "For distance, add magnitudes on the two sides of $t=1$: $|S(1)-S(0)|+|S(3)-S(1)|=\\frac12+2=\\frac52$ meters.",
            "Untuk jarak, jumlahkan besar perubahan di kedua sisi $t=1$: $|S(1)-S(0)|+|S(3)-S(1)|=\\frac12+2=\\frac52$ meter.",
          ),
        ],
        bi(
          "The displacement is $\\frac32$ m, while the total distance is $\\frac52$ m. The object first moves backward for $\\frac12$ m and then forward for $2$ m, so the signed changes differ from the sum of their magnitudes.",
          "Perpindahannya $\\frac32$ m, sedangkan jarak totalnya $\\frac52$ m. Benda mula-mula bergerak mundur sejauh $\\frac12$ m lalu bergerak maju sejauh $2$ m, sehingga perubahan bertanda berbeda dari jumlah besar perubahannya.",
        ),
      ),
    ],
    questions: [
      mcq(
        "c54-01",
        bi(
          "What must be included in a general indefinite integral?",
          "Apa yang harus disertakan dalam integral tak tentu umum?",
        ),
        [
          ["a", bi("The limits of integration", "Batas-batas integrasi")],
          ["b", bi("A constant of integration $C$", "Konstanta integrasi $C$")],
          ["c", bi("The value zero", "Nilai nol")],
          ["d", bi("An absolute value sign", "Tanda nilai mutlak")],
        ],
        "b",
        bi(
          "Differentiation removes constants, so all antiderivatives differ by an arbitrary constant $C$.",
          "Diferensiasi menghilangkan konstanta, sehingga semua antiturunan berbeda sebesar konstanta sembarang $C$.",
        ),
      ),
      mcq(
        "c54-02",
        bi(
          "Which integral gives total distance for velocity $v(t)$ on $[a,b]$?",
          "Integral mana yang menghasilkan jarak total untuk kecepatan $v(t)$ pada $[a,b]$?",
        ),
        [
          ["a", bi("$\\int_a^b v(t)\\,dt$", "$\\int_a^b v(t)\\,dt$")],
          ["b", bi("$\\int_a^b |v(t)|\\,dt$", "$\\int_a^b |v(t)|\\,dt$")],
          ["c", bi("$v(b)-v(a)$", "$v(b)-v(a)$")],
          ["d", bi("$|\\int_a^b v(t)\\,dt|$", "$|\\int_a^b v(t)\\,dt|$")],
        ],
        "b",
        bi(
          "Speed is the nonnegative quantity $|v(t)|$. Integrating speed counts motion in both directions as distance.",
          "Laju adalah besaran nonnegatif $|v(t)|$. Integral laju menghitung gerak ke kedua arah sebagai jarak.",
        ),
      ),
      short(
        "c54-03",
        bi(
          "Find $\\displaystyle\\int 3x^2\\,dx$.",
          "Tentukan $\\displaystyle\\int 3x^2\\,dx$.",
        ),
        "x^3+C",
        bi(
          "Increase the exponent from $2$ to $3$ and divide by $3$: $3(x^3/3)=x^3$, then add $C$.",
          "Naikkan eksponen dari $2$ menjadi $3$ lalu bagi dengan $3$: $3(x^3/3)=x^3$, kemudian tambahkan $C$.",
        ),
      ),
      short(
        "c54-04",
        bi(
          "If $F'(x)=2x$ and $F(1)=4$, what is the constant $C$ in $F(x)=x^2+C$?",
          "Jika $F'(x)=2x$ dan $F(1)=4$, berapa konstanta $C$ pada $F(x)=x^2+C$?",
        ),
        "3",
        bi(
          "Substitute $x=1$: $1+C=4$, so $C=3$.",
          "Substitusikan $x=1$: $1+C=4$, sehingga $C=3$.",
        ),
      ),
      short(
        "c54-05",
        bi(
          "A quantity has rate $Q'(t)=3t^2-1$. Find its net change from $t=0$ to $t=2$.",
          "Suatu besaran memiliki laju $Q'(t)=3t^2-1$. Tentukan perubahan bersihnya dari $t=0$ hingga $t=2$.",
        ),
        "6",
        bi(
          "An antiderivative is $Q(t)=t^3-t$. Its change is $Q(2)-Q(0)=6-0=6$.",
          "Salah satu antiturunannya adalah $Q(t)=t^3-t$. Perubahannya $Q(2)-Q(0)=6-0=6$.",
        ),
      ),
      short(
        "c54-06",
        bi(
          "An object has velocity $v(t)=t$ m/s for $0\\le t\\le2$. Find its displacement.",
          "Sebuah benda memiliki kecepatan $v(t)=t$ m/s untuk $0\\le t\\le2$. Tentukan perpindahannya.",
        ),
        "2",
        bi(
          "An antiderivative of $t$ is $t^2/2$. The displacement is $2^2/2-0=2$ m.",
          "Salah satu antiturunan $t$ adalah $t^2/2$. Perpindahannya $2^2/2-0=2$ m.",
        ),
      ),
      tf(
        "c54-07",
        bi(
          "If $F'(x)=f(x)$, then every antiderivative of $f$ has the form $F(x)+C$ on the same interval.",
          "Jika $F'(x)=f(x)$, setiap antiturunan $f$ berbentuk $F(x)+C$ pada interval yang sama.",
        ),
        true,
        bi(
          "Two functions with the same derivative on an interval differ by a constant.",
          "Dua fungsi dengan turunan yang sama pada suatu interval berbeda sebesar konstanta.",
        ),
      ),
      tf(
        "c54-08",
        bi(
          "The net change in position always equals total distance traveled.",
          "Perubahan bersih posisi selalu sama dengan jarak total yang ditempuh.",
        ),
        false,
        bi(
          "Displacement is signed and opposite-direction motion can cancel. Total distance adds the magnitudes of all motion.",
          "Perpindahan memiliki tanda dan gerak berlawanan arah dapat saling menghapus. Jarak total menjumlahkan besar seluruh gerak.",
        ),
      ),
      essay(
        "c54-09",
        bi(
          "Distinguish an indefinite integral from a definite integral, including what each answer represents.",
          "Bedakan integral tak tentu dari integral tentu, termasuk arti masing-masing jawaban.",
        ),
        bi(
          "An indefinite integral represents a family of antiderivative functions and includes an arbitrary constant. A definite integral is a single signed accumulation value over specified limits. The Fundamental Theorem can evaluate it using an antiderivative's endpoint difference, where the constant cancels.",
          "Integral tak tentu menyatakan keluarga fungsi antiturunan dan memuat konstanta sembarang. Integral tentu adalah satu nilai akumulasi bertanda pada batas tertentu. Teorema Dasar menghitungnya dengan selisih nilai antiturunan di kedua ujung, sehingga konstanta saling menghapus.",
        ),
        [
          bi("For an indefinite integral, find a function whose derivative is the integrand.", "Untuk integral tak tentu, cari fungsi yang turunannya sama dengan integran."),
          bi("Include $+C$ because many functions have the same derivative.", "Sertakan $+C$ karena banyak fungsi dapat memiliki turunan yang sama."),
          bi("For a definite integral, use limits and report the resulting signed number.", "Untuk integral tentu, gunakan batas dan nyatakan bilangan bertanda yang dihasilkan."),
        ],
      ),
      essay(
        "c54-10",
        bi(
          "Explain how net change and total distance differ when velocity changes sign.",
          "Jelaskan perbedaan perubahan bersih dan jarak total ketika kecepatan berubah tanda.",
        ),
        bi(
          "Net change is the integral of signed velocity, so motion in opposite directions can cancel. Total distance is the integral of speed, which is always nonnegative. To calculate it, find where velocity is zero, split the interval there, and add the absolute changes on the resulting pieces.",
          "Perubahan bersih adalah integral kecepatan bertanda, sehingga gerak ke arah berlawanan dapat saling menghapus. Jarak total adalah integral laju yang selalu nonnegatif. Untuk menghitungnya, cari titik ketika kecepatan nol, bagi interval di titik tersebut, lalu jumlahkan besar perubahan pada setiap bagian.",
        ),
        [
          bi("Find where the velocity is zero or changes sign.", "Cari titik saat kecepatan nol atau berubah tanda."),
          bi("Integrate velocity with its sign to find net change.", "Integralkan kecepatan beserta tandanya untuk memperoleh perubahan bersih."),
          bi("For distance, integrate $|v|$ or add absolute changes interval by interval.", "Untuk jarak, integralkan $|v|$ atau jumlahkan besar perubahan pada setiap interval."),
        ],
      ),
    ],
  },
  {
    slug: "substitution-rule",
    number: "5.5",
    title: bi("The Substitution Rule", "Aturan Substitusi"),
    summary: bi(
      "Simplify composite integrands by reversing the chain rule, and change the limits when evaluating a definite integral in a new variable.",
      "Sederhanakan integran komposit dengan membalik aturan rantai, dan ubah batas saat menghitung integral tentu dalam variabel baru.",
    ),
    vocabulary: [
      bi("Substitution", "Substitusi"),
      bi("Change of variable", "Pergantian variabel"),
      bi("Composite function", "Fungsi komposit"),
      bi("Differential", "Diferensial"),
      bi("Even function", "Fungsi genap"),
      bi("Odd function", "Fungsi ganjil"),
    ],
    concepts: [
      bi(
        "Substitution reverses the chain rule. Choose an inner expression $u=g(x)$ whose derivative, up to a constant factor, also appears in the integrand. Replace the composite expression and its differential together.",
        "Substitusi membalik aturan rantai. Pilih ekspresi bagian dalam $u=g(x)$ yang turunannya, hingga faktor konstanta, juga muncul dalam integran. Ganti ekspresi komposit dan diferensialnya secara bersamaan.",
      ),
      bi(
        "For an indefinite integral, integrate in $u$ and then substitute $u=g(x)$ back. Keep the constant of integration.",
        "Untuk integral tak tentu, integralkan dalam variabel $u$ lalu kembalikan $u=g(x)$. Tetap sertakan konstanta integrasi.",
      ),
      bi(
        "For a definite integral, either change both limits to the corresponding $u$ values and integrate entirely in $u$, or return to $x$ before applying the original limits. Do not mix a $u$ integrand with $x$ limits.",
        "Untuk integral tentu, ubah kedua batas menjadi nilai $u$ yang sesuai lalu integralkan seluruhnya dalam $u$, atau kembalikan bentuk ke $x$ sebelum memakai batas awal. Jangan mencampur integran dalam $u$ dengan batas dalam $x$.",
      ),
      bi(
        "On a symmetric interval, an odd continuous function has integral zero. An even continuous function has twice its integral from zero to the positive endpoint.",
        "Pada interval simetris, integral fungsi ganjil kontinu bernilai nol. Integral fungsi genap kontinu sama dengan dua kali integral dari nol hingga ujung positif.",
      ),
    ],
    mustKnow: [
      bi(
        "Look for an inner function and a matching derivative factor before choosing $u$.",
        "Cari fungsi bagian dalam dan faktor turunannya sebelum memilih $u$.",
      ),
      bi(
        "If $u=g(x)$, then $du=g'(x)\\,dx$; account for any constant multiplier.",
        "Jika $u=g(x)$, maka $du=g'(x)\\,dx$; perhitungkan faktor konstanta yang diperlukan.",
      ),
      bi(
        "With transformed limits, use $u(a)$ and $u(b)$ and leave the result in the new variable.",
        "Dengan batas yang diubah, gunakan $u(a)$ dan $u(b)$ lalu selesaikan dalam variabel baru.",
      ),
      bi(
        "Check an antiderivative by differentiating it, especially when undoing a substitution.",
        "Periksa antiturunan dengan menurunkannya, terutama setelah mengembalikan substitusi.",
      ),
    ],
    formulas: [
      bi(
        "Indefinite form: $\\displaystyle\\int f(g(x))g'(x)\\,dx=\\int f(u)\\,du$, where $u=g(x)$.",
        "Bentuk tak tentu: $\\displaystyle\\int f(g(x))g'(x)\\,dx=\\int f(u)\\,du$, dengan $u=g(x)$.",
      ),
      bi(
        "Definite form: $\\displaystyle\\int_a^b f(g(x))g'(x)\\,dx=\\int_{g(a)}^{g(b)} f(u)\\,du$.",
        "Bentuk tentu: $\\displaystyle\\int_a^b f(g(x))g'(x)\\,dx=\\int_{g(a)}^{g(b)} f(u)\\,du$.",
      ),
      bi(
        "For continuous $f$, $\\int_{-a}^{a}f(x)\\,dx=0$ if $f$ is odd, and $\\int_{-a}^{a}f(x)\\,dx=2\\int_0^a f(x)\\,dx$ if $f$ is even.",
        "Untuk $f$ kontinu, $\\int_{-a}^{a}f(x)\\,dx=0$ jika $f$ ganjil, dan $\\int_{-a}^{a}f(x)\\,dx=2\\int_0^a f(x)\\,dx$ jika $f$ genap.",
      ),
    ],
    examples: [
      example(
        bi("Substitute in an indefinite integral", "Menggunakan substitusi pada integral tak tentu"),
        bi(
          "Evaluate $\\displaystyle\\int 6x(3x^2+1)^4\\,dx$.",
          "Hitung $\\displaystyle\\int 6x(3x^2+1)^4\\,dx$.",
        ),
        [
          bi(
            "Choose the inner expression $u=3x^2+1$. Then $du=6x\\,dx$, which matches the remaining factor.",
            "Pilih ekspresi bagian dalam $u=3x^2+1$. Maka $du=6x\\,dx$, sama dengan faktor yang tersisa.",
          ),
          bi(
            "Rewrite the integral as $\\int u^4\\,du$.",
            "Tulis ulang integralnya menjadi $\\int u^4\\,du$.",
          ),
          bi(
            "Integrate and substitute back: $u^5/5+C=(3x^2+1)^5/5+C$.",
            "Integralkan lalu kembalikan substitusi: $u^5/5+C=(3x^2+1)^5/5+C$.",
          ),
        ],
        bi(
          "The integral is $\\dfrac{(3x^2+1)^5}{5}+C$. Differentiating this expression recovers the original integrand.",
          "Hasil integralnya adalah $\\dfrac{(3x^2+1)^5}{5}+C$. Turunan ekspresi ini menghasilkan kembali integran semula.",
        ),
      ),
      example(
        bi("Change limits in a definite integral", "Mengubah batas pada integral tentu"),
        bi(
          "Evaluate $\\displaystyle\\int_0^1 4x(1+2x^2)^2\\,dx$ using substitution.",
          "Hitung $\\displaystyle\\int_0^1 4x(1+2x^2)^2\\,dx$ dengan substitusi.",
        ),
        [
          bi(
            "Set $u=1+2x^2$. Then $du=4x\\,dx$, and the limits change from $x=0,1$ to $u=1,3$.",
            "Ambil $u=1+2x^2$. Maka $du=4x\\,dx$, dan batas berubah dari $x=0,1$ menjadi $u=1,3$.",
          ),
          bi(
            "Rewrite the integral with its new limits: $\\int_1^3 u^2\\,du$.",
            "Tulis ulang integral dengan batas baru: $\\int_1^3 u^2\\,du$.",
          ),
          bi(
            "Evaluate: $[u^3/3]_1^3=(27-1)/3=26/3$.",
            "Hitung: $[u^3/3]_1^3=(27-1)/3=26/3$.",
          ),
        ],
        bi(
          "The definite integral is $26/3$. The transformed limits ensure that the entire calculation uses the variable $u$.",
          "Integral tentu bernilai $26/3$. Batas yang telah diubah memastikan seluruh perhitungan menggunakan variabel $u$.",
        ),
      ),
    ],
    questions: [
      mcq(
        "c55-01",
        bi(
          "For $\\int 2x\\cos(x^2)\\,dx$, which substitution directly matches the inner expression?",
          "Untuk $\\int 2x\\cos(x^2)\\,dx$, substitusi mana yang langsung cocok dengan ekspresi bagian dalam?",
        ),
        [
          ["a", bi("$u=2x$", "$u=2x$")],
          ["b", bi("$u=x^2$", "$u=x^2$")],
          ["c", bi("$u=\\cos x$", "$u=\\cos x$")],
          ["d", bi("$u=2x\\cos(x^2)$", "$u=2x\\cos(x^2)$")],
        ],
        "b",
        bi(
          "The derivative of $x^2$ is $2x$, which is the factor multiplying $\\cos(x^2)$.",
          "Turunan $x^2$ adalah $2x$, yaitu faktor yang mengalikan $\\cos(x^2)$.",
        ),
      ),
      mcq(
        "c55-02",
        bi(
          "When $u=g(x)$ is used to evaluate a definite integral entirely in $u$, what should happen to the limits?",
          "Saat $u=g(x)$ digunakan untuk menghitung integral tentu sepenuhnya dalam $u$, apa yang harus dilakukan pada batasnya?",
        ),
        [
          ["a", bi("Keep the original $x$ limits unchanged", "Biarkan batas $x$ semula tanpa perubahan")],
          ["b", bi("Replace them by $g(a)$ and $g(b)$", "Ganti dengan $g(a)$ dan $g(b)$")],
          ["c", bi("Set both limits equal to zero", "Jadikan kedua batas sama dengan nol")],
          ["d", bi("Reverse them in every substitution", "Balik urutannya pada setiap substitusi")],
        ],
        "b",
        bi(
          "The new variable has endpoint values $u(a)=g(a)$ and $u(b)=g(b)$, so those are the limits for the transformed integral.",
          "Nilai variabel baru di ujung interval adalah $u(a)=g(a)$ dan $u(b)=g(b)$, sehingga keduanya menjadi batas integral hasil substitusi.",
        ),
      ),
      short(
        "c55-03",
        bi(
          "Evaluate $\\displaystyle\\int 2x(x^2+1)^2\\,dx$.",
          "Hitung $\\displaystyle\\int 2x(x^2+1)^2\\,dx$.",
        ),
        "(x^2+1)^3/3+C",
        bi(
          "Let $u=x^2+1$, so $du=2x\\,dx$. Then $\\int u^2\\,du=u^3/3+C$; substitute back.",
          "Ambil $u=x^2+1$, sehingga $du=2x\\,dx$. Maka $\\int u^2\\,du=u^3/3+C$; kembalikan substitusinya.",
        ),
      ),
      short(
        "c55-04",
        bi(
          "Evaluate $\\displaystyle\\int_0^1 4x(1+2x^2)^2\\,dx$.",
          "Hitung $\\displaystyle\\int_0^1 4x(1+2x^2)^2\\,dx$.",
        ),
        "26/3",
        bi(
          "Let $u=1+2x^2$, so $du=4x\\,dx$ and the limits become $1$ and $3$. Thus $\\int_1^3u^2\\,du=(27-1)/3=26/3$.",
          "Ambil $u=1+2x^2$, sehingga $du=4x\\,dx$ dan batasnya menjadi $1$ dan $3$. Jadi $\\int_1^3u^2\\,du=(27-1)/3=26/3$.",
        ),
      ),
      short(
        "c55-05",
        bi(
          "Evaluate $\\displaystyle\\int_{-1}^1 x^3\\,dx$.",
          "Hitung $\\displaystyle\\int_{-1}^1 x^3\\,dx$.",
        ),
        "0",
        bi(
          "The function $x^3$ is odd, so its values cancel in pairs across the symmetric interval.",
          "Fungsi $x^3$ ganjil, sehingga nilainya saling menghapus berpasangan pada interval simetris.",
        ),
      ),
      short(
        "c55-06",
        bi(
          "Evaluate $\\displaystyle\\int_0^2 6x(3x^2+1)^2\\,dx$.",
          "Hitung $\\displaystyle\\int_0^2 6x(3x^2+1)^2\\,dx$.",
        ),
        "732",
        bi(
          "Set $u=3x^2+1$, so $du=6x\\,dx$ and the limits are $1$ and $13$. Then $\\int_1^{13}u^2\\,du=(13^3-1)/3=732$.",
          "Ambil $u=3x^2+1$, sehingga $du=6x\\,dx$ dan batasnya $1$ serta $13$. Maka $\\int_1^{13}u^2\\,du=(13^3-1)/3=732$.",
        ),
      ),
      tf(
        "c55-07",
        bi(
          "When integrating in $u$ after substitution, it is valid to keep the original $x$ limits without changing variables.",
          "Setelah substitusi, saat mengintegralkan dalam $u$, batas $x$ semula boleh dipakai tanpa mengubah variabel.",
        ),
        false,
        bi(
          "The limits must also be expressed in $u$, or the integrand must first be changed back to $x$ before using the original limits.",
          "Batasnya juga harus dinyatakan dalam $u$, atau integran harus dikembalikan ke bentuk $x$ sebelum memakai batas semula.",
        ),
      ),
      tf(
        "c55-08",
        bi(
          "The integral of an odd continuous function over $[-a,a]$ is zero.",
          "Integral fungsi ganjil kontinu pada $[-a,a]$ bernilai nol.",
        ),
        true,
        bi(
          "For an odd function, $f(-x)=-f(x)$, so equal-width contributions on opposite sides cancel.",
          "Untuk fungsi ganjil, $f(-x)=-f(x)$, sehingga kontribusi dengan lebar sama di kedua sisi saling menghapus.",
        ),
      ),
      essay(
        "c55-09",
        bi(
          "Describe how to choose and apply a substitution to an indefinite integral.",
          "Jelaskan cara memilih dan menerapkan substitusi pada integral tak tentu.",
        ),
        bi(
          "Choose an inner expression whose derivative appears as a factor in the integrand. Set that expression equal to $u$ and replace its derivative factor times $dx$ with $du$. Integrate in $u$, then substitute the original expression back and include $+C$.",
          "Pilih ekspresi bagian dalam yang turunannya muncul sebagai faktor pada integran. Samakan ekspresi itu dengan $u$ dan ganti faktor turunannya beserta $dx$ dengan $du$. Integralkan dalam $u$, lalu kembalikan ekspresi semula dan sertakan $+C$.",
        ),
        [
          bi("Identify a composite expression and set it equal to $u$.", "Kenali ekspresi komposit lalu samakan dengan $u$."),
          bi("Compute $du$ and rewrite every part of the integrand in terms of $u$.", "Hitung $du$ dan tulis ulang seluruh integran dalam variabel $u$."),
          bi("Integrate, substitute back, and differentiate the result to check it.", "Integralkan, kembalikan substitusi, lalu turunkan hasilnya untuk memeriksa jawaban."),
        ],
      ),
      essay(
        "c55-10",
        bi(
          "Explain the two safe ways to handle limits when using substitution in a definite integral.",
          "Jelaskan dua cara yang benar untuk menangani batas saat menggunakan substitusi pada integral tentu.",
        ),
        bi(
          "One method changes both endpoint values from $x$ to $u=g(x)$, then evaluates the transformed integral entirely in $u$. The other method finds an antiderivative, changes it back to $x$, and only then applies the original $x$ limits. Keeping the original limits with a $u$ integrand mixes variables and gives an invalid calculation.",
          "Cara pertama mengubah kedua nilai ujung dari $x$ menjadi $u=g(x)$, lalu menghitung integral hasil substitusi sepenuhnya dalam $u$. Cara kedua mencari antiturunan, mengembalikannya ke variabel $x$, lalu menerapkan batas $x$ semula. Memakai batas lama bersama integran dalam $u$ mencampur variabel dan menghasilkan perhitungan yang keliru.",
        ),
        [
          bi("If staying in $u$, calculate the transformed lower and upper limits.", "Jika tetap memakai $u$, hitung batas bawah dan atas yang telah diubah."),
          bi("Rewrite the differential and the full integrand in $u$.", "Tulis ulang diferensial dan seluruh integran dalam variabel $u$."),
          bi("Alternatively, return to $x$ before applying the original limits.", "Sebagai pilihan lain, kembalikan bentuk ke $x$ sebelum menerapkan batas semula."),
        ],
      ),
    ],
  },
];
