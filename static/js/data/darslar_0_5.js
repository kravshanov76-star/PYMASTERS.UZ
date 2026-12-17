// =========================================================================
// 0 - 5 DARSLAR BAZASI (MUKAMMAL QOLIP: 4 QADAM, TESTLAR VA JAZO SHKALASI)
// =========================================================================

// ======================= 1. NAZARIYA QISMLARI =======================

l[0] = `
<div class="mb-10 text-center">
    <h1 class="text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400 mb-4 tracking-tight">MaqsadUZ Akademiyasiga Xush Kelibsiz!</h1>
    <p class="text-lg text-[var(--text-muted)]">Noldan professional darajagacha Python dasturlash tili va backend asoslari.</p>
</div>

<div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
    <!-- Dastur haqida -->
    <div class="bg-[var(--bg-panel)] p-6 rounded-2xl border border-blue-500/30 shadow-lg hover:-translate-y-1 transition duration-300">
        <div class="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center text-blue-400 text-2xl mb-4">
            <i class="fas fa-info-circle"></i>
        </div>
        <h3 class="text-xl font-bold text-white mb-3">Dastur Haqida</h3>
        <p class="text-[var(--text-muted)] leading-relaxed text-sm">Bu interaktiv platforma bo'lib, o'quvchilarga dasturlashni nafaqat o'qish, balki amaliy testlar va jonli kod yozish orqali o'rganish imkonini beradi. Barcha darslar step-by-step (qadamma-qadam) mantiqida tuzilgan.</p>
    </div>

    <!-- Nima uchun Python -->
    <div class="bg-[var(--bg-panel)] p-6 rounded-2xl border border-emerald-500/30 shadow-lg hover:-translate-y-1 transition duration-300">
        <div class="w-12 h-12 bg-emerald-500/20 rounded-xl flex items-center justify-center text-emerald-400 text-2xl mb-4">
            <i class="fab fa-python"></i>
        </div>
        <h3 class="text-xl font-bold text-white mb-3">Nima Uchun Python?</h3>
        <p class="text-[var(--text-muted)] leading-relaxed text-sm">Python — o'rganish eng oson va sintaksisi sodda til. U orqali Sun'iy Intellekt (AI), Telegram botlar, Data Science va yirik veb saytlar (Backend) yaratish mumkin. Hozirda dunyodagi eng talabgir til hisoblanadi.</p>
    </div>

    <!-- Kim uchun -->
    <div class="bg-[var(--bg-panel)] p-6 rounded-2xl border border-purple-500/30 shadow-lg hover:-translate-y-1 transition duration-300">
        <div class="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center text-purple-400 text-2xl mb-4">
            <i class="fas fa-users"></i>
        </div>
        <h3 class="text-xl font-bold text-white mb-3">Kim Uchun?</h3>
        <p class="text-[var(--text-muted)] leading-relaxed text-sm">Ushbu platforma umrida biror marta kod yozmagan mutlaq noldan boshlovchilar, IT sohasiga o'tishni maqsad qilganlar va kelajagini dasturlash bilan bog'lamoqchi bo'lgan talabalar uchun maxsus moslashtirilgan.</p>
    </div>

    <!-- Qanday foydasi bor -->
    <div class="bg-[var(--bg-panel)] p-6 rounded-2xl border border-orange-500/30 shadow-lg hover:-translate-y-1 transition duration-300">
        <div class="w-12 h-12 bg-orange-500/20 rounded-xl flex items-center justify-center text-orange-400 text-2xl mb-4">
            <i class="fas fa-chart-line"></i>
        </div>
        <h3 class="text-xl font-bold text-white mb-3">Qanday Foydasi Bor?</h3>
        <p class="text-[var(--text-muted)] leading-relaxed text-sm">Siz quruq nazariyani o'qimaysiz. O'rnatilgan IDE orqali brauzerning o'zida haqiqiy Python kodini yozasiz, Jazo shkalasi tizimidan o'tasiz va dasturlash mantiqini chuqur egallaysiz.</p>
    </div>
</div>

<!-- Manbalar -->
<div class="bg-[var(--bg-panel)] p-8 rounded-2xl border border-red-500/30 shadow-lg text-center relative overflow-hidden mt-6 mb-10">
    <div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-500 to-yellow-500"></div>
    <h3 class="text-2xl font-bold text-white mb-6"><i class="fas fa-book-open text-red-400 mr-2"></i> Asosiy Manbalar</h3>
    <div class="flex flex-col sm:flex-row justify-center items-center gap-6">
        <a href="https://python.sariq.dev" target="_blank" class="flex items-center gap-3 px-6 py-4 bg-[var(--bg-dark)] border border-[var(--border-color)] rounded-xl hover:border-yellow-400 hover:bg-yellow-400/10 transition group text-white no-underline w-full sm:w-auto justify-center shadow-md">
            <img src="https://sariq.dev/favicon.ico" class="w-6 h-6 grayscale group-hover:grayscale-0 transition" onerror="this.src='https://cdn-icons-png.flaticon.com/512/1006/1006771.png'">
            <span class="font-semibold text-gray-300 group-hover:text-yellow-400">SariqDev (python.sariq.dev)</span>
        </a>
        <a href="https://www.python.org" target="_blank" class="flex items-center gap-3 px-6 py-4 bg-[var(--bg-dark)] border border-[var(--border-color)] rounded-xl hover:border-blue-400 hover:bg-blue-400/10 transition group text-white no-underline w-full sm:w-auto justify-center shadow-md">
            <i class="fab fa-python text-2xl text-gray-400 group-hover:text-blue-400 transition"></i>
            <span class="font-semibold text-gray-300 group-hover:text-blue-400">Python.org Rasmiy Sayti</span>
        </a>
    </div>
</div>
`;

l[1] = [
    `# #01 KERAKLI DASTURLAR\n\n### 1. Pythonni O'rnatish\nPython tilida dastur yozish uchun kompyuterga Python Interpretatorini o'rnatish kerak. Windows foydalanuvchilari python.org dan yuklab olishda albatta **"Add Python to PATH"** tugmasini belgilashlari shart.\nLinux (Ubuntu) serverlarida (backend uchun) quyidagi buyruq ishlatiladi:\n<pre><code>sudo apt update\nsudo apt install python3 python3-pip -y</code></pre>`,
    `### 2. Virtual Muhit (Virtual Environment)\nLoyihalar bir-biriga xalaqit bermasligi uchun har bir loyihaga alohida virtual muhit yaratish backendda oltin qoidadir.\n<pre><code>python3 -m venv venv\nsource venv/bin/activate  # Linux/Mac uchun\nvenv\\Scripts\\activate     # Windows uchun</code></pre>`,
    `### 3. VS Code Muharriri\nKodni qulay yozish uchun Visual Studio Code tavsiya etiladi. Terminalda papkani VS Code da ochish uchun:\n<pre><code>code .</code></pre>`,
    `### 4. Brauzerda Ishlash (PYMASTERS IDE)\nAgar sizda dastur o'rnatishga imkon bo'lmasa, ushbu platformamizning o'ng tomonidagi **Terminal** aynan siz uchun yaratilgan. Kodni yozing va "Run" ni bosing.`
];

