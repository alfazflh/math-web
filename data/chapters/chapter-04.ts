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

export const chapterFour: Subchapter[] = [
  {
    slug: "maximum-minimum-values",
    number: "4.1",
    title: bi("Maximum and Minimum Values", "Nilai Maksimum dan Minimum"),
    summary: bi(
      "Distinguish absolute from local extrema, find critical numbers, and use the closed-interval method to locate absolute extrema.",
      "Bedakan nilai ekstrem absolut dan lokal, tentukan bilangan kritis, lalu gunakan metode interval tertutup untuk menemukan ekstrem absolut.",
    ),
    vocabulary: [
      bi("Absolute maximum/minimum", "Maksimum/minimum absolut"),
      bi("Local maximum/minimum", "Maksimum/minimum lokal"),
      bi("Critical number", "Bilangan kritis"),
      bi("Extreme Value Theorem", "Teorema Nilai Ekstrem"),
      bi("Closed-interval method", "Metode interval tertutup"),
    ],
    concepts: [
      bi(
        "An absolute maximum value f(c) is at least as large as every function value on the domain; an absolute minimum is at most as small as every such value. A local extremum only compares nearby domain points.",
        "Nilai maksimum absolut f(c) sekurang-kurangnya sebesar semua nilai fungsi pada domain; nilai minimum absolut sekurang-kurangnya sekecil semua nilai tersebut. Ekstrem lokal hanya membandingkan titik-titik domain yang berdekatan.",
      ),
      bi(
        "A critical number c is in the domain of f and satisfies f'(c)=0 or f'(c) does not exist. A critical number is a candidate for an extremum, not a guarantee of one.",
        "Bilangan kritis c berada di domain f dan memenuhi f'(c)=0 atau f'(c) tidak ada. Bilangan kritis adalah calon titik ekstrem, bukan jaminan bahwa ekstrem terjadi.",
      ),
      bi(
        "Fermat's Theorem says that if f has a local extremum at an interior point c and is differentiable there, then f'(c)=0. A corner or cusp can be an extremum even though the derivative is undefined.",
        "Teorema Fermat menyatakan bahwa jika f memiliki ekstrem lokal di titik dalam c dan terdiferensialkan di sana, maka f'(c)=0. Sudut atau cusp juga dapat menjadi ekstrem meskipun turunannya tidak ada.",
      ),
      bi(
        "If f is continuous on a closed, bounded interval [a,b], the Extreme Value Theorem guarantees that it attains both an absolute maximum and an absolute minimum there.",
        "Jika f kontinu pada interval tertutup dan terbatas [a,b], Teorema Nilai Ekstrem menjamin bahwa f mencapai maksimum dan minimum absolut di interval itu.",
      ),
      bi(
        "To find absolute extrema on [a,b], compare f at every critical number in (a,b) with its values at a and b. The largest and smallest of this finite list are the absolute maximum and minimum values.",
        "Untuk mencari ekstrem absolut pada [a,b], bandingkan nilai f di setiap bilangan kritis dalam (a,b) dengan nilai di a dan b. Nilai terbesar dan terkecil dalam daftar itu adalah maksimum dan minimum absolut.",
      ),
    ],
    mustKnow: [
      bi(
        "A critical number must belong to the domain. Include points where f'=0 and points where f' is undefined.",
        "Bilangan kritis harus termasuk domain. Sertakan titik dengan f'=0 dan titik saat f' tidak terdefinisi.",
      ),
      bi(
        "Endpoints are candidates for absolute extrema on a closed interval, even though they are not critical numbers under the interior-point definition.",
        "Ujung interval adalah calon ekstrem absolut pada interval tertutup, meskipun bukan bilangan kritis menurut definisi titik dalam.",
      ),
      bi(
        "Continuity on the entire closed interval is needed to guarantee that absolute extrema exist.",
        "Kontinuitas pada seluruh interval tertutup diperlukan agar keberadaan ekstrem absolut terjamin.",
      ),
      bi(
        "A local extremum need not be an absolute extremum, and a critical number need not be an extremum.",
        "Ekstrem lokal belum tentu ekstrem absolut, dan bilangan kritis belum tentu merupakan titik ekstrem.",
      ),
    ],
    formulas: [
      bi(
        "Critical number: c is in the domain of f and f'(c)=0 or f'(c) is undefined.",
        "Bilangan kritis: c berada di domain f dan f'(c)=0 atau f'(c) tidak terdefinisi.",
      ),
      bi(
        "Absolute maximum on D: f(c) ≥ f(x) for every x in D. Absolute minimum: f(c) ≤ f(x) for every x in D.",
        "Maksimum absolut pada D: f(c) ≥ f(x) untuk setiap x di D. Minimum absolut: f(c) ≤ f(x) untuk setiap x di D.",
      ),
      bi(
        "Closed-interval candidates on [a,b]: f(a), f(b), and f(c) for each critical number c in (a,b).",
        "Calon nilai ekstrem pada [a,b]: f(a), f(b), dan f(c) untuk setiap bilangan kritis c di (a,b).",
      ),
      bi(
        "Fermat's Theorem: an interior local extremum at c where f is differentiable implies f'(c)=0.",
        "Teorema Fermat: ekstrem lokal di titik dalam c, saat f terdiferensialkan, mengakibatkan f'(c)=0.",
      ),
    ],
    examples: [
      example(
        bi("Compare all candidates on a closed interval", "Bandingkan semua calon pada interval tertutup"),
        bi(
          "Find the absolute maximum and minimum values of f(x)=x^3-3x on [-2,3].",
          "Tentukan nilai maksimum dan minimum absolut f(x)=x^3-3x pada [-2,3].",
        ),
        [
          bi(
            "The polynomial is continuous on [-2,3]. Differentiate: f'(x)=3x^2-3=3(x-1)(x+1), so the critical numbers in (-2,3) are -1 and 1.",
            "Polinom ini kontinu pada [-2,3]. Turunkan: f'(x)=3x^2-3=3(x-1)(x+1), sehingga bilangan kritis di (-2,3) adalah -1 dan 1.",
          ),
          bi(
            "Evaluate the candidates: f(-2)=-2, f(-1)=2, f(1)=-2, and f(3)=18.",
            "Hitung nilai pada semua calon: f(-2)=-2, f(-1)=2, f(1)=-2, dan f(3)=18.",
          ),
          bi(
            "Compare the four values. The largest is 18 and the smallest is -2.",
            "Bandingkan keempat nilai tersebut. Nilai terbesar adalah 18 dan nilai terkecil adalah -2.",
          ),
        ],
        bi(
          "The absolute maximum value is 18 at x=3. The absolute minimum value is -2 at x=-2 and x=1.",
          "Nilai maksimum absolut adalah 18 saat x=3. Nilai minimum absolut adalah -2 saat x=-2 dan x=1.",
        ),
      ),
      example(
        bi("Include a point where the derivative is undefined", "Sertakan titik saat turunan tidak terdefinisi"),
        bi(
          "Find the absolute maximum and minimum values of f(x)=x^(2/3) on [-1,8].",
          "Tentukan nilai maksimum dan minimum absolut f(x)=x^(2/3) pada [-1,8].",
        ),
        [
          bi(
            "The function is continuous on [-1,8]. For x≠0, f'(x)=(2/3)x^(-1/3); it is never zero and is undefined at x=0, which is in the domain.",
            "Fungsi kontinu pada [-1,8]. Untuk x≠0, f'(x)=(2/3)x^(-1/3); turunan ini tidak pernah nol dan tidak terdefinisi saat x=0, yang termasuk domain.",
          ),
          bi(
            "Evaluate the endpoints and critical number: f(-1)=1, f(0)=0, and f(8)=4.",
            "Hitung nilai di ujung interval dan bilangan kritis: f(-1)=1, f(0)=0, dan f(8)=4.",
          ),
          bi(
            "The smallest candidate value is 0 and the largest is 4.",
            "Nilai calon terkecil adalah 0 dan yang terbesar adalah 4.",
          ),
        ],
        bi(
          "The absolute minimum value is 0 at x=0; the absolute maximum value is 4 at x=8.",
          "Nilai minimum absolut adalah 0 saat x=0; nilai maksimum absolut adalah 4 saat x=8.",
        ),
      ),
    ],
    questions: [
      mcq(
        "c4-41-01",
        bi(
          "What are the absolute extrema of f(x)=x^2-2x on [0,2]?",
          "Apa ekstrem absolut f(x)=x^2-2x pada [0,2]?",
        ),
        [
          ["a", bi("Maximum 0; minimum -1", "Maksimum 0; minimum -1")],
          ["b", bi("Maximum 1; minimum 0", "Maksimum 1; minimum 0")],
          ["c", bi("Maximum 0; minimum 0", "Maksimum 0; minimum 0")],
          ["d", bi("Maximum -1; minimum 0", "Maksimum -1; minimum 0")],
        ],
        "a",
        bi(
          "The critical number is x=1. The values at x=0,1,2 are 0,-1,0, respectively.",
          "Bilangan kritisnya x=1. Nilai fungsi di x=0,1,2 berturut-turut adalah 0,-1,0.",
        ),
      ),
      mcq(
        "c4-41-02",
        bi(
          "Which statement correctly defines a critical number c of f?",
          "Pernyataan mana yang merupakan definisi bilangan kritis c dari f?",
        ),
        [
          ["a", bi("c is in the domain and f'(c)=0 or f'(c) is undefined.", "c berada di domain dan f'(c)=0 atau f'(c) tidak terdefinisi.")],
          ["b", bi("f(c)=0.", "f(c)=0.")],
          ["c", bi("f has an absolute extremum at c.", "f memiliki ekstrem absolut di c.")],
          ["d", bi("c is an endpoint of the domain.", "c adalah ujung domain.")],
        ],
        "a",
        bi(
          "Both zero derivatives and undefined derivatives qualify, provided c belongs to the domain.",
          "Turunan nol maupun turunan yang tidak terdefinisi memenuhi syarat, asalkan c termasuk domain.",
        ),
      ),
      mcq(
        "c4-41-03",
        bi(
          "Why must endpoints be checked in the closed-interval method?",
          "Mengapa ujung interval harus diperiksa dalam metode interval tertutup?",
        ),
        [
          ["a", bi("An endpoint is always a critical number.", "Ujung interval selalu merupakan bilangan kritis.")],
          ["b", bi("An absolute extremum can occur at an endpoint.", "Ekstrem absolut dapat terjadi di ujung interval.")],
          ["c", bi("The derivative is undefined at every endpoint.", "Turunan tidak terdefinisi di setiap ujung interval.")],
          ["d", bi("Fermat's Theorem applies only at endpoints.", "Teorema Fermat hanya berlaku di ujung interval.")],
        ],
        "b",
        bi(
          "The largest or smallest value on a closed interval can occur at either endpoint or at an interior critical number.",
          "Nilai terbesar atau terkecil pada interval tertutup dapat terjadi di ujung interval atau di bilangan kritis bagian dalam.",
        ),
      ),
      short(
        "c4-41-04",
        bi(
          "Find the absolute minimum value of f(x)=x^2-4x+1 on [0,5].",
          "Tentukan nilai minimum absolut f(x)=x^2-4x+1 pada [0,5].",
        ),
        "-3",
        bi(
          "The critical number is x=2. The candidate values are f(0)=1, f(2)=-3, and f(5)=6, so the minimum is -3.",
          "Bilangan kritisnya x=2. Nilai calon adalah f(0)=1, f(2)=-3, dan f(5)=6, sehingga nilai minimumnya -3.",
        ),
      ),
      short(
        "c4-41-05",
        bi(
          "Give the critical number of f(x)=|x|.",
          "Tuliskan bilangan kritis f(x)=|x|.",
        ),
        "0",
        bi(
          "The function is defined at 0, but its left and right derivatives differ there, so f'(0) is undefined.",
          "Fungsi terdefinisi di 0, tetapi turunan kiri dan kanannya berbeda, sehingga f'(0) tidak terdefinisi.",
        ),
      ),
      short(
        "c4-41-06",
        bi(
          "Find the absolute maximum value of f(x)=x(4-x) on [0,4].",
          "Tentukan nilai maksimum absolut f(x)=x(4-x) pada [0,4].",
        ),
        "4",
        bi(
          "Since f'(x)=4-2x, the interior critical number is x=2. The endpoint values are 0 and f(2)=4, so the maximum is 4.",
          "Karena f'(x)=4-2x, bilangan kritis dalamnya x=2. Nilai di kedua ujung adalah 0, sedangkan f(2)=4, jadi maksimumnya 4.",
        ),
      ),
      tf(
        "c4-41-07",
        bi(
          "Every continuous function on a closed, bounded interval attains both an absolute maximum and an absolute minimum.",
          "Setiap fungsi kontinu pada interval tertutup dan terbatas mencapai maksimum dan minimum absolut.",
        ),
        true,
        bi(
          "This is the Extreme Value Theorem.",
          "Inilah isi Teorema Nilai Ekstrem.",
        ),
      ),
      tf(
        "c4-41-08",
        bi(
          "Every critical number is a local maximum or a local minimum.",
          "Setiap bilangan kritis merupakan maksimum lokal atau minimum lokal.",
        ),
        false,
        bi(
          "A critical number is only a candidate. For example, f(x)=x^3 has f'(0)=0 but no extremum at 0.",
          "Bilangan kritis hanya merupakan calon. Misalnya, f(x)=x^3 memiliki f'(0)=0 tetapi tidak memiliki ekstrem di 0.",
        ),
      ),
      essay(
        "c4-41-09",
        bi(
          "Describe the closed-interval method and explain why the endpoints are included.",
          "Jelaskan metode interval tertutup dan alasan ujung interval ikut diperiksa.",
        ),
        bi(
          "For a continuous function on [a,b], find the critical numbers in (a,b), evaluate f at each of them and at a and b, then compare the values. The endpoints are included because an absolute maximum or minimum may occur there.",
          "Untuk fungsi kontinu pada [a,b], tentukan bilangan kritis di (a,b), hitung nilai f di setiap bilangan itu serta di a dan b, lalu bandingkan semuanya. Ujung interval disertakan karena maksimum atau minimum absolut dapat terjadi di sana.",
        ),
        [
          bi("Check that f is continuous on the whole closed interval.", "Pastikan f kontinu pada seluruh interval tertutup."),
          bi("Find all interior points where f'=0 or f' is undefined.", "Tentukan semua titik dalam saat f'=0 atau f' tidak terdefinisi."),
          bi("Evaluate f at those points and both endpoints, then compare.", "Hitung nilai f di titik-titik itu dan kedua ujung interval, lalu bandingkan."),
        ],
      ),
      essay(
        "c4-41-10",
        bi(
          "State the useful conclusion of Fermat's Theorem and explain why its converse is not guaranteed.",
          "Nyatakan kesimpulan Teorema Fermat yang berguna dan jelaskan mengapa kebalikannya tidak dijamin.",
        ),
        bi(
          "If a differentiable function has a local extremum at an interior point c, then f'(c)=0. But f'(c)=0 alone does not guarantee an extremum; f(x)=x^3 has a horizontal tangent at 0 and continues increasing through it.",
          "Jika fungsi terdiferensialkan memiliki ekstrem lokal di titik dalam c, maka f'(c)=0. Namun, f'(c)=0 saja tidak menjamin adanya ekstrem; f(x)=x^3 memiliki garis singgung horizontal di 0 dan tetap meningkat melewati titik itu.",
        ),
        [
          bi("Use Fermat's Theorem only for an interior point where f is differentiable.", "Gunakan Teorema Fermat hanya untuk titik dalam saat f terdiferensialkan."),
          bi("Conclude that a local extremum requires f'(c)=0 under those conditions.", "Simpulkan bahwa ekstrem lokal mengharuskan f'(c)=0 dalam kondisi tersebut."),
          bi("Give a stationary non-extremum, such as x^3 at 0, to show the converse can fail.", "Berikan contoh titik stasioner yang bukan ekstrem, seperti x^3 di 0, untuk menunjukkan kebalikannya dapat gagal."),
        ],
      ),
    ],
  },
  {
    slug: "mean-value-theorem",
    number: "4.2",
    title: bi("The Mean Value Theorem", "Teorema Nilai Rata-Rata"),
    summary: bi(
      "Apply Rolle's Theorem and the Mean Value Theorem to connect average change across an interval with an instantaneous derivative at an interior point.",
      "Gunakan Teorema Rolle dan Teorema Nilai Rata-Rata untuk menghubungkan perubahan rata-rata pada suatu interval dengan turunan sesaat di sebuah titik dalam.",
    ),
    vocabulary: [
      bi("Rolle's Theorem", "Teorema Rolle"),
      bi("Mean Value Theorem (MVT)", "Teorema Nilai Rata-Rata (MVT)"),
      bi("Secant slope", "Kemiringan garis sekan"),
      bi("Instantaneous rate of change", "Laju perubahan sesaat"),
      bi("Hypotheses", "Hipotesis"),
    ],
    concepts: [
      bi(
        "Rolle's Theorem is the special case where a continuous function on [a,b] is differentiable on (a,b) and f(a)=f(b). It guarantees a c in (a,b) with f'(c)=0.",
        "Teorema Rolle adalah kasus khusus saat fungsi kontinu pada [a,b], terdiferensialkan pada (a,b), dan f(a)=f(b). Teorema ini menjamin adanya c di (a,b) dengan f'(c)=0.",
      ),
      bi(
        "The Mean Value Theorem requires continuity on [a,b] and differentiability on (a,b). It guarantees that some interior tangent slope equals the secant slope across the whole interval.",
        "Teorema Nilai Rata-Rata mensyaratkan kontinuitas pada [a,b] dan diferensiabilitas pada (a,b). Teorema ini menjamin ada kemiringan garis singgung dalam yang sama dengan kemiringan garis sekan pada seluruh interval.",
      ),
      bi(
        "Geometrically, the tangent line at the MVT point is parallel to the secant line through (a,f(a)) and (b,f(b)).",
        "Secara geometri, garis singgung di titik MVT sejajar dengan garis sekan melalui (a,f(a)) dan (b,f(b)).",
      ),
      bi(
        "For motion, the theorem says that if position is continuous over a time interval and differentiable between its endpoints, then at some instant the instantaneous velocity equals the average velocity for that interval.",
        "Untuk gerak, teorema ini menyatakan bahwa jika posisi kontinu selama suatu selang waktu dan terdiferensialkan di antara kedua ujungnya, pada suatu saat kecepatan sesaat sama dengan kecepatan rata-rata selama selang tersebut.",
      ),
      bi(
        "The theorem guarantees existence, not a particular value of c. A function may have more than one such point.",
        "Teorema ini menjamin keberadaan, bukan nilai c tertentu. Sebuah fungsi dapat memiliki lebih dari satu titik yang memenuhi kesimpulan tersebut.",
      ),
    ],
    mustKnow: [
      bi(
        "Verify both hypotheses before using the MVT: continuity on [a,b] and differentiability on (a,b).",
        "Periksa kedua hipotesis sebelum memakai MVT: kontinu pada [a,b] dan terdiferensialkan pada (a,b).",
      ),
      bi(
        "The average rate of change is [f(b)-f(a)]/(b-a), and the conclusion is f'(c) equal to that rate for some a<c<b.",
        "Laju perubahan rata-rata adalah [f(b)-f(a)]/(b-a), dan kesimpulannya f'(c) sama dengan laju tersebut untuk suatu a<c<b.",
      ),
      bi(
        "Rolle's Theorem also requires equal endpoint values; its conclusion is a horizontal tangent somewhere inside.",
        "Teorema Rolle juga mensyaratkan nilai ujung yang sama; kesimpulannya terdapat garis singgung horizontal di suatu titik dalam.",
      ),
      bi(
        "A discontinuity or an interior corner may invalidate the theorem even if the endpoint values match.",
        "Diskontinuitas atau sudut di bagian dalam dapat menggagalkan penggunaan teorema, sekalipun nilai kedua ujung sama.",
      ),
    ],
    formulas: [
      bi(
        "Mean Value Theorem: f'(c) = [f(b)-f(a)]/(b-a) for some c in (a,b), if f is continuous on [a,b] and differentiable on (a,b).",
        "Teorema Nilai Rata-Rata: f'(c) = [f(b)-f(a)]/(b-a) untuk suatu c di (a,b), jika f kontinu pada [a,b] dan terdiferensialkan pada (a,b).",
      ),
      bi(
        "Rolle's Theorem: if, in addition, f(a)=f(b), then f'(c)=0 for some c in (a,b).",
        "Teorema Rolle: jika, selain itu, f(a)=f(b), maka f'(c)=0 untuk suatu c di (a,b).",
      ),
      bi(
        "Average rate of change on [a,b]: [f(b)-f(a)]/(b-a).",
        "Laju perubahan rata-rata pada [a,b]: [f(b)-f(a)]/(b-a).",
      ),
      bi(
        "For position s(t), average velocity on [a,b] is [s(b)-s(a)]/(b-a), and some instantaneous velocity s'(c) equals it.",
        "Untuk posisi s(t), kecepatan rata-rata pada [a,b] adalah [s(b)-s(a)]/(b-a), dan ada kecepatan sesaat s'(c) yang sama dengannya.",
      ),
    ],
    examples: [
      example(
        bi("Find the point guaranteed by the MVT", "Tentukan titik yang dijamin oleh MVT"),
        bi(
          "For f(x)=x^2 on [1,3], find c satisfying the Mean Value Theorem.",
          "Untuk f(x)=x^2 pada [1,3], tentukan c yang memenuhi Teorema Nilai Rata-Rata.",
        ),
        [
          bi(
            "The polynomial is continuous on [1,3] and differentiable on (1,3), so the MVT applies.",
            "Polinom ini kontinu pada [1,3] dan terdiferensialkan pada (1,3), sehingga MVT dapat digunakan.",
          ),
          bi(
            "Compute the secant slope: [f(3)-f(1)]/(3-1)=(9-1)/2=4.",
            "Hitung kemiringan sekan: [f(3)-f(1)]/(3-1)=(9-1)/2=4.",
          ),
          bi(
            "Set f'(c)=2c equal to 4. Then c=2, which lies in (1,3).",
            "Samakan f'(c)=2c dengan 4. Diperoleh c=2, yang berada di (1,3).",
          ),
        ],
        bi(
          "The MVT point is c=2.",
          "Titik MVT adalah c=2.",
        ),
      ),
      example(
        bi("Use Rolle's Theorem", "Gunakan Teorema Rolle"),
        bi(
          "Find the value guaranteed by Rolle's Theorem for f(x)=cos x on [0,2π].",
          "Tentukan nilai yang dijamin Teorema Rolle untuk f(x)=cos x pada [0,2π].",
        ),
        [
          bi(
            "Cosine is continuous on [0,2π] and differentiable on (0,2π). Also, f(0)=1=f(2π).",
            "Fungsi kosinus kontinu pada [0,2π] dan terdiferensialkan pada (0,2π). Selain itu, f(0)=1=f(2π).",
          ),
          bi(
            "Rolle's Theorem guarantees an interior c with f'(c)=0. Since f'(x)=-sin x, solve sin c=0.",
            "Teorema Rolle menjamin adanya c di bagian dalam dengan f'(c)=0. Karena f'(x)=-sin x, selesaikan sin c=0.",
          ),
          bi(
            "The only solution in (0,2π) is c=π.",
            "Satu-satunya solusi di (0,2π) adalah c=π.",
          ),
        ],
        bi(
          "The required point is c=π, where the tangent is horizontal.",
          "Titik yang diminta adalah c=π, tempat garis singgungnya horizontal.",
        ),
      ),
    ],
    questions: [
      mcq(
        "c4-42-01",
        bi(
          "Which conditions are required for the Mean Value Theorem on [a,b]?",
          "Syarat apa yang diperlukan untuk Teorema Nilai Rata-Rata pada [a,b]?",
        ),
        [
          ["a", bi("Continuous on [a,b] and differentiable on (a,b).", "Kontinu pada [a,b] dan terdiferensialkan pada (a,b).")],
          ["b", bi("Differentiable at every point of [a,b].", "Terdiferensialkan di setiap titik [a,b].")],
          ["c", bi("Equal endpoint values only.", "Hanya nilai kedua ujung yang harus sama.")],
          ["d", bi("Continuous only at the endpoints.", "Hanya kontinu di kedua ujung.")],
        ],
        "a",
        bi(
          "The standard MVT requires continuity on the closed interval and differentiability on its open interior.",
          "MVT standar mensyaratkan kontinuitas pada interval tertutup dan diferensiabilitas pada bagian dalamnya yang terbuka.",
        ),
      ),
      mcq(
        "c4-42-02",
        bi(
          "What does the MVT say about a tangent and a secant?",
          "Apa yang dinyatakan MVT tentang garis singgung dan garis sekan?",
        ),
        [
          ["a", bi("They have equal lengths.", "Keduanya memiliki panjang yang sama.")],
          ["b", bi("At some interior point, their slopes are equal.", "Di suatu titik dalam, kemiringannya sama.")],
          ["c", bi("They intersect at both endpoints.", "Keduanya berpotongan di kedua ujung.")],
          ["d", bi("The tangent slope is always zero.", "Kemiringan garis singgung selalu nol.")],
        ],
        "b",
        bi(
          "At some c in (a,b), the instantaneous derivative equals the average rate across [a,b], so the tangent is parallel to the secant.",
          "Untuk suatu c di (a,b), turunan sesaat sama dengan laju rata-rata pada [a,b], sehingga garis singgung sejajar dengan garis sekan.",
        ),
      ),
      mcq(
        "c4-42-03",
        bi(
          "Which extra condition changes the MVT into Rolle's Theorem?",
          "Syarat tambahan apa yang mengubah MVT menjadi Teorema Rolle?",
        ),
        [
          ["a", bi("f'(a)=f'(b)", "f'(a)=f'(b)")],
          ["b", bi("f(a)=f(b)", "f(a)=f(b)")],
          ["c", bi("f is constant on [a,b]", "f konstan pada [a,b]")],
          ["d", bi("f'(x) exists at the endpoints", "f'(x) ada di kedua ujung")],
        ],
        "b",
        bi(
          "Rolle's Theorem is the MVT with equal endpoint function values, making the secant slope zero.",
          "Teorema Rolle adalah MVT dengan nilai fungsi di kedua ujung sama, sehingga kemiringan sekan nol.",
        ),
      ),
      short(
        "c4-42-04",
        bi(
          "For f(x)=x^2 on [1,3], find the MVT point c.",
          "Untuk f(x)=x^2 pada [1,3], tentukan titik MVT c.",
        ),
        "2",
        bi(
          "The average slope is (9-1)/(3-1)=4. Solve f'(c)=2c=4 to get c=2.",
          "Kemiringan rata-ratanya (9-1)/(3-1)=4. Selesaikan f'(c)=2c=4 dan diperoleh c=2.",
        ),
      ),
      short(
        "c4-42-05",
        bi(
          "For f(x)=x^2-4x on [0,4], find the value c guaranteed by Rolle's Theorem.",
          "Untuk f(x)=x^2-4x pada [0,4], tentukan nilai c yang dijamin Teorema Rolle.",
        ),
        "2",
        bi(
          "The endpoint values are both 0. Since f'(x)=2x-4, the equation f'(c)=0 gives c=2.",
          "Nilai fungsi di kedua ujung sama-sama 0. Karena f'(x)=2x-4, persamaan f'(c)=0 menghasilkan c=2.",
        ),
      ),
      short(
        "c4-42-06",
        bi(
          "A car travels 120 km in 2 hours. By the MVT for position, what instantaneous speed must it have had at some time (in km/h)?",
          "Sebuah mobil menempuh 120 km dalam 2 jam. Menurut MVT untuk posisi, berapa kecepatan sesaat yang harus dicapai pada suatu saat (dalam km/jam)?",
        ),
        "60",
        bi(
          "Its average speed is 120/2=60 km/h. The MVT guarantees an instant when the instantaneous velocity equals this average rate.",
          "Kecepatan rata-ratanya 120/2=60 km/jam. MVT menjamin adanya saat ketika kecepatan sesaat sama dengan laju rata-rata ini.",
        ),
      ),
      tf(
        "c4-42-07",
        bi(
          "The MVT requires differentiability at the endpoints a and b.",
          "MVT mensyaratkan fungsi terdiferensialkan di kedua ujung a dan b.",
        ),
        false,
        bi(
          "Continuity is required at the endpoints. Differentiability is required only on the open interval (a,b).",
          "Kontinuitas diperlukan di kedua ujung. Diferensiabilitas hanya diperlukan pada interval terbuka (a,b).",
        ),
      ),
      tf(
        "c4-42-08",
        bi(
          "If f is continuous on [a,b], differentiable on (a,b), and f(a)=f(b), Rolle's Theorem guarantees f'(c)=0 for some interior c.",
          "Jika f kontinu pada [a,b], terdiferensialkan pada (a,b), dan f(a)=f(b), Teorema Rolle menjamin f'(c)=0 untuk suatu c di bagian dalam.",
        ),
        true,
        bi(
          "These are exactly the hypotheses and conclusion of Rolle's Theorem.",
          "Itulah hipotesis dan kesimpulan Teorema Rolle.",
        ),
      ),
      essay(
        "c4-42-09",
        bi(
          "Explain the Mean Value Theorem in geometric terms and list its hypotheses.",
          "Jelaskan Teorema Nilai Rata-Rata secara geometri dan sebutkan hipotesisnya.",
        ),
        bi(
          "If f is continuous on [a,b] and differentiable on (a,b), there is at least one c in (a,b) where the tangent slope f'(c) equals the secant slope [f(b)-f(a)]/(b-a). Thus the tangent at c is parallel to the secant through the interval's endpoints.",
          "Jika f kontinu pada [a,b] dan terdiferensialkan pada (a,b), ada setidaknya satu c di (a,b) sehingga kemiringan garis singgung f'(c) sama dengan kemiringan sekan [f(b)-f(a)]/(b-a). Jadi, garis singgung di c sejajar dengan garis sekan melalui kedua ujung interval.",
        ),
        [
          bi("Check continuity at every point of the closed interval [a,b].", "Periksa kontinuitas di setiap titik interval tertutup [a,b]."),
          bi("Check differentiability at every point of the open interval (a,b).", "Periksa diferensiabilitas di setiap titik interval terbuka (a,b)."),
          bi("Set an interior derivative f'(c) equal to the endpoint secant slope.", "Samakan turunan di suatu titik dalam f'(c) dengan kemiringan sekan dari kedua ujung."),
        ],
      ),
      essay(
        "c4-42-10",
        bi(
          "Explain why matching endpoint values alone are not enough to apply Rolle's Theorem.",
          "Jelaskan mengapa kesamaan nilai di kedua ujung saja belum cukup untuk menggunakan Teorema Rolle.",
        ),
        bi(
          "Rolle's Theorem also requires continuity on [a,b] and differentiability on (a,b). A jump, hole, or interior corner can prevent a horizontal tangent, even when the endpoint values are equal.",
          "Teorema Rolle juga mensyaratkan kontinuitas pada [a,b] dan diferensiabilitas pada (a,b). Lompatan, lubang, atau sudut di bagian dalam dapat membuat garis singgung horizontal tidak ada, meskipun nilai kedua ujung sama.",
        ),
        [
          bi("State the equal-endpoint condition f(a)=f(b).", "Nyatakan syarat nilai ujung yang sama, f(a)=f(b)."),
          bi("Add continuity on [a,b] and differentiability on (a,b).", "Tambahkan kontinuitas pada [a,b] dan diferensiabilitas pada (a,b)."),
          bi("Explain that all conditions are needed for the guaranteed interior point with f'(c)=0.", "Jelaskan bahwa semua syarat diperlukan untuk menjamin titik dalam dengan f'(c)=0."),
        ],
      ),
    ],
  },
  {
    slug: "derivative-graph-shape",
    number: "4.3",
    title: bi("How Derivatives Affect the Shape of a Graph", "Pengaruh Turunan terhadap Bentuk Grafik"),
    summary: bi(
      "Use the signs of the first and second derivatives to describe increasing and decreasing intervals, locate extrema, and analyze concavity and inflection points.",
      "Gunakan tanda turunan pertama dan kedua untuk menentukan interval naik-turun, mencari ekstrem, serta menganalisis kecekungan dan titik belok.",
    ),
    vocabulary: [
      bi("Increasing/decreasing interval", "Interval naik/turun"),
      bi("First Derivative Test", "Uji Turunan Pertama"),
      bi("Concavity", "Kecekungan"),
      bi("Inflection point", "Titik belok"),
      bi("Second Derivative Test", "Uji Turunan Kedua"),
    ],
    concepts: [
      bi(
        "If f'(x)>0 throughout an interval, f is increasing there; if f'(x)<0 throughout, f is decreasing there. A sign chart splits the domain at critical numbers and tests the derivative on each interval.",
        "Jika f'(x)>0 di seluruh suatu interval, f meningkat di sana; jika f'(x)<0, f menurun. Tabel tanda membagi domain pada bilangan-bilangan kritis lalu memeriksa tanda turunan di tiap interval.",
      ),
      bi(
        "At a critical number c, a change in f' from positive to negative gives a local maximum, while a change from negative to positive gives a local minimum. If the sign does not change, there is no local extremum.",
        "Di bilangan kritis c, perubahan tanda f' dari positif ke negatif menunjukkan maksimum lokal, sedangkan perubahan dari negatif ke positif menunjukkan minimum lokal. Jika tandanya tidak berubah, tidak ada ekstrem lokal.",
      ),
      bi(
        "If f''>0 on an interval, the graph is concave upward and its tangent slopes increase. If f''<0, it is concave downward and its tangent slopes decrease.",
        "Jika f''>0 pada suatu interval, grafik cekung ke atas dan kemiringan garis singgung meningkat. Jika f''<0, grafik cekung ke bawah dan kemiringan garis singgung menurun.",
      ),
      bi(
        "An inflection point is a point on the graph where concavity changes. Candidates occur where f''=0 or f'' does not exist, but a candidate is an inflection point only when the concavity actually changes.",
        "Titik belok adalah titik pada grafik tempat kecekungan berubah. Calon titik belok dapat terjadi saat f''=0 atau f'' tidak ada, tetapi calon itu menjadi titik belok hanya jika kecekungan benar-benar berubah.",
      ),
      bi(
        "At a critical number c where f'(c)=0, the Second Derivative Test gives a local minimum if f''(c)>0 and a local maximum if f''(c)<0. If f''(c)=0, the test gives no conclusion.",
        "Di bilangan kritis c dengan f'(c)=0, Uji Turunan Kedua menyatakan minimum lokal jika f''(c)>0 dan maksimum lokal jika f''(c)<0. Jika f''(c)=0, uji ini tidak memberi kesimpulan.",
      ),
    ],
    mustKnow: [
      bi(
        "Find intervals of increase and decrease by testing the sign of f' between critical numbers.",
        "Tentukan interval naik dan turun dengan memeriksa tanda f' di antara bilangan-bilangan kritis.",
      ),
      bi(
        "A zero of f' can be an extremum or a stationary inflection point; use a sign change or another valid test.",
        "Titik nol f' dapat menjadi ekstrem atau titik belok stasioner; periksa perubahan tanda atau gunakan uji lain yang sesuai.",
      ),
      bi(
        "A zero of f'' is only a candidate for an inflection point. Verify that concavity changes across it.",
        "Titik nol f'' hanya calon titik belok. Pastikan kecekungan berubah di kedua sisinya.",
      ),
      bi(
        "The Second Derivative Test is inconclusive when f''(c)=0, not proof that an extremum is absent.",
        "Uji Turunan Kedua tidak konklusif saat f''(c)=0, bukan bukti bahwa ekstrem tidak ada.",
      ),
    ],
    formulas: [
      bi(
        "Increasing on an interval when f'(x)>0; decreasing when f'(x)<0.",
        "Meningkat pada suatu interval jika f'(x)>0; menurun jika f'(x)<0.",
      ),
      bi(
        "First Derivative Test: + to - at c gives a local maximum; - to + gives a local minimum; no sign change gives neither.",
        "Uji Turunan Pertama: tanda + ke - di c memberi maksimum lokal; - ke + memberi minimum lokal; tanpa perubahan tanda berarti bukan keduanya.",
      ),
      bi(
        "Concave upward when f''(x)>0; concave downward when f''(x)<0.",
        "Cekung ke atas jika f''(x)>0; cekung ke bawah jika f''(x)<0.",
      ),
      bi(
        "Second Derivative Test at f'(c)=0: f''(c)>0 gives a local minimum; f''(c)<0 gives a local maximum.",
        "Uji Turunan Kedua saat f'(c)=0: f''(c)>0 memberi minimum lokal; f''(c)<0 memberi maksimum lokal.",
      ),
    ],
    examples: [
      example(
        bi("Combine derivative signs and concavity", "Gabungkan tanda turunan dan kecekungan"),
        bi(
          "Analyze increasing/decreasing intervals, local extrema, and concavity for f(x)=x^3-3x.",
          "Analisis interval naik-turun, ekstrem lokal, dan kecekungan f(x)=x^3-3x.",
        ),
        [
          bi(
            "Compute f'(x)=3x^2-3=3(x-1)(x+1). Its sign is positive on (-∞,-1) and (1,∞), and negative on (-1,1).",
            "Hitung f'(x)=3x^2-3=3(x-1)(x+1). Tandanya positif pada (-∞,-1) dan (1,∞), serta negatif pada (-1,1).",
          ),
          bi(
            "Thus f increases, decreases, then increases. The sign changes + to - at -1, so f(-1)=2 is a local maximum; it changes - to + at 1, so f(1)=-2 is a local minimum.",
            "Jadi f meningkat, menurun, lalu meningkat. Tanda berubah + ke - di -1, sehingga f(-1)=2 adalah maksimum lokal; tanda berubah - ke + di 1, sehingga f(1)=-2 adalah minimum lokal.",
          ),
          bi(
            "Since f''(x)=6x, the graph is concave downward for x<0 and upward for x>0. Concavity changes at 0, and f(0)=0.",
            "Karena f''(x)=6x, grafik cekung ke bawah untuk x<0 dan ke atas untuk x>0. Kecekungan berubah di 0, dan f(0)=0.",
          ),
        ],
        bi(
          "The local maximum is 2 at x=-1, the local minimum is -2 at x=1, and the inflection point is (0,0).",
          "Maksimum lokalnya 2 saat x=-1, minimum lokalnya -2 saat x=1, dan titik beloknya (0,0).",
        ),
      ),
      example(
        bi("Recognize a stationary inflection point", "Kenali titik belok stasioner"),
        bi(
          "Classify the critical point and concavity of f(x)=x^3 at x=0.",
          "Klasifikasikan titik kritis dan kecekungan f(x)=x^3 di x=0.",
        ),
        [
          bi(
            "The derivatives are f'(x)=3x^2 and f''(x)=6x. Thus f'(0)=0 and f''(0)=0.",
            "Turunannya f'(x)=3x^2 dan f''(x)=6x. Jadi f'(0)=0 dan f''(0)=0.",
          ),
          bi(
            "For x<0 and for x>0, f'(x)>0, so f is increasing on both sides and has no local maximum or minimum at 0.",
            "Untuk x<0 maupun x>0, f'(x)>0, sehingga f meningkat di kedua sisi dan tidak memiliki maksimum atau minimum lokal di 0.",
          ),
          bi(
            "The second derivative is negative for x<0 and positive for x>0. Concavity changes at 0, so the graph has an inflection point there.",
            "Turunan kedua negatif untuk x<0 dan positif untuk x>0. Kecekungan berubah di 0, sehingga grafik memiliki titik belok di sana.",
          ),
        ],
        bi(
          "The point (0,0) is a stationary inflection point, not a local extremum.",
          "Titik (0,0) adalah titik belok stasioner, bukan ekstrem lokal.",
        ),
      ),
    ],
    questions: [
      mcq(
        "c4-43-01",
        bi(
          "If f' changes from positive to negative at c, what happens at c?",
          "Jika f' berubah dari positif ke negatif di c, apa yang terjadi di c?",
        ),
        [
          ["a", bi("f has a local maximum.", "f memiliki maksimum lokal.")],
          ["b", bi("f has a local minimum.", "f memiliki minimum lokal.")],
          ["c", bi("f has an inflection point, necessarily.", "f pasti memiliki titik belok.")],
          ["d", bi("f has no local extremum.", "f tidak memiliki ekstrem lokal.")],
        ],
        "a",
        bi(
          "The function changes from increasing to decreasing, so the First Derivative Test gives a local maximum.",
          "Fungsi berubah dari meningkat menjadi menurun, sehingga Uji Turunan Pertama memberi maksimum lokal.",
        ),
      ),
      mcq(
        "c4-43-02",
        bi(
          "Where is f(x)=x^3 concave downward?",
          "Di mana f(x)=x^3 cekung ke bawah?",
        ),
        [
          ["a", bi("For x<0", "Untuk x<0")],
          ["b", bi("For x>0", "Untuk x>0")],
          ["c", bi("For all x", "Untuk semua x")],
          ["d", bi("Nowhere", "Tidak di mana pun")],
        ],
        "a",
        bi(
          "Here f''(x)=6x, which is negative when x<0.",
          "Di sini f''(x)=6x, yang bernilai negatif saat x<0.",
        ),
      ),
      mcq(
        "c4-43-03",
        bi(
          "At a critical number c with f'(c)=0 and f''(c)>0, what does the Second Derivative Test conclude?",
          "Di bilangan kritis c dengan f'(c)=0 dan f''(c)>0, apa kesimpulan Uji Turunan Kedua?",
        ),
        [
          ["a", bi("A local minimum", "Minimum lokal")],
          ["b", bi("A local maximum", "Maksimum lokal")],
          ["c", bi("An inflection point", "Titik belok")],
          ["d", bi("No possible conclusion, always", "Selalu tidak ada kesimpulan")],
        ],
        "a",
        bi(
          "Positive second derivative means the graph is concave upward near the critical point, giving a local minimum.",
          "Turunan kedua positif berarti grafik cekung ke atas di sekitar titik kritis, sehingga terjadi minimum lokal.",
        ),
      ),
      short(
        "c4-43-04",
        bi(
          "On what interval is f(x)=x^2-4x decreasing?",
          "Pada interval mana f(x)=x^2-4x menurun?",
        ),
        "(-infinity,2)",
        bi(
          "Since f'(x)=2x-4, the derivative is negative exactly when x<2.",
          "Karena f'(x)=2x-4, turunan bernilai negatif tepat saat x<2.",
        ),
      ),
      short(
        "c4-43-05",
        bi(
          "Find the x-coordinate of the inflection point of f(x)=x^3-3x.",
          "Tentukan koordinat x titik belok f(x)=x^3-3x.",
        ),
        "0",
        bi(
          "The second derivative is f''(x)=6x. It changes sign at x=0, so the inflection point has x-coordinate 0.",
          "Turunan keduanya f''(x)=6x. Tandanya berubah di x=0, sehingga koordinat x titik belok adalah 0.",
        ),
      ),
      short(
        "c4-43-06",
        bi(
          "Find the local minimum value of f(x)=x^2-6x+5.",
          "Tentukan nilai minimum lokal f(x)=x^2-6x+5.",
        ),
        "-4",
        bi(
          "Solve f'(x)=2x-6=0 to get x=3. Since f''(x)=2>0, this is a local minimum, and f(3)=9-18+5=-4.",
          "Selesaikan f'(x)=2x-6=0 dan diperoleh x=3. Karena f''(x)=2>0, titik ini minimum lokal, dengan f(3)=9-18+5=-4.",
        ),
      ),
      tf(
        "c4-43-07",
        bi(
          "If f'(c)=0, then f must have a local maximum or local minimum at c.",
          "Jika f'(c)=0, f pasti memiliki maksimum atau minimum lokal di c.",
        ),
        false,
        bi(
          "For f(x)=x^3, f'(0)=0 but the function increases through 0, so there is no local extremum there.",
          "Untuk f(x)=x^3, f'(0)=0 tetapi fungsi meningkat melewati 0, sehingga tidak ada ekstrem lokal di sana.",
        ),
      ),
      tf(
        "c4-43-08",
        bi(
          "If f''(c)=0, then c is an inflection point.",
          "Jika f''(c)=0, maka c adalah titik belok.",
        ),
        false,
        bi(
          "Concavity must change at c. For example, f(x)=x^4 has f''(0)=0 but stays concave upward on both sides.",
          "Kecekungan harus berubah di c. Contohnya, f(x)=x^4 memiliki f''(0)=0 tetapi tetap cekung ke atas di kedua sisi.",
        ),
      ),
      essay(
        "c4-43-09",
        bi(
          "Describe how to use a sign chart for f' to locate and classify local extrema.",
          "Jelaskan cara menggunakan tabel tanda f' untuk mencari dan mengklasifikasikan ekstrem lokal.",
        ),
        bi(
          "Find critical numbers, divide the domain into intervals, and test the sign of f' on each interval. At a critical number, a change from positive to negative gives a local maximum; a change from negative to positive gives a local minimum; no sign change gives neither.",
          "Tentukan bilangan kritis, bagi domain menjadi beberapa interval, lalu uji tanda f' pada setiap interval. Di bilangan kritis, perubahan positif ke negatif memberi maksimum lokal; perubahan negatif ke positif memberi minimum lokal; tanpa perubahan tanda berarti bukan keduanya.",
        ),
        [
          bi("Find points in the domain where f'=0 or f' is undefined.", "Cari titik dalam domain saat f'=0 atau f' tidak terdefinisi."),
          bi("Test the sign of f' in each interval between those points.", "Uji tanda f' di setiap interval di antara titik-titik tersebut."),
          bi("Use the sign change on each side of a critical number to classify it.", "Gunakan perubahan tanda di kedua sisi bilangan kritis untuk mengklasifikasikannya."),
        ],
      ),
      essay(
        "c4-43-10",
        bi(
          "Explain how to verify an inflection point and distinguish it from a mere zero of f''.",
          "Jelaskan cara memastikan titik belok dan membedakannya dari sekadar titik nol f''.",
        ),
        bi(
          "A zero or undefined value of f'' is only a candidate. Check the sign of f'' on intervals to either side: the graph has an inflection point only if concavity changes from upward to downward or from downward to upward there.",
          "Nilai f'' yang nol atau tidak terdefinisi hanya merupakan calon. Periksa tanda f'' pada interval di kedua sisi: grafik memiliki titik belok hanya jika kecekungan berubah dari atas ke bawah atau sebaliknya.",
        ),
        [
          bi("Find candidate x-values where f''=0 or f'' is undefined.", "Tentukan calon nilai x saat f''=0 atau f'' tidak terdefinisi."),
          bi("Choose a test value on each side and determine the sign of f''.", "Pilih nilai uji di tiap sisi dan tentukan tanda f''."),
          bi("Confirm a sign change, then use the function value to locate the point on the graph.", "Pastikan terjadi perubahan tanda, lalu gunakan nilai fungsi untuk menentukan titik pada grafik."),
        ],
      ),
    ],
  },
  {
    slug: "indeterminate-forms-lhopital",
    number: "4.4",
    title: bi("Indeterminate Forms and L'Hôpital's Rule", "Bentuk Tak Tentu dan Aturan L'Hôpital"),
    summary: bi(
      "Recognize indeterminate quotient forms, apply L'Hôpital's Rule only when its hypotheses and form requirements hold, and rewrite other indeterminate forms as quotients.",
      "Kenali bentuk bagi tak tentu, gunakan Aturan L'Hôpital hanya jika hipotesis dan syarat bentuknya terpenuhi, serta ubah bentuk tak tentu lain menjadi bentuk bagi.",
    ),
    vocabulary: [
      bi("Indeterminate form", "Bentuk tak tentu"),
      bi("L'Hôpital's Rule", "Aturan L'Hôpital"),
      bi("Quotient form", "Bentuk hasil bagi"),
      bi("Punctured interval", "Interval berlubang"),
      bi("Logarithmic transformation", "Transformasi logaritmik"),
    ],
    concepts: [
      bi(
        "The forms 0/0 and ∞/∞ are indeterminate: the form alone does not determine the limit. Under L'Hôpital's Rule, differentiate the numerator and denominator separately, then evaluate the resulting limit if the rule's conditions hold.",
        "Bentuk 0/0 dan ∞/∞ bersifat tak tentu: bentuknya saja tidak menentukan nilai limit. Dengan Aturan L'Hôpital, turunkan pembilang dan penyebut secara terpisah, lalu hitung limit hasilnya jika syarat aturan terpenuhi.",
      ),
      bi(
        "For a limit as x approaches a, the functions must be differentiable near a on a punctured interval, the denominator derivative must not vanish there, and the derivative quotient must have a limit (finite or infinite). The corresponding one-sided or infinite-limit version uses the analogous conditions.",
        "Untuk limit saat x mendekati a, fungsi harus terdiferensialkan di sekitar a pada interval berlubang, turunan penyebut tidak boleh nol di sana, dan hasil bagi turunannya harus memiliki limit (hingga atau tak hingga). Versi limit satu sisi atau limit di tak hingga memakai syarat yang serupa.",
      ),
      bi(
        "Do not apply the rule just because a quotient is present. First verify that direct substitution gives 0/0 or ∞/∞; if not, use ordinary limit laws or rewrite the expression.",
        "Jangan menerapkan aturan hanya karena ada bentuk bagi. Pastikan substitusi langsung menghasilkan 0/0 atau ∞/∞; jika tidak, gunakan hukum limit biasa atau ubah bentuk ekspresinya.",
      ),
      bi(
        "The product form 0·∞ can be rewritten as a quotient. The difference form ∞-∞ may need a common denominator or algebraic simplification. The power forms 1^∞, 0^0, and ∞^0 can be handled by setting y=f(x)^{g(x)}, taking ln y=g(x)ln f(x), and evaluating that product or quotient limit.",
        "Bentuk hasil kali 0·∞ dapat diubah menjadi bentuk bagi. Bentuk selisih ∞-∞ mungkin perlu disatukan dengan penyebut bersama atau disederhanakan secara aljabar. Bentuk pangkat 1^∞, 0^0, dan ∞^0 dapat ditangani dengan menetapkan y=f(x)^{g(x)}, lalu mengambil ln y=g(x)ln f(x) dan menghitung limit hasil kali atau hasil baginya.",
      ),
      bi(
        "The rule may be applied again if the new quotient is still 0/0 or ∞/∞ and the conditions remain valid. Differentiating a quotient is not the quotient rule: differentiate its numerator and denominator separately.",
        "Aturan dapat diterapkan lagi jika hasil bagi baru tetap berbentuk 0/0 atau ∞/∞ dan syaratnya masih berlaku. Ini bukan aturan turunan hasil bagi: turunkan pembilang dan penyebut secara terpisah.",
      ),
    ],
    mustKnow: [
      bi(
        "Check the form by substitution before using L'Hôpital's Rule. It directly covers 0/0 and ∞/∞, not every quotient.",
        "Periksa bentuknya dengan substitusi sebelum memakai Aturan L'Hôpital. Aturan ini langsung berlaku untuk 0/0 dan ∞/∞, bukan semua bentuk bagi.",
      ),
      bi(
        "Differentiate the numerator and denominator separately; do not differentiate their quotient.",
        "Turunkan pembilang dan penyebut secara terpisah; jangan menurunkan hasil baginya.",
      ),
      bi(
        "After one application, check the new limit's form and whether another application is justified.",
        "Setelah satu kali penerapan, periksa bentuk limit baru dan apakah aturan boleh digunakan lagi.",
      ),
      bi(
        "Convert 0·∞, ∞-∞, and indeterminate powers to suitable quotient limits before applying the rule.",
        "Ubah bentuk 0·∞, ∞-∞, dan bentuk pangkat tak tentu menjadi limit hasil bagi yang sesuai sebelum menggunakan aturan.",
      ),
    ],
    formulas: [
      bi(
        "If f(x)→0 and g(x)→0, or |f(x)| and |g(x)|→∞, and the rule's differentiability and nonzero-denominator-derivative conditions hold, then lim f(x)/g(x) = lim f'(x)/g'(x) when the latter limit exists (possibly as ±∞).",
        "Jika f(x)→0 dan g(x)→0, atau |f(x)| dan |g(x)|→∞, serta terpenuhi syarat diferensiabilitas dan turunan penyebut tak nol, maka lim f(x)/g(x) = lim f'(x)/g'(x) jika limit di kanan ada (termasuk kemungkinan ±∞).",
      ),
      bi(
        "Product form: f(x)g(x) with 0·∞ can be rewritten as f(x)/(1/g(x)) or g(x)/(1/f(x)), choosing a useful quotient.",
        "Bentuk hasil kali: f(x)g(x) dengan 0·∞ dapat ditulis sebagai f(x)/(1/g(x)) atau g(x)/(1/f(x)); pilih hasil bagi yang mudah dihitung.",
      ),
      bi(
        "Power form: if y=f(x)^{g(x)}>0, then ln y=g(x)ln f(x); evaluate lim ln y and exponentiate the result.",
        "Bentuk pangkat: jika y=f(x)^{g(x)}>0, maka ln y=g(x)ln f(x); hitung lim ln y lalu eksponensialkan hasilnya.",
      ),
      bi(
        "Useful derivative reminder: (ln x)'=1/x, (e^x)'=e^x, and (sin x)'=cos x.",
        "Pengingat turunan: (ln x)'=1/x, (e^x)'=e^x, dan (sin x)'=cos x.",
      ),
    ],
    examples: [
      example(
        bi("Evaluate a 0/0 limit", "Hitung limit berbentuk 0/0"),
        bi(
          "Find lim as x→0 of (e^(2x)-1)/x.",
          "Tentukan lim saat x→0 dari (e^(2x)-1)/x.",
        ),
        [
          bi(
            "Substitution gives (1-1)/0, the indeterminate form 0/0. The numerator and denominator are differentiable near 0, and the derivative of the denominator is 1.",
            "Substitusi menghasilkan (1-1)/0, yaitu bentuk tak tentu 0/0. Pembilang dan penyebut terdiferensialkan di sekitar 0, dan turunan penyebut adalah 1.",
          ),
          bi(
            "Apply L'Hôpital's Rule: the derivative quotient is (2e^(2x))/1.",
            "Terapkan Aturan L'Hôpital: hasil bagi turunannya adalah (2e^(2x))/1.",
          ),
          bi(
            "Evaluate at x=0: 2e^0=2.",
            "Hitung saat x=0: 2e^0=2.",
          ),
        ],
        bi(
          "The limit is 2.",
          "Nilai limitnya adalah 2.",
        ),
      ),
      example(
        bi("Rewrite a product before applying the rule", "Ubah hasil kali sebelum memakai aturan"),
        bi(
          "Find lim as x→0+ of x ln x.",
          "Tentukan lim saat x→0+ dari x ln x.",
        ),
        [
          bi(
            "As x→0+, x→0 and ln x→-∞, so direct substitution gives the indeterminate product 0·(-∞). Rewrite it as ln x/(1/x).",
            "Saat x→0+, x→0 dan ln x→-∞, sehingga substitusi langsung menghasilkan bentuk tak tentu 0·(-∞). Tulis ulang sebagai ln x/(1/x).",
          ),
          bi(
            "The quotient is ∞/∞ in magnitude. Apply L'Hôpital's Rule: (1/x)/(-1/x^2)=-x.",
            "Hasil baginya berbentuk ∞/∞ dalam nilai mutlak. Terapkan Aturan L'Hôpital: (1/x)/(-1/x^2)=-x.",
          ),
          bi(
            "Now let x→0+. The expression -x tends to 0.",
            "Sekarang ambil x→0+. Ekspresi -x mendekati 0.",
          ),
        ],
        bi(
          "The limit is 0, approached from below.",
          "Nilai limitnya adalah 0, dan nilainya didekati dari bawah.",
        ),
      ),
    ],
    questions: [
      mcq(
        "c4-44-01",
        bi(
          "Which two forms allow direct use of L'Hôpital's Rule?",
          "Dua bentuk mana yang memungkinkan Aturan L'Hôpital langsung digunakan?",
        ),
        [
          ["a", bi("0/0 and ∞/∞", "0/0 dan ∞/∞")],
          ["b", bi("0·∞ and 1^∞", "0·∞ dan 1^∞")],
          ["c", bi("∞-∞ and 0/1", "∞-∞ dan 0/1")],
          ["d", bi("1/0 and 0/∞", "1/0 dan 0/∞")],
        ],
        "a",
        bi(
          "The rule directly applies only to quotient limits of the forms 0/0 or ∞/∞, subject to its hypotheses.",
          "Aturan ini langsung berlaku hanya untuk limit hasil bagi berbentuk 0/0 atau ∞/∞, dengan tetap memenuhi hipotesisnya.",
        ),
      ),
      mcq(
        "c4-44-02",
        bi(
          "What is lim as x→∞ of (ln x)/x?",
          "Berapakah lim saat x→∞ dari (ln x)/x?",
        ),
        [
          ["a", bi("0", "0")],
          ["b", bi("1", "1")],
          ["c", bi("∞", "∞")],
          ["d", bi("The limit does not exist.", "Limitnya tidak ada.")],
        ],
        "a",
        bi(
          "This is ∞/∞. L'Hôpital's Rule gives (1/x)/1=1/x, which tends to 0.",
          "Bentuknya ∞/∞. Aturan L'Hôpital memberi (1/x)/1=1/x, yang mendekati 0.",
        ),
      ),
      mcq(
        "c4-44-03",
        bi(
          "After rewriting x ln x as ln x/(1/x), what form occurs as x→0+?",
          "Setelah menulis ulang x ln x menjadi ln x/(1/x), bentuk apa yang muncul saat x→0+?",
        ),
        [
          ["a", bi("0/0", "0/0")],
          ["b", bi("∞/∞ in magnitude", "∞/∞ dalam nilai mutlak")],
          ["c", bi("1/∞", "1/∞")],
          ["d", bi("A determinate finite quotient", "Hasil bagi hingga yang sudah tentu")],
        ],
        "b",
        bi(
          "Both ln x and 1/x tend to positive infinity in magnitude as x approaches 0 from the right.",
          "Baik ln x maupun 1/x membesar tanpa batas dalam nilai mutlak saat x mendekati 0 dari kanan.",
        ),
      ),
      short(
        "c4-44-04",
        bi(
          "Find lim as x→0 of (sin x)/x.",
          "Tentukan lim saat x→0 dari (sin x)/x.",
        ),
        "1",
        bi(
          "This is 0/0. L'Hôpital's Rule gives lim cos x/1=cos 0=1.",
          "Bentuknya 0/0. Aturan L'Hôpital memberi lim cos x/1=cos 0=1.",
        ),
      ),
      short(
        "c4-44-05",
        bi(
          "Find lim as x→0 of (e^(3x)-1)/x.",
          "Tentukan lim saat x→0 dari (e^(3x)-1)/x.",
        ),
        "3",
        bi(
          "The form is 0/0. Differentiating the numerator and denominator gives 3e^(3x)/1, whose limit is 3.",
          "Bentuknya 0/0. Menurunkan pembilang dan penyebut memberi 3e^(3x)/1, dengan limit 3.",
        ),
      ),
      short(
        "c4-44-06",
        bi(
          "Find lim as x→∞ of x/(x^2+1).",
          "Tentukan lim saat x→∞ dari x/(x^2+1).",
        ),
        "0",
        bi(
          "The form is ∞/∞. One application gives 1/(2x), which tends to 0.",
          "Bentuknya ∞/∞. Satu kali penerapan memberi 1/(2x), yang mendekati 0.",
        ),
      ),
      tf(
        "c4-44-07",
        bi(
          "L'Hôpital's Rule can be applied to any quotient limit, even if substitution gives a nonindeterminate form.",
          "Aturan L'Hôpital dapat diterapkan pada setiap limit hasil bagi, sekalipun substitusi menghasilkan bentuk yang tidak tak tentu.",
        ),
        false,
        bi(
          "The original quotient must have form 0/0 or ∞/∞, and the differentiability and limit hypotheses must also hold.",
          "Hasil bagi awal harus berbentuk 0/0 atau ∞/∞, dan hipotesis diferensiabilitas serta limitnya juga harus terpenuhi.",
        ),
      ),
      tf(
        "c4-44-08",
        bi(
          "The product form 0·∞ may be rewritten as a quotient to create a form suitable for L'Hôpital's Rule.",
          "Bentuk hasil kali 0·∞ dapat diubah menjadi hasil bagi agar sesuai untuk Aturan L'Hôpital.",
        ),
        true,
        bi(
          "For example, x ln x can be written as ln x/(1/x) when x→0+.",
          "Contohnya, x ln x dapat ditulis sebagai ln x/(1/x) saat x→0+.",
        ),
      ),
      essay(
        "c4-44-09",
        bi(
          "Explain the checks and steps needed before and during an application of L'Hôpital's Rule.",
          "Jelaskan pemeriksaan dan langkah yang diperlukan sebelum dan saat menerapkan Aturan L'Hôpital.",
        ),
        bi(
          "First substitute to confirm the quotient is 0/0 or ∞/∞. Verify differentiability near the point and that the denominator derivative is nonzero in the relevant punctured interval. Differentiate numerator and denominator separately, then evaluate the new limit. Recheck its form before repeating the rule.",
          "Pertama, lakukan substitusi untuk memastikan hasil bagi berbentuk 0/0 atau ∞/∞. Pastikan fungsi terdiferensialkan di sekitar titik dan turunan penyebut tidak nol pada interval berlubang yang sesuai. Turunkan pembilang dan penyebut secara terpisah, lalu hitung limit baru. Periksa kembali bentuknya sebelum mengulang aturan.",
        ),
        [
          bi("Substitute first and identify the indeterminate quotient form.", "Lakukan substitusi terlebih dahulu dan kenali bentuk hasil bagi tak tentu."),
          bi("Check differentiability and the nonzero derivative of the denominator near the limit point.", "Periksa diferensiabilitas dan turunan penyebut yang tidak nol di sekitar titik limit."),
          bi("Differentiate numerator and denominator separately, evaluate, and verify any repeated application.", "Turunkan pembilang dan penyebut secara terpisah, hitung limitnya, dan pastikan syarat terpenuhi jika aturan diulang."),
        ],
      ),
      essay(
        "c4-44-10",
        bi(
          "Describe how logarithms help evaluate an indeterminate power such as 1^∞.",
          "Jelaskan bagaimana logaritma membantu menghitung bentuk pangkat tak tentu seperti 1^∞.",
        ),
        bi(
          "Set y=f(x)^{g(x)} and take logarithms to obtain ln y=g(x)ln f(x). Evaluate the limit of this product, rewriting it as a quotient if needed and using L'Hôpital's Rule only for 0/0 or ∞/∞. If ln y tends to L, then y tends to e^L.",
          "Tetapkan y=f(x)^{g(x)} lalu ambil logaritma sehingga ln y=g(x)ln f(x). Hitung limit hasil kali ini, ubah menjadi hasil bagi jika perlu, dan gunakan Aturan L'Hôpital hanya untuk 0/0 atau ∞/∞. Jika ln y mendekati L, maka y mendekati e^L.",
        ),
        [
          bi("Take the natural logarithm of the variable power and simplify ln y.", "Ambil logaritma natural dari bentuk berpangkat dan sederhanakan ln y."),
          bi("Evaluate the resulting limit, converting it to a suitable quotient when necessary.", "Hitung limit yang dihasilkan, ubah menjadi hasil bagi yang sesuai bila perlu."),
          bi("Exponentiate the limiting logarithm to recover the limit of y.", "Eksponensialkan limit logaritma untuk memperoleh limit y."),
        ],
      ),
    ],
  },
];
