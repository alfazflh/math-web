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

export const chapterTwo: Subchapter[] = [
  {
    slug: "tangent-velocity",
    number: "2.1",
    title: bi("The Tangent and Velocity Problems", "Masalah Garis Singgung dan Kecepatan"),
    summary: bi(
      "Use secant slopes and average velocities to approach the instantaneous quantities that calculus studies.",
      "Gunakan kemiringan garis sekan dan kecepatan rata-rata untuk mendekati besaran sesaat yang dipelajari dalam kalkulus.",
    ),
    vocabulary: [
      bi("Secant line", "Garis sekan"),
      bi("Tangent line", "Garis singgung"),
      bi("Average rate of change", "Laju perubahan rata-rata"),
      bi("Instantaneous velocity", "Kecepatan sesaat"),
    ],
    concepts: [
      bi(
        "A secant line passes through two points on a curve. Its slope is the change in output divided by the change in input, so it measures the average rate of change across an interval.",
        "Garis sekan melalui dua titik pada kurva. Kemiringannya adalah perubahan output dibagi perubahan input, sehingga mengukur laju perubahan rata-rata pada suatu interval.",
      ),
      bi(
        "To estimate a tangent slope at one point, move the second point on the curve closer to the first. The secant slopes approach the slope of the tangent when that limit exists.",
        "Untuk memperkirakan kemiringan garis singgung di satu titik, dekatkan titik kedua pada kurva ke titik pertama. Jika limitnya ada, kemiringan-kemiringan sekan mendekati kemiringan garis singgung.",
      ),
      bi(
        "For a position function $s(t)$, the average velocity on $[a,a+h]$ is a secant slope. Shrinking the time interval toward zero leads to instantaneous velocity at $t=a$.",
        "Untuk fungsi posisi $s(t)$, kecepatan rata-rata pada $[a,a+h]$ adalah kemiringan sekan. Saat selang waktu menyusut menuju nol, nilainya mendekati kecepatan sesaat pada $t=a$.",
      ),
      bi(
        "The limiting process uses nearby inputs, not the value obtained by setting the interval length to zero in the quotient. The quotient is formed for nonzero interval lengths, then its limit is taken.",
        "Proses limit memakai input-input yang berdekatan, bukan nilai yang diperoleh dengan langsung membuat panjang selang sama dengan nol. Bentuk bagi disusun untuk panjang selang tak nol, lalu limitnya dicari.",
      ),
    ],
    mustKnow: [
      bi("Secant slope equals change in output divided by change in input.", "Kemiringan sekan sama dengan perubahan output dibagi perubahan input."),
      bi("Average velocity uses a nonzero time interval; instantaneous velocity is its limit as the interval shrinks.", "Kecepatan rata-rata memakai selang waktu tak nol; kecepatan sesaat adalah limitnya saat selang menyusut."),
      bi("Keep $h\\ne0$ in a difference quotient before taking the limit.", "Pertahankan syarat $h\\ne0$ pada hasil bagi selisih sebelum mengambil limit."),
      bi("The units of a rate are output units per input unit, such as meters per second.", "Satuan laju adalah satuan output per satuan input, misalnya meter per detik."),
    ],
    formulas: [
      bi("Secant slope: $m_{PQ}=\\dfrac{f(a+h)-f(a)}{h}$, $h\\ne0$.", "Kemiringan sekan: $m_{PQ}=\\dfrac{f(a+h)-f(a)}{h}$, $h\\ne0$."),
      bi("Average rate: $\\dfrac{f(b)-f(a)}{b-a}$.", "Laju rata-rata: $\\dfrac{f(b)-f(a)}{b-a}$."),
      bi("Tangent slope: $m=\\lim_{h\\to0}\\dfrac{f(a+h)-f(a)}{h}$, when the limit exists.", "Kemiringan garis singgung: $m=\\lim_{h\\to0}\\dfrac{f(a+h)-f(a)}{h}$, jika limitnya ada."),
      bi("Average velocity: $v_{\\mathrm{avg}}=\\dfrac{s(b)-s(a)}{b-a}$.", "Kecepatan rata-rata: $v_{\\mathrm{avg}}=\\dfrac{s(b)-s(a)}{b-a}$."),
    ],
    examples: [
      example(
        bi("Find a tangent slope from secant slopes", "Menentukan kemiringan garis singgung dari sekan"),
        bi("Find the tangent slope to $f(x)=x^2+1$ at $x=2$ using a difference quotient.", "Tentukan kemiringan garis singgung $f(x)=x^2+1$ di $x=2$ dengan hasil bagi selisih."),
        [
          bi("Evaluate the function at the base point: $f(2)=5$.", "Hitung fungsi di titik dasar: $f(2)=5$."),
          bi("Substitute $2+h$: $f(2+h)=5+4h+h^2$, so the quotient is $\\dfrac{4h+h^2}{h}=4+h$ for $h\\ne0$.", "Substitusikan $2+h$: $f(2+h)=5+4h+h^2$, sehingga hasil baginya $\\dfrac{4h+h^2}{h}=4+h$ untuk $h\\ne0$."),
          bi("Take the limit as $h\\to0$: $4+h\\to4$.", "Ambil limit saat $h\\to0$: $4+h\\to4$."),
        ],
        bi("The tangent slope is $4$.", "Kemiringan garis singgungnya adalah $4$."),
      ),
      example(
        bi("Compute an average velocity", "Menghitung kecepatan rata-rata"),
        bi("A moving object has position $s(t)=2t^2+3t$ meters. Find its average velocity from $t=1$ to $t=1.5$ seconds.", "Posisi sebuah benda bergerak adalah $s(t)=2t^2+3t$ meter. Tentukan kecepatan rata-rata dari $t=1$ sampai $t=1.5$ detik."),
        [
          bi("Find the endpoint positions: $s(1)=5$ m and $s(1.5)=9$ m.", "Hitung posisi di kedua ujung: $s(1)=5$ m dan $s(1.5)=9$ m."),
          bi("The change in position is $9-5=4$ m and the elapsed time is $1.5-1=0.5$ s.", "Perubahan posisinya $9-5=4$ m dan waktu yang berlalu $1.5-1=0.5$ s."),
          bi("Divide: $v_{\\mathrm{avg}}=4/0.5=8$ m/s.", "Bagi: $v_{\\mathrm{avg}}=4/0.5=8$ m/s."),
        ],
        bi("The average velocity is $8$ m/s.", "Kecepatan rata-ratanya adalah $8$ m/s."),
      ),
    ],
    questions: [
      mcq("c21-01", bi("For $f(x)=x^2$, what is the secant slope between $x=1$ and $x=3$?", "Untuk $f(x)=x^2$, berapa kemiringan sekan antara $x=1$ dan $x=3$?"), [
        ["a", bi("$2$", "$2$")],
        ["b", bi("$3$", "$3$")],
        ["c", bi("$4$", "$4$")],
        ["d", bi("$8$", "$8$")],
      ], "c", bi("Use $(f(3)-f(1))/(3-1)=(9-1)/2=4$.", "Gunakan $(f(3)-f(1))/(3-1)=(9-1)/2=4$.")),
      mcq("c21-02", bi("For $f(x)=x^2$, which expression is the difference quotient at $x=a$?", "Untuk $f(x)=x^2$, ekspresi mana yang merupakan hasil bagi selisih di $x=a$?"), [
        ["a", bi("$2a$", "$2a$")],
        ["b", bi("$2a+h$", "$2a+h$")],
        ["c", bi("$a+h$", "$a+h$")],
        ["d", bi("$a^2+h$", "$a^2+h$")],
      ], "b", bi("$((a+h)^2-a^2)/h=(2ah+h^2)/h=2a+h$ for $h\\ne0$.", "$((a+h)^2-a^2)/h=(2ah+h^2)/h=2a+h$ untuk $h\\ne0$.")),
      mcq("c21-03", bi("How is a tangent slope obtained from secant slopes?", "Bagaimana kemiringan garis singgung diperoleh dari kemiringan sekan?"), [
        ["a", bi("Use only a distant point on the curve.", "Gunakan hanya titik yang jauh pada kurva.")],
        ["b", bi("Take the limit as the second point approaches the first.", "Ambil limit saat titik kedua mendekati titik pertama.")],
        ["c", bi("Set the interval length to zero before forming the quotient.", "Buat panjang selang nol sebelum menyusun hasil bagi.")],
        ["d", bi("Add the two endpoint outputs.", "Jumlahkan output di kedua ujung.")],
      ], "b", bi("The tangent slope is the limit of secant slopes as the two points merge.", "Kemiringan garis singgung adalah limit kemiringan sekan saat kedua titik menyatu.")),
      mcq("c21-04", bi("If position is measured in meters and time in seconds, what are the units of average velocity?", "Jika posisi diukur dalam meter dan waktu dalam detik, apa satuan kecepatan rata-rata?"), [
        ["a", bi("Seconds per meter", "Detik per meter")],
        ["b", bi("Square meters", "Meter persegi")],
        ["c", bi("Meters per second", "Meter per detik")],
        ["d", bi("Meters", "Meter")],
      ], "c", bi("Velocity divides a position change in meters by a time change in seconds.", "Kecepatan membagi perubahan posisi dalam meter dengan perubahan waktu dalam detik.")),
      short("c21-05", bi("Find the tangent slope to $f(x)=x^2+1$ at $x=3$.", "Tentukan kemiringan garis singgung $f(x)=x^2+1$ di $x=3$."), "6",
        bi("The difference quotient simplifies to $2a+h$. At $a=3$, its limit as $h\\to0$ is $6$.", "Hasil bagi selisih menyederhana menjadi $2a+h$. Untuk $a=3$, limitnya saat $h\\to0$ adalah $6$.")),
      short("c21-06", bi("Find the average rate of change of $f(x)=2x+1$ on $[0,4]$.", "Tentukan laju perubahan rata-rata $f(x)=2x+1$ pada $[0,4]$."), "2",
        bi("$[f(4)-f(0)]/(4-0)=(9-1)/4=2$.", "$[f(4)-f(0)]/(4-0)=(9-1)/4=2$.")),
      tf("c21-07", bi("Instantaneous velocity is the limit of average velocities over shorter intervals.", "Kecepatan sesaat adalah limit kecepatan rata-rata pada selang yang makin pendek."), true,
        bi("The interval shrinks toward the instant while its average velocity approaches a limiting value.", "Selang menyusut menuju satu saat sementara kecepatan rata-ratanya mendekati suatu nilai limit.")),
      tf("c21-08", bi("A difference quotient is evaluated by setting $h=0$ in the quotient first.", "Hasil bagi selisih dihitung dengan terlebih dahulu memasukkan $h=0$ ke dalam bentuk bagi."), false,
        bi("The quotient is defined for $h\\ne0$; simplify it first, then take the limit as $h$ approaches zero.", "Hasil bagi terdefinisi untuk $h\\ne0$; sederhanakan dahulu, lalu ambil limit saat $h$ mendekati nol.")),
      essay("c21-09", bi("Explain why secant slopes can approximate the tangent slope at a point.", "Jelaskan mengapa kemiringan sekan dapat memperkirakan kemiringan garis singgung di suatu titik."), bi("A secant uses the chosen point and a nearby second point. As the second point approaches the chosen point, the secant slopes approach the tangent slope when that limit exists.", "Garis sekan memakai titik yang dipilih dan satu titik kedua di dekatnya. Saat titik kedua mendekat, kemiringan sekan mendekati kemiringan garis singgung jika limit tersebut ada."), [
        bi("Write the secant slope as a difference quotient.", "Tuliskan kemiringan sekan sebagai hasil bagi selisih."),
        bi("Move the second point closer, which makes the interval length approach zero without being zero.", "Dekatkan titik kedua sehingga panjang selangnya mendekati nol tetapi tidak sama dengan nol."),
        bi("Take the limit of the quotient to obtain the tangent slope.", "Ambil limit hasil bagi untuk memperoleh kemiringan garis singgung."),
      ]),
      essay("c21-10", bi("Distinguish average velocity from instantaneous velocity and state the units when position is in meters and time is in seconds.", "Bedakan kecepatan rata-rata dan sesaat, lalu nyatakan satuannya jika posisi dalam meter dan waktu dalam detik."), bi("Average velocity measures displacement over a nonzero time interval. Instantaneous velocity is the limiting rate at one time. Both are measured in meters per second.", "Kecepatan rata-rata mengukur perpindahan pada selang waktu tak nol. Kecepatan sesaat adalah laju limit pada satu waktu. Keduanya bersatuan meter per detik."), [
        bi("Compute average velocity using the change in position divided by elapsed time.", "Hitung kecepatan rata-rata dengan membagi perubahan posisi oleh waktu yang berlalu."),
        bi("For instantaneous velocity, shrink the interval toward the time of interest and take the limit.", "Untuk kecepatan sesaat, susutkan selang menuju waktu yang ditinjau lalu ambil limit."),
        bi("Keep the units as meters per second because position is divided by time.", "Satuannya tetap meter per detik karena posisi dibagi waktu."),
      ]),
    ],
  },
  {
    slug: "limit-function",
    number: "2.2",
    title: bi("The Limit of a Function", "Limit Fungsi"),
    summary: bi(
      "Read limits from nearby behavior, distinguish one-sided limits, and decide when a two-sided limit exists.",
      "Baca limit dari perilaku di sekitar titik, bedakan limit satu sisi, dan tentukan kapan limit dua sisi ada.",
    ),
    vocabulary: [
      bi("Limit", "Limit"),
      bi("Left-hand limit", "Limit kiri"),
      bi("Right-hand limit", "Limit kanan"),
      bi("Oscillation", "Osilasi"),
    ],
    concepts: [
      bi(
        "The statement $\\lim_{x\\to a}f(x)=L$ describes the values of $f(x)$ for inputs close to $a$ but not necessarily equal to $a$. The value $f(a)$ can be missing or different from $L$.",
        "Pernyataan $\\lim_{x\\to a}f(x)=L$ menjelaskan nilai $f(x)$ untuk input yang dekat dengan $a$, tetapi tidak harus sama dengan $a$. Nilai $f(a)$ boleh tidak terdefinisi atau berbeda dari $L$.",
      ),
      bi(
        "A left-hand limit studies inputs below $a$; a right-hand limit studies inputs above $a$. A two-sided finite limit exists exactly when both one-sided limits exist and have the same value.",
        "Limit kiri mengamati input di bawah $a$; limit kanan mengamati input di atas $a$. Limit dua sisi yang berhingga ada tepat ketika kedua limit satu sisi ada dan nilainya sama.",
      ),
      bi(
        "A limit can fail to exist when the sides approach different values, when the function grows without bound, or when it keeps oscillating instead of approaching one value.",
        "Limit dapat tidak ada jika kedua sisi mendekati nilai berbeda, fungsi membesar tanpa batas, atau nilainya terus berosilasi dan tidak mendekati satu nilai.",
      ),
      bi(
        "Tables and graphs help estimate a limit, but the limit concerns a trend near the point. Checking only the function value at the point cannot settle the question.",
        "Tabel dan grafik membantu memperkirakan limit, tetapi limit membahas kecenderungan di sekitar titik. Memeriksa nilai fungsi tepat di titik itu saja tidak cukup untuk menyimpulkannya.",
      ),
    ],
    mustKnow: [
      bi("A limit describes nearby function values, not automatically the value at the point.", "Limit menjelaskan nilai fungsi di sekitar titik, bukan otomatis nilai fungsi tepat di titik."),
      bi("A two-sided limit exists only when the left- and right-hand limits agree.", "Limit dua sisi ada hanya jika limit kiri dan kanan sama."),
      bi("The function may be undefined at $a$ while its limit as $x\\to a$ still exists.", "Fungsi boleh tidak terdefinisi di $a$ sementara limitnya saat $x\\to a$ tetap ada."),
      bi("Unbounded growth or persistent oscillation prevents a finite limit.", "Pertumbuhan tak terbatas atau osilasi terus-menerus menghalangi adanya limit berhingga."),
    ],
    formulas: [
      bi("$\\lim_{x\\to a}f(x)=L$: values approach $L$ as $x$ approaches $a$, with $x\\ne a$.", "$\\lim_{x\\to a}f(x)=L$: nilai mendekati $L$ saat $x$ mendekati $a$, dengan $x\\ne a$."),
      bi("Left limit: $\\lim_{x\\to a^-}f(x)$; right limit: $\\lim_{x\\to a^+}f(x)$.", "Limit kiri: $\\lim_{x\\to a^-}f(x)$; limit kanan: $\\lim_{x\\to a^+}f(x)$."),
      bi("$\\lim_{x\\to a}f(x)=L$ iff both one-sided limits equal $L$.", "$\\lim_{x\\to a}f(x)=L$ jika dan hanya jika kedua limit satu sisi sama dengan $L$."),
      bi("$\\lim_{x\\to a}f(x)$ need not equal $f(a)$; $f(a)$ may not exist.", "$\\lim_{x\\to a}f(x)$ tidak harus sama dengan $f(a)$; $f(a)$ boleh tidak ada."),
    ],
    examples: [
      example(
        bi("Find a limit despite a missing function value", "Menentukan limit meskipun nilai fungsi tidak ada"),
        bi("Find $\\lim_{x\\to2}\\dfrac{x^2-4}{x-2}$ for $x\\ne2$.", "Tentukan $\\lim_{x\\to2}\\dfrac{x^2-4}{x-2}$ untuk $x\\ne2$."),
        [
          bi("Factor the numerator: $x^2-4=(x-2)(x+2)$.", "Faktorkan pembilang: $x^2-4=(x-2)(x+2)$."),
          bi("For nearby $x\\ne2$, cancel the common factor to get $x+2$.", "Untuk $x\\ne2$ di sekitar titik itu, coret faktor yang sama sehingga tersisa $x+2$."),
          bi("As $x$ approaches 2, $x+2$ approaches 4.", "Saat $x$ mendekati 2, $x+2$ mendekati 4."),
        ],
        bi("The limit is $4$, although the original expression is undefined at $x=2$.", "Limitnya $4$, meskipun ekspresi awal tidak terdefinisi di $x=2$."),
      ),
      example(
        bi("Compare a limit with the function value", "Membandingkan limit dengan nilai fungsi"),
        bi("Let $g(x)=\\dfrac{x^2-1}{x-1}$ for $x\\ne1$, and let $g(1)=7$. Find the limit and compare it with $g(1)$.", "Misalkan $g(x)=\\dfrac{x^2-1}{x-1}$ untuk $x\\ne1$, dan $g(1)=7$. Tentukan limitnya dan bandingkan dengan $g(1)$."),
        [
          bi("For $x\\ne1$, factor and simplify: $(x^2-1)/(x-1)=x+1$.", "Untuk $x\\ne1$, faktorkan dan sederhanakan: $(x^2-1)/(x-1)=x+1$."),
          bi("Therefore $\\lim_{x\\to1}g(x)=2$.", "Maka $\\lim_{x\\to1}g(x)=2$."),
          bi("The assigned point value is $g(1)=7$, so it differs from the limit.", "Nilai fungsi di titik itu ditetapkan $g(1)=7$, sehingga berbeda dari limitnya."),
        ],
        bi("The limit is $2$ and $g(1)=7$.", "Limitnya $2$ dan $g(1)=7$."),
      ),
    ],
    questions: [
      mcq("c22-01", bi("What does $\\lim_{x\\to a}f(x)=L$ describe?", "Apa yang dijelaskan oleh $\\lim_{x\\to a}f(x)=L$?"), [
        ["a", bi("Only the value $f(a)$", "Hanya nilai $f(a)$")],
        ["b", bi("The nearby values of $f(x)$ as $x$ approaches $a$", "Nilai-nilai $f(x)$ di sekitar saat $x$ mendekati $a$")],
        ["c", bi("The domain of $f$", "Domain $f$")],
        ["d", bi("The largest value of $f$", "Nilai terbesar $f$")],
      ], "b", bi("A limit describes behavior near the input, whether or not the function is defined at that input.", "Limit menjelaskan perilaku di sekitar input, terlepas dari apakah fungsi terdefinisi tepat di input itu.")),
      mcq("c22-02", bi("When does a finite two-sided limit exist at $x=a$?", "Kapan limit dua sisi berhingga ada di $x=a$?"), [
        ["a", bi("When the function is increasing", "Saat fungsi naik")],
        ["b", bi("When $f(a)=0$", "Saat $f(a)=0$")],
        ["c", bi("When the left- and right-hand limits agree", "Saat limit kiri dan kanan sama")],
        ["d", bi("Whenever one one-sided limit exists", "Setiap kali salah satu limit satu sisi ada")],
      ], "c", bi("Both one-sided limits must exist and approach the same finite value.", "Kedua limit satu sisi harus ada dan mendekati nilai berhingga yang sama.")),
      mcq("c22-03", bi("Evaluate $\\lim_{x\\to3}x^2$.", "Hitung $\\lim_{x\\to3}x^2$."), [
        ["a", bi("$3$", "$3$")],
        ["b", bi("$6$", "$6$")],
        ["c", bi("$9$", "$9$")],
        ["d", bi("$0$", "$0$")],
      ], "c", bi("A polynomial is continuous, so substitute $x=3$: $3^2=9$.", "Polinom kontinu, jadi substitusikan $x=3$: $3^2=9$.")),
      mcq("c22-04", bi("What happens to $\\sin(1/x)$ as $x\\to0$?", "Apa yang terjadi pada $\\sin(1/x)$ saat $x\\to0$?"), [
        ["a", bi("It approaches 0", "Mendekati 0")],
        ["b", bi("It approaches 1", "Mendekati 1")],
        ["c", bi("It approaches $-1$", "Mendekati $-1$")],
        ["d", bi("It oscillates, so the limit does not exist", "Berosilasi, sehingga limitnya tidak ada")],
      ], "d", bi("As $x$ approaches zero, $1/x$ passes through unboundedly many angles, so the sine keeps oscillating.", "Saat $x$ mendekati nol, $1/x$ melewati sudut yang tak terbatas, sehingga sinus terus berosilasi.")),
      short("c22-05", bi("Evaluate $\\lim_{x\\to2}\\dfrac{x^2-4}{x-2}$.", "Hitung $\\lim_{x\\to2}\\dfrac{x^2-4}{x-2}$."), "4",
        bi("Factor and cancel for $x\\ne2$: $(x^2-4)/(x-2)=x+2$, whose limit is 4.", "Faktorkan dan coret untuk $x\\ne2$: $(x^2-4)/(x-2)=x+2$, yang limitnya 4.")),
      short("c22-06", bi("Evaluate $\\lim_{x\\to-1}(5x+1)$.", "Hitung $\\lim_{x\\to-1}(5x+1)$."), "-4",
        bi("Substitute into the linear expression: $5(-1)+1=-4$.", "Substitusikan ke ekspresi linear: $5(-1)+1=-4$.")),
      tf("c22-07", bi("A limit can exist even if the function is undefined at the point.", "Limit dapat ada meskipun fungsi tidak terdefinisi tepat di titik itu."), true,
        bi("A limit depends on nearby values, not on whether the function has a value at the point.", "Limit bergantung pada nilai-nilai di sekitar titik, bukan pada ada tidaknya nilai fungsi tepat di titik itu.")),
      tf("c22-08", bi("A two-sided limit exists when the left- and right-hand limits approach different values.", "Limit dua sisi ada ketika limit kiri dan kanan mendekati nilai yang berbeda."), false,
        bi("Different one-sided limits mean the function has no single two-sided limit.", "Limit satu sisi yang berbeda berarti fungsi tidak memiliki satu limit dua sisi.")),
      essay("c22-09", bi("Explain how a function can have a limit at $a$ that differs from its value at $a$.", "Jelaskan bagaimana limit fungsi di $a$ dapat berbeda dari nilainya di $a$."), bi("The limit is determined by nearby inputs. The function can be assigned a different value at $a$, or left undefined there, without changing those nearby values.", "Limit ditentukan oleh input-input di sekitar titik. Nilai fungsi di $a$ dapat ditetapkan berbeda atau dibiarkan tidak terdefinisi tanpa mengubah nilai-nilai di sekitarnya."), [
        bi("Factor or simplify the expression for inputs near $a$, while retaining any restriction at $a$.", "Faktorkan atau sederhanakan ekspresi untuk input dekat $a$, sambil mempertahankan batasan di $a$."),
        bi("Find the value approached by the simplified expression.", "Tentukan nilai yang didekati ekspresi yang sudah disederhanakan."),
        bi("Compare that limit with the separately assigned value $f(a)$.", "Bandingkan limit tersebut dengan nilai $f(a)$ yang ditetapkan secara terpisah."),
      ]),
      essay("c22-10", bi("A graph approaches 2 from the left of $x=1$ and 5 from the right. Does the two-sided limit exist? Explain.", "Grafik mendekati 2 dari kiri $x=1$ dan 5 dari kanan. Apakah limit dua sisinya ada? Jelaskan."), bi("No. The left-hand and right-hand limits are unequal, so there is no single value approached from both sides.", "Tidak. Limit kiri dan kanan tidak sama, sehingga tidak ada satu nilai yang didekati dari kedua sisi."), [
        bi("Record the left-hand limit as 2.", "Catat limit kiri sebesar 2."),
        bi("Record the right-hand limit as 5.", "Catat limit kanan sebesar 5."),
        bi("Compare them; because $2\\ne5$, the two-sided limit does not exist.", "Bandingkan keduanya; karena $2\\ne5$, limit dua sisi tidak ada."),
      ]),
    ],
  },
  {
    slug: "limit-laws",
    number: "2.3",
    title: bi("Calculating Limits Using the Limit Laws", "Menghitung Limit dengan Hukum-Hukum Limit"),
    summary: bi(
      "Evaluate limits with algebraic limit laws, then use factoring, conjugates, or the squeeze theorem when substitution is inconclusive.",
      "Hitung limit dengan hukum-hukum aljabar, lalu gunakan faktorisasi, sekawan, atau teorema apit jika substitusi langsung belum memberi jawaban.",
    ),
    vocabulary: [
      bi("Limit law", "Hukum limit"),
      bi("Indeterminate form", "Bentuk tak tentu"),
      bi("Conjugate", "Sekawan"),
      bi("Squeeze theorem", "Teorema apit"),
    ],
    concepts: [
      bi(
        "When the component limits exist, limits distribute across sums, differences, products, constant multiples, and powers. A quotient law also requires the denominator limit to be nonzero.",
        "Jika limit tiap komponen ada, limit dapat diterapkan pada penjumlahan, pengurangan, perkalian, kelipatan konstanta, dan pangkat. Hukum hasil bagi juga mensyaratkan limit penyebut tidak nol.",
      ),
      bi(
        "Direct substitution is efficient for continuous expressions. If it produces $0/0$, that form is indeterminate: it says the current method is inconclusive, not that the limit is zero or nonexistent.",
        "Substitusi langsung efisien untuk ekspresi kontinu. Jika hasilnya $0/0$, bentuk itu tak tentu: artinya cara tersebut belum memberi kesimpulan, bukan berarti limitnya nol atau tidak ada.",
      ),
      bi(
        "Factoring can expose a common factor that cancels for nearby inputs. For square-root differences, multiplying by the conjugate often removes the radical difference and reveals the limit.",
        "Faktorisasi dapat menampakkan faktor sama yang bisa dicoret untuk input di sekitar titik. Untuk selisih akar, mengalikan dengan bentuk sekawan sering menghilangkan selisih akar dan memperlihatkan limit.",
      ),
      bi(
        "The squeeze theorem handles a function trapped between two functions with the same limit. The standard trigonometric limit $\\lim_{u\\to0}\\sin u/u=1$ assumes angles are measured in radians.",
        "Teorema apit digunakan saat fungsi terjepit di antara dua fungsi yang memiliki limit sama. Limit trigonometri standar $\\lim_{u\\to0}\\sin u/u=1$ berlaku untuk sudut dalam radian.",
      ),
    ],
    mustKnow: [
      bi("Use direct substitution when the expression is continuous at the input.", "Gunakan substitusi langsung jika ekspresi kontinu pada input tersebut."),
      bi("$0/0$ is indeterminate; simplify or use another theorem before deciding the limit.", "$0/0$ adalah bentuk tak tentu; sederhanakan atau gunakan teorema lain sebelum menyimpulkan limit."),
      bi("For a quotient, the denominator's limit must be nonzero to apply the quotient law.", "Untuk hasil bagi, limit penyebut harus tidak nol agar hukum hasil bagi dapat digunakan."),
      bi("Use $\\lim_{u\\to0}\\sin u/u=1$ with angles measured in radians.", "Gunakan $\\lim_{u\\to0}\\sin u/u=1$ dengan sudut yang diukur dalam radian."),
    ],
    formulas: [
      bi("$\\lim(f\\pm g)=\\lim f\\pm\\lim g$ and $\\lim(fg)=(\\lim f)(\\lim g)$.", "$\\lim(f\\pm g)=\\lim f\\pm\\lim g$ dan $\\lim(fg)=(\\lim f)(\\lim g)$."),
      bi("$\\lim\\dfrac{f}{g}=\\dfrac{\\lim f}{\\lim g}$ when $\\lim g\\ne0$.", "$\\lim\\dfrac{f}{g}=\\dfrac{\\lim f}{\\lim g}$ jika $\\lim g\\ne0$."),
      bi("$\\lim_{u\\to0}\\dfrac{\\sin u}{u}=1$ (radians).", "$\\lim_{u\\to0}\\dfrac{\\sin u}{u}=1$ (radian)."),
      bi("If $f\\le g\\le h$ nearby and $\\lim f=\\lim h=L$, then $\\lim g=L$.", "Jika $f\\le g\\le h$ di sekitar titik dan $\\lim f=\\lim h=L$, maka $\\lim g=L$."),
    ],
    examples: [
      example(
        bi("Factor before evaluating", "Memfaktorkan sebelum menghitung limit"),
        bi("Evaluate $\\lim_{x\\to2}\\dfrac{x^2+x-6}{x-2}$.", "Hitung $\\lim_{x\\to2}\\dfrac{x^2+x-6}{x-2}$."),
        [
          bi("Direct substitution gives $0/0$, so it is inconclusive.", "Substitusi langsung memberi $0/0$, sehingga belum menghasilkan kesimpulan."),
          bi("Factor the numerator: $x^2+x-6=(x+3)(x-2)$.", "Faktorkan pembilang: $x^2+x-6=(x+3)(x-2)$."),
          bi("For $x\\ne2$, cancel $x-2$; then $\\lim_{x\\to2}(x+3)=5$.", "Untuk $x\\ne2$, coret $x-2$; lalu $\\lim_{x\\to2}(x+3)=5$."),
        ],
        bi("The limit is $5$.", "Limitnya adalah $5$."),
      ),
      example(
        bi("Rationalize a radical difference", "Merasionalkan selisih bentuk akar"),
        bi("Evaluate $\\lim_{x\\to4}\\dfrac{\\sqrt{x+5}-3}{x-4}$.", "Hitung $\\lim_{x\\to4}\\dfrac{\\sqrt{x+5}-3}{x-4}$."),
        [
          bi("Substitution gives $0/0$. Multiply by the conjugate $\\sqrt{x+5}+3$.", "Substitusi memberi $0/0$. Kalikan dengan sekawan $\\sqrt{x+5}+3$."),
          bi("The numerator becomes $(x+5)-9=x-4$, which cancels the denominator for $x\\ne4$.", "Pembilang menjadi $(x+5)-9=x-4$, yang dapat dicoret dengan penyebut untuk $x\\ne4$."),
          bi("The remaining expression is $1/(\\sqrt{x+5}+3)$, which approaches $1/6$.", "Ekspresi yang tersisa adalah $1/(\\sqrt{x+5}+3)$, yang mendekati $1/6$."),
        ],
        bi("The limit is $\\dfrac16$.", "Limitnya adalah $\\dfrac16$."),
      ),
    ],
    questions: [
      mcq("c23-01", bi("If $\\lim f(x)=2$ and $\\lim g(x)=3$, what is $\\lim(f(x)+g(x))$?", "Jika $\\lim f(x)=2$ dan $\\lim g(x)=3$, berapa $\\lim(f(x)+g(x))$?"), [
        ["a", bi("$1$", "$1$")],
        ["b", bi("$5$", "$5$")],
        ["c", bi("$6$", "$6$")],
        ["d", bi("$2/3$", "$2/3$")],
      ], "b", bi("The sum law gives $2+3=5$.", "Hukum penjumlahan memberi $2+3=5$.")),
      mcq("c23-02", bi("When may the quotient limit law be used?", "Kapan hukum limit hasil bagi dapat digunakan?"), [
        ["a", bi("Whenever the numerator limit is zero", "Setiap kali limit pembilang nol")],
        ["b", bi("When the denominator limit is nonzero", "Saat limit penyebut tidak nol")],
        ["c", bi("Only when numerator and denominator have equal degree", "Hanya saat derajat pembilang dan penyebut sama")],
        ["d", bi("Only for polynomials", "Hanya untuk polinom")],
      ], "b", bi("The quotient law requires a nonzero denominator limit.", "Hukum hasil bagi mensyaratkan limit penyebut tidak nol.")),
      mcq("c23-03", bi("In radians, what is $\\lim_{x\\to0}\\dfrac{\\sin(3x)}{x}$?", "Dalam radian, berapa $\\lim_{x\\to0}\\dfrac{\\sin(3x)}{x}$?"), [
        ["a", bi("$0$", "$0$")],
        ["b", bi("$1$", "$1$")],
        ["c", bi("$3$", "$3$")],
        ["d", bi("The limit does not exist", "Limit tidak ada")],
      ], "c", bi("Rewrite as $3\\,\\sin(3x)/(3x)$; the standard limit is 1, leaving 3.", "Tulis sebagai $3\\,\\sin(3x)/(3x)$; limit standar bernilai 1, sehingga tersisa 3.")),
      mcq("c23-04", bi("If $-|x|\\le f(x)\\le |x|$ near 0, what does the squeeze theorem give for $\\lim_{x\\to0}f(x)$?", "Jika $-|x|\\le f(x)\\le |x|$ di sekitar 0, apa hasil teorema apit untuk $\\lim_{x\\to0}f(x)$?"), [
        ["a", bi("$-1$", "$-1$")],
        ["b", bi("$0$", "$0$")],
        ["c", bi("$1$", "$1$")],
        ["d", bi("It cannot be determined", "Tidak dapat ditentukan")],
      ], "b", bi("Both bounds approach 0, so the function between them must also approach 0.", "Kedua batas mendekati 0, sehingga fungsi di antaranya juga harus mendekati 0.")),
      short("c23-05", bi("Evaluate $\\lim_{x\\to2}\\dfrac{x^2+x-6}{x-2}$.", "Hitung $\\lim_{x\\to2}\\dfrac{x^2+x-6}{x-2}$."), "5",
        bi("Factor the numerator as $(x+3)(x-2)$, cancel for nearby $x$, and evaluate $x+3$ at 2.", "Faktorkan pembilang menjadi $(x+3)(x-2)$, coret untuk $x$ di sekitar titik, lalu hitung $x+3$ di 2.")),
      short("c23-06", bi("Evaluate $\\lim_{x\\to0}\\dfrac{\\sin(4x)}{x}$ in radians.", "Hitung $\\lim_{x\\to0}\\dfrac{\\sin(4x)}{x}$ dalam radian."), "4",
        bi("Rewrite as $4\\,\\sin(4x)/(4x)$ and use the standard sine limit.", "Tulis sebagai $4\\,\\sin(4x)/(4x)$ lalu gunakan limit sinus standar.")),
      tf("c23-07", bi("A direct-substitution result of $0/0$ proves that the limit does not exist.", "Hasil substitusi langsung $0/0$ membuktikan bahwa limit tidak ada."), false,
        bi("$0/0$ is indeterminate. Factoring or rationalizing may reveal a finite limit.", "$0/0$ adalah bentuk tak tentu. Faktorisasi atau rasionalisasi dapat menunjukkan limit berhingga.")),
      tf("c23-08", bi("If both finite limits exist, the limit of their product is the product of those limits.", "Jika kedua limit berhingga ada, limit hasil kalinya sama dengan hasil kali kedua limit tersebut."), true,
        bi("This is the product law for limits.", "Pernyataan ini adalah hukum perkalian limit.")),
      essay("c23-09", bi("Explain why cancelling a common factor can help evaluate a $0/0$ limit and state the restriction that remains.", "Jelaskan mengapa mencoret faktor yang sama dapat membantu menghitung limit berbentuk $0/0$ dan nyatakan batasan yang tetap berlaku."), bi("A common factor may be cancelled for nearby inputs where it is nonzero, leaving a simpler expression with the same nearby values. The original excluded input remains excluded even if the simplified expression is defined there.", "Faktor yang sama dapat dicoret untuk input di sekitar titik saat faktor itu tidak nol, sehingga tersisa ekspresi yang lebih sederhana dengan nilai-nilai sekitar yang sama. Input yang dikecualikan pada ekspresi awal tetap dikecualikan meskipun ekspresi sederhana terdefinisi di sana."), [
        bi("Factor the numerator and denominator.", "Faktorkan pembilang dan penyebut."),
        bi("Cancel only where the common factor is nonzero.", "Coret hanya untuk input saat faktor yang sama tidak nol."),
        bi("Evaluate the simplified limit but retain the original domain restriction.", "Hitung limit ekspresi sederhana tetapi pertahankan batasan domain awal."),
      ]),
      essay("c23-10", bi("Describe how the squeeze theorem can determine a limit without evaluating the middle function directly.", "Jelaskan bagaimana teorema apit dapat menentukan limit tanpa menghitung fungsi di tengah secara langsung."), bi("If a function is bounded above and below by functions with the same limit, its values are forced toward that common limit as well.", "Jika suatu fungsi dibatasi dari atas dan bawah oleh fungsi-fungsi yang memiliki limit sama, nilainya juga harus mendekati limit bersama tersebut."), [
        bi("Find lower and upper bounds for the function near the input.", "Cari batas bawah dan batas atas fungsi di sekitar input."),
        bi("Evaluate the limits of both bounds.", "Hitung limit kedua batas tersebut."),
        bi("If both bounds approach the same value, conclude that the middle function has that limit.", "Jika kedua batas mendekati nilai yang sama, simpulkan bahwa fungsi di tengah memiliki limit tersebut."),
      ]),
    ],
  },
  {
    slug: "continuity",
    number: "2.5",
    title: bi("Continuity", "Kekontinuan"),
    summary: bi(
      "Test continuity at a point, identify common breaks, and apply the Intermediate Value Theorem on an interval.",
      "Uji kekontinuan di suatu titik, kenali jenis putus yang umum, dan gunakan Teorema Nilai Antara pada interval.",
    ),
    vocabulary: [
      bi("Continuous at a point", "Kontinu di suatu titik"),
      bi("Removable discontinuity", "Diskontinuitas yang dapat dihapus"),
      bi("Intermediate Value Theorem", "Teorema Nilai Antara"),
      bi("Interval", "Interval"),
    ],
    concepts: [
      bi(
        "A function is continuous at $a$ when $f(a)$ is defined, the finite limit $\\lim_{x\\to a}f(x)$ exists, and that limit equals $f(a)$. These three checks distinguish a genuine continuous point from a hole or jump.",
        "Fungsi kontinu di $a$ jika $f(a)$ terdefinisi, limit berhingga $\\lim_{x\\to a}f(x)$ ada, dan limit itu sama dengan $f(a)$. Tiga pemeriksaan ini membedakan titik kontinu dari lubang atau loncatan.",
      ),
      bi(
        "A removable break occurs when the nearby limit exists but the function value is missing or assigned incorrectly. A jump has different one-sided limits; a vertical blow-up is an infinite discontinuity.",
        "Putus yang dapat dihapus terjadi saat limit sekitar ada tetapi nilai fungsi hilang atau ditetapkan keliru. Loncatan memiliki limit satu sisi berbeda; ledakan vertikal adalah diskontinuitas tak berhingga.",
      ),
      bi(
        "Polynomials are continuous everywhere. Rational functions are continuous wherever their denominators are nonzero, and standard root and trigonometric expressions are continuous on their domains.",
        "Polinom kontinu di semua bilangan real. Fungsi rasional kontinu saat penyebutnya tidak nol, sedangkan bentuk akar dan trigonometri standar kontinu pada domainnya.",
      ),
      bi(
        "The Intermediate Value Theorem says a continuous function on $[a,b]$ takes every value between $f(a)$ and $f(b)$. Opposite endpoint signs therefore guarantee at least one zero inside, but not necessarily exactly one.",
        "Teorema Nilai Antara menyatakan fungsi kontinu pada $[a,b]$ mengambil setiap nilai antara $f(a)$ dan $f(b)$. Karena itu, tanda ujung yang berlawanan menjamin setidaknya satu nol di dalam interval, tetapi belum tentu tepat satu.",
      ),
    ],
    mustKnow: [
      bi("Continuity at $a$ requires: $f(a)$ exists, the limit exists, and the two values agree.", "Kekontinuan di $a$ mensyaratkan: $f(a)$ ada, limitnya ada, dan kedua nilai sama."),
      bi("A removable discontinuity can be repaired by assigning the function the limiting value at the hole.", "Diskontinuitas yang dapat dihapus dapat diperbaiki dengan menetapkan nilai limit pada lubang."),
      bi("A rational function is continuous wherever its denominator is nonzero.", "Fungsi rasional kontinu di setiap titik saat penyebutnya tidak nol."),
      bi("The Intermediate Value Theorem guarantees at least one intermediate value, not uniqueness.", "Teorema Nilai Antara menjamin setidaknya satu nilai antara, bukan keunikan."),
    ],
    formulas: [
      bi("$f$ is continuous at $a$ when $f(a)$ exists and $\\lim_{x\\to a}f(x)=f(a)$.", "$f$ kontinu di $a$ jika $f(a)$ ada dan $\\lim_{x\\to a}f(x)=f(a)$."),
      bi("For a continuous $f$ on $[a,b]$, every $N$ between $f(a)$ and $f(b)$ equals $f(c)$ for some $c\\in[a,b]$.", "Untuk $f$ kontinu pada $[a,b]$, setiap $N$ di antara $f(a)$ dan $f(b)$ sama dengan $f(c)$ untuk suatu $c\\in[a,b]$."),
      bi("If $f(a)f(b)<0$ and $f$ is continuous on $[a,b]$, then $f(c)=0$ for some $c\\in(a,b)$.", "Jika $f(a)f(b)<0$ dan $f$ kontinu pada $[a,b]$, maka $f(c)=0$ untuk suatu $c\\in(a,b)$."),
      bi("A polynomial is continuous on $\\mathbb R$; a rational function is continuous where its denominator is nonzero.", "Polinom kontinu pada $\\mathbb R$; fungsi rasional kontinu saat penyebutnya tidak nol."),
    ],
    examples: [
      example(
        bi("Choose a value that removes a hole", "Memilih nilai untuk menghapus lubang"),
        bi("For $x\\ne2$, let $f(x)=\\dfrac{x^2-4}{x-2}$. What value of $f(2)$ makes $f$ continuous at 2?", "Untuk $x\\ne2$, misalkan $f(x)=\\dfrac{x^2-4}{x-2}$. Berapa nilai $f(2)$ agar $f$ kontinu di 2?"),
        [
          bi("For $x\\ne2$, simplify $f(x)=(x-2)(x+2)/(x-2)=x+2$.", "Untuk $x\\ne2$, sederhanakan $f(x)=(x-2)(x+2)/(x-2)=x+2$."),
          bi("The nearby limit is $\\lim_{x\\to2}(x+2)=4$.", "Limit di sekitarnya adalah $\\lim_{x\\to2}(x+2)=4$."),
          bi("Continuity requires the point value to equal this limit.", "Kekontinuan mensyaratkan nilai di titik itu sama dengan limit tersebut."),
        ],
        bi("Set $f(2)=4$.", "Tetapkan $f(2)=4$."),
      ),
      example(
        bi("Use the Intermediate Value Theorem", "Menggunakan Teorema Nilai Antara"),
        bi("Show that $p(x)=x^3+x-1$ has a zero between 0 and 1.", "Tunjukkan bahwa $p(x)=x^3+x-1$ memiliki nol di antara 0 dan 1."),
        [
          bi("$p$ is a polynomial, so it is continuous on $[0,1]$.", "$p$ adalah polinom, sehingga kontinu pada $[0,1]$."),
          bi("Evaluate the endpoints: $p(0)=-1$ and $p(1)=1$.", "Hitung nilai ujung: $p(0)=-1$ dan $p(1)=1$."),
          bi("Since 0 lies between -1 and 1, the theorem gives some $c\\in(0,1)$ with $p(c)=0$.", "Karena 0 berada di antara -1 dan 1, teorema menjamin suatu $c\\in(0,1)$ dengan $p(c)=0$."),
        ],
        bi("There is at least one zero in $(0,1)$.", "Ada setidaknya satu nol di $(0,1)$."),
      ),
    ],
    questions: [
      mcq("c25-01", bi("Which conditions define continuity at $x=a$?", "Syarat mana yang mendefinisikan kekontinuan di $x=a$?"), [
        ["a", bi("$f(a)$ exists and equals the limit, and the limit exists", "$f(a)$ ada dan sama dengan limit, serta limitnya ada")],
        ["b", bi("$f(a)=0$", "$f(a)=0$")],
        ["c", bi("The graph is increasing near $a$", "Grafik naik di sekitar $a$")],
        ["d", bi("The left-hand limit exists", "Limit kirinya ada")],
      ], "a", bi("Continuity requires a defined point value, an existing limit, and equality between them.", "Kekontinuan mensyaratkan nilai di titik terdefinisi, limit ada, dan keduanya sama.")),
      mcq("c25-02", bi("Where is $r(x)=1/(x-3)$ continuous?", "Di mana $r(x)=1/(x-3)$ kontinu?"), [
        ["a", bi("At every real number", "Di semua bilangan real")],
        ["b", bi("At every real number except $x=3$", "Di semua bilangan real kecuali $x=3$")],
        ["c", bi("Only at $x=3$", "Hanya di $x=3$")],
        ["d", bi("Nowhere", "Tidak di mana pun")],
      ], "b", bi("A rational function is continuous where its denominator is nonzero; here the denominator vanishes at 3.", "Fungsi rasional kontinu saat penyebutnya tidak nol; di sini penyebut nol saat $x=3$.")),
      mcq("c25-03", bi("A continuous function has endpoint values $-2$ and $4$. What does the Intermediate Value Theorem guarantee?", "Fungsi kontinu memiliki nilai ujung $-2$ dan $4$. Apa yang dijamin Teorema Nilai Antara?"), [
        ["a", bi("It takes every value from $-2$ to $4$ on the interval.", "Fungsi mengambil setiap nilai dari $-2$ sampai $4$ pada interval tersebut.")],
        ["b", bi("It is one-to-one on the interval.", "Fungsi satu-ke-satu pada interval tersebut.")],
        ["c", bi("It has exactly one zero.", "Fungsi memiliki tepat satu nol.")],
        ["d", bi("Its derivative is zero everywhere.", "Turunannya nol di mana-mana.")],
      ], "a", bi("Every intermediate value is attained; the theorem does not promise uniqueness.", "Setiap nilai antara dicapai; teorema ini tidak menjamin keunikan.")),
      mcq("c25-04", bi("A function has a finite limit at $a$ but is assigned the wrong value there. What kind of break can be repaired by changing that value?", "Fungsi memiliki limit berhingga di $a$, tetapi nilai di titik itu ditetapkan keliru. Putus jenis apa yang dapat diperbaiki dengan mengubah nilai tersebut?"), [
        ["a", bi("A removable discontinuity", "Diskontinuitas yang dapat dihapus")],
        ["b", bi("A jump with unequal one-sided limits", "Loncatan dengan limit satu sisi berbeda")],
        ["c", bi("Oscillation without a limit", "Osilasi tanpa limit")],
        ["d", bi("A vertical asymptote", "Asimtot vertikal")],
      ], "a", bi("When the nearby limit exists, setting the point value to that limit removes the hole.", "Jika limit di sekitarnya ada, menetapkan nilai titik sama dengan limit menghapus lubang.")),
      short("c25-05", bi("What value of $f(2)$ makes $f(x)=(x^2-4)/(x-2)$ for $x\\ne2$ continuous at 2?", "Berapa nilai $f(2)$ agar $f(x)=(x^2-4)/(x-2)$ untuk $x\\ne2$ kontinu di 2?"), "4",
        bi("For nearby $x$, the quotient simplifies to $x+2$, whose limit at 2 is 4.", "Untuk $x$ di sekitar titik itu, hasil bagi menyederhana menjadi $x+2$, yang limitnya di 2 adalah 4.")),
      short("c25-06", bi("If $g(x)=2x+1$, what value must $g(3)$ have for continuity?", "Jika $g(x)=2x+1$, nilai berapa yang harus dimiliki $g(3)$ agar kontinu?"), "7",
        bi("The linear function is continuous, and $2(3)+1=7$.", "Fungsi linear kontinu, dan $2(3)+1=7$.")),
      tf("c25-07", bi("Every polynomial is continuous for every real input.", "Setiap polinom kontinu untuk semua input real."), true,
        bi("Sums and products of powers of real inputs are defined and continuous on $\\mathbb R$.", "Penjumlahan dan perkalian pangkat input real terdefinisi dan kontinu pada $\\mathbb R$.")),
      tf("c25-08", bi("The Intermediate Value Theorem proves that a zero guaranteed by opposite endpoint signs is unique.", "Teorema Nilai Antara membuktikan bahwa nol yang dijamin oleh tanda ujung berlawanan bersifat tunggal."), false,
        bi("It guarantees at least one zero. Additional information is needed to prove uniqueness.", "Teorema menjamin setidaknya satu nol. Informasi tambahan diperlukan untuk membuktikan keunikan.")),
      essay("c25-09", bi("State and explain the three checks for continuity at $a$.", "Nyatakan dan jelaskan tiga pemeriksaan kekontinuan di $a$."), bi("The value $f(a)$ must be defined, the finite limit as $x$ approaches $a$ must exist, and that limit must equal $f(a)$.", "Nilai $f(a)$ harus terdefinisi, limit berhingga saat $x$ mendekati $a$ harus ada, dan limit tersebut harus sama dengan $f(a)$."), [
        bi("Check that the function has a value at $a$.", "Periksa bahwa fungsi memiliki nilai di $a$."),
        bi("Check that the two-sided limit exists.", "Periksa bahwa limit dua sisi ada."),
        bi("Compare the limit with the point value; continuity holds only if they agree.", "Bandingkan limit dengan nilai di titik; fungsi kontinu hanya jika keduanya sama."),
      ]),
      essay("c25-10", bi("What information is needed to use the Intermediate Value Theorem to guarantee a root inside an interval?", "Informasi apa yang diperlukan untuk menggunakan Teorema Nilai Antara dalam menjamin adanya akar di dalam interval?"), bi("The function must be continuous on a closed interval and its endpoint values must have opposite signs. Then 0 lies between those values, so the function equals 0 at some interior input.", "Fungsi harus kontinu pada interval tertutup dan nilai di kedua ujung harus berlainan tanda. Karena 0 berada di antara kedua nilai itu, fungsi bernilai 0 pada suatu input di dalam interval."), [
        bi("Identify a closed interval $[a,b]$ and establish continuity throughout it.", "Tentukan interval tertutup $[a,b]$ dan pastikan fungsi kontinu di seluruh interval."),
        bi("Evaluate $f(a)$ and $f(b)$ and verify that their signs are opposite.", "Hitung $f(a)$ dan $f(b)$ lalu pastikan tandanya berlawanan."),
        bi("Apply the theorem to conclude that $f(c)=0$ for at least one $c\\in(a,b)$.", "Terapkan teorema untuk menyimpulkan $f(c)=0$ bagi setidaknya satu $c\\in(a,b)$."),
      ]),
    ],
  },
  {
    slug: "limits-at-infinity",
    number: "2.6",
    title: bi("Limits at Infinity and Horizontal Asymptotes", "Limit di Tak Hingga dan Asimtot Horizontal"),
    summary: bi(
      "Compare long-run function values, identify horizontal asymptotes, and use leading terms to evaluate rational limits.",
      "Bandingkan nilai fungsi untuk input yang sangat besar, kenali asimtot horizontal, dan gunakan suku utama untuk menghitung limit rasional.",
    ),
    vocabulary: [
      bi("Limit at infinity", "Limit di tak hingga"),
      bi("Horizontal asymptote", "Asimtot horizontal"),
      bi("Leading term", "Suku utama"),
      bi("Oscillating function", "Fungsi berosilasi"),
    ],
    concepts: [
      bi(
        "The notation $x\\to\\infty$ describes inputs that grow without bound; infinity is not a real input to substitute. A limit at infinity asks whether the outputs approach a finite value in that direction.",
        "Notasi $x\\to\\infty$ menjelaskan input yang membesar tanpa batas; tak hingga bukan input real untuk disubstitusikan. Limit di tak hingga menanyakan apakah output mendekati nilai berhingga pada arah tersebut.",
      ),
      bi(
        "If $\\lim_{x\\to\\infty}f(x)=L$, the graph has horizontal asymptote $y=L$ to the right. A separate limit as $x\\to-\\infty$ can give a different asymptote.",
        "Jika $\\lim_{x\\to\\infty}f(x)=L$, grafik memiliki asimtot horizontal $y=L$ di sisi kanan. Limit terpisah saat $x\\to-\\infty$ dapat memberi asimtot berbeda.",
      ),
      bi(
        "For a rational function, divide numerator and denominator by the highest power of $x$ in the denominator, or compare the leading terms. Lower numerator degree gives limit 0; equal degrees give the ratio of leading coefficients; a higher numerator degree has no finite horizontal limit by this rule.",
        "Untuk fungsi rasional, bagi pembilang dan penyebut dengan pangkat $x$ tertinggi pada penyebut, atau bandingkan suku utamanya. Derajat pembilang lebih rendah memberi limit 0; derajat sama memberi perbandingan koefisien utama; derajat pembilang lebih tinggi tidak memberi limit horizontal berhingga dengan aturan ini.",
      ),
      bi(
        "Not every function has a limit at infinity. For example, $\\sin x$ continues to oscillate, while a rational function may approach a constant even if it crosses its horizontal asymptote along the way.",
        "Tidak semua fungsi memiliki limit di tak hingga. Misalnya, $\\sin x$ terus berosilasi, sedangkan fungsi rasional dapat mendekati konstanta meskipun sempat memotong asimtot horizontalnya.",
      ),
    ],
    mustKnow: [
      bi("A horizontal asymptote describes limiting behavior, not a line the graph can never cross.", "Asimtot horizontal menjelaskan perilaku limit, bukan garis yang tidak pernah boleh dipotong grafik."),
      bi("For rational functions, compare numerator and denominator degrees using leading terms.", "Untuk fungsi rasional, bandingkan derajat pembilang dan penyebut melalui suku utamanya."),
      bi("Check $x\\to\\infty$ and $x\\to-\\infty$ separately.", "Periksa $x\\to\\infty$ dan $x\\to-\\infty$ secara terpisah."),
      bi("A function that keeps oscillating, such as $\\sin x$, has no finite limit at infinity.", "Fungsi yang terus berosilasi, seperti $\\sin x$, tidak memiliki limit berhingga di tak hingga."),
    ],
    formulas: [
      bi("$\\lim_{x\\to\\infty}\\dfrac{1}{x^n}=0$ for $n>0$.", "$\\lim_{x\\to\\infty}\\dfrac{1}{x^n}=0$ untuk $n>0$."),
      bi("If numerator degree $<$ denominator degree, a rational limit at either infinity is 0.", "Jika derajat pembilang $<$ derajat penyebut, limit rasional di kedua arah tak hingga adalah 0."),
      bi("If degrees are equal, the limit is the ratio of leading coefficients.", "Jika derajatnya sama, limitnya adalah perbandingan koefisien utama."),
      bi("$\\lim_{x\\to\\pm\\infty}f(x)=L$ gives horizontal asymptote $y=L$ in that direction.", "$\\lim_{x\\to\\pm\\infty}f(x)=L$ memberi asimtot horizontal $y=L$ pada arah tersebut."),
    ],
    examples: [
      example(
        bi("Compare equal-degree leading terms", "Membandingkan suku utama berderajat sama"),
        bi("Evaluate $\\lim_{x\\to\\infty}\\dfrac{3x^2-2}{x^2+5x}$.", "Hitung $\\lim_{x\\to\\infty}\\dfrac{3x^2-2}{x^2+5x}$."),
        [
          bi("Divide numerator and denominator by $x^2$.", "Bagi pembilang dan penyebut dengan $x^2$."),
          bi("Rewrite as $\\dfrac{3-2/x^2}{1+5/x}$.", "Tulis ulang menjadi $\\dfrac{3-2/x^2}{1+5/x}$."),
          bi("As $x\\to\\infty$, the terms $2/x^2$ and $5/x$ approach 0.", "Saat $x\\to\\infty$, suku $2/x^2$ dan $5/x$ mendekati 0."),
        ],
        bi("The limit is $3$, so $y=3$ is a horizontal asymptote to the right.", "Limitnya $3$, sehingga $y=3$ adalah asimtot horizontal di sisi kanan."),
      ),
      example(
        bi("Use degree comparison when the denominator grows faster", "Menggunakan perbandingan derajat saat penyebut tumbuh lebih cepat"),
        bi("Evaluate $\\lim_{x\\to-\\infty}\\dfrac{2x^2+1}{x^3-4}$.", "Hitung $\\lim_{x\\to-\\infty}\\dfrac{2x^2+1}{x^3-4}$."),
        [
          bi("The numerator has degree 2 and the denominator degree 3.", "Pembilang berderajat 2 dan penyebut berderajat 3."),
          bi("Divide by $x^3$ to obtain $\\dfrac{2/x+1/x^3}{1-4/x^3}$.", "Bagi dengan $x^3$ sehingga diperoleh $\\dfrac{2/x+1/x^3}{1-4/x^3}$."),
          bi("Every fraction containing a positive power of $x$ in the denominator approaches 0, leaving $0/1$.", "Setiap pecahan dengan pangkat positif $x$ di penyebut mendekati 0, sehingga tersisa $0/1$."),
        ],
        bi("The limit is $0$, so $y=0$ is a horizontal asymptote in this direction.", "Limitnya $0$, sehingga $y=0$ adalah asimtot horizontal pada arah ini."),
      ),
    ],
    questions: [
      mcq("c26-01", bi("What is the limit at infinity of a rational function whose numerator degree is lower than its denominator degree?", "Berapa limit di tak hingga fungsi rasional yang derajat pembilangnya lebih rendah daripada derajat penyebut?"), [
        ["a", bi("$0$", "$0$")],
        ["b", bi("$1$", "$1$")],
        ["c", bi("The ratio of leading coefficients", "Perbandingan koefisien utama")],
        ["d", bi("It always fails to exist", "Selalu tidak ada")],
      ], "a", bi("The denominator grows faster, so the quotient approaches 0.", "Penyebut tumbuh lebih cepat, sehingga hasil baginya mendekati 0.")),
      mcq("c26-02", bi("For equal-degree numerator and denominator, what determines the rational limit at infinity?", "Untuk pembilang dan penyebut berderajat sama, apa yang menentukan limit rasional di tak hingga?"), [
        ["a", bi("The constant terms", "Suku konstanta")],
        ["b", bi("The ratio of leading coefficients", "Perbandingan koefisien utama")],
        ["c", bi("The sum of all coefficients", "Jumlah semua koefisien")],
        ["d", bi("The denominator's roots only", "Hanya akar penyebut")],
      ], "b", bi("The highest-degree terms dominate, so their coefficient ratio determines the limit.", "Suku berderajat tertinggi mendominasi, sehingga perbandingan koefisiennya menentukan limit.")),
      mcq("c26-03", bi("Does $\\lim_{x\\to\\infty}\\sin x$ exist as a finite number?", "Apakah $\\lim_{x\\to\\infty}\\sin x$ ada sebagai bilangan berhingga?"), [
        ["a", bi("Yes, it is 0", "Ya, nilainya 0")],
        ["b", bi("Yes, it is 1", "Ya, nilainya 1")],
        ["c", bi("Yes, it is $-1$", "Ya, nilainya $-1$")],
        ["d", bi("No, the function keeps oscillating", "Tidak, fungsi terus berosilasi")],
      ], "d", bi("The values repeatedly reach different parts of $[-1,1]$ instead of approaching one value.", "Nilainya terus mencapai bagian-bagian berbeda dari $[-1,1]$ dan tidak mendekati satu nilai.")),
      mcq("c26-04", bi("If $\\lim_{x\\to-\\infty}f(x)=2$, which line is a horizontal asymptote on that side?", "Jika $\\lim_{x\\to-\\infty}f(x)=2$, garis mana yang menjadi asimtot horizontal di sisi itu?"), [
        ["a", bi("$x=2$", "$x=2$")],
        ["b", bi("$y=2$", "$y=2$")],
        ["c", bi("$y=x+2$", "$y=x+2$")],
        ["d", bi("$x=-2$", "$x=-2$")],
      ], "b", bi("A finite limit $L$ at infinity gives the horizontal line $y=L$ in that direction.", "Limit berhingga $L$ di tak hingga memberi garis horizontal $y=L$ pada arah tersebut.")),
      short("c26-05", bi("Evaluate $\\lim_{x\\to\\infty}\\dfrac{7x^2-x}{2x^2+3}$.", "Hitung $\\lim_{x\\to\\infty}\\dfrac{7x^2-x}{2x^2+3}$."), "7/2",
        bi("The degrees match, so the limit is the ratio of leading coefficients, $7/2$.", "Derajatnya sama, sehingga limitnya adalah perbandingan koefisien utama, $7/2$.")),
      short("c26-06", bi("Evaluate $\\lim_{x\\to\\infty}\\dfrac{5}{x^2}$.", "Hitung $\\lim_{x\\to\\infty}\\dfrac{5}{x^2}$."), "0",
        bi("The denominator grows without bound while the numerator stays constant, so the fraction approaches 0.", "Penyebut membesar tanpa batas sementara pembilang tetap, sehingga pecahan mendekati 0.")),
      tf("c26-07", bi("A function can have different horizontal asymptotes as $x\\to\\infty$ and $x\\to-\\infty$.", "Fungsi dapat memiliki asimtot horizontal berbeda saat $x\\to\\infty$ dan $x\\to-\\infty$."), true,
        bi("The two directions describe separate limits and need not have the same value.", "Kedua arah menggambarkan limit terpisah dan nilainya tidak harus sama.")),
      tf("c26-08", bi("A graph cannot cross a horizontal asymptote.", "Grafik tidak mungkin memotong asimtot horizontal."), false,
        bi("A horizontal asymptote describes end behavior; the graph may cross that line at finite inputs.", "Asimtot horizontal menjelaskan perilaku ujung grafik; grafik boleh memotong garis itu pada input berhingga.")),
      essay("c26-09", bi("Explain the degree test for a rational function's limit at infinity.", "Jelaskan aturan derajat untuk limit fungsi rasional di tak hingga."), bi("Compare the highest powers in the numerator and denominator. A lower numerator degree gives 0, equal degrees give the ratio of leading coefficients, and a higher numerator degree does not give a finite limit by this test.", "Bandingkan pangkat tertinggi pada pembilang dan penyebut. Derajat pembilang yang lebih rendah memberi 0, derajat sama memberi perbandingan koefisien utama, dan derajat pembilang lebih tinggi tidak memberi limit berhingga menurut aturan ini."), [
        bi("Identify the highest-degree term in each polynomial.", "Tentukan suku berderajat tertinggi pada setiap polinom."),
        bi("Divide by the highest power in the denominator or compare the dominant terms.", "Bagi dengan pangkat tertinggi pada penyebut atau bandingkan suku dominan."),
        bi("Use the relative degrees and, when equal, the leading coefficients to find the limit.", "Gunakan perbandingan derajat dan, jika sama, koefisien utamanya untuk mencari limit."),
      ]),
      essay("c26-10", bi("Why does $\\sin x$ have no limit as $x\\to\\infty$?", "Mengapa $\\sin x$ tidak memiliki limit saat $x\\to\\infty$?"), bi("Its values continue to oscillate between $-1$ and 1 and do not settle near one number.", "Nilainya terus berosilasi antara $-1$ dan 1 serta tidak menetap di sekitar satu bilangan."), [
        bi("Recall that sine repeatedly attains values near 1 and near $-1$.", "Ingat bahwa sinus berulang kali mencapai nilai dekat 1 dan dekat $-1$."),
        bi("These separated values occur for arbitrarily large inputs.", "Nilai-nilai yang berjauhan itu terjadi pada input sebesar apa pun."),
        bi("Therefore the outputs cannot approach one finite number.", "Karena itu outputnya tidak dapat mendekati satu bilangan berhingga."),
      ]),
    ],
  },
  {
    slug: "derivatives-rate-change",
    number: "2.7",
    title: bi("Derivatives and Rates of Change", "Turunan dan Laju Perubahan"),
    summary: bi(
      "Interpret a derivative as a tangent slope and an instantaneous rate, with units and signs tied to the quantity being modeled.",
      "Tafsirkan turunan sebagai kemiringan garis singgung dan laju sesaat, dengan satuan dan tanda yang mengikuti besaran dalam model.",
    ),
    vocabulary: [
      bi("Derivative", "Turunan"),
      bi("Instantaneous rate of change", "Laju perubahan sesaat"),
      bi("Velocity", "Kecepatan"),
      bi("Speed", "Kelajuan"),
    ],
    concepts: [
      bi(
        "The derivative at an input is the limit of average rates of change over shorter intervals. Geometrically it is the slope of the tangent line; in a model it is the instantaneous rate of change.",
        "Turunan di suatu input adalah limit laju perubahan rata-rata pada selang yang makin pendek. Secara geometri nilainya adalah kemiringan garis singgung; dalam model nilainya adalah laju perubahan sesaat.",
      ),
      bi(
        "The sign of a derivative describes direction: positive means the output is increasing locally, negative means it is decreasing, and zero means the tangent is horizontal when the derivative exists.",
        "Tanda turunan menjelaskan arah perubahan: positif berarti output naik secara lokal, negatif berarti turun, dan nol berarti garis singgung horizontal jika turunannya ada.",
      ),
      bi(
        "For position $s(t)$, velocity is the derivative $s'(t)$. Signed velocity records direction, while speed is its nonnegative magnitude $|s'(t)|$.",
        "Untuk posisi $s(t)$, kecepatan adalah turunan $s'(t)$. Kecepatan bertanda menunjukkan arah, sedangkan kelajuan adalah besar tak negatifnya, $|s'(t)|$.",
      ),
      bi(
        "Units carry through the rate: differentiating meters with respect to seconds gives meters per second. A derivative's numerical value is meaningful only with its input and output units understood.",
        "Satuan ikut terbawa pada laju: menurunkan meter terhadap detik menghasilkan meter per detik. Nilai numerik turunan bermakna jika satuan input dan outputnya dipahami.",
      ),
    ],
    mustKnow: [
      bi("A derivative is both a tangent slope and an instantaneous rate of change.", "Turunan adalah kemiringan garis singgung sekaligus laju perubahan sesaat."),
      bi("For position $s(t)$, velocity is $s'(t)$ and speed is $|s'(t)|$.", "Untuk posisi $s(t)$, kecepatan adalah $s'(t)$ dan kelajuan adalah $|s'(t)|$."),
      bi("A negative velocity means position is decreasing, not that speed is negative.", "Kecepatan negatif berarti posisi menurun, bukan kelajuannya negatif."),
      bi("Derivative units are output units divided by input units.", "Satuan turunan adalah satuan output dibagi satuan input."),
    ],
    formulas: [
      bi("$f'(a)=\\lim_{h\\to0}\\dfrac{f(a+h)-f(a)}{h}$, when the limit exists.", "$f'(a)=\\lim_{h\\to0}\\dfrac{f(a+h)-f(a)}{h}$, jika limitnya ada."),
      bi("$f'(a)=\\lim_{x\\to a}\\dfrac{f(x)-f(a)}{x-a}$, when the limit exists.", "$f'(a)=\\lim_{x\\to a}\\dfrac{f(x)-f(a)}{x-a}$, jika limitnya ada."),
      bi("Instantaneous rate at $a$: $f'(a)$; tangent line: $y-f(a)=f'(a)(x-a)$.", "Laju sesaat di $a$: $f'(a)$; garis singgung: $y-f(a)=f'(a)(x-a)$."),
      bi("$v(t)=s'(t)$ and speed $=|v(t)|$.", "$v(t)=s'(t)$ dan kelajuan $=|v(t)|$."),
    ],
    examples: [
      example(
        bi("Find an instantaneous velocity", "Menentukan kecepatan sesaat"),
        bi("A position function is $s(t)=t^3-2t^2+4t$ meters. Find the velocity at $t=2$ seconds from the definition.", "Fungsi posisi adalah $s(t)=t^3-2t^2+4t$ meter. Tentukan kecepatan saat $t=2$ detik dari definisinya."),
        [
          bi("Compute $s(2)=8$ and expand $s(2+h)=8+8h+4h^2+h^3$.", "Hitung $s(2)=8$ dan uraikan $s(2+h)=8+8h+4h^2+h^3$."),
          bi("Form the quotient: $[s(2+h)-s(2)]/h=8+4h+h^2$.", "Bentuk hasil bagi: $[s(2+h)-s(2)]/h=8+4h+h^2$."),
          bi("Let $h\\to0$; the limit is $8$ meters per second.", "Ambil limit saat $h\\to0$; hasilnya $8$ meter per detik."),
        ],
        bi("The instantaneous velocity is $8$ m/s.", "Kecepatan sesaatnya adalah $8$ m/s."),
      ),
      example(
        bi("Write a tangent-line equation", "Menuliskan persamaan garis singgung"),
        bi("Find the tangent line to $f(x)=x^2-2x+3$ at $x=1$.", "Tentukan garis singgung $f(x)=x^2-2x+3$ di $x=1$."),
        [
          bi("The point is $(1,f(1))=(1,2)$.", "Titiknya adalah $(1,f(1))=(1,2)$."),
          bi("The derivative from the difference quotient is $f'(x)=2x-2$, so the slope at 1 is 0.", "Turunan dari hasil bagi selisih adalah $f'(x)=2x-2$, sehingga kemiringan di 1 adalah 0."),
          bi("Use point-slope form: $y-2=0(x-1)$.", "Gunakan bentuk titik-kemiringan: $y-2=0(x-1)$."),
        ],
        bi("The tangent line is $y=2$.", "Garis singgungnya adalah $y=2$."),
      ),
    ],
    questions: [
      mcq("c27-01", bi("Which expression defines the derivative at $x=a$?", "Ekspresi mana yang mendefinisikan turunan di $x=a$?"), [
        ["a", bi("$\\lim_{h\\to0}\\dfrac{f(a+h)-f(a)}{h}$", "$\\lim_{h\\to0}\\dfrac{f(a+h)-f(a)}{h}$")],
        ["b", bi("$f(a+h)-f(a)$", "$f(a+h)-f(a)$")],
        ["c", bi("$f(a)/a$", "$f(a)/a$")],
        ["d", bi("$\\lim_{h\\to0}f(a+h)$", "$\\lim_{h\\to0}f(a+h)$")],
      ], "a", bi("The derivative is the limit of the difference quotient as the interval length approaches zero.", "Turunan adalah limit hasil bagi selisih saat panjang selang mendekati nol.")),
      mcq("c27-02", bi("How is average rate of change computed on $[a,b]$?", "Bagaimana laju perubahan rata-rata dihitung pada $[a,b]$?"), [
        ["a", bi("$f(a)+f(b)$", "$f(a)+f(b)$")],
        ["b", bi("$[f(b)-f(a)]/(b-a)$", "$[f(b)-f(a)]/(b-a)$")],
        ["c", bi("$f(b)/(b-a)$", "$f(b)/(b-a)$")],
        ["d", bi("$f'(a)+f'(b)$", "$f'(a)+f'(b)$")],
      ], "b", bi("Average rate is the change in output divided by the change in input.", "Laju rata-rata adalah perubahan output dibagi perubahan input.")),
      mcq("c27-03", bi("If velocity is negative, what does that say about motion along a line?", "Jika kecepatan negatif, apa artinya bagi gerak pada suatu garis?"), [
        ["a", bi("The object has negative speed", "Kelajuan benda negatif")],
        ["b", bi("Position is decreasing in the chosen positive direction", "Posisi menurun terhadap arah positif yang dipilih")],
        ["c", bi("The object is not moving", "Benda tidak bergerak")],
        ["d", bi("Acceleration must be negative", "Percepatan pasti negatif")],
      ], "b", bi("Velocity includes direction; speed remains nonnegative and equals the magnitude of velocity.", "Kecepatan memuat arah; kelajuan tetap tak negatif dan sama dengan besar kecepatan.")),
      mcq("c27-04", bi("If distance is in meters and time in seconds, what are the units of the derivative of position?", "Jika jarak dalam meter dan waktu dalam detik, apa satuan turunan posisi?"), [
        ["a", bi("Meters per second", "Meter per detik")],
        ["b", bi("Seconds per meter", "Detik per meter")],
        ["c", bi("Meters squared", "Meter kuadrat")],
        ["d", bi("Seconds squared", "Detik kuadrat")],
      ], "a", bi("Differentiating position with respect to time divides meters by seconds.", "Menurunkan posisi terhadap waktu membagi meter dengan detik.")),
      short("c27-05", bi("For $s(t)=t^2+3t$ meters, find the velocity at $t=2$ seconds.", "Untuk $s(t)=t^2+3t$ meter, tentukan kecepatan saat $t=2$ detik."), "7",
        bi("The difference quotient gives $s'(t)=2t+3$. At $t=2$, the velocity is $7$ m/s.", "Hasil bagi selisih memberi $s'(t)=2t+3$. Saat $t=2$, kecepatannya $7$ m/s.")),
      short("c27-06", bi("Find the average rate of change of $f(x)=x^2$ on $[1,3]$.", "Tentukan laju perubahan rata-rata $f(x)=x^2$ pada $[1,3]$."), "4",
        bi("$[f(3)-f(1)]/(3-1)=(9-1)/2=4$.", "$[f(3)-f(1)]/(3-1)=(9-1)/2=4$.")),
      tf("c27-07", bi("If output is measured in kilometers and input in hours, the derivative has units kilometers per hour.", "Jika output diukur dalam kilometer dan input dalam jam, turunan bersatuan kilometer per jam."), true,
        bi("A rate divides output units by input units.", "Laju membagi satuan output dengan satuan input.")),
      tf("c27-08", bi("A negative velocity means an object's speed is negative.", "Kecepatan negatif berarti kelajuan benda negatif."), false,
        bi("Speed is the nonnegative magnitude $|v(t)|$; a negative velocity only records direction.", "Kelajuan adalah besar tak negatif $|v(t)|$; kecepatan negatif hanya menunjukkan arah."),
      ),
      essay("c27-09", bi("Explain the difference between average and instantaneous rate of change.", "Jelaskan perbedaan laju perubahan rata-rata dan laju perubahan sesaat."), bi("Average rate measures total output change across a nonzero interval. Instantaneous rate is the limit of those average rates as the interval shrinks to one input.", "Laju rata-rata mengukur perubahan total output pada selang tak nol. Laju sesaat adalah limit laju rata-rata tersebut saat selang menyusut ke satu input."), [
        bi("For average rate, select two inputs and divide the output change by their input difference.", "Untuk laju rata-rata, pilih dua input lalu bagi perubahan output dengan selisih input."),
        bi("Move the second input toward the first.", "Gerakkan input kedua mendekati input pertama."),
        bi("The limiting rate, if it exists, is the instantaneous rate at that input.", "Laju limitnya, jika ada, adalah laju sesaat pada input tersebut."),
      ]),
      essay("c27-10", bi("A position graph has a negative tangent slope at time $t=a$. Interpret the sign and describe the units.", "Grafik posisi memiliki kemiringan garis singgung negatif saat $t=a$. Tafsirkan tandanya dan jelaskan satuannya."), bi("The position is decreasing at that instant in the chosen positive direction. The derivative's units are position units per time unit, such as meters per second.", "Posisi sedang menurun pada saat itu terhadap arah positif yang dipilih. Satuan turunannya adalah satuan posisi per satuan waktu, misalnya meter per detik."), [
        bi("Interpret tangent slope as instantaneous velocity.", "Tafsirkan kemiringan garis singgung sebagai kecepatan sesaat."),
        bi("A negative sign indicates motion opposite the chosen positive direction.", "Tanda negatif menunjukkan gerak berlawanan dengan arah positif yang dipilih."),
        bi("Divide the position unit by the time unit to state the derivative units.", "Bagi satuan posisi dengan satuan waktu untuk menyatakan satuan turunan."),
      ]),
    ],
  },
  {
    slug: "derivative-function",
    number: "2.8",
    title: bi("The Derivative as a Function", "Turunan sebagai Fungsi"),
    summary: bi(
      "Build a derivative function from the limit definition, read its value as a tangent slope, and distinguish differentiability from continuity.",
      "Bentuk fungsi turunan dari definisi limit, tafsirkan nilainya sebagai kemiringan garis singgung, dan bedakan keterdiferensialan dari kekontinuan.",
    ),
    vocabulary: [
      bi("Derivative function", "Fungsi turunan"),
      bi("Differentiability", "Keterdiferensialan"),
      bi("Second derivative", "Turunan kedua"),
      bi("Corner point", "Titik sudut"),
    ],
    concepts: [
      bi(
        "If the difference-quotient limit exists at each input in a region, those values form the derivative function $f'(x)$. Evaluating that function at $a$ gives the single number $f'(a)$, the tangent slope there.",
        "Jika limit hasil bagi selisih ada pada setiap input dalam suatu daerah, nilai-nilai tersebut membentuk fungsi turunan $f'(x)$. Menghitung fungsi itu di $a$ memberi bilangan $f'(a)$, yaitu kemiringan garis singgung di sana.",
      ),
      bi(
        "A function is differentiable at a point when its derivative limit exists there as a finite number. Corners, cusps, vertical tangents, and discontinuities can prevent that limit from existing.",
        "Fungsi terdiferensialkan di suatu titik jika limit turunannya ada sebagai bilangan berhingga. Sudut, cusp, garis singgung vertikal, dan diskontinuitas dapat membuat limit itu tidak ada.",
      ),
      bi(
        "Differentiability implies continuity at the point, but continuity alone does not imply differentiability. The absolute-value graph is continuous at its corner yet has unequal one-sided slopes there.",
        "Keterdiferensialan mengakibatkan kekontinuan di titik tersebut, tetapi kekontinuan saja tidak menjamin keterdiferensialan. Grafik nilai mutlak kontinu di sudutnya, tetapi kemiringan satu sisinya berbeda.",
      ),
      bi(
        "The derivative itself can be differentiated again. The second derivative describes how the first derivative changes; for position, it is acceleration when time is the input.",
        "Fungsi turunan dapat diturunkan kembali. Turunan kedua menjelaskan perubahan turunan pertama; untuk posisi, nilainya adalah percepatan jika inputnya waktu.",
      ),
    ],
    mustKnow: [
      bi("$f'(x)$ is a function; $f'(a)$ is its value and the tangent slope at $x=a$.", "$f'(x)$ adalah fungsi; $f'(a)$ adalah nilainya sekaligus kemiringan garis singgung di $x=a$."),
      bi("Differentiability at a point requires a finite difference-quotient limit there.", "Keterdiferensialan di suatu titik mensyaratkan limit hasil bagi selisih yang berhingga di titik itu."),
      bi("Differentiability implies continuity, but continuity does not imply differentiability.", "Keterdiferensialan mengakibatkan kekontinuan, tetapi kekontinuan tidak mengakibatkan keterdiferensialan."),
      bi("A corner can make the left- and right-hand derivative values disagree.", "Titik sudut dapat membuat turunan kiri dan kanan berbeda."),
    ],
    formulas: [
      bi("$f'(x)=\\lim_{h\\to0}\\dfrac{f(x+h)-f(x)}{h}$ wherever this limit exists.", "$f'(x)=\\lim_{h\\to0}\\dfrac{f(x+h)-f(x)}{h}$ di setiap titik saat limit ini ada."),
      bi("$f''(x)=\\dfrac{d}{dx}f'(x)$, the derivative of the derivative.", "$f''(x)=\\dfrac{d}{dx}f'(x)$, yaitu turunan dari turunan."),
      bi("For position $s(t)$: velocity $v(t)=s'(t)$ and acceleration $a(t)=s''(t)$.", "Untuk posisi $s(t)$: kecepatan $v(t)=s'(t)$ dan percepatan $a(t)=s''(t)$."),
      bi("Differentiable at $a$ $\\Rightarrow$ continuous at $a$; the converse is not guaranteed.", "Terdiferensialkan di $a$ $\\Rightarrow$ kontinu di $a$; kebalikannya tidak dijamin."),
    ],
    examples: [
      example(
        bi("Derive a derivative function from its definition", "Menurunkan fungsi turunan dari definisinya"),
        bi("Find the derivative function of $f(x)=x^2+3x$ using the limit definition.", "Tentukan fungsi turunan $f(x)=x^2+3x$ dengan definisi limit."),
        [
          bi("Expand: $f(x+h)=(x+h)^2+3(x+h)=x^2+2xh+h^2+3x+3h$.", "Uraikan: $f(x+h)=(x+h)^2+3(x+h)=x^2+2xh+h^2+3x+3h$."),
          bi("Subtract $f(x)$ and divide by $h$: $[f(x+h)-f(x)]/h=2x+h+3$.", "Kurangi dengan $f(x)$ lalu bagi dengan $h$: $[f(x+h)-f(x)]/h=2x+h+3$."),
          bi("Take $h\\to0$ to obtain $2x+3$.", "Ambil limit $h\\to0$ sehingga diperoleh $2x+3$."),
        ],
        bi("$f'(x)=2x+3$.", "$f'(x)=2x+3$."),
      ),
      example(
        bi("Check differentiability at a corner", "Memeriksa keterdiferensialan di titik sudut"),
        bi("Is $g(x)=|x-1|$ differentiable at $x=1$?", "Apakah $g(x)=|x-1|$ terdiferensialkan di $x=1$?"),
        [
          bi("For $h>0$, the difference quotient is $|h|/h=1$.", "Untuk $h>0$, hasil bagi selisihnya $|h|/h=1$."),
          bi("For $h<0$, it is $|h|/h=-1$.", "Untuk $h<0$, hasil bagi selisihnya $|h|/h=-1$."),
          bi("The one-sided limits differ, so the derivative limit does not exist, even though $g$ is continuous at 1.", "Limit satu sisinya berbeda, sehingga limit turunan tidak ada meskipun $g$ kontinu di 1."),
        ],
        bi("$g$ is not differentiable at $x=1$.", "$g$ tidak terdiferensialkan di $x=1$."),
      ),
    ],
    questions: [
      mcq("c28-01", bi("What is the derivative function of $f(x)=x^2+1$?", "Apa fungsi turunan $f(x)=x^2+1$?"), [
        ["a", bi("$x+1$", "$x+1$")],
        ["b", bi("$2x$", "$2x$")],
        ["c", bi("$2x+1$", "$2x+1$")],
        ["d", bi("$x^2$", "$x^2$")],
      ], "b", bi("The difference quotient simplifies to $2x+h$; letting $h\\to0$ gives $2x$.", "Hasil bagi selisih menyederhana menjadi $2x+h$; saat $h\\to0$ diperoleh $2x$.")),
      mcq("c28-02", bi("If $f(x)=x^3$, what does $f'(4)$ represent?", "Jika $f(x)=x^3$, apa arti $f'(4)$?"), [
        ["a", bi("The function value at 4", "Nilai fungsi di 4")],
        ["b", bi("The tangent slope at input 4", "Kemiringan garis singgung pada input 4")],
        ["c", bi("The average rate on $[0,4]$", "Laju rata-rata pada $[0,4]$")],
        ["d", bi("The domain endpoint", "Titik ujung domain")],
      ], "b", bi("$f'(4)$ is the derivative function evaluated at 4, so it gives the tangent slope there.", "$f'(4)$ adalah fungsi turunan yang dihitung di 4, sehingga memberi kemiringan garis singgung di sana.")),
      mcq("c28-03", bi("Which implication is always valid at a point?", "Implikasi mana yang selalu benar di suatu titik?"), [
        ["a", bi("Continuity implies differentiability", "Kekontinuan mengakibatkan keterdiferensialan")],
        ["b", bi("Differentiability implies continuity", "Keterdiferensialan mengakibatkan kekontinuan")],
        ["c", bi("A finite function value implies differentiability", "Nilai fungsi berhingga mengakibatkan keterdiferensialan")],
        ["d", bi("A zero derivative implies discontinuity", "Turunan nol mengakibatkan diskontinuitas")],
      ], "b", bi("Differentiability is a stronger condition and guarantees continuity; the converse can fail at a corner.", "Keterdiferensialan adalah syarat lebih kuat dan menjamin kekontinuan; kebalikannya dapat gagal di titik sudut.")),
      mcq("c28-04", bi("Why is $g(x)=|x|$ not differentiable at $x=0$?", "Mengapa $g(x)=|x|$ tidak terdiferensialkan di $x=0$?"), [
        ["a", bi("It is undefined at zero", "Fungsi tidak terdefinisi di nol")],
        ["b", bi("The function is not continuous there", "Fungsi tidak kontinu di sana")],
        ["c", bi("Its left- and right-hand slopes differ", "Kemiringan kiri dan kanannya berbeda")],
        ["d", bi("Its graph is horizontal", "Grafiknya horizontal")],
      ], "c", bi("The left-hand derivative is $-1$ and the right-hand derivative is $1$.", "Turunan kiri adalah $-1$ dan turunan kanan adalah $1$.")),
      short("c28-05", bi("For $f(x)=3x^2-2x$, find $f'(2)$.", "Untuk $f(x)=3x^2-2x$, tentukan $f'(2)$."), "10",
        bi("The derivative function is $f'(x)=6x-2$, so $f'(2)=12-2=10$.", "Fungsi turunannya $f'(x)=6x-2$, sehingga $f'(2)=12-2=10$.")),
      short("c28-06", bi("For $g(x)=4x^2+1$, find $g'(3)$.", "Untuk $g(x)=4x^2+1$, tentukan $g'(3)$."), "24",
        bi("$g'(x)=8x$, so $g'(3)=24$.", "$g'(x)=8x$, sehingga $g'(3)=24$.")),
      tf("c28-07", bi("The domain of $f'$ consists of inputs where the derivative limit exists.", "Domain $f'$ terdiri dari input tempat limit turunan ada."), true,
        bi("The derivative function is defined exactly at inputs where the difference-quotient limit exists as a finite value.", "Fungsi turunan terdefinisi tepat pada input tempat limit hasil bagi selisih ada sebagai nilai berhingga.")),
      tf("c28-08", bi("Every continuous function is differentiable at every point of its domain.", "Setiap fungsi kontinu terdiferensialkan di setiap titik domainnya."), false,
        bi("$|x|$ is continuous at 0 but has different one-sided slopes there.", "$|x|$ kontinu di 0 tetapi memiliki kemiringan satu sisi yang berbeda di sana.")),
      essay("c28-09", bi("Explain the difference between $f'(x)$ and $f'(a)$.", "Jelaskan perbedaan $f'(x)$ dan $f'(a)$."), bi("$f'(x)$ is the derivative function, which assigns a tangent slope to each input where the derivative exists. $f'(a)$ is one numerical value of that function at the specific input $a$.", "$f'(x)$ adalah fungsi turunan yang memasangkan kemiringan garis singgung pada setiap input tempat turunan ada. $f'(a)$ adalah satu nilai numerik fungsi itu pada input khusus $a$."), [
        bi("Use the limit definition at a general input $x$ to obtain a function.", "Gunakan definisi limit pada input umum $x$ untuk memperoleh sebuah fungsi."),
        bi("Substitute the chosen input $a$ into that derivative function.", "Substitusikan input yang dipilih, $a$, ke fungsi turunan tersebut."),
        bi("Interpret the result as the tangent slope at $(a,f(a))$.", "Tafsirkan hasilnya sebagai kemiringan garis singgung di $(a,f(a))$."),
      ]),
      essay("c28-10", bi("Use $g(x)=|x-1|$ to explain why continuity does not guarantee differentiability.", "Gunakan $g(x)=|x-1|$ untuk menjelaskan mengapa kekontinuan tidak menjamin keterdiferensialan."), bi("The graph has no break at $x=1$, so $g$ is continuous there. Its left-hand slope is $-1$ and its right-hand slope is $1$, so the derivative limit fails to exist.", "Grafiknya tidak terputus di $x=1$, sehingga $g$ kontinu di sana. Kemiringan kiri adalah $-1$ dan kemiringan kanan $1$, sehingga limit turunannya tidak ada."), [
        bi("Evaluate $g(1)=0$ and note that nearby values approach 0 from both sides.", "Hitung $g(1)=0$ dan perhatikan bahwa nilai di sekitarnya mendekati 0 dari kedua sisi."),
        bi("Form the difference quotient at 1 and compare its left- and right-hand limits.", "Bentuk hasil bagi selisih di 1 dan bandingkan limit kiri dan kanannya."),
        bi("Since the slopes differ, conclude that $g$ is continuous but not differentiable at 1.", "Karena kemiringannya berbeda, simpulkan bahwa $g$ kontinu tetapi tidak terdiferensialkan di 1."),
      ]),
    ],
  },
];