l[2] = [
    `# #02 HELLO WORLD!\n\n### 1. Ekranga ma'lumot chiqarish (print)\nKompyuter ekraniga har qanday yozuv yoki ma'lumotni chiqarish uchun \`print()\` funksiyasi ishlatiladi. Uning vazifasi juda oddiy — qavs ichiga nima yozsangiz, kompyuter shuni ko'rsatib beradi.\n<pre><code>print("Hello World!")</code></pre>`,
    `### 2. Matn (String) Qoidalari\nMatnlar doim qo'shtirnoq \`""\` yoki bittalik tirnoq \`''\` ichida yozilishi shart. Aks holda Python buni o'zgaruvchi deb o'ylaydi va xato beradi.\n<pre><code>print('Salom, Kamron!')\nprint("O'zbekiston") # Matn ichida tutuq belgisi bo'lsa qo'shtirnoq ishlatiladi</code></pre>`,
    `### 3. Xatoliklar (SyntaxError)\nAgar qavsni yopishni yoki qo'shtirnoqni unutsangiz, Python sintaksis xatosi beradi:\n<pre><code># Noto'g'ri:\n# print("Salom) \n# print(Salom)</code></pre>`,
    `### 4. Interactive Mode\nTerminalda shunchaki \`python\` deb yozsangiz, REPL muhiti ochiladi va siz kodni qator-ba-qator tekshirib ko'rishingiz mumkin. Uni yopish uchun \`exit()\` yoziladi.\n<pre><code>python\n>>> print("Bu interaktiv muhit")\nexit()</code></pre>`
];

l[3] = [
    `# #03 PRINT(), SINTAKS VA ARIFMETIK AMALLAR\n\n### 1. Matn va Sonlarni Birlashtirish\n\`print()\` yordamida nafaqat bitta matn, balki vergul orqali bir nechta qiymatlarni ham chiqarish mumkin.\n<pre><code>print("Mening yoshim", 20, "da")</code></pre>`,
    `### 2. Asosiy Arifmetik Amallar\nPythonda matematika juda oson ishlaydi:\n* Qo'shish: \`+\`\n* Ayirish: \`-\`\n* Ko'paytirish: \`*\`\n* Bo'lish: \`/\` (Natija doim float - o'nlik son bo'ladi)\n<pre><code>print(10 + 5)   # 15\nprint(20 / 4)   # 5.0</code></pre>`,
    `### 3. Maxsus Matematik Operatorlar\n* Qoldiqsiz bo'lish: \`//\`\n* Qoldiqni olish: \`%\`\n* Darajaga ko'tarish: \`**\`\n<pre><code>print(10 // 3)  # 3 (Qoldiq 1 tashlab yuboriladi)\nprint(10 % 3)   # 1 (Qoldiqning o'zi olinadi)\nprint(5 ** 2)   # 25 (5 ning kvadrati)</code></pre>`,
    `### 4. Eslatma (Comments)\nDasturga o'zingiz uchun izoh yozmoqchi bo'lsangiz panjara \`#\` belgisidan foydalanasiz. Kompyuter bu qatorni o'qimaydi.\n<pre><code># Bu qatorni kompyuter umuman ko'rmaydi\nprint("Lekin buni ko'radi")</code></pre>`
];

l[4] = [
    `# #04 O'ZGARUVCHILAR (VARIABLES)\n\n### 1. O'zgaruvchi Nima?\nO'zgaruvchi kompyuter xotirasidan joy oluvchi va o'zida ma'lumot saqlovchi qutichadir. Qutiga nom beramiz va unga \`=\` orqali qiymat yuklaymiz.\n<pre><code>ism = "Kamron"\nyosh = 20\nprint(ism)</code></pre>`,
    `### 2. Nomlash Qoidalari\n* O'zgaruvchi nomi harf yoki pastki chiziq \`_\` bilan boshlanishi shart.\n* Son bilan boshlash mumkin emas (\`1ism = "Ali"\` xato).\n* Orasida bo'sh joy (probel) bo'lmasligi kerak.\n<pre><code># To'g'ri nomlash:\nism_sharif = "Kamron Dasturchiyev"  # snake_case (tavsiya etiladi)\nismSharif = "Ali Valiyev"          # camelCase</code></pre>`,
    `### 3. Dinamik Tiplash (Dynamic Typing)\nC++ yoki Java tillaridan farqli o'laroq, Pythonda o'zgaruvchining turini (int, string) oldindan aytish shart emas. Python o'zi buni aniqlaydi.\n<pre><code>x = 10      # integer\nx = "Matn"  # endi string bo'ldi\nprint(x)</code></pre>`,
    `### 4. O'zgarmaslar (Constants)\nPythonda o'zgarmas (o'zgartirilmasligi kerak bo'lgan) o'zgaruvchilarni katta harflar bilan yozish kelishilgan (konvensiya).\n<pre><code>PI = 3.14159\nDATABASE_URL = "postgres://localhost:5432/mydb"</code></pre>`
];

l[5] = [
    `# #05 STRING (MATN)\n\n### 1. F-String (Zamonaviy formatlash)\nO'zgaruvchilarni matn ichiga chiroyli qo'shish uchun matn boshiga \`f\` harfi qo'yiladi va o'zgaruvchilar \`{}\` ichiga olinadi. Bu backendda ma'lumotlarni qoliplashda eng ko'p ishlatiladigan usul.\n<pre><code>ism = "Kamron"\nkasb = "Backend dasturchi"\nprint(f"Salom, mening ismim {ism}. Kasbim {kasb}.")</code></pre>`,
    `### 2. Matn Metodlari (Upper, Lower, Title)\nMatn ustida amallar bajarish uchun maxsus tayyor metodlar mavjud.\n<pre><code>shahar = "toShkENt"\nprint(shahar.lower())  # toshkent\nprint(shahar.upper())  # TOSHKENT\nprint(shahar.title())  # Toshkent</code></pre>`,
    `### 3. Bo'shliqlarni tozalash (Strip)\nFoydalanuvchilar ba'zida ma'lumot kiritayotganda ortiqcha bo'sh joy qoldirishadi. \`strip()\` orqali biz ikki chetdagi probellarni kesib tashlaymiz.\n<pre><code>parol = "  admin123  "\ntoza_parol = parol.strip()\nprint(f"Sizning parolingiz: {toza_parol}")</code></pre>`,
    `### 4. Qidirish va Almashtirish (Replace)\nMatn ichidagi ma'lum bir qismni topib, o'rniga boshqasini qo'yish:\n<pre><code>matn = "Men Java dasturchisiman"\nyangi_matn = matn.replace("Java", "Python")\nprint(yangi_matn)</code></pre>`
];

