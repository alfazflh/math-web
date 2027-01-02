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

export const chapterSeven: Subchapter[] = [
  {
    slug: "integration-by-parts",
    number: "7.1",
    title: bi("Integration by Parts", "Integral Parsial"),
    summary: bi(
      "Use the product rule in reverse to integrate products, choose factors whose derivatives simplify the work, and apply the same idea to definite integrals.",
      "Balikkan aturan hasil kali untuk mengintegralkan perkalian fungsi, pilih faktor yang turunannya menyederhanakan perhitungan, lalu terapkan cara yang sama pada integral tentu.",
    ),
    vocabulary: [
      bi("Integration by parts", "Integral parsial"),
      bi("Integrand", "Integran"),
      bi("Antiderivative", "Antiturunan"),
      bi("Definite integral", "Integral tentu"),
      bi("Cyclic integral", "Integral siklik"),
    ],
    concepts: [
      bi(
        "Integration by parts reverses the product rule. In a product $u(x)v(x)$, differentiate the factor $u$ and integrate the differential $dv$; the remaining integral contains $v\\,du$.",
        "Integral parsial membalikkan aturan hasil kali. Pada perkalian $u(x)v(x)$, turunkan faktor $u$ dan integralkan diferensial $dv$; integral sisanya memuat $v\\,du$.",
      ),
      bi(
        "Choose $u$ so that differentiating it makes it simpler, and choose $dv$ so that it has an elementary antiderivative. The order inverse trigonometric, logarithmic, algebraic, exponential, then trigonometric functions is a useful starting heuristic, not a rule that overrides the actual integral.",
        "Pilih $u$ yang menjadi lebih sederhana setelah diturunkan, dan pilih $dv$ yang memiliki antiturunan elementer. Urutan fungsi invers trigonometri, logaritma, aljabar, eksponensial, lalu trigonometri dapat menjadi pedoman awal, tetapi bukan aturan yang mengalahkan bentuk integral sebenarnya.",
      ),
      bi(
        "For a definite integral, evaluate the boundary term $uv$ at both endpoints before subtracting the remaining integral. Do not add $+C$ to a definite integral.",
        "Untuk integral tentu, hitung suku batas $uv$ pada kedua ujung sebelum mengurangkan integral sisanya. Jangan menambahkan $+C$ pada integral tentu.",
      ),
      bi(
        "Some products of exponential and trigonometric functions return to the original integral after two applications. Name that unknown integral, solve the resulting algebraic equation for it, and include one constant of integration in the final antiderivative.",
        "Beberapa perkalian fungsi eksponensial dan trigonometri kembali menghasilkan integral semula setelah dua kali penerapan. Namai integral tak diketahui itu, selesaikan persamaan aljabarnya, lalu tambahkan satu konstanta integrasi pada antiturunan akhir.",
      ),
    ],
    mustKnow: [
      bi(
        "Set $u$ and $dv$ so that $du$ is simpler and $v=\\int dv$ is easy to find.",
        "Pilih $u$ dan $dv$ agar $du$ lebih sederhana dan $v=\\int dv$ mudah ditentukan.",
      ),
      bi(
        "Check the signs when integrating trigonometric factors, such as $\\int\\sin x\\,dx=-\\cos x$.",
        "Periksa tanda saat mengintegralkan faktor trigonometri, misalnya $\\int\\sin x\\,dx=-\\cos x$.",
      ),
      bi(
        "When parts produces the original integral, collect like integrals on one side and solve for the unknown.",
        "Jika integral parsial menghasilkan integral semula, kumpulkan integral sejenis di satu sisi lalu selesaikan nilai yang belum diketahui.",
      ),
      bi(
        "For a definite integral, use $[uv]_a^b= u(b)v(b)-u(a)v(a)$ and keep the original bounds on the remaining integral.",
        "Untuk integral tentu, gunakan $[uv]_a^b=u(b)v(b)-u(a)v(a)$ dan pertahankan batas semula pada integral sisanya.",
      ),
    ],
    formulas: [
      bi(
        "Indefinite integration by parts: $\\displaystyle\\int u\\,dv=uv-\\int v\\,du$.",
        "Integral parsial tak tentu: $\\displaystyle\\int u\\,dv=uv-\\int v\\,du$.",
      ),
      bi(
        "Definite integration by parts: $\\displaystyle\\int_a^b u(x)v'(x)\\,dx=[u(x)v(x)]_a^b-\\int_a^b v(x)u'(x)\\,dx$.",
        "Integral parsial tentu: $\\displaystyle\\int_a^b u(x)v'(x)\\,dx=[u(x)v(x)]_a^b-\\int_a^b v(x)u'(x)\\,dx$.",
      ),
      bi(
        "A useful choice heuristic for $u$: inverse trigonometric, logarithmic, algebraic, exponential, trigonometric. Check that it actually simplifies the remaining integral.",
        "Pedoman awal untuk memilih $u$: invers trigonometri, logaritma, aljabar, eksponensial, trigonometri. Pastikan pilihan itu memang menyederhanakan integral sisanya.",
      ),
    ],
    examples: [
      example(
        bi("A polynomial times a trigonometric function", "Polinom dikalikan fungsi trigonometri"),
        bi(
          "Evaluate $\\displaystyle\\int x\\sin x\\,dx$.",
          "Hitung $\\displaystyle\\int x\\sin x\\,dx$.",
        ),
        [
          bi(
            "Set $u=x$ and $dv=\\sin x\\,dx$. Then $du=dx$ and $v=-\\cos x$.",
            "Ambil $u=x$ dan $dv=\\sin x\\,dx$. Maka $du=dx$ dan $v=-\\cos x$.",
          ),
          bi(
            "Apply the formula: $\\int x\\sin x\\,dx=-x\\cos x+\\int\\cos x\\,dx$.",
            "Terapkan rumus: $\\int x\\sin x\\,dx=-x\\cos x+\\int\\cos x\\,dx$.",
          ),
          bi(
            "Integrate the remaining term: $\\int\\cos x\\,dx=\\sin x$.",
            "Integralkan suku yang tersisa: $\\int\\cos x\\,dx=\\sin x$.",
          ),
        ],
        bi(
          "$\\displaystyle\\int x\\sin x\\,dx=-x\\cos x+\\sin x+C$.",
          "$\\displaystyle\\int x\\sin x\\,dx=-x\\cos x+\\sin x+C$.",
        ),
      ),
      example(
        bi("Repeat parts for a higher power", "Ulangi integral parsial untuk pangkat yang lebih tinggi"),
        bi(
          "Evaluate $\\displaystyle\\int t^2e^t\\,dt$.",
          "Hitung $\\displaystyle\\int t^2e^t\\,dt$.",
        ),
        [
          bi(
            "First take $u=t^2$ and $dv=e^t\\,dt$. Then $du=2t\\,dt$ and $v=e^t$, so $\\int t^2e^t\\,dt=t^2e^t-2\\int te^t\\,dt$.",
            "Pertama, ambil $u=t^2$ dan $dv=e^t\\,dt$. Maka $du=2t\\,dt$ dan $v=e^t$, sehingga $\\int t^2e^t\\,dt=t^2e^t-2\\int te^t\\,dt$.",
          ),
          bi(
            "For the remaining integral, take $u=t$ and $dv=e^t\\,dt$. This gives $\\int te^t\\,dt=te^t-e^t$.",
            "Untuk integral sisanya, ambil $u=t$ dan $dv=e^t\\,dt$. Hasilnya $\\int te^t\\,dt=te^t-e^t$.",
          ),
          bi(
            "Substitute that result and collect terms: $t^2e^t-2(te^t-e^t)=e^t(t^2-2t+2)$.",
            "Substitusikan hasil itu dan gabungkan suku: $t^2e^t-2(te^t-e^t)=e^t(t^2-2t+2)$.",
          ),
        ],
        bi(
          "$\\displaystyle\\int t^2e^t\\,dt=e^t(t^2-2t+2)+C$.",
          "$\\displaystyle\\int t^2e^t\\,dt=e^t(t^2-2t+2)+C$.",
        ),
      ),
      example(
        bi("A logarithm with no visible product", "Logaritma tanpa perkalian yang tampak"),
        bi(
          "Evaluate $\\displaystyle\\int\\ln x\\,dx$ for $x>0$.",
          "Hitung $\\displaystyle\\int\\ln x\\,dx$ untuk $x>0$.",
        ),
        [
          bi(
            "Write the integrand as $\\ln x\\cdot1$. Choose $u=\\ln x$ and $dv=dx$, so $du=\\frac{1}{x}\\,dx$ and $v=x$.",
            "Tulis integrannya sebagai $\\ln x\\cdot1$. Pilih $u=\\ln x$ dan $dv=dx$, sehingga $du=\\frac{1}{x}\\,dx$ dan $v=x$.",
          ),
          bi(
            "Apply parts: $\\int\\ln x\\,dx=x\\ln x-\\int x\\frac{1}{x}\\,dx$.",
            "Terapkan integral parsial: $\\int\\ln x\\,dx=x\\ln x-\\int x\\frac{1}{x}\\,dx$.",
          ),
          bi(
            "Simplify the remaining integrand to $1$ and integrate: $x\\ln x-\\int1\\,dx=x\\ln x-x+C$.",
            "Sederhanakan integran yang tersisa menjadi $1$ lalu integralkan: $x\\ln x-\\int1\\,dx=x\\ln x-x+C$.",
          ),
        ],
        bi(
          "$\\displaystyle\\int\\ln x\\,dx=x\\ln x-x+C$ for $x>0$.",
          "$\\displaystyle\\int\\ln x\\,dx=x\\ln x-x+C$ untuk $x>0$.",
        ),
      ),
      example(
        bi("A definite integral with an inverse tangent", "Integral tentu dengan fungsi invers tangen"),
        bi(
          "Evaluate $\\displaystyle\\int_0^1\\arctan x\\,dx$.",
          "Hitung $\\displaystyle\\int_0^1\\arctan x\\,dx$.",
        ),
        [
          bi(
            "Choose $u=\\arctan x$ and $dv=dx$. Then $du=\\frac{1}{1+x^2}\\,dx$ and $v=x$.",
            "Pilih $u=\\arctan x$ dan $dv=dx$. Maka $du=\\frac{1}{1+x^2}\\,dx$ dan $v=x$.",
          ),
          bi(
            "Use definite parts: $\\int_0^1\\arctan x\\,dx=[x\\arctan x]_0^1-\\int_0^1\\frac{x}{1+x^2}\\,dx=\\frac{\\pi}{4}-\\int_0^1\\frac{x}{1+x^2}\\,dx$.",
            "Gunakan integral parsial tentu: $\\int_0^1\\arctan x\\,dx=[x\\arctan x]_0^1-\\int_0^1\\frac{x}{1+x^2}\\,dx=\\frac{\\pi}{4}-\\int_0^1\\frac{x}{1+x^2}\\,dx$.",
          ),
          bi(
            "In the remaining integral, let $w=1+x^2$, so $dw=2x\\,dx$ and the bounds change from $1$ to $2$. Thus it equals $\\frac12\\ln2$.",
            "Pada integral sisanya, gunakan $w=1+x^2$, sehingga $dw=2x\\,dx$ dan batas berubah dari $1$ ke $2$. Jadi nilainya $\\frac12\\ln2$.",
          ),
        ],
        bi(
          "$\\displaystyle\\int_0^1\\arctan x\\,dx=\\frac{\\pi}{4}-\\frac12\\ln2$.",
          "$\\displaystyle\\int_0^1\\arctan x\\,dx=\\frac{\\pi}{4}-\\frac12\\ln2$.",
        ),
      ),
    ],
    questions: [
      mcq(
        "c7-1-01",
        bi(
          "Which identity gives the integration-by-parts formula for $\\int u\\,dv$?",
          "Identitas mana yang menghasilkan rumus integral parsial untuk $\\int u\\,dv$?",
        ),
        [
          ["a", bi("$uv+\\int v\\,du$", "$uv+\\int v\\,du$")],
          ["b", bi("$uv-\\int v\\,du$", "$uv-\\int v\\,du$")],
          ["c", bi("$u\\,dv-v\\,du$", "$u\\,dv-v\\,du$")],
          ["d", bi("$\\int u\\,dv=\\int v\\,du$", "$\\int u\\,dv=\\int v\\,du$")],
        ],
        "b",
        bi(
          "The product rule rearranges to $\\int u\\,dv=uv-\\int v\\,du$.",
          "Aturan hasil kali dapat disusun menjadi $\\int u\\,dv=uv-\\int v\\,du$.",
        ),
      ),
      mcq(
        "c7-1-02",
        bi(
          "For $\\int x e^x\\,dx$, which choice makes the remaining integral simpler?",
          "Untuk $\\int x e^x\\,dx$, pilihan mana yang menyederhanakan integral sisanya?",
        ),
        [
          ["a", bi("$u=e^x$, $dv=x\\,dx$", "$u=e^x$, $dv=x\\,dx$")],
          ["b", bi("$u=x$, $dv=e^x\\,dx$", "$u=x$, $dv=e^x\\,dx$")],
          ["c", bi("$u=xe^x$, $dv=dx$", "$u=xe^x$, $dv=dx$")],
          ["d", bi("$u=1$, $dv=xe^x\\,dx$", "$u=1$, $dv=xe^x\\,dx$")],
        ],
        "b",
        bi(
          "With $u=x$, differentiation removes the polynomial factor, while $e^x$ is easy to integrate.",
          "Dengan $u=x$, turunan menghilangkan faktor polinom, sedangkan $e^x$ mudah diintegralkan.",
        ),
      ),
      mcq(
        "c7-1-03",
        bi(
          "After two integrations by parts, suppose the unknown integral $I$ satisfies $I=K-I$. What is $I$?",
          "Setelah dua kali integral parsial, misalkan integral tak diketahui $I$ memenuhi $I=K-I$. Berapakah $I$?",
        ),
        [
          ["a", bi("$K$", "$K$")],
          ["b", bi("$-K$", "$-K$")],
          ["c", bi("$K/2$", "$K/2$")],
          ["d", bi("$2K$", "$2K$")],
        ],
        "c",
        bi(
          "Add $I$ to both sides to get $2I=K$, then divide by $2$.",
          "Tambahkan $I$ pada kedua sisi sehingga $2I=K$, lalu bagi dengan $2$.",
        ),
      ),
      short(
        "c7-1-04",
        bi(
          "Evaluate $\\int_0^1 3x^2\\,dx$.",
          "Hitung $\\int_0^1 3x^2\\,dx$.",
        ),
        "1",
        bi(
          "An antiderivative is $x^3$. Hence $[x^3]_0^1=1$.",
          "Antiturunannya adalah $x^3$. Jadi $[x^3]_0^1=1$.",
        ),
      ),
      short(
        "c7-1-05",
        bi(
          "Find an antiderivative of $x\\cos x$.",
          "Tentukan antiturunan $x\\cos x$.",
        ),
        "x*sin(x)+cos(x)+C",
        bi(
          "Take $u=x$ and $dv=\\cos x\\,dx$. Then $v=\\sin x$, giving $x\\sin x-\\int\\sin x\\,dx=x\\sin x+\\cos x+C$.",
          "Ambil $u=x$ dan $dv=\\cos x\\,dx$. Maka $v=\\sin x$, sehingga $x\\sin x-\\int\\sin x\\,dx=x\\sin x+\\cos x+C$.",
        ),
      ),
      short(
        "c7-1-06",
        bi(
          "Evaluate $\\int_1^e\\ln x\\,dx$.",
          "Hitung $\\int_1^e\\ln x\\,dx$.",
        ),
        "1",
        bi(
          "Use $x\\ln x-x$ as an antiderivative. Its values at $e$ and $1$ are $0$ and $-1$, so the difference is $1$.",
          "Gunakan $x\\ln x-x$ sebagai antiturunan. Nilainya di $e$ dan $1$ berturut-turut $0$ dan $-1$, sehingga selisihnya $1$.",
        ),
      ),
      tf(
        "c7-1-07",
        bi(
          "In $\\int x\\ln x\\,dx$, choosing $u=x$ and $dv=\\ln x\\,dx$ is usually simpler than taking $u=\\ln x$.",
          "Pada $\\int x\\ln x\\,dx$, memilih $u=x$ dan $dv=\\ln x\\,dx$ biasanya lebih sederhana daripada mengambil $u=\\ln x$.",
        ),
        false,
        bi(
          "Take $u=\\ln x$ and $dv=x\\,dx$: its derivative is $1/x$, and $x\\,dx$ has an elementary antiderivative. Integrating $\\ln x$ first is less direct.",
          "Ambil $u=\\ln x$ dan $dv=x\\,dx$: turunannya $1/x$, sedangkan $x\\,dx$ memiliki antiturunan elementer. Mengintegralkan $\\ln x$ lebih dahulu kurang langsung.",
        ),
      ),
      tf(
        "c7-1-08",
        bi(
          "For a definite integral, the boundary term in integration by parts is $u(b)v(b)-u(a)v(a)$.",
          "Untuk integral tentu, suku batas dalam integral parsial adalah $u(b)v(b)-u(a)v(a)$.",
        ),
        true,
        bi(
          "This is exactly the endpoint evaluation $[uv]_a^b$.",
          "Bentuk tersebut sama dengan evaluasi ujung $[uv]_a^b$.",
        ),
      ),
      essay(
        "c7-1-09",
        bi(
          "Explain how to choose $u$ and $dv$ for $\\int x^2e^x\\,dx$, and show why parts must be applied twice.",
          "Jelaskan cara memilih $u$ dan $dv$ untuk $\\int x^2e^x\\,dx$, lalu terangkan mengapa integral parsial perlu diterapkan dua kali.",
        ),
        bi(
          "Choose the polynomial as $u$ because its degree drops when differentiated, and choose $e^x\\,dx$ as $dv$ because it integrates to itself. The first application leaves $\\int xe^x\\,dx$; a second application reduces that to $\\int e^x\\,dx$, after which substitution gives $e^x(x^2-2x+2)+C$.",
          "Pilih polinom sebagai $u$ karena derajatnya turun saat diturunkan, dan pilih $e^x\\,dx$ sebagai $dv$ karena antiturunannya tetap $e^x$. Penerapan pertama menyisakan $\\int xe^x\\,dx$; penerapan kedua menyederhanakannya menjadi $\\int e^x\\,dx$. Setelah hasilnya disubstitusikan, diperoleh $e^x(x^2-2x+2)+C$.",
        ),
        [
          bi(
            "Set $u=x^2$ and $dv=e^x\\,dx$, giving $du=2x\\,dx$ and $v=e^x$.",
            "Tetapkan $u=x^2$ dan $dv=e^x\\,dx$, sehingga $du=2x\\,dx$ dan $v=e^x$.",
          ),
          bi(
            "Apply parts to the remaining $\\int xe^x\\,dx$ with $u=x$ and $dv=e^x\\,dx$.",
            "Terapkan integral parsial pada $\\int xe^x\\,dx$ yang tersisa, dengan $u=x$ dan $dv=e^x\\,dx$.",
          ),
          bi(
            "Substitute $\\int xe^x\\,dx=e^x(x-1)$ into the first result and combine terms.",
            "Substitusikan $\\int xe^x\\,dx=e^x(x-1)$ ke hasil pertama lalu gabungkan suku.",
          ),
        ],
      ),
      essay(
        "c7-1-10",
        bi(
          "Derive the integration-by-parts formula from the product rule, then state how its definite form handles the endpoints.",
          "Turunkan rumus integral parsial dari aturan hasil kali, lalu jelaskan cara bentuk tentu menangani batas integrasi.",
        ),
        bi(
          "The product rule says $d(uv)=u\\,dv+v\\,du$. Rearranging gives $u\\,dv=d(uv)-v\\,du$, and integration gives $\\int u\\,dv=uv-\\int v\\,du$. For limits $a$ and $b$, evaluate $uv$ at $b$ and subtract its value at $a$.",
          "Aturan hasil kali menyatakan $d(uv)=u\\,dv+v\\,du$. Susun ulang menjadi $u\\,dv=d(uv)-v\\,du$, lalu integralkan untuk memperoleh $\\int u\\,dv=uv-\\int v\\,du$. Untuk batas $a$ dan $b$, hitung $uv$ di $b$ lalu kurangi nilainya di $a$.",
        ),
        [
          bi(
            "Write the product rule in differential form: $d(uv)=u\\,dv+v\\,du$.",
            "Tuliskan aturan hasil kali dalam bentuk diferensial: $d(uv)=u\\,dv+v\\,du$.",
          ),
          bi(
            "Rearrange and integrate to obtain $\\int u\\,dv=uv-\\int v\\,du$.",
            "Susun ulang dan integralkan sehingga diperoleh $\\int u\\,dv=uv-\\int v\\,du$.",
          ),
          bi(
            "For a definite integral, replace $uv$ by $[uv]_a^b$ and retain the same limits on the remaining integral.",
            "Untuk integral tentu, ganti $uv$ dengan $[uv]_a^b$ dan gunakan batas yang sama pada integral sisanya.",
          ),
        ],
      ),
    ],
  },
  {
    slug: "trigonometric-integrals",
    number: "7.2",
    title: bi("Trigonometric Integrals", "Integral Trigonometri"),
    summary: bi(
      "Choose substitutions from the parity of sine and cosine powers or tangent and secant powers; use power-reduction and product-to-sum identities when those patterns do not leave a useful factor.",
      "Pilih substitusi berdasarkan paritas pangkat sinus dan kosinus atau tangen dan sekan; gunakan identitas reduksi pangkat dan hasil kali ke jumlah jika pola tersebut tidak menyisakan faktor yang sesuai.",
    ),
    vocabulary: [
      bi("Power-reduction identity", "Identitas reduksi pangkat"),
      bi("Half-angle identity", "Identitas sudut separuh"),
      bi("Product-to-sum identity", "Identitas hasil kali ke jumlah"),
      bi("Parity of an exponent", "Paritas pangkat"),
      bi("Pythagorean identity", "Identitas Pythagoras"),
    ],
    concepts: [
      bi(
        "For $\\int\\sin^m x\\cos^n x\\,dx$, an odd power of cosine leaves one factor $\\cos x\\,dx$ for $u=\\sin x$. An odd power of sine leaves one factor $\\sin x\\,dx$ for $u=\\cos x$, with the negative sign from $du=-\\sin x\\,dx$.",
        "Untuk $\\int\\sin^m x\\cos^n x\\,dx$, pangkat kosinus ganjil menyisakan faktor $\\cos x\\,dx$ untuk $u=\\sin x$. Pangkat sinus ganjil menyisakan faktor $\\sin x\\,dx$ untuk $u=\\cos x$, dengan tanda negatif karena $du=-\\sin x\\,dx$.",
      ),
      bi(
        "If both sine and cosine have even powers, use $\\sin^2x=(1-\\cos2x)/2$ and $\\cos^2x=(1+\\cos2x)/2$ repeatedly until each term can be integrated.",
        "Jika pangkat sinus dan kosinus sama-sama genap, gunakan $\\sin^2x=(1-\\cos2x)/2$ dan $\\cos^2x=(1+\\cos2x)/2$ berulang kali sampai setiap suku dapat diintegralkan.",
      ),
      bi(
        "For $\\int\\tan^m x\\sec^n x\\,dx$, an even secant power lets you save $\\sec^2x\\,dx$ and set $u=\\tan x$. An odd tangent power lets you save $\\sec x\\tan x\\,dx$ and set $u=\\sec x$.",
        "Untuk $\\int\\tan^m x\\sec^n x\\,dx$, pangkat sekan genap memungkinkan kita menyisakan $\\sec^2x\\,dx$ dan memilih $u=\\tan x$. Pangkat tangen ganjil memungkinkan kita menyisakan $\\sec x\\tan x\\,dx$ dan memilih $u=\\sec x$.",
      ),
      bi(
        "Use $\\tan^2x=\\sec^2x-1$ or $\\sec^2x=1+\\tan^2x$ to rewrite the factors that remain after saving a derivative factor. If neither substitution fits, product-to-sum identities can turn products with different angles into sums.",
        "Gunakan $\\tan^2x=\\sec^2x-1$ atau $\\sec^2x=1+\\tan^2x$ untuk menulis ulang faktor yang tersisa setelah menyisakan faktor turunan. Jika kedua substitusi itu tidak cocok, identitas hasil kali ke jumlah dapat mengubah perkalian dengan sudut berbeda menjadi penjumlahan.",
      ),
    ],
    mustKnow: [
      bi(
        "For odd sine power, save $\\sin x\\,dx$ and set $u=\\cos x$; for odd cosine power, save $\\cos x\\,dx$ and set $u=\\sin x$.",
        "Untuk pangkat sinus ganjil, sisakan $\\sin x\\,dx$ dan ambil $u=\\cos x$; untuk pangkat kosinus ganjil, sisakan $\\cos x\\,dx$ dan ambil $u=\\sin x$.",
      ),
      bi(
        "For even powers of both sine and cosine, use half-angle identities rather than trying to force a substitution.",
        "Untuk pangkat genap pada sinus dan kosinus, gunakan identitas sudut separuh daripada memaksakan substitusi.",
      ),
      bi(
        "When substituting $u=\\cos x$, remember $du=-\\sin x\\,dx$; when substituting $u=\\sec x$, remember $du=\\sec x\\tan x\\,dx$.",
        "Saat mengganti dengan $u=\\cos x$, ingat $du=-\\sin x\\,dx$; saat menggunakan $u=\\sec x$, ingat $du=\\sec x\\tan x\\,dx$.",
      ),
      bi(
        "Keep all angle factors when integrating: $\\int\\cos(kx)\\,dx=\\frac{1}{k}\\sin(kx)+C$ for $k\\ne0$.",
        "Pertahankan faktor sudut saat mengintegralkan: $\\int\\cos(kx)\\,dx=\\frac{1}{k}\\sin(kx)+C$ untuk $k\\ne0$.",
      ),
    ],
    formulas: [
      bi(
        "$\\sin^2x+\\cos^2x=1$, $\\sec^2x=1+\\tan^2x$, and $\\tan^2x=\\sec^2x-1$.",
        "$\\sin^2x+\\cos^2x=1$, $\\sec^2x=1+\\tan^2x$, dan $\\tan^2x=\\sec^2x-1$.",
      ),
      bi(
        "Power reduction: $\\sin^2x=\\frac{1-\\cos2x}{2}$ and $\\cos^2x=\\frac{1+\\cos2x}{2}$.",
        "Reduksi pangkat: $\\sin^2x=\\frac{1-\\cos2x}{2}$ dan $\\cos^2x=\\frac{1+\\cos2x}{2}$.",
      ),
      bi(
        "Products to sums: $\\sin A\\cos B=\\frac12[\\sin(A+B)+\\sin(A-B)]$; $\\sin A\\sin B=\\frac12[\\cos(A-B)-\\cos(A+B)]$; $\\cos A\\cos B=\\frac12[\\cos(A-B)+\\cos(A+B)]$.",
        "Hasil kali menjadi jumlah: $\\sin A\\cos B=\\frac12[\\sin(A+B)+\\sin(A-B)]$; $\\sin A\\sin B=\\frac12[\\cos(A-B)-\\cos(A+B)]$; $\\cos A\\cos B=\\frac12[\\cos(A-B)+\\cos(A+B)]$.",
      ),
      bi(
        "Useful antiderivatives: $\\int\\tan x\\,dx=\\ln|\\sec x|+C$ and $\\int\\sec x\\,dx=\\ln|\\sec x+\\tan x|+C$.",
        "Antiturunan yang berguna: $\\int\\tan x\\,dx=\\ln|\\sec x|+C$ dan $\\int\\sec x\\,dx=\\ln|\\sec x+\\tan x|+C$.",
      ),
    ],
    examples: [
      example(
        bi("An odd power of sine", "Pangkat sinus ganjil"),
        bi(
          "Evaluate $\\displaystyle\\int\\sin^3x\\cos^2x\\,dx$.",
          "Hitung $\\displaystyle\\int\\sin^3x\\cos^2x\\,dx$.",
        ),
        [
          bi(
            "Save one factor of sine: $\\sin^3x\\cos^2x=(1-\\cos^2x)\\cos^2x\\sin x$.",
            "Sisakan satu faktor sinus: $\\sin^3x\\cos^2x=(1-\\cos^2x)\\cos^2x\\sin x$.",
          ),
          bi(
            "Set $u=\\cos x$, so $du=-\\sin x\\,dx$. The integral becomes $-\\int(1-u^2)u^2\\,du$.",
            "Ambil $u=\\cos x$, sehingga $du=-\\sin x\\,dx$. Integral berubah menjadi $-\\int(1-u^2)u^2\\,du$.",
          ),
          bi(
            "Expand and integrate: $-\\int(u^2-u^4)\\,du=-\\frac{u^3}{3}+\\frac{u^5}{5}+C$.",
            "Kembangkan lalu integralkan: $-\\int(u^2-u^4)\\,du=-\\frac{u^3}{3}+\\frac{u^5}{5}+C$.",
          ),
        ],
        bi(
          "$\\displaystyle\\int\\sin^3x\\cos^2x\\,dx=-\\frac{\\cos^3x}{3}+\\frac{\\cos^5x}{5}+C$.",
          "$\\displaystyle\\int\\sin^3x\\cos^2x\\,dx=-\\frac{\\cos^3x}{3}+\\frac{\\cos^5x}{5}+C$.",
        ),
      ),
      example(
        bi("Even powers and power reduction", "Pangkat genap dan reduksi pangkat"),
        bi(
          "Evaluate $\\displaystyle\\int\\sin^4x\\,dx$.",
          "Hitung $\\displaystyle\\int\\sin^4x\\,dx$.",
        ),
        [
          bi(
            "Square the half-angle identity: $\\sin^4x=\\frac14(1-2\\cos2x+\\cos^22x)$.",
            "Kuadratkan identitas sudut separuh: $\\sin^4x=\\frac14(1-2\\cos2x+\\cos^22x)$.",
          ),
          bi(
            "Reduce the remaining square using $\\cos^22x=\\frac12(1+\\cos4x)$. The integrand becomes $\\frac38-\\frac12\\cos2x+\\frac18\\cos4x$.",
            "Reduksi kuadrat yang tersisa dengan $\\cos^22x=\\frac12(1+\\cos4x)$. Integrannya menjadi $\\frac38-\\frac12\\cos2x+\\frac18\\cos4x$.",
          ),
          bi(
            "Integrate each term, including its angle factor: $\\frac38x-\\frac14\\sin2x+\\frac1{32}\\sin4x+C$.",
            "Integralkan setiap suku dengan memperhatikan faktor sudutnya: $\\frac38x-\\frac14\\sin2x+\\frac1{32}\\sin4x+C$.",
          ),
        ],
        bi(
          "$\\displaystyle\\int\\sin^4x\\,dx=\\frac{3x}{8}-\\frac{\\sin2x}{4}+\\frac{\\sin4x}{32}+C$.",
          "$\\displaystyle\\int\\sin^4x\\,dx=\\frac{3x}{8}-\\frac{\\sin2x}{4}+\\frac{\\sin4x}{32}+C$.",
        ),
      ),
      example(
        bi("An odd power of tangent", "Pangkat tangen ganjil"),
        bi(
          "Evaluate $\\displaystyle\\int\\tan^3x\\sec^5x\\,dx$.",
          "Hitung $\\displaystyle\\int\\tan^3x\\sec^5x\\,dx$.",
        ),
        [
          bi(
            "Save $\\sec x\\tan x\\,dx$ and rewrite $\\tan^2x$ as $\\sec^2x-1$: $\\tan^3x\\sec^5x=(\\sec^2x-1)\\sec^4x(\\sec x\\tan x)$.",
            "Sisakan $\\sec x\\tan x\\,dx$ dan tulis ulang $\\tan^2x$ sebagai $\\sec^2x-1$: $\\tan^3x\\sec^5x=(\\sec^2x-1)\\sec^4x(\\sec x\\tan x)$.",
          ),
          bi(
            "Set $u=\\sec x$, so $du=\\sec x\\tan x\\,dx$. The integral becomes $\\int(u^2-1)u^4\\,du$.",
            "Ambil $u=\\sec x$, sehingga $du=\\sec x\\tan x\\,dx$. Integral berubah menjadi $\\int(u^2-1)u^4\\,du$.",
          ),
          bi(
            "Expand and integrate: $\\int(u^6-u^4)\\,du=\\frac{u^7}{7}-\\frac{u^5}{5}+C$.",
            "Kembangkan lalu integralkan: $\\int(u^6-u^4)\\,du=\\frac{u^7}{7}-\\frac{u^5}{5}+C$.",
          ),
        ],
        bi(
          "$\\displaystyle\\int\\tan^3x\\sec^5x\\,dx=\\frac{\\sec^7x}{7}-\\frac{\\sec^5x}{5}+C$.",
          "$\\displaystyle\\int\\tan^3x\\sec^5x\\,dx=\\frac{\\sec^7x}{7}-\\frac{\\sec^5x}{5}+C$.",
        ),
      ),
      example(
        bi("A product with different angles", "Perkalian fungsi dengan sudut berbeda"),
        bi(
          "Evaluate $\\displaystyle\\int\\sin4x\\cos5x\\,dx$.",
          "Hitung $\\displaystyle\\int\\sin4x\\cos5x\\,dx$.",
        ),
        [
          bi(
            "Use $\\sin A\\cos B=\\frac12[\\sin(A+B)+\\sin(A-B)]$ with $A=4x$ and $B=5x$.",
            "Gunakan $\\sin A\\cos B=\\frac12[\\sin(A+B)+\\sin(A-B)]$ dengan $A=4x$ dan $B=5x$.",
          ),
          bi(
            "Rewrite the product as $\\frac12(\\sin9x+\\sin(-x))=\\frac12(\\sin9x-\\sin x)$.",
            "Tulis ulang perkaliannya menjadi $\\frac12(\\sin9x+\\sin(-x))=\\frac12(\\sin9x-\\sin x)$.",
          ),
          bi(
            "Integrate both terms, dividing by their angle coefficients: $-\\frac1{18}\\cos9x+\\frac12\\cos x+C$.",
            "Integralkan kedua suku dengan membagi koefisien sudutnya: $-\\frac1{18}\\cos9x+\\frac12\\cos x+C$.",
          ),
        ],
        bi(
          "$\\displaystyle\\int\\sin4x\\cos5x\\,dx=\\frac12\\cos x-\\frac1{18}\\cos9x+C$.",
          "$\\displaystyle\\int\\sin4x\\cos5x\\,dx=\\frac12\\cos x-\\frac1{18}\\cos9x+C$.",
        ),
      ),
    ],
    questions: [
      mcq(
        "c7-2-01",
        bi(
          "For $\\int\\sin^5x\\cos^2x\\,dx$, which factor should be saved for substitution?",
          "Untuk $\\int\\sin^5x\\cos^2x\\,dx$, faktor mana yang sebaiknya disisakan untuk substitusi?",
        ),
        [
          ["a", bi("Save $\\cos^2x$ and use $u=\\sin x$.", "Sisakan $\\cos^2x$ dan gunakan $u=\\sin x$.")],
          ["b", bi("Save $\\sin x\\,dx$ and use $u=\\cos x$.", "Sisakan $\\sin x\\,dx$ dan gunakan $u=\\cos x$.")],
          ["c", bi("Use a half-angle identity on every factor.", "Gunakan identitas sudut separuh pada setiap faktor.")],
          ["d", bi("Save $\\sin x\\,dx$ and use $u=\\sin x$.", "Sisakan $\\sin x\\,dx$ dan gunakan $u=\\sin x$.")],
        ],
        "b",
        bi(
          "The sine exponent is odd, so save one sine factor and use $du=-\\sin x\\,dx$ with $u=\\cos x$.",
          "Pangkat sinus ganjil, jadi sisakan satu faktor sinus dan gunakan $du=-\\sin x\\,dx$ dengan $u=\\cos x$.",
        ),
      ),
      mcq(
        "c7-2-02",
        bi(
          "For $\\int\\tan^4x\\sec^6x\\,dx$, which substitution uses a saved derivative factor?",
          "Untuk $\\int\\tan^4x\\sec^6x\\,dx$, substitusi mana yang memakai faktor turunan yang disisakan?",
        ),
        [
          ["a", bi("Save $\\sec^2x\\,dx$ and use $u=\\tan x$.", "Sisakan $\\sec^2x\\,dx$ dan gunakan $u=\\tan x$.")],
          ["b", bi("Save $\\sec x\\tan x\\,dx$ and use $u=\\sec x$.", "Sisakan $\\sec x\\tan x\\,dx$ dan gunakan $u=\\sec x$.")],
          ["c", bi("Save $\\tan x\\,dx$ and use $u=\\sec x$.", "Sisakan $\\tan x\\,dx$ dan gunakan $u=\\sec x$.")],
          ["d", bi("Use $u=\\tan^2x$ without rewriting any factors.", "Gunakan $u=\\tan^2x$ tanpa menulis ulang faktor lain.")],
        ],
        "a",
        bi(
          "The secant power is even, so save a $\\sec^2x$ factor and convert the remaining secants with $\\sec^2x=1+\\tan^2x$.",
          "Pangkat sekan genap, jadi sisakan faktor $\\sec^2x$ dan ubah sekan yang tersisa dengan $\\sec^2x=1+\\tan^2x$.",
        ),
      ),
      mcq(
        "c7-2-03",
        bi(
          "Which identity is useful when both $\\sin x$ and $\\cos x$ have even powers?",
          "Identitas mana yang berguna saat $\\sin x$ dan $\\cos x$ sama-sama berpangkat genap?",
        ),
        [
          ["a", bi("$\\sin^2x=\\frac{1+\\cos2x}{2}$", "$\\sin^2x=\\frac{1+\\cos2x}{2}$")],
          ["b", bi("$\\cos^2x=\\frac{1-\\cos2x}{2}$", "$\\cos^2x=\\frac{1-\\cos2x}{2}$")],
          ["c", bi("$\\sin^2x=\\frac{1-\\cos2x}{2}$ and $\\cos^2x=\\frac{1+\\cos2x}{2}$", "$\\sin^2x=\\frac{1-\\cos2x}{2}$ dan $\\cos^2x=\\frac{1+\\cos2x}{2}$")],
          ["d", bi("$\\sin^2x+\\cos^2x=0$", "$\\sin^2x+\\cos^2x=0$")],
        ],
        "c",
        bi(
          "The two power-reduction identities replace squared sine and cosine with constants and double-angle cosines.",
          "Kedua identitas reduksi pangkat mengganti kuadrat sinus dan kosinus dengan konstanta serta kosinus sudut ganda.",
        ),
      ),
      short(
        "c7-2-04",
        bi(
          "Evaluate $\\int_0^{\\pi/2}\\sin x\\cos x\\,dx$.",
          "Hitung $\\int_0^{\\pi/2}\\sin x\\cos x\\,dx$.",
        ),
        "1/2",
        bi(
          "An antiderivative is $\\frac12\\sin^2x$. Its values at $\\pi/2$ and $0$ differ by $1/2$.",
          "Antiturunannya adalah $\\frac12\\sin^2x$. Selisih nilainya di $\\pi/2$ dan $0$ adalah $1/2$.",
        ),
      ),
      short(
        "c7-2-05",
        bi(
          "Find an antiderivative of $\\cos x$.",
          "Tentukan antiturunan $\\cos x$.",
        ),
        "sin(x)+C",
        bi(
          "Since $\\frac{d}{dx}\\sin x=\\cos x$, an antiderivative is $\\sin x+C$.",
          "Karena $\\frac{d}{dx}\\sin x=\\cos x$, antiturunannya adalah $\\sin x+C$.",
        ),
      ),
      short(
        "c7-2-06",
        bi(
          "Evaluate $\\int_0^{\\pi/2}\\sin x\\,dx$.",
          "Hitung $\\int_0^{\\pi/2}\\sin x\\,dx$.",
        ),
        "1",
        bi(
          "An antiderivative is $-\\cos x$, so $[-\\cos x]_0^{\\pi/2}=0-(-1)=1$.",
          "Antiturunannya adalah $-\\cos x$, sehingga $[-\\cos x]_0^{\\pi/2}=0-(-1)=1$.",
        ),
      ),
      tf(
        "c7-2-07",
        bi(
          "If both $\\sin x$ and $\\cos x$ have even powers, saving one factor of $\\sin x$ automatically gives the derivative of $\\cos x$.",
          "Jika $\\sin x$ dan $\\cos x$ sama-sama berpangkat genap, menyisakan satu faktor $\\sin x$ otomatis menghasilkan turunan $\\cos x$.",
        ),
        false,
        bi(
          "An even sine power has no single sine factor left over. Use power-reduction identities for the even-even case.",
          "Pangkat sinus genap tidak menyisakan satu faktor sinus. Gunakan identitas reduksi pangkat untuk kasus genap-genap.",
        ),
      ),
      tf(
        "c7-2-08",
        bi(
          "When $u=\\sec x$, the differential is $du=\\sec x\\tan x\\,dx$.",
          "Saat $u=\\sec x$, diferensialnya adalah $du=\\sec x\\tan x\\,dx$.",
        ),
        true,
        bi(
          "Differentiating $\\sec x$ gives $\\sec x\\tan x$, which is the factor saved for this substitution.",
          "Turunan $\\sec x$ adalah $\\sec x\\tan x$, yaitu faktor yang disisakan untuk substitusi ini.",
        ),
      ),
      essay(
        "c7-2-09",
        bi(
          "Explain how to choose a method for $\\int\\sin^m x\\cos^n x\\,dx$ by checking the parity of $m$ and $n$.",
          "Jelaskan cara memilih metode untuk $\\int\\sin^m x\\cos^n x\\,dx$ dengan memeriksa paritas $m$ dan $n$.",
        ),
        bi(
          "If $n$ is odd, save one cosine and use $u=\\sin x$. If $m$ is odd, save one sine and use $u=\\cos x$, including the minus sign in its differential. If both powers are even, repeatedly apply the half-angle identities. If both are odd, either saved-factor substitution works.",
          "Jika $n$ ganjil, sisakan satu kosinus dan gunakan $u=\\sin x$. Jika $m$ ganjil, sisakan satu sinus dan gunakan $u=\\cos x$, termasuk tanda negatif pada diferensialnya. Jika kedua pangkat genap, gunakan identitas sudut separuh berulang kali. Jika keduanya ganjil, kedua pilihan faktor yang disisakan dapat digunakan.",
        ),
        [
          bi(
            "Check whether the cosine exponent is odd; if so, save $\\cos x\\,dx$ and substitute $u=\\sin x$.",
            "Periksa apakah pangkat kosinus ganjil; jika ya, sisakan $\\cos x\\,dx$ dan gunakan substitusi $u=\\sin x$.",
          ),
          bi(
            "If the sine exponent is odd, save $\\sin x\\,dx$ and substitute $u=\\cos x$, using $du=-\\sin x\\,dx$.",
            "Jika pangkat sinus ganjil, sisakan $\\sin x\\,dx$ dan gunakan substitusi $u=\\cos x$, dengan $du=-\\sin x\\,dx$.",
          ),
          bi(
            "If neither exponent is odd, use half-angle identities to reduce the even powers.",
            "Jika tidak ada pangkat yang ganjil, gunakan identitas sudut separuh untuk mereduksi pangkat genap.",
          ),
        ],
      ),
      essay(
        "c7-2-10",
        bi(
          "Describe the two standard substitution patterns for $\\int\\tan^m x\\sec^n x\\,dx$ and identify the identities that rewrite the remaining powers.",
          "Jelaskan dua pola substitusi standar untuk $\\int\\tan^m x\\sec^n x\\,dx$ dan sebutkan identitas untuk menulis ulang pangkat yang tersisa.",
        ),
        bi(
          "When $n$ is even, save $\\sec^2x\\,dx$, substitute $u=\\tan x$, and rewrite the remaining secant squares as $1+\\tan^2x$. When $m$ is odd, save $\\sec x\\tan x\\,dx$, substitute $u=\\sec x$, and rewrite the remaining tangent squares as $\\sec^2x-1$. Then integrate the resulting polynomial in $u$.",
          "Jika $n$ genap, sisakan $\\sec^2x\\,dx$, gunakan substitusi $u=\\tan x$, lalu tulis ulang kuadrat sekan yang tersisa sebagai $1+\\tan^2x$. Jika $m$ ganjil, sisakan $\\sec x\\tan x\\,dx$, gunakan substitusi $u=\\sec x$, lalu tulis ulang kuadrat tangen sebagai $\\sec^2x-1$. Integralkan polinom dalam $u$ yang dihasilkan.",
        ),
        [
          bi(
            "For even secant power, reserve $\\sec^2x\\,dx$ and use $du=\\sec^2x\\,dx$ with $u=\\tan x$.",
            "Untuk pangkat sekan genap, sisakan $\\sec^2x\\,dx$ dan gunakan $du=\\sec^2x\\,dx$ dengan $u=\\tan x$.",
          ),
          bi(
            "For odd tangent power, reserve $\\sec x\\tan x\\,dx$ and use $du=\\sec x\\tan x\\,dx$ with $u=\\sec x$.",
            "Untuk pangkat tangen ganjil, sisakan $\\sec x\\tan x\\,dx$ dan gunakan $du=\\sec x\\tan x\\,dx$ dengan $u=\\sec x$.",
          ),
          bi(
            "Use $\\sec^2x=1+\\tan^2x$ or $\\tan^2x=\\sec^2x-1$ to express the unsaved factors in the chosen variable.",
            "Gunakan $\\sec^2x=1+\\tan^2x$ atau $\\tan^2x=\\sec^2x-1$ untuk menulis faktor yang tidak disisakan dalam variabel pilihan.",
          ),
        ],
      ),
    ],
  },
];
