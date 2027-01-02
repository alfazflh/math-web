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

export const chapterSix: Subchapter[] = [
  {
    slug: "areas-between-curves",
    number: "6.1",
    title: bi("Areas Between Curves", "Luas Daerah di Antara Kurva"),
    summary: bi(
      "Set up area integrals by measuring the gap between boundary curves. Choose vertical or horizontal slices, find intersections, and split the interval wherever the boundary order changes.",
      "Susun integral luas dengan mengukur jarak di antara kurva pembatas. Pilih irisan vertikal atau horizontal, cari titik potong, dan bagi interval saat urutan kurva pembatas berubah.",
    ),
    vocabulary: [
      bi("Area between curves", "Luas daerah di antara kurva"),
      bi("Upper curve", "Kurva atas"),
      bi("Lower curve", "Kurva bawah"),
      bi("Right boundary", "Batas kanan"),
      bi("Left boundary", "Batas kiri"),
      bi("Intersection point", "Titik potong"),
      bi("Vertical slice", "Irisan vertikal"),
      bi("Horizontal slice", "Irisan horizontal"),
    ],
    concepts: [
      bi(
        "A thin vertical slice has height top curve minus bottom curve and width $dx$. Adding these heights across the interval gives the area as a definite integral.",
        "Irisan vertikal tipis memiliki tinggi berupa kurva atas dikurangi kurva bawah dan lebar $dx$. Menjumlahkan tinggi-tinggi ini sepanjang interval menghasilkan luas sebagai integral tentu.",
      ),
      bi(
        "The limits of integration are usually the x-coordinates where the boundaries meet or where the region begins and ends. Solve for intersections before integrating so the interval is correct.",
        "Batas integrasi biasanya berupa koordinat $x$ titik pertemuan kurva atau awal dan akhir daerah. Cari titik potong sebelum mengintegralkan agar intervalnya tepat.",
      ),
      bi(
        "If the upper curve changes, divide the interval at every crossing and add the separate areas. Equivalently, the area on a fixed x-interval is the integral of the absolute difference between the two functions.",
        "Jika kurva atas berubah, bagi interval di setiap titik perpotongan lalu jumlahkan luas tiap bagian. Dengan kata lain, luas pada interval $x$ tetap adalah integral nilai mutlak selisih kedua fungsi.",
      ),
      bi(
        "Horizontal slices can simplify a region whose left and right boundaries are easier to describe as $x$ in terms of $y$. Their length is right boundary minus left boundary, and the differential is $dy$.",
        "Irisan horizontal dapat menyederhanakan daerah yang batas kiri dan kanannya lebih mudah dinyatakan sebagai $x$ terhadap $y$. Panjang irisan adalah batas kanan dikurangi batas kiri, dan diferensialnya $dy$.",
      ),
      bi(
        "A correct integrand is a nonnegative slice length on each piece of the region. The result has square units because it measures area.",
        "Integran yang benar menyatakan panjang irisan yang tidak negatif pada setiap bagian daerah. Hasilnya bersatuan kuadrat karena menyatakan luas.",
      ),
    ],
    mustKnow: [
      bi(
        "For vertical slices, subtract bottom from top: $A=\\int_a^b (f(x)-g(x))\\,dx$ when $f(x)\\ge g(x)$.",
        "Untuk irisan vertikal, kurangi kurva bawah dari kurva atas: $A=\\int_a^b (f(x)-g(x))\\,dx$ jika $f(x)\\ge g(x)$.",
      ),
      bi(
        "For horizontal slices, subtract left from right: $A=\\int_c^d (r(y)-l(y))\\,dy$ when $r(y)\\ge l(y)$.",
        "Untuk irisan horizontal, kurangi batas kiri dari batas kanan: $A=\\int_c^d (r(y)-l(y))\\,dy$ jika $r(y)\\ge l(y)$.",
      ),
      bi(
        "Find boundary intersections and check which curve is on top (or on the right) before choosing the integrand.",
        "Cari titik potong batas dan periksa kurva mana yang berada di atas (atau di kanan) sebelum memilih integran.",
      ),
      bi(
        "Split the integral where the boundary order changes; do not allow signed cancellation to hide positive area.",
        "Pisahkan integral saat urutan batas berubah; jangan biarkan pembatalan bertanda menyamarkan luas positif.",
      ),
      bi(
        "An area must be nonnegative and its units are the square of the coordinate units.",
        "Luas tidak negatif dan satuannya adalah kuadrat dari satuan koordinat.",
      ),
    ],
    formulas: [
      bi(
        "Vertical slices: $A=\\int_a^b [f(x)-g(x)]\\,dx$ when $f$ is above $g$.",
        "Irisan vertikal: $A=\\int_a^b [f(x)-g(x)]\\,dx$ jika $f$ berada di atas $g$.",
      ),
      bi(
        "Changing order: $A=\\int_a^b |f(x)-g(x)|\\,dx$, or split the interval at each crossing.",
        "Urutan yang berubah: $A=\\int_a^b |f(x)-g(x)|\\,dx$, atau bagi interval di setiap titik potong.",
      ),
      bi(
        "Horizontal slices: $A=\\int_c^d [r(y)-l(y)]\\,dy$ when $r$ is to the right of $l$.",
        "Irisan horizontal: $A=\\int_c^d [r(y)-l(y)]\\,dy$ jika $r$ berada di kanan $l$.",
      ),
      bi(
        "A thin slice has approximate area $\\Delta A\\approx(\\text{slice length})(\\text{slice width})$.",
        "Luas pendekatan irisan tipis adalah $\\Delta A\\approx(\\text{panjang irisan})(\\text{lebar irisan})$.",
      ),
    ],
    examples: [
      example(
        bi("A parabola and a line", "Parabola dan garis"),
        bi(
          "Find the area enclosed by $y=2x$ and $y=x^2$.",
          "Tentukan luas daerah yang dibatasi oleh $y=2x$ dan $y=x^2$.",
        ),
        [
          bi(
            "Find the intersections: $2x=x^2$, so $x(x-2)=0$ and the endpoints are $x=0$ and $x=2$.",
            "Cari titik potong: $2x=x^2$, sehingga $x(x-2)=0$ dan batasnya $x=0$ serta $x=2$.",
          ),
          bi(
            "At $x=1$, $2x=2$ is above $x^2=1$, so use height $2x-x^2$ throughout the interval.",
            "Pada $x=1$, $2x=2$ berada di atas $x^2=1$, jadi gunakan tinggi $2x-x^2$ di seluruh interval.",
          ),
          bi(
            "Integrate the height: $A=\\int_0^2(2x-x^2)\\,dx=[x^2-\\frac{x^3}{3}]_0^2$.",
            "Integralkan tingginya: $A=\\int_0^2(2x-x^2)\\,dx=[x^2-\\frac{x^3}{3}]_0^2$.",
          ),
          bi(
            "Evaluate the endpoints: $A=4-\\frac{8}{3}=\\frac{4}{3}$.",
            "Hitung pada kedua batas: $A=4-\\frac{8}{3}=\\frac{4}{3}$.",
          ),
        ],
        bi(
          "The enclosed area is $\\frac{4}{3}$ square units.",
          "Luas daerah yang dibatasi adalah $\\frac{4}{3}$ satuan luas.",
        ),
      ),
      example(
        bi("Split where the top curve changes", "Membagi daerah saat kurva atas berubah"),
        bi(
          "Find the area between $y=x$ and $y=2-x$ for $0\\le x\\le2$.",
          "Tentukan luas di antara $y=x$ dan $y=2-x$ untuk $0\\le x\\le2$.",
        ),
        [
          bi(
            "Find where the lines meet: $x=2-x$, hence $x=1$.",
            "Cari titik pertemuan garis: $x=2-x$, sehingga $x=1$.",
          ),
          bi(
            "On $[0,1]$, $2-x$ is above $x$, so the first area is $\\int_0^1(2-2x)\\,dx$.",
            "Pada $[0,1]$, $2-x$ berada di atas $x$, sehingga luas pertama adalah $\\int_0^1(2-2x)\\,dx$.",
          ),
          bi(
            "On $[1,2]$, $x$ is above $2-x$, so the second area is $\\int_1^2(2x-2)\\,dx$.",
            "Pada $[1,2]$, $x$ berada di atas $2-x$, sehingga luas kedua adalah $\\int_1^2(2x-2)\\,dx$.",
          ),
          bi(
            "Evaluate and add: $[2x-x^2]_0^1+[x^2-2x]_1^2=1+1=2$.",
            "Hitung lalu jumlahkan: $[2x-x^2]_0^1+[x^2-2x]_1^2=1+1=2$.",
          ),
        ],
        bi(
          "The total area is $2$ square units. Splitting at $x=1$ prevents the two positive pieces from canceling.",
          "Luas totalnya $2$ satuan luas. Pembagian di $x=1$ mencegah kedua bagian positif saling menghapus.",
        ),
      ),
    ],
    questions: [
      mcq(
        "c61-01",
        bi(
          "Which expression gives the area between $y=f(x)$ and $y=g(x)$ on $[a,b]$ when $f(x)$ is above $g(x)$?",
          "Ekspresi mana yang menyatakan luas di antara $y=f(x)$ dan $y=g(x)$ pada $[a,b]$ jika $f(x)$ berada di atas $g(x)$?",
        ),
        [
          ["a", bi("$\\int_a^b(g(x)-f(x))\\,dx$", "$\\int_a^b(g(x)-f(x))\\,dx$")],
          ["b", bi("$\\int_a^b(f(x)-g(x))\\,dx$", "$\\int_a^b(f(x)-g(x))\\,dx$")],
          ["c", bi("$f(b)-g(a)$", "$f(b)-g(a)$")],
          ["d", bi("$\\int_a^b(f(x)+g(x))\\,dx$", "$\\int_a^b(f(x)+g(x))\\,dx$")],
        ],
        "b",
        bi(
          "A vertical slice has height top minus bottom, so its height is $f(x)-g(x)$.",
          "Irisan vertikal memiliki tinggi kurva atas dikurangi kurva bawah, yaitu $f(x)-g(x)$.",
        ),
      ),
      mcq(
        "c61-02",
        bi(
          "For horizontal slices, which difference gives the slice length?",
          "Untuk irisan horizontal, selisih mana yang menyatakan panjang irisan?",
        ),
        [
          ["a", bi("Top minus bottom", "Kurva atas dikurangi kurva bawah")],
          ["b", bi("Left minus right", "Batas kiri dikurangi batas kanan")],
          ["c", bi("Right minus left", "Batas kanan dikurangi batas kiri")],
          ["d", bi("Top plus bottom", "Kurva atas ditambah kurva bawah")],
        ],
        "c",
        bi(
          "A horizontal segment runs from the left boundary to the right boundary, so its length is right minus left.",
          "Ruas horizontal membentang dari batas kiri ke batas kanan, sehingga panjangnya adalah batas kanan dikurangi batas kiri.",
        ),
      ),
      short(
        "c61-03",
        bi(
          "Find the area enclosed by $y=2x$ and $y=x^2$.",
          "Tentukan luas daerah yang dibatasi oleh $y=2x$ dan $y=x^2$.",
        ),
        "4/3",
        bi(
          "The curves meet at $0$ and $2$, with $2x$ above $x^2$. Thus $\\int_0^2(2x-x^2)\\,dx=4/3$.",
          "Kurva berpotongan di $0$ dan $2$, dengan $2x$ di atas $x^2$. Jadi $\\int_0^2(2x-x^2)\\,dx=4/3$.",
        ),
      ),
      short(
        "c61-04",
        bi(
          "Find the area between $y=3$ and $y=x$ on $0\\le x\\le3$.",
          "Tentukan luas di antara $y=3$ dan $y=x$ pada $0\\le x\\le3$.",
        ),
        "9/2",
        bi(
          "The height is $3-x$, so $\\int_0^3(3-x)\\,dx=9/2$.",
          "Tingginya $3-x$, sehingga $\\int_0^3(3-x)\\,dx=9/2$.",
        ),
      ),
      tf(
        "c61-05",
        bi(
          "If the top and bottom curves switch places inside the interval, integrating one signed difference over the whole interval may give the total area.",
          "Jika kurva atas dan bawah bertukar posisi di dalam interval, mengintegralkan satu selisih bertanda pada seluruh interval mungkin menghasilkan luas total.",
        ),
        false,
        bi(
          "Positive and negative pieces can cancel. Split at the crossing or integrate the absolute difference.",
          "Bagian positif dan negatif dapat saling menghapus. Bagi integral di titik potong atau integralkan nilai mutlak selisihnya.",
        ),
      ),
      tf(
        "c61-06",
        bi(
          "The area from horizontal slices is based on right boundary minus left boundary and uses $dy$.",
          "Luas dari irisan horizontal didasarkan pada batas kanan dikurangi batas kiri dan menggunakan $dy$.",
        ),
        true,
        bi(
          "Each horizontal slice has length right minus left, and its thickness is $dy$.",
          "Setiap irisan horizontal memiliki panjang batas kanan dikurangi batas kiri dan ketebalan $dy$.",
        ),
      ),
      essay(
        "c61-07",
        bi(
          "Explain how to find the area between two curves when their top-to-bottom order changes.",
          "Jelaskan cara menentukan luas di antara dua kurva saat urutan atas-bawahnya berubah.",
        ),
        bi(
          "Find all intersection x-values in the region, divide the interval at those values, determine the top and bottom curve on each part, then integrate top minus bottom and add the results.",
          "Cari semua nilai $x$ titik potong di daerah tersebut, bagi interval pada nilai-nilai itu, tentukan kurva atas dan bawah pada setiap bagian, lalu integralkan kurva atas dikurangi kurva bawah dan jumlahkan hasilnya.",
        ),
        [
          bi(
            "Solve the curve equations together to locate crossings and the interval endpoints.",
            "Selesaikan persamaan kurva secara bersamaan untuk menemukan titik potong dan batas interval.",
          ),
          bi(
            "Test a point in each subinterval to identify which curve is above.",
            "Uji satu titik pada setiap subinterval untuk menentukan kurva yang berada di atas.",
          ),
          bi(
            "Integrate the nonnegative height on each part and add all part-areas.",
            "Integralkan tinggi yang tidak negatif pada setiap bagian lalu jumlahkan semua luas bagian.",
          ),
        ],
      ),
      essay(
        "c61-08",
        bi(
          "Describe when horizontal slices are a useful choice for finding area, and state the corresponding integral.",
          "Jelaskan kapan irisan horizontal berguna untuk menentukan luas dan nyatakan integral yang sesuai.",
        ),
        bi(
          "Horizontal slices are useful when the region is naturally described by left and right boundaries as functions of y, or when they avoid splitting a vertical-slice setup. If the right boundary is $r(y)$ and the left is $l(y)$ for $c\\le y\\le d$, then $A=\\int_c^d[r(y)-l(y)]\\,dy$.",
          "Irisan horizontal berguna ketika daerah secara alami dijelaskan oleh batas kiri dan kanan sebagai fungsi $y$, atau ketika pilihan itu menghindari pemisahan pada irisan vertikal. Jika batas kanan $r(y)$ dan batas kiri $l(y)$ untuk $c\\le y\\le d$, maka $A=\\int_c^d[r(y)-l(y)]\\,dy$.",
        ),
        [
          bi(
            "Sketch or inspect the region and check whether horizontal slices meet each boundary simply.",
            "Sketsa atau amati daerah, lalu periksa apakah irisan horizontal bertemu dengan tiap batas secara sederhana.",
          ),
          bi(
            "Express the rightmost and leftmost boundaries as $x$-values in terms of $y$.",
            "Nyatakan batas paling kanan dan paling kiri sebagai nilai $x$ dalam fungsi $y$.",
          ),
          bi(
            "Integrate right minus left from the lowest to highest y-value.",
            "Integralkan batas kanan dikurangi batas kiri dari nilai $y$ terendah sampai tertinggi.",
          ),
        ],
      ),
      essay(
        "c61-09",
        bi(
          "Set up and evaluate the area between $y=x$ and $y=2-x$ on $[0,2]$.",
          "Susun dan hitung luas di antara $y=x$ dan $y=2-x$ pada $[0,2]$.",
        ),
        bi(
          "They cross at $x=1$. The area is $\\int_0^1[(2-x)-x]dx+\\int_1^2[x-(2-x)]dx=1+1=2$ square units.",
          "Keduanya berpotongan di $x=1$. Luasnya $\\int_0^1[(2-x)-x]dx+\\int_1^2[x-(2-x)]dx=1+1=2$ satuan luas.",
        ),
        [
          bi("Solve $x=2-x$ to find the crossing $x=1$.", "Selesaikan $x=2-x$ untuk mendapatkan titik potong $x=1$."),
          bi("Use $2-x$ as the top on $[0,1]$ and $x$ as the top on $[1,2]$.", "Gunakan $2-x$ sebagai kurva atas pada $[0,1]$ dan $x$ sebagai kurva atas pada $[1,2]$."),
          bi("Integrate both positive differences and add them to obtain area $2$.", "Integralkan kedua selisih positif lalu jumlahkan untuk memperoleh luas $2$."),
        ],
      ),
      essay(
        "c61-10",
        bi(
          "Why must area be computed from slice length rather than blindly integrating one curve minus another?",
          "Mengapa luas harus dihitung dari panjang irisan dan bukan dengan langsung mengintegralkan satu kurva dikurangi kurva lain?",
        ),
        bi(
          "Area is built from nonnegative slice lengths. If the curve order changes, a fixed signed difference becomes negative on part of the interval and can cancel positive area. Choosing top minus bottom or right minus left on each piece preserves the area.",
          "Luas tersusun dari panjang irisan yang tidak negatif. Jika urutan kurva berubah, satu selisih bertanda menjadi negatif pada sebagian interval dan dapat menghapus luas positif. Memilih kurva atas dikurangi bawah atau batas kanan dikurangi kiri pada setiap bagian mempertahankan luasnya.",
        ),
        [
          bi("Interpret each thin rectangle's height or length as a geometric distance.", "Tafsirkan tinggi atau panjang setiap persegi panjang tipis sebagai jarak geometris."),
          bi("Check where boundary curves intersect and whether their order changes.", "Periksa tempat kurva batas berpotongan dan apakah urutannya berubah."),
          bi("Use a nonnegative difference on each piece, then sum all pieces.", "Gunakan selisih tidak negatif pada setiap bagian, lalu jumlahkan semuanya."),
        ],
      ),
    ],
  },
  {
    slug: "volumes",
    number: "6.2",
    title: bi("Volumes", "Volume"),
    summary: bi(
      "Build a volume integral from cross-sectional area. For solids of revolution, identify disk or washer radii as distances from the axis; for other solids, express each slice area from its geometric shape.",
      "Susun integral volume dari luas penampang. Untuk benda putar, tentukan jari-jari cakram atau cincin sebagai jarak dari sumbu; untuk benda lain, nyatakan luas tiap irisan dari bentuk geometrinya.",
    ),
    vocabulary: [
      bi("Cross-section", "Penampang"),
      bi("Cross-sectional area", "Luas penampang"),
      bi("Solid of revolution", "Benda putar"),
      bi("Disk", "Cakram"),
      bi("Washer", "Cincin"),
      bi("Outer radius", "Jari-jari luar"),
      bi("Inner radius", "Jari-jari dalam"),
      bi("Axis of rotation", "Sumbu putar"),
      bi("Slice", "Irisan"),
    ],
    concepts: [
      bi(
        "Slice a solid into thin slabs perpendicular to a chosen axis. If a slice at position $x$ has area $A(x)$ and thickness $dx$, its approximate volume is $A(x)\\,dx$; adding the slices gives a definite integral.",
        "Iris benda menjadi lempeng tipis yang tegak lurus terhadap sumbu yang dipilih. Jika irisan pada posisi $x$ memiliki luas $A(x)$ dan ketebalan $dx$, volume hampiran irisan itu adalah $A(x)\\,dx$; penjumlahan irisan menghasilkan integral tentu.",
      ),
      bi(
        "A disk has no hole. Its radius is the distance from the axis of rotation to the outer edge of the cross-section, so its area is $\\pi R^2$.",
        "Cakram tidak memiliki lubang. Jari-jarinya adalah jarak dari sumbu putar ke tepi luar penampang, sehingga luasnya $\\pi R^2$.",
      ),
      bi(
        "A washer has a hole. Subtract the inner disk from the outer disk, giving area $\\pi(R^2-r^2)$, where $R$ is the outer radius and $r$ is the inner radius.",
        "Cincin memiliki lubang. Kurangi luas cakram dalam dari cakram luar sehingga luasnya $\\pi(R^2-r^2)$, dengan $R$ jari-jari luar dan $r$ jari-jari dalam.",
      ),
      bi(
        "The radii are distances to the axis, not automatically the function values. When the axis is shifted, include that offset in each radius and keep the outer radius larger.",
        "Jari-jari adalah jarak ke sumbu, bukan otomatis nilai fungsi. Jika sumbunya bergeser, masukkan pergeseran itu ke setiap jari-jari dan pastikan jari-jari luar lebih besar.",
      ),
      bi(
        "Not every cross-section is circular. For example, if slices are squares with side $s(x)$, then $A(x)=s(x)^2$. Use the cross-section's actual geometry.",
        "Tidak semua penampang berbentuk lingkaran. Misalnya, jika irisan berbentuk persegi dengan sisi $s(x)$, maka $A(x)=s(x)^2$. Gunakan geometri penampang yang sebenarnya.",
      ),
      bi(
        "Choose the variable and limits to match the slice direction, then integrate the cross-sectional area. Volume has cubic units.",
        "Pilih variabel dan batas yang sesuai dengan arah irisan, lalu integralkan luas penampangnya. Volume memiliki satuan kubik.",
      ),
    ],
    mustKnow: [
      bi(
        "General slicing formula: $V=\\int_a^b A(x)\\,dx$ or $V=\\int_c^d A(y)\\,dy$.",
        "Rumus umum irisan: $V=\\int_a^b A(x)\\,dx$ atau $V=\\int_c^d A(y)\\,dy$.",
      ),
      bi(
        "Disk: $A=\\pi R^2$. Washer: $A=\\pi(R^2-r^2)$ with $R\\ge r\\ge0$.",
        "Cakram: $A=\\pi R^2$. Cincin: $A=\\pi(R^2-r^2)$ dengan $R\\ge r\\ge0$.",
      ),
      bi(
        "Measure radii from the axis of rotation; identify inner and outer edges from a sketch or the region's boundaries.",
        "Ukur jari-jari dari sumbu putar; tentukan tepi dalam dan luar dari sketsa atau batas daerah.",
      ),
      bi(
        "For noncircular slices, write the correct geometric area first, then integrate it over the full interval.",
        "Untuk irisan bukan lingkaran, tulis dahulu luas geometris yang benar, lalu integralkan pada seluruh interval.",
      ),
      bi(
        "Volume must be nonnegative and is measured in cubic units.",
        "Volume tidak negatif dan diukur dalam satuan kubik.",
      ),
    ],
    formulas: [
      bi(
        "Cross-sectional method: $V=\\int_a^b A(x)\\,dx$.",
        "Metode penampang: $V=\\int_a^b A(x)\\,dx$.",
      ),
      bi(
        "Disk (rotation about an axis): $A(x)=\\pi R(x)^2$.",
        "Cakram (rotasi terhadap suatu sumbu): $A(x)=\\pi R(x)^2$.",
      ),
      bi(
        "Washer: $A(x)=\\pi\\big(R(x)^2-r(x)^2\\big)$.",
        "Cincin: $A(x)=\\pi\\big(R(x)^2-r(x)^2\\big)$.",
      ),
      bi(
        "For square cross-sections with side $s(x)$: $A(x)=s(x)^2$.",
        "Untuk penampang persegi dengan sisi $s(x)$: $A(x)=s(x)^2$.",
      ),
      bi(
        "Approximate volume of one thin slab: $\\Delta V\\approx A(x^*)\\,\\Delta x$.",
        "Volume hampiran satu lempeng tipis: $\\Delta V\\approx A(x^*)\\,\\Delta x$.",
      ),
    ],
    examples: [
      example(
        bi("A disk from rotation about the x-axis", "Cakram dari rotasi terhadap sumbu x"),
        bi(
          "Find the volume generated by rotating the region under $y=x^2$ for $0\\le x\\le2$ about the x-axis.",
          "Tentukan volume yang terbentuk saat daerah di bawah $y=x^2$ untuk $0\\le x\\le2$ diputar terhadap sumbu x.",
        ),
        [
          bi(
            "A slice perpendicular to the x-axis makes a disk whose radius is the distance $R(x)=x^2$ from the x-axis to the curve.",
            "Irisan yang tegak lurus sumbu x membentuk cakram dengan jari-jari berupa jarak $R(x)=x^2$ dari sumbu x ke kurva.",
          ),
          bi(
            "The disk area is $A(x)=\\pi R(x)^2=\\pi x^4$.",
            "Luas cakramnya adalah $A(x)=\\pi R(x)^2=\\pi x^4$.",
          ),
          bi(
            "Integrate over the given x-interval: $V=\\int_0^2\\pi x^4\\,dx$.",
            "Integralkan pada interval $x$ yang diberikan: $V=\\int_0^2\\pi x^4\\,dx$.",
          ),
          bi(
            "Evaluate: $V=\\pi[\\frac{x^5}{5}]_0^2=\\frac{32\\pi}{5}$.",
            "Hitung: $V=\\pi[\\frac{x^5}{5}]_0^2=\\frac{32\\pi}{5}$.",
          ),
        ],
        bi(
          "The volume is $\\frac{32\\pi}{5}$ cubic units.",
          "Volumenya adalah $\\frac{32\\pi}{5}$ satuan volume.",
        ),
      ),
      example(
        bi("A washer between two curves", "Cincin di antara dua kurva"),
        bi(
          "Rotate the region between $y=x$ and $y=x^2$ on $0\\le x\\le1$ about the x-axis. Find the volume.",
          "Putar daerah di antara $y=x$ dan $y=x^2$ pada $0\\le x\\le1$ terhadap sumbu x. Tentukan volumenya.",
        ),
        [
          bi(
            "On $[0,1]$, $x$ is above $x^2$. The outer radius is $R=x$ and the inner radius is $r=x^2$.",
            "Pada $[0,1]$, $x$ berada di atas $x^2$. Jari-jari luar adalah $R=x$ dan jari-jari dalam $r=x^2$.",
          ),
          bi(
            "Each slice is a washer with area $A(x)=\\pi(R^2-r^2)=\\pi(x^2-x^4)$.",
            "Setiap irisan adalah cincin dengan luas $A(x)=\\pi(R^2-r^2)=\\pi(x^2-x^4)$.",
          ),
          bi(
            "Set up the volume: $V=\\pi\\int_0^1(x^2-x^4)\\,dx$.",
            "Susun volumenya: $V=\\pi\\int_0^1(x^2-x^4)\\,dx$.",
          ),
          bi(
            "Evaluate: $V=\\pi(\\frac13-\\frac15)=\\frac{2\\pi}{15}$.",
            "Hitung: $V=\\pi(\\frac13-\\frac15)=\\frac{2\\pi}{15}$.",
          ),
        ],
        bi(
          "The volume is $\\frac{2\\pi}{15}$ cubic units.",
          "Volumenya adalah $\\frac{2\\pi}{15}$ satuan volume.",
        ),
      ),
      example(
        bi("Square cross-sections", "Penampang persegi"),
        bi(
          "A solid has square cross-sections perpendicular to the x-axis. Each square's side is the vertical distance from $y=0$ to $y=2-x$ for $0\\le x\\le2$. Find the volume.",
          "Sebuah benda memiliki penampang persegi yang tegak lurus sumbu x. Sisi setiap persegi adalah jarak vertikal dari $y=0$ ke $y=2-x$ untuk $0\\le x\\le2$. Tentukan volumenya.",
        ),
        [
          bi(
            "The side length at position $x$ is $s(x)=(2-x)-0=2-x$.",
            "Panjang sisi pada posisi $x$ adalah $s(x)=(2-x)-0=2-x$.",
          ),
          bi(
            "The cross-sectional area is the square of its side: $A(x)=(2-x)^2$.",
            "Luas penampang adalah kuadrat panjang sisinya: $A(x)=(2-x)^2$.",
          ),
          bi(
            "Integrate from $0$ to $2$: $V=\\int_0^2(2-x)^2\\,dx$.",
            "Integralkan dari $0$ sampai $2$: $V=\\int_0^2(2-x)^2\\,dx$.",
          ),
          bi(
            "Using $u=2-x$ or expanding, the integral is $\\frac{8}{3}$ cubic units.",
            "Dengan substitusi $u=2-x$ atau mengembangkan kuadratnya, integralnya adalah $\\frac{8}{3}$ satuan volume.",
          ),
        ],
        bi(
          "The solid's volume is $\\frac{8}{3}$ cubic units.",
          "Volume bendanya adalah $\\frac{8}{3}$ satuan volume.",
        ),
      ),
    ],
    questions: [
      mcq(
        "c62-01",
        bi(
          "A disk has radius $R$. What is its cross-sectional area?",
          "Sebuah cakram memiliki jari-jari $R$. Berapa luas penampangnya?",
        ),
        [
          ["a", bi("$2\\pi R$", "$2\\pi R$")],
          ["b", bi("$\\pi R^2$", "$\\pi R^2$")],
          ["c", bi("$\\pi R^3$", "$\\pi R^3$")],
          ["d", bi("$R^2$", "$R^2$")],
        ],
        "b",
        bi(
          "The area of a circular disk is $\\pi$ times the square of its radius.",
          "Luas cakram lingkaran adalah $\\pi$ dikalikan kuadrat jari-jarinya.",
        ),
      ),
      mcq(
        "c62-02",
        bi(
          "A washer has outer radius $3$ and inner radius $1$. What is its area?",
          "Sebuah cincin memiliki jari-jari luar $3$ dan jari-jari dalam $1$. Berapa luasnya?",
        ),
        [
          ["a", bi("$2\\pi$", "$2\\pi$")],
          ["b", bi("$8\\pi$", "$8\\pi$")],
          ["c", bi("$10\\pi$", "$10\\pi$")],
          ["d", bi("$9\\pi$", "$9\\pi$")],
        ],
        "b",
        bi(
          "Subtract the inner disk: $\\pi(3^2-1^2)=8\\pi$.",
          "Kurangi cakram bagian dalam: $\\pi(3^2-1^2)=8\\pi$.",
        ),
      ),
      short(
        "c62-03",
        bi(
          "A cylinder has radius $2$ and height $3$. What is its volume divided by $\\pi$?",
          "Sebuah tabung berjari-jari $2$ dan tinggi $3$. Berapa volume tabung dibagi $\\pi$?",
        ),
        "12",
        bi(
          "The volume is $\\pi r^2h=\\pi(2^2)(3)=12\\pi$, so dividing by $\\pi$ gives $12$.",
          "Volumenya $\\pi r^2h=\\pi(2^2)(3)=12\\pi$, sehingga jika dibagi $\\pi$ hasilnya $12$.",
        ),
      ),
      short(
        "c62-04",
        bi(
          "Square cross-sections perpendicular to the x-axis have side $1+x$ for $0\\le x\\le1$. Find the volume.",
          "Penampang persegi yang tegak lurus sumbu x memiliki sisi $1+x$ untuk $0\\le x\\le1$. Tentukan volumenya.",
        ),
        "7/3",
        bi(
          "The cross-sectional area is $(1+x)^2$. Thus $V=\\int_0^1(1+x)^2dx=[x+x^2+x^3/3]_0^1=7/3$.",
          "Luas penampangnya $(1+x)^2$. Jadi $V=\\int_0^1(1+x)^2dx=[x+x^2+x^3/3]_0^1=7/3$.",
        ),
      ),
      tf(
        "c62-05",
        bi(
          "The area of a disk of radius $R$ is $\\pi R^2$.",
          "Luas cakram berjari-jari $R$ adalah $\\pi R^2$.",
        ),
        true,
        bi(
          "A circular cross-section has area $\\pi$ times radius squared.",
          "Penampang lingkaran memiliki luas $\\pi$ kali kuadrat jari-jari.",
        ),
      ),
      tf(
        "c62-06",
        bi(
          "For a washer, the cross-sectional area is inner disk area minus outer disk area.",
          "Untuk cincin, luas penampangnya adalah luas cakram dalam dikurangi luas cakram luar.",
        ),
        false,
        bi(
          "The washer area is outer disk area minus inner disk area: $\\pi(R^2-r^2)$.",
          "Luas cincin adalah luas cakram luar dikurangi luas cakram dalam: $\\pi(R^2-r^2)$.",
        ),
      ),
      essay(
        "c62-07",
        bi(
          "Set up and evaluate the volume when the region between $y=x$ and $y=x^2$ on $[0,1]$ is revolved about the x-axis.",
          "Susun dan hitung volume saat daerah di antara $y=x$ dan $y=x^2$ pada $[0,1]$ diputar terhadap sumbu x.",
        ),
        bi(
          "The cross-sections are washers with outer radius $R=x$ and inner radius $r=x^2$. Thus $V=\\pi\\int_0^1(x^2-x^4)dx=\\pi(1/3-1/5)=2\\pi/15$.",
          "Penampangnya adalah cincin dengan jari-jari luar $R=x$ dan jari-jari dalam $r=x^2$. Jadi $V=\\pi\\int_0^1(x^2-x^4)dx=\\pi(1/3-1/5)=2\\pi/15$.",
        ),
        [
          bi("Compare the curves on $[0,1]$ to identify outer and inner radii.", "Bandingkan kedua kurva pada $[0,1]$ untuk menentukan jari-jari luar dan dalam."),
          bi("Use $A(x)=\\pi(R^2-r^2)$ for each washer.", "Gunakan $A(x)=\\pi(R^2-r^2)$ untuk setiap cincin."),
          bi("Integrate the area from $0$ to $1$ and simplify to $2\\pi/15$.", "Integralkan luas dari $0$ sampai $1$ dan sederhanakan menjadi $2\\pi/15$."),
        ],
      ),
      essay(
        "c62-08",
        bi(
          "Explain the general cross-sectional method for finding the volume of a solid.",
          "Jelaskan metode umum penampang untuk menentukan volume benda.",
        ),
        bi(
          "Slice the solid perpendicular to a chosen axis. Express the area of a representative cross-section as a function of its position, multiply by the infinitesimal thickness, and integrate that area over the interval occupied by the solid.",
          "Iris benda tegak lurus terhadap sumbu yang dipilih. Nyatakan luas penampang perwakilan sebagai fungsi posisinya, kalikan dengan ketebalan infinitesimal, lalu integralkan luas tersebut pada interval yang ditempati benda.",
        ),
        [
          bi("Choose a slicing direction and identify the interval of the solid.", "Pilih arah irisan dan tentukan interval yang ditempati benda."),
          bi("Write the geometric cross-sectional area $A(x)$ or $A(y)$.", "Tuliskan luas penampang geometris $A(x)$ atau $A(y)$."),
          bi("Integrate the cross-sectional area over the interval to obtain volume.", "Integralkan luas penampang pada interval tersebut untuk memperoleh volume."),
        ],
      ),
      essay(
        "c62-09",
        bi(
          "A solid is formed by rotating the region under $y=x^2$ on $[0,2]$ about the x-axis. Show why the volume is $32\\pi/5$.",
          "Sebuah benda terbentuk dengan memutar daerah di bawah $y=x^2$ pada $[0,2]$ terhadap sumbu x. Tunjukkan mengapa volumenya $32\\pi/5$.",
        ),
        bi(
          "Each perpendicular cross-section is a disk of radius $x^2$, so $A(x)=\\pi x^4$. Then $V=\\int_0^2\\pi x^4dx=\\pi[x^5/5]_0^2=32\\pi/5$.",
          "Setiap penampang tegak lurus adalah cakram berjari-jari $x^2$, sehingga $A(x)=\\pi x^4$. Maka $V=\\int_0^2\\pi x^4dx=\\pi[x^5/5]_0^2=32\\pi/5$.",
        ),
        [
          bi("Read the disk radius from the curve: $R(x)=x^2$.", "Tentukan jari-jari cakram dari kurva: $R(x)=x^2$."),
          bi("Square the radius and multiply by $\\pi$ to form $A(x)=\\pi x^4$.", "Kuadratkan jari-jari dan kalikan dengan $\\pi$ untuk memperoleh $A(x)=\\pi x^4$."),
          bi("Integrate from $0$ to $2$ to get $32\\pi/5$ cubic units.", "Integralkan dari $0$ sampai $2$ untuk memperoleh $32\\pi/5$ satuan volume."),
        ],
      ),
      essay(
        "c62-10",
        bi(
          "How do disk and washer cross-sections differ, and how is the correct area formula chosen?",
          "Apa perbedaan penampang cakram dan cincin, dan bagaimana memilih rumus luas yang tepat?",
        ),
        bi(
          "A disk is solid through its center, so its area is $\\pi R^2$. A washer has a hole, so subtract the inner circular area from the outer one to get $\\pi(R^2-r^2)$. The radii are distances from the rotation axis to the region's edges.",
          "Cakram penuh hingga pusatnya, sehingga luasnya $\\pi R^2$. Cincin memiliki lubang, sehingga luas lingkaran dalam dikurangi dari lingkaran luar untuk memperoleh $\\pi(R^2-r^2)$. Jari-jarinya adalah jarak dari sumbu putar ke tepi daerah.",
        ),
        [
          bi("Check whether each slice reaches the axis of rotation.", "Periksa apakah setiap irisan mencapai sumbu putar."),
          bi("If it reaches the axis, use one radius and the disk formula.", "Jika mencapai sumbu, gunakan satu jari-jari dan rumus cakram."),
          bi("If there is a gap, identify outer and inner radii and subtract the inner disk area.", "Jika ada rongga, tentukan jari-jari luar dan dalam, lalu kurangi luas cakram dalam."),
        ],
      ),
    ],
  },
];