// ======================= 2. MINI-TESTLAR =======================
miniTests[1] = [
    [
        {q: "Pythonni Windowsga o'rnatishda qaysi muhim belgi (galochka) qo'yilishi shart?", opts: ["Add Python to PATH", "Install Java", "Delete System32"], ans: 0},
        {q: "Backend loyihalar qayerda yozilishi tavsiya etiladi?", opts: ["Virtual Muhitda (venv)", "Global kompyuterda", "Fleshkada"], ans: 0},
        {q: "Ubuntu terminalida Pythonni o'rnatish kodi qaysi?", opts: ["sudo apt install python3", "install python", "pip run python"], ans: 0},
        {q: "Virtual muhitni yoqish (Windows) buyrug'i?", opts: ["venv\\Scripts\\activate", "start venv", "run virtual"], ans: 0},
        {q: "Kodni yozish uchun eng mashhur va qulay dastur qaysi?", opts: ["VS Code", "MS Word", "Paint"], ans: 0}
    ],
    [
        {q: "Virtual Muhit (venv) nima uchun kerak?", opts: ["Loyihalar bir-biriga xalaqit bermasligi (izolyatsiya) uchun", "Kompyuterni tezlatish uchun", "O'yin o'ynash uchun"], ans: 0},
        {q: "venv yaratish buyrug'i qaysi?", opts: ["python -m venv venv", "create venv", "mkdir venv"], ans: 0},
        {q: "Mac/Linux da venv ni yoqish buyrug'i?", opts: ["source venv/bin/activate", "start venv", "run venv"], ans: 0},
        {q: "Terminalda VS Code ni qaysi buyruq orqali ochamiz?", opts: ["code .", "open vscode", "start code"], ans: 0},
        {q: "Pyodide nima?", opts: ["Brauzerning o'zida Python kodini ishlatish muhiti", "Ma'lumotlar bazasi", "Telefon ilovasi"], ans: 0}
    ],
    [
        {q: "Dasturchilar asosan qaysi OS dan foydalanishadi?", opts: ["Linux yoki Mac", "Android", "Symbian"], ans: 0},
        {q: "Python 3 va Python 2 o'rtasida qanday farq bor?", opts: ["Python 3 zamonaviy va yangilangan", "Farqi yo'q", "Python 2 yangiroq"], ans: 0},
        {q: "Terminalda nima qilinadi?", opts: ["Buyruqlar (komandalar) kiritiladi", "Rasm chiziladi", "Kino ko'riladi"], ans: 0},
        {q: "PIP nima?", opts: ["Python paketlarini o'rnatuvchi menejer", "Dasturlash tili", "Virus"], ans: 0},
        {q: "Qaysi biri IDE hisoblanadi?", opts: ["PyCharm / VS Code", "Google Chrome", "Telegram"], ans: 0}
    ],
    [
        {q: "Dasturlashni boshlashdan oldin nima qilish kerak?", opts: ["Kerakli dasturlarni (Python, VS Code) o'rnatish", "Saytni buzish", "Kompyuterni format qilish"], ans: 0},
        {q: "Python dasturlari qanday kengaytmada saqlanadi?", opts: [".py", ".html", ".exe"], ans: 0},
        {q: "Faylni terminaldan yurgizish uchun nima deb yoziladi?", opts: ["python faylnomi.py", "run fayl", "start file"], ans: 0},
        {q: "VS Code tekinmi?", opts: ["Ha, mutlaqo tekin", "Yo'q, oyiga 100$", "Faqat birinchi oy tekin"], ans: 0},
        {q: "Brauzerda Python yozish kimlar uchun qulay?", opts: ["Kompyuteriga dastur o'rnata olmaydiganlar yoki telefonda o'rganayotganlar uchun", "Faqat professional hackerlar uchun", "Hech kim uchun qulay emas"], ans: 0}
    ]
];

miniTests[2] = [
    [
        {q: "Ekranga ma'lumot chiqarish buyrug'i qaysi?", opts: ["print()", "show()", "display()"], ans: 0},
        {q: "Qaysi biri matn (string) hisoblanadi?", opts: ["'Hello'", "123", "True"], ans: 0},
        {q: "print() funksiyasi ichida nimalar yoziladi?", opts: ["Ekranga chiqishi kerak bo'lgan ma'lumot", "Faqat raqamlar", "Faqat shartlar"], ans: 0},
        {q: "print(100) ishlaydimi?", opts: ["Ha, raqamlar qo'shtirnoqsiz ishlaydi", "Yo'q, xato beradi", "Faqat o'nlik son ishlaydi"], ans: 0},
        {q: "print('Salom) deb yozilsa nima bo'ladi?", opts: ["SyntaxError (Sintaksis xato) beradi", "Salom deb chiqadi", "O'zi to'g'irlab oladi"], ans: 0}
    ],
    [
        {q: "Matnlar (String) qanday belgilar ichida yozilishi shart?", opts: ["Qo'shtirnoq yoki bittalik tirnoq", "Qavslar", "Burchakli qavslar"], ans: 0},
        {q: "O'zbekiston kabi so'zlarda qaysi tirnoqdan foydalanish xavfsiz?", opts: ["Ikkitalik qo'shtirnoq (\" \")", "Bittalik tirnoq (' ')", "Tirnoqsiz"], ans: 0},
        {q: "Bittalik va ikkitalik tirnoqni aralashtirib yopish mumkinmi (masalan \"Salom')?", opts: ["Yo'q, xato", "Ha, ishlaydi", "Faqat sonlarda ishlaydi"], ans: 0},
        {q: "\"25\" nimani anglatadi?", opts: ["Matn (String)", "Butun son", "O'nlik son"], ans: 0},
        {q: "String ingliz tilidan tarjima qilinganda qanday ma'noni bildiradi dasturlashda?", opts: ["Matn, ipli zanjir", "Son", "Mantiq"], ans: 0}
    ],
    [
        {q: "SyntaxError nimani anglatadi?", opts: ["Dasturlash tilining yozilish qoidasi buzilganini", "Kompyuter yonib ketganini", "Internet yo'qligini"], ans: 0},
        {q: "Xato chiqqanda dastur nima qiladi?", opts: ["Shu qatorda ishdan to'xtaydi va yiqiladi", "Xatoni o'zi to'g'irlab ishlab ketaveradi", "Hech narsa bo'lmagandek davom etadi"], ans: 0},
        {q: "print(Salom) kodida nima qolib ketgan?", opts: ["Qo'shtirnoq", "Qavslar", "Vergul"], ans: 0},
        {q: "Dasturchi xato qilsa bu normal holatmi?", opts: ["Ha, eng zo'r dasturchilar ham kunda yuzlab xato qiladi", "Yo'q, bu sharmandalik", "Xato qilish taqiqlangan"], ans: 0},
        {q: "Kodni yozishda Python nimaga qattiq e'tibor beradi?", opts: ["Katta va kichik harflarga, qavslarga, chiziqlarga", "Faqat rangiga", "Ismga"], ans: 0}
    ],
    [
        {q: "Interactive Mode (REPL) nima?", opts: ["Kodni qator-ba-qator yozib darhol javobini tekshirib ko'radigan qora oyna", "Sayt yasaydigan dastur", "Ma'lumotlar bazasi"], ans: 0},
        {q: "Terminalda REPL ni qanday ochamiz?", opts: ["python deb yozib Enter bosamiz", "open python", "start"], ans: 0},
        {q: "REPL dan chiqib ketish buyrug'i qaysi?", opts: ["exit()", "close()", "stop"], ans: 0},
        {q: ">>> belgisi nimani bildiradi?", opts: ["Python yangi buyruq kutib turganini", "Dastur qotganini", "Xato bo'lganini"], ans: 0},
        {q: "Dasturlashni o'rganishdagi eng birinchi an'anaviy kod nima deb ataladi?", opts: ["Hello World!", "My first code", "Start Game"], ans: 0}
    ]
];

miniTests[3] = [
    [
        {q: "print() ichida bir nechta narsalarni qo'shib chiqarish uchun qaysi belgi ishlatiladi?", opts: ["Vergul (,)", "Nuqta (.)", "So'roq (?)"], ans: 0},
        {q: "print('Yoshim', 20) natijasi nima bo'ladi?", opts: ["Yoshim 20", "Yoshim20", "Xato"], ans: 0},
        {q: "Matn va sonni to'g'ridan-to'g'ri (+) belgi bilan qo'shsa bo'ladimi?", opts: ["Yo'q, TypeError beradi", "Ha, muammosiz qo'shiladi", "Faqat manfiy sonni"], ans: 0},
        {q: "print('Salom ' + 'Dunyo') natijasi?", opts: ["Salom Dunyo", "Salom+Dunyo", "Xato"], ans: 0},
        {q: "Vergul tashlanganda oraga avtomatik nima qo'shiladi?", opts: ["Bo'sh joy (probel)", "Hech narsa", "Nuqta"], ans: 0}
    ],
    [
        {q: "Pythonda bo'lish amali (/) doim qanday natija qaytaradi?", opts: ["Float (o'nlik son, masalan 5.0)", "Int (butun son, masalan 5)", "Matn"], ans: 0},
        {q: "10 + 5 ning javobi?", opts: ["15", "105", "Xato"], ans: 0},
        {q: "Ko'paytirish qaysi belgi orqali amalga oshadi?", opts: ["*", "x", "X"], ans: 0},
        {q: "print(20 / 4) qanday natija beradi?", opts: ["5.0", "5", "4.0"], ans: 0},
        {q: "Arifmetik amallarda qaysi amal birinchi bajariladi?", opts: ["Qavs ichidagi amallar va ko'paytirish/bo'lish", "Qo'shish", "Ayirish"], ans: 0}
    ],
    [
        {q: "Qoldiqsiz (butun) bo'lish amali qaysi?", opts: ["//", "/", "%%"], ans: 0},
        {q: "10 % 3 (qoldiqni olish) amali natijasi necha?", opts: ["1 (chunkti 9 bo'linadi, 1 qoladi)", "3.33", "3"], ans: 0},
        {q: "Darajaga ko'tarish belgisi qaysi?", opts: ["**", "^", "pow"], ans: 0},
        {q: "5 ** 2 ning natijasi?", opts: ["25", "10", "7"], ans: 0},
        {q: "Qoldiqni topish (%) asosan nima uchun ishlatiladi?", opts: ["Sonning juft yoki toqligini tekshirish uchun", "Faqat kasrlar uchun", "Ishlatilmaydi"], ans: 0}
    ],
    [
        {q: "Dasturga o'zingiz uchun izoh (comment) yozmoqchi bo'lsangiz nima qo'yasiz?", opts: ["# (Panjara)", "//", "<!--"], ans: 0},
        {q: "Kompyuter # dan keyingi yozuvlarni nima qiladi?", opts: ["O'qimaydi, mutlaqo ignor (kormaganga oladi) qiladi", "Ekranga qizil qilib chiqaradi", "Xato beradi"], ans: 0},
        {q: "Izohlar nega muhim?", opts: ["Kodni boshqalar yoki o'zingiz kelajakda tushunishingiz uchun", "Kodni tezlashtirish uchun", "Kodni buzish uchun"], ans: 0},
        {q: "Ko'p qatorli izohlarni qanday yozish mumkin?", opts: ["Uchta qo'shtirnoq (\'\'\' matn \'\'\') ichiga olib", "Faqat // b.n", "Iloji yo'q"], ans: 0},
        {q: "print(10) # Salom kodi natijasi nima?", opts: ["Faqat 10 chiqadi", "10 Salom chiqadi", "Xato"], ans: 0}
    ]
];

miniTests[4] = [
    [
        {q: "O'zgaruvchi (Variable) degani nima?", opts: ["Kompyuter xotirasida ma'lumot saqlab turadigan nomli quticha", "Matematik raqam", "O'zgarib turuvchi xato"], ans: 0},
        {q: "O'zgaruvchiga ma'lumot qanday joylanadi?", opts: ["Tenglik (=) belgisi orqali (ism = 'Ali')", "Plus (+) orqali", "Ikki nuqta (:) orqali"], ans: 0},
        {q: "Dastur o'zgarganda o'zgaruvchining qiymati o'zgarishi mumkinmi?", opts: ["Ha, shuning uchun ham u 'o'zgaruvchi' deyiladi", "Yo'q, bir marta beriladi", "Faqat raqamlar o'zgaradi"], ans: 0},
        {q: "O'zgaruvchi xotiradan qachon yo'qoladi?", opts: ["Dastur ishlashdan to'xtaganda (yopilganda)", "Hech qachon", "Ekranga chiqqach"], ans: 0},
        {q: "a = 5. print(a) natijasi?", opts: ["5", "a", "Xato"], ans: 0}
    ],
    [
        {q: "O'zgaruvchi nomini qaysi belgidan boshlash mumkin emas?", opts: ["Raqamdan (masalan: 1ism)", "Harfdan", "Pastki chiziqdan (_)"], ans: 0},
        {q: "O'zgaruvchi nomlari orasida nima bo'lishi mumkin emas?", opts: ["Bo'sh joy (probel)", "Harf", "Raqam"], ans: 0},
        {q: "Qaysi nom to'g'ri yozilgan?", opts: ["ism_sharif", "ism sharif", "1-ism"], ans: 0},
        {q: "Python qaysi registrlarni (katta/kichik harflarni) farqlaydimi?", opts: ["Ha, Ism va ism ikkita har xil o'zgaruvchi hisoblanadi", "Yo'q, bir xil narsa", "Faqat kichik harf bo'lishi shart"], ans: 0},
        {q: "Python uchun eng yaxshi (tavsiya etilgan) nomlash usuli?", opts: ["snake_case (so'zlar_orasi_chiziq)", "camelCase", "PascalCase"], ans: 0}
    ],
    [
        {q: "Dynamic Typing (Dinamik Tiplash) nima?", opts: ["O'zgaruvchining turini (int, str) Python o'zi avtomatik aniqlashi", "Turlarni doim qo'lda yozish majburiyligi", "Sonlarning o'zgarishi"], ans: 0},
        {q: "x = 10 dan so'ng x = 'Matn' deb yozsak nima bo'ladi?", opts: ["Eski 10 o'chib ketadi, va o'zgaruvchi endi 'Matn' ni o'zida saqlaydi (Tur o'zgaradi)", "Xato beradi", "Ikkalasi ham saqlanadi"], ans: 0},
        {q: "Java kabi tillarda x = 10 qanday yoziladi?", opts: ["int x = 10; (turini aytish majburiy)", "x = 10", "var 10"], ans: 0},
        {q: "Pythonda x = 10 bo'lsa x ning turi nima?", opts: ["int (integer - butun son)", "float", "string"], ans: 0},
        {q: "O'zgaruvchi turini bilish uchun qaysi funksiya bor?", opts: ["type(x)", "check(x)", "whatis(x)"], ans: 0}
    ],
    [
        {q: "O'zgarmaslar (Constants) dasturda nima?", opts: ["Qiymati umuman o'zgarmasligi kerak bo'lgan barqaror ma'lumotlar (PI, IP adres)", "O'zgarib turadigan ma'lumot", "Xatolar"], ans: 0},
        {q: "O'zgarmas o'zgaruvchilarni ajratib ko'rsatish qoidasi (konvensiya)?", opts: ["Ularning nomi TO'LIQ KATTA harflarda yoziladi (masalan: MAX_SPEED = 100)", "Bosh harfda", "Paski chiziqsiz"], ans: 0},
        {q: "Agar KATTA harfli o'zgarmasni o'zgartirsak Python to'xtaydimi?", opts: ["Yo'q, Python ruxsat beraveradi, lekin bu dasturchilar odobiga zid", "Ha, darhol to'xtaydi", "Kompyuter o'chadi"], ans: 0},
        {q: "Nima uchun o'zgarmaslar kerak?", opts: ["Sozlamalarni va parollarni dastur boshida xavfsiz saqlash uchun", "Xotira tejash ucnun", "Keraksiz"], ans: 0},
        {q: "COLOR_RED = '#FF0000' bu nima?", opts: ["O'zgarmas (Constant) o'zgaruvchi", "Oddiy matn", "Funksiya"], ans: 0}
    ]
];

miniTests[5] = [
    [
        {q: "F-String (Format String) ning maqsadi nima?", opts: ["Matn ichiga o'zgaruvchilarni osongina va chiroyli joylashtirish", "Faqat son chiqarish", "Matnni o'chirish"], ans: 0},
        {q: "F-String qanday boshlanadi?", opts: ["Qo'shtirnoqdan oldin f yoki F harfi yoziladi ( f'Salom' )", "Ichiga f yoziladi", "Oxiriga qoyiladi"], ans: 0},
        {q: "F-String ichida o'zgaruvchi qanday qavs ichiga olinadi?", opts: ["Figurali qavs {ism}", "Kvadrat qavs [ism]", "Dumaloq (ism)"], ans: 0},
        {q: "yosh = 20. f'Men {yosh}daman' natijasi?", opts: ["Men 20daman", "Men yoshdaman", "Xato"], ans: 0},
        {q: "F-String ichida arifmetik amal bajarsa bo'ladimi?", opts: ["Ha ( masalan f'{10+5}' )", "Yo'q, faqat matn", "Faqat stringlarda"], ans: 0}
    ],
    [
        {q: "matn.upper() funksiyasi nima qiladi?", opts: ["Matndagi BARCHA harflarni katta harfga aylantiradi", "Faqat birinchisini kattartiradi", "Kichraytiradi"], ans: 0},
        {q: "matn.lower() nima qiladi?", opts: ["Barcha harflarni kichkina harfga aylantiradi", "Kattartiradi", "O'chiradi"], ans: 0},
        {q: "Faqatgina har bir so'zning bosh harfini kattalashtiruvchi metod?", opts: ["title()", "upper()", "capitalize()"], ans: 0},
        {q: "capitalize() va title() ning farqi?", opts: ["capitalize faqat gapdagi 1-harfni, title esa barcha so'zlarning 1-harfini kattalashtiradi", "Ular 100% bir xil", "Title kichraytiradi"], ans: 0},
        {q: "shahar = 'toSHkent'. shahar.lower() natijasi?", opts: ["toshkent", "TOSHKENT", "Toshkent"], ans: 0}
    ],
    [
        {q: "strip() funksiyasining vazifasi nima?", opts: ["Matnning ikki chetidagi (boshi va oxiridagi) ortiqcha bo'sh joylarni tozalab tashlaydi", "Matn ichidagi hamma probellarni o'chiradi", "Katta harf qiladi"], ans: 0},
        {q: "Nima uchun strip() ko'p ishlatiladi?", opts: ["Foydalanuvchilar login kiritayotganda beixtiyor probel bosib yuborishadi, shuni tekislash uchun", "Kod tez ishlashi uchun", "Keraksiz narsa"], ans: 0},
        {q: "Faqat o'ng tomondagi bo'shliqni o'chirish metodining nomi?", opts: ["rstrip()", "lstrip()", "rightstrip()"], ans: 0},
        {q: "Faqat chap tomondagi bo'shliqni o'chirish?", opts: ["lstrip()", "rstrip()", "strip()"], ans: 0},
        {q: "ism = '  Ali  '. ism.strip() natijasi?", opts: ["'Ali'", "'  Ali'", "Xato"], ans: 0}
    ],
    [
        {q: "matn.replace('A', 'B') funksiyasi nima vazifa bajaradi?", opts: ["Matndagi barcha 'A' larni topib, ularning o'rniga 'B' ni yozib almashtiradi", "Faqat birinchi 'A' ni o'zgartiradi", "A ni o'chiradi"], ans: 0},
        {q: "soz = 'Kino'. soz.replace('K', 'B') natijasi nima?", opts: ["Bino", "KinoB", "Xato"], ans: 0},
        {q: "Matn ichidagi hamma bo'sh joylarni (probellarni) umuman o'chirib tashlash usuli?", opts: ["matn.replace(' ', '')", "matn.strip()", "matn.lower()"], ans: 0},
        {q: "replace() metodi asl (original) o'zgaruvchini mutlaqo o'zgartiradimi?", opts: ["Yo'q, u faqat o'zgargan nusxasini qaytaradi (asliga tegmaydi, uning ucnun tenglash kerak)", "Ha aslini o'zgartiradi", "Faylni o'chiradi"], ans: 0},
        {q: "Backend da replace ni qayerda ko'p ishlatamiz?", opts: ["Telefon raqamlardagi chiziqcha va probellarni tozalab, bazaga bir xil formatda saqlashda", "Print qilishda", "Kerak emas"], ans: 0}
    ]
];

// ======================= 3. YAKUNIY TESTLAR BAZASI =======================

finalQuestionBank[2] = [
    { q: "Ekranga matn chiqarish uchun qaysi funksiya ishlatiladi?", opts: ["print()", "echo()", "console.log()"], ans: 0 },
    { q: "\"Hello World\" to'g'ri yozilganini toping.", opts: ["print(\"Hello World\")", "print Hello World", "print('Hello World\")"], ans: 0 },
    { q: "print() ichida raqam chiqarish mumkinmi?", opts: ["Ha, qo'shtirnoqsiz ham mumkin", "Yo'q, faqat matn", "Faqat o'zgaruvchi/matn"], ans: 0 },
    { q: "Qaysi belgi kodni izoh (comment) ga aylantiradi?", opts: ["#", "//", "<!--"], ans: 0 },
    { q: "REPL (Interaktiv muhit) nima?", opts: ["Terminalda kodni yozib srazu javobini ko'rish", "Sayt yasash usuli", "Xatolik turi"], ans: 0 },
    { q: "Matn (String) qaysi belgilar ichida bo'lishi shart?", opts: ["' ' yoki \" \"", "< >", "[ ]"], ans: 0 },
    { q: "O'zbek tilidagi tutuq belgisi qatnashganda qaysi qo'shtirnoqdan foydalangan ma'qul?", opts: ["Ikkitalik (\" \")", "Bittalik (' ')", "Farqi yo'q"], ans: 0 },
    { q: "print('Salom') va print(\"Salom\") farqi bormi?", opts: ["Hech qanday farqi yo'q", "Biri xato", "Bittalik ishlamaydi"], ans: 0 },
    { q: "Agar raqam qo'shtirnoq ichiga olinsa (\"25\"), Python uni nima deb o'qiydi?", opts: ["Matn (String)", "Son (Int)", "Xato"], ans: 0 },
    { q: "SyntaxError nimani anglatadi?", opts: ["Kodning yozilish qoidasi buzilganini", "Internet yo'qligini", "Kompyuter xatosini"], ans: 0 },
    { q: "print(\"Salom) kodidagi xatoni belgilang.", opts: ["Oxirida qo'shtirnoq yopilmagan", "print hato yozilgan", "qavs yo'q"], ans: 0 },
    { q: "print(Salom) kodida nima qolib ketgan?", opts: ["Qo'shtirnoq", "Qavslar", "Nuqta"], ans: 0 },
    { q: "Python kodni qanday tartibda o'qiydi?", opts: ["Yuqoridan pastga", "Pastdan yuqoriga", "Tasodifiy"], ans: 0 },
    { q: "Terminal (Pyodide) da kodni yurgizish natijasi qayerda chiqadi?", opts: ["Terminal oyiynasida", "Yangi saytda", "Telefonda"], ans: 0 },
    { q: "Terminal muhitini yopish komandasi qaysi?", opts: ["exit()", "close", "stop()"], ans: 0 },
    { q: ">>> belgisi nimani bildiradi?", opts: ["Python yangi buyruq kutayotganini", "Dastur buzilganini", "Fayl yopilganini"], ans: 0 },
    { q: "Dasturlashni o'rganishdagi eng birinchi an'anaviy kod nima?", opts: ["Hello World!", "My first code", "Python start"], ans: 0 },
    { q: "Nima uchun print() ga qavslar kerak?", opts: ["Chunki u funksiya", "Chiroyli bo'lishi ucnun", "Kerak emas"], ans: 0 },
    { q: "Terminal nima?", opts: ["Dasturni yurgizib, natijani ko'rsatadigan qora oyna", "Saytning nomi", "Fayl turi"], ans: 0 },
    { q: "Agar syntax xato qilsak dastur nima bo'ladi?", opts: ["O'sha zahoti ishdan to'xtaydi", "Sezmay o'tib ketadi", "Boshqa xato izlaydi"], ans: 0 }
];

finalQuestionBank[3] = [
    { q: "print('Salom', 20) kodi nima natija beradi?", opts: ["Salom 20", "Salom20", "Xato"], ans: 0 },
    { q: "Pythonda bo'lish amali (/) qanday natija qaytaradi?", opts: ["Har doim float (o'nlik son, masalan 2.0)", "Faqat int (butun son)", "Matn"], ans: 0 },
    { q: "Qoldiqsiz bo'lish amali qaysi?", opts: ["//", "/", "%"], ans: 0 },
    { q: "Qoldiqni topish qaysi operator bilan bajariladi?", opts: ["%", "/", "//"], ans: 0 },
    { q: "Darajaga ko'tarish amali?", opts: ["**", "^", "pow"], ans: 0 },
    { q: "10 % 3 amali nechiga teng?", opts: ["1", "3", "0"], ans: 0 },
    { q: "10 // 3 amali nechiga teng?", opts: ["3", "3.33", "1"], ans: 0 },
    { q: "5 ** 2 amali nechiga teng?", opts: ["25", "10", "7"], ans: 0 },
    { q: "Izoh (comment) nima uchun kerak?", opts: ["Kodni o'qiyotgan inson uchun tushuntirish qoldirish", "Kodni ishlatish uchun", "Kodni tezlatish uchun"], ans: 0 },
    { q: "Pythonda izoh qaysi belgi bilan boshlanadi?", opts: ["#", "//", "<!--"], ans: 0 },
    { q: "Matn (String) va Son (Int) ni + belgisi bilan to'g'ridan to'g'ri qo'shsa bo'ladimi?", opts: ["Yo'q, TypeError beradi", "Ha", "Faqat manfiylarni"], ans: 0 },
    { q: "Vergul bilan print('A', 'B') qilinganda oraga avtomatik nima tushadi?", opts: ["Probel (bo'sh joy)", "Nuqta", "Hechnima"], ans: 0 },
    { q: "Ko'paytirish qaysi belgi?", opts: ["*", "x", "X"], ans: 0 },
    { q: "print(2 + 2 * 2) natijasi nima?", opts: ["6 (Kupaytirish birinchi bajariladi)", "8", "4"], ans: 0 },
    { q: "Qavs ichidagi amallar qanday tartibda bajariladi?", opts: ["Birinchi bo'lib qavs ichi bajariladi", "Eng oxirida", "Farqi yo'q"], ans: 0 },
    { q: "Kompyuter # belgisi bor qatorni nima qiladi?", opts: ["O'qimay tashlab ketadi (Ignor)", "Ekranga chiqaradi", "Xato beradi"], ans: 0 },
    { q: "Nima uchun matematik amallar muhim?", opts: ["Dasturning asosiy mantig'i va hisob-kitoblarini qurish uchun", "Faqat bezak ucnun", "Kerak emas"], ans: 0 },
    { q: "print('10' + '5') natijasi nima bo'ladi?", opts: ["105 (String sifatida yonma yon ulanadi)", "15", "Xato"], ans: 0 },
    { q: "print(\"Men \" + 20 + \" yoshdaman\") kodidagi xato nimada?", opts: ["Son bilan matnni to'g'ridan-to'g'ri + bilan ulab bo'lmaydi", "Qo'shtirnoq noto'g'ri", "Xato yo'q"], ans: 0 },
    { q: "Pythonda bitta qatorda bir nechta matematik amal yozish mumkinmi?", opts: ["Ha bemalol, tartib qoidasiga ko'ra o'zi hisoblaydi", "Yo'q, 1 qatorda 1 ta amal", "Faqat qavs bilan"], ans: 0 }
];

finalQuestionBank[4] = [
    { q: "O'zgaruvchi (Variable) degani dasturlashda nima?", opts: ["Ma'lumotni kompyuter xotirasida saqlab turuvchi nomli quticha", "Matematik funksiya", "O'zgarib turadigan xato"], ans: 0 },
    { q: "O'zgaruvchiga qiymat qanday biriktiriladi?", opts: ["= belgisi orqali", "== orqali", ": orqali"], ans: 0 },
    { q: "O'zgaruvchi nomini nimadan boshlash taqiqlangan?", opts: ["Raqamdan", "Harfdan", "Pastki chiziqdan"], ans: 0 },
    { q: "O'zgaruvchi nomi qaysi formatda yozilishi tavsiya etiladi (Python koida)?", opts: ["snake_case (ism_sharif)", "camelCase (ismSharif)", "PascalCase (IsmSharif)"], ans: 0 },
    { q: "Dinamik Tiplash (Dynamic Typing) nima degani?", opts: ["O'zgaruvchi turini Python o'zi avtomatik tarzda aniqlaydi", "Turlarni doim o'zgartirish kerakligi", "Faqat matn yozish"], ans: 0 },
    { q: "Java da 'int yosh = 20' deyilsa, Pythonda qanday yoziladi?", opts: ["yosh = 20", "int yosh = 20", "var yosh = 20"], ans: 0 },
    { q: "x = 10, keyin x = 'salom' deyilsa nima bo'ladi?", opts: ["Eski 10 o'chib, x ichiga 'salom' joylashadi", "Xato beradi", "10 salom bo'ladi"], ans: 0 },
    { q: "O'zgarmaslar (Constants) nima maqsadda yoziladi?", opts: ["Dastur ishlashi davomida aslo o'zgarmasligi kerak bo'lgan ma'lumotlar ucnun (PI, Parollar)", "Tezroq ishlashi ucnun", "Xato bo'lmasligi ucnun"], ans: 0 },
    { q: "Pythonda O'zgarmaslarni boshqalardan ajratib ko'rsatish qoidasi?", opts: ["Faqat KATTA harflar bilan yoziladi (MAX_SPEED = 100)", "Kichik harfda", "Tagiga chizib"], ans: 0 },
    { q: "Agar O'zgarmas qiymatni boshqasiga tenglashtirsangiz Python xato beradimi?", opts: ["Yo'q, u oddiy o'zgaruvchidek qabul qilib o'zgartiraveradi, lekin bu yomon odat!", "Ha darhol to'xtaydi", "Kompyuter qotadi"], ans: 0 },
    { q: "O'zgaruvchi xotiradan qachon tozalanadi?", opts: ["Dastur tugagach, axlat yig'uvchi (Garbage Collector) uni RAM dan tozalaydi", "Hech qachon", "Ekranga chiqqach"], ans: 0 },
    { q: "1ism = 'Ali' kodi ishlashidagi muammo nima?", opts: ["SyntaxError beradi, o'zgaruvchi son bilan boshlanishi mumkin emas", "Xato yo'q", "Ali raqam emas"], ans: 0 },
    { q: "O'zgaruvchi orasiga probel qo'yilsa nima bo'ladi (ism sharif = 'Ali')?", opts: ["Sintaksis xato beradi", "Probelni o'chirib yuboradi", "Ishlayveradi"], ans: 0 },
    { q: "Python Case-Sensitive degani nima?", opts: ["Katta va kichik harflar har xil narsa deb qabul qilinadi (Ism != ism)", "Matnni sezmaydi", "Faqat ingliz tili ucnun"], ans: 0 },
    { q: "O'zgaruvchining hozirgi turi qandayligini biluvchi funksiya?", opts: ["type(x)", "check()", "typeof()"], ans: 0 },
    { q: "a = 5, b = a, b = 10 bo'lsa a ning qiymati nima?", opts: ["5 bo'lib qolaveradi", "10 bo'ladi", "Xato"], ans: 0 },
    { q: "Nega o'zgaruvchilarga mantiqiy to'g'ri nom (a emas, ism) berish muhim?", opts: ["Kod o'qilishi va tushunilishi oson bo'lishi ucnun (Clean code)", "Python talab qiladi", "Tezroq ishlaydi"], ans: 0 },
    { q: "O'zgaruvchini print qilganda qavs ichiga nima yoziladi?", opts: ["print(o'zgaruvchi_nomi)", "print('o'zgaruvchi_nomi')", "print(o'zgaruvchi = )"], ans: 0 },
    { q: "Bitta o'zgaruvchiga ham matn, ham raqam, ham rasm saqlash mumkinmi?", opts: ["Dinamik bo'lgani ucnun unga ketma-ket har xil turni tenglashtirish mumkin", "Yo'q qatiyan aslo", "Faqat matnni"], ans: 0 },
    { q: "O'zgaruvchi yaratilmagan holda chaqirilsa qaysi xato chiqadi?", opts: ["NameError (ism topilmadi)", "SyntaxError", "TypeError"], ans: 0 }
];

finalQuestionBank[5] = [
    { q: "F-String (Format String) nima maqsadda ishlatiladi?", opts: ["Matnning ichiga o'zgaruvchilarni chiroyli va qulay joylashtirib ulab ketish ucnun", "Faqat son chiqarish ucnun", "Faylni o'qish ucnun"], ans: 0 },
    { q: "F-String yozish qoidalari qanday?", opts: ["Qo'shtirnoqdan avval 'f' harfi va o'zgaruvchi atrofida figuraviy { } qavslar qo'yiladi", "Qo'shtirnoqdan kegin f qo'yiladi", "Faqat plyus b.n qo'shiladi"], ans: 0 },
    { q: "yosh = 25. f'Men {yosh} yoshdaman' kodi qanday natija beradi?", opts: ["Men 25 yoshdaman", "Men {yosh} yoshdaman", "Xato"], ans: 0 },
    { q: "F-String ichidagi qavsda matematik amal bajarish mumkinmi? {10*2}", opts: ["Ha, u o'sha zahoti hisoblanib 20 bo'lib matnga ulanadi", "Yo'q, faqat o'zgaruvchi beriladi", "Xato beradi"], ans: 0 },
    { q: "matn.upper() nima vazifa bajaradi?", opts: ["Matndagi BARCHA harflarni kattalashtiradi (A, B, C)", "Faqat bosh harfni kattalashtiradi", "Kichiklashtiradi"], ans: 0 },
    { q: "matn.lower() vazifasi?", opts: ["Matndagi barcha harflarni kichik (a, b, c) qiladi", "Bosh harfni kichik qiladi", "Bo'shliqni o'chiradi"], ans: 0 },
    { q: "matn.title() va matn.capitalize() ning farqi nimada?", opts: ["capitalize gapdagi 1-harfni kattartiradi, title esa har bir so'zning bosh harfini kattartiradi", "Ikkalasi 100% bir xil", "Title kichik qiladi"], ans: 0 },
    { q: "matn.strip() ning eng zo'r xususiyati (Backendda keragi)?", opts: ["Foydalanuvchi kiritgan matnning boshi va oxiridagi keraksiz PROBELLARNI tozalab tekislab beradi", "Ichidagi barcha probelni o'chiradi", "Matnni o'chiradi"], ans: 0 },
    { q: "matn.lstrip() nima qiladi?", opts: ["Faqat Chap (Left) tomondagi bo'shliqlarni o'chiradi", "O'ng tomondagini", "Xatoni o'chiradi"], ans: 0 },
    { q: "matn.replace('A', 'B') funksiyasi kanday ishlaydi?", opts: ["Matndagi barcha 'A' larni topib, 'B' ga almashtirib yangi nusxa qaytaradi", "Faqat birinchi A ni B qiladi", "A ni o'chirib yuboradi"], ans: 0 },
    { q: "matn = 'kino'. matn.replace('k', 'b') qilsak matn nima bo'ladi?", opts: ["bino", "kinob", "Xato"], ans: 0 },
    { q: "Matn ichidagi HUMMA probellarni yo'q qilish siri?", opts: ["matn.replace(' ', '')", "matn.strip()", "matn.lower()"], ans: 0 },
    { q: "matn.upper() funksiyasi asl matn (o'zgaruvchi) ning o'zini butunlay o'zgartiradimi?", opts: ["Yo'q, u faqat o'zgargan vaqtinchalik NUSXASINI qaytaradi. Asli qoladi.", "Ha, o'zgarib ketadi asli", "Faylni o'zgartiradi"], ans: 0 },
    { q: "Asl matnni saqlab yangilash uchun nima qilish kerak?", opts: ["matn = matn.upper() qilib ustidan ezib qayta tenglab qoyish shart", "Shunchaki matn.upper() ozi yetarli", "O'zgartirib bo'lmaydi"], ans: 0 },
    { q: "matn.count('a') funksiyasi nima qiladi?", opts: ["Matn ichida 'a' harfi yoxud so'zi necha marta qatnashganini sanab beradi", "a ni o'chiradi", "a ni qo'shadi"], ans: 0 },
    { q: "Nima uchun String (Matn) o'zgarmas (Immutable) tur deyiladi Pythonda?", opts: ["Uning bitta harfini indeks orqali to'g'ridan to'g'ri o'zgartirib bo'lmaydi (matn[0]='B' xato). Uni faqat replace qilib nusxalash mumkin.", "U o'zgaradi bemalol", "U raqam emas"], ans: 0 },
    { q: "matn.startswith('A') qanday mantiq tekshiradi?", opts: ["Matn aynan 'A' harfi bilan boshlanganmi yo'qmi (True/False) qaytaradi", "A bormi ichida deydi", "A ga o'zgartiradi"], ans: 0 },
    { q: "matn.endswith('.com') nimaga qulay?", opts: ["Email yoki veb-sayt manzilining to'g'ri (nuqta com) bilan tugaganini tekshirish uchun qulay", "Boshlanganini tekshiradi", "Matnni .com ga tenglaydi"], ans: 0 },
    { q: "len(matn) funksiyasining vazifasi?", opts: ["Matndagi harflar (va probellar) jami uzunligini (sonini) sanab beradi", "Matnni kesadi", "Matnni o'lchamini baytda oladi"], ans: 0 },
    { q: "F-String ichiga F-String yozsa bo'ladimi?", opts: ["Mumkin, lekin chalkashib ketmaslik ucnun tavsiya etilmaydi, odatda 1 marta yoziladi", "Aslo xato", "Har doim shunday qilinadi"], ans: 0 }
];