// =========================================================================
// 16 - 20 DARSLAR BAZASI (MUKAMMAL QOLIP: 4 QADAM, TESTLAR VA JAZO SHKALASI)
// =========================================================================

// ======================= NAZARIYA QISMLARI (4 qadamli massivlar) =======================

l[16] = [
    `# #16 NESTING (ICHMA-ICH TUZILMALAR)\n\n### 1. Ro'yxat ichida Lug'atlar (List of Dictionaries)\nDasturlashni jiddiy loyihalarga ko'chirish vaqti keldi! Tasavvur qiling, sizda bitta shaxs emas, balki o'nlab talabalar ma'lumotlari bor. Har bir talabaning ism, yosh va fanlari bor. Bunday paytda asosiy qop — Ro'yxat (List) bo'ladi, lekin uning ichidagi har bir element bittadan Lug'at (Dictionary) bo'lib keladi.\n<pre><code>talabalar = [\n    {'ism': 'Ali', 'yosh': 20},\n    {'ism': 'Vali', 'yosh': 22}\n]\nprint(talabalar[0]['ism'])  # Ali</code></pre>`,
    
    `### 2. Lug'at ichida Ro'yxatlar (Dictionary of Lists)\nBa'zida aksincha bo'ladi: bitta ob'ekt (masalan bitta mashina yoki bitta o'quvchi) haqida ma'lumot saqlaymiz, lekin uning bitta xususiyati bir nechta narsadan iborat bo'ladi (masalan, o'quvchining yoqtirgan fanlari ro'yxati).\n<pre><code>talaba = {\n    'ism': 'Kamron',\n    'fanlar': ['Matematika', 'Dasturlash', 'Fizika']\n}\nprint(talaba['fanlar'][1])  # Dasturlash</code></pre>`,
    
    `### 3. Lug'at ichida Lug'at (Dictionary of Dictionaries)\nBu eng murakkab va o'ta qudratli tuzilmadir. Tasavvur qiling, o'quv markazingizda yuzlab talabalar bor va ularning har biri haqida to'liq bazani saqlashingiz kerak. Kalit qilib talabaning ID raqami yoki logini beriladi, qiymat sifatida esa uning butun boshli lug'ati yoziladi.\n<pre><code>bazalar = {\n    'user1': {'ism': 'Ali', 'kurs': 2},\n    'user2': {'ism': 'Sardor', 'kurs': 3}\n}\nprint(bazalar['user1']['ism'])  # Ali</code></pre>`,
    
    `### 4. Nesting va Tsikllar (For amaliyoti)\nIchma-ich tuzilmalar (Nesting) bilan ishlashda \`for\` siklidan foydalanish chinakam dasturchi mahoratini talab qiladi. Ro'yxat ichidagi lug'atlarni bittalab sug'urib olish uchun for tsikli aylanib chiqadi.\n<pre><code>for t in talabalar:\n    print(f"{t['ism']} {t['yosh']} yoshda")</code></pre>\nBu arxitektura butun dunyodagi API va ma'lumotlar bazalarining (JSON formatining) asosiy yuragi hisoblanadi.`
];

l[17] = [
    `# #17 WHILE TSIKLI\n\n### 1. While sikli nima va uning For'dan farqi?\nBiz o'rgangan \`for\` sikli aniq ro'yxat bo'yicha yoki \`range()\` chegarasida cheklangan marta aylanardi. \`while\` (tarjimasi: -gacha / -kabi) sikli эsa boshqacha ishlaydi: u berilgan **shart True (rost) bo'lib turguncha** to'xtamasdan cheksiz aylanib turaveradi. Qachonki shart False (yolg'on) bo'lsa, sikl to'xtaydi.\n<pre><code>son = 1\nwhile son <= 5:\n    print(son)\n    son = son + 1  # Har safar sonni bittaga oshirib boramiz</code></pre>`,
    
    `### 2. Cheksiz sikl (Infinity Loop) xavfi\nWhile sikli bilan ishlaganda eng ko'p yo'l qo'yiladigan xato — cheksiz siklga tushib qolishdir. Agar siz shartni o'zgartiruvchi kodni (\`son = son + 1\`) yozishni unutsangiz, shart hamma vaqt True bo'lib qoladi va kompyuter qotib, qizib ketadi!\n<pre><code># XAVFLI KOD (Ishlatmang!):\n# x = 1\n# while x > 0:\n#     print("Cheksiz ishlaydi!")</code></pre>\nShuning uchun while yozganda shartni qachondir False qilish mexanizmini kiritish shart.`,
    
    `### 3. Break (Siklni sindirish) buyrug'i\nBa'zida while sikli ichida shunday vaziyat bo'ladiki, shart tugamasdan turib ham darhol tsiklni sindirib (to'xtatib) chiqib ketish kerak bo'ladi. Buning uchun \`break\` kalit so'zi ishlatiladi.\n<pre><code>while True:\n    javob = input(\"Chiqish uchun 'exit' deb yozing: \")\n    if javob == 'exit':\n        break  # Siklni shu joyda sindirib to'xtatadi\nprint(\"Dastur tugadi!\")</code></pre>`,
    
    `### 4. Continue va Flag (Bayroq) usuli\n* \`continue\` — Sikl ichidagi qolgan kodlarni tashlab yuborib, darhol tsiklikning boshiga (keyingi qadamga) sakrab o'tish.\n* **Flag (Bayroq):** Dasturda shartni boshqarish uchun True/False qiymatli o'zgaruvchi ochish usuli (masalan \`faol = True\`). Foydalanuvchi to'xtatishni istaganda bayroq \`False\` ga o'zgartiriladi va while o'z-o'zidan to'xtaydi.`
];

l[18] = [
    `# #18 WHILE, RO'YXATLAR VA LUG'ATLAR\n\n### 1. While orqali Ro'yxatni to'ldirish\nTasavvur qiling, foydalanuvchi qancha ism kiritishini oldindan bilmaysiz. U xohlagancha ism kiritadi va "stop" degandagina to'xtaydi. Buni \`for\` bilan qilib bo'lmaydi, chunki ro'yxat hajmi noma'lum. While va .append() y buni hal qilamiz:\n<pre><code>ismlar = []\nwhile True:\n    ism = input(\"Ism kiriting (to'xtash uchun 'stop'): \")\n    if ism == 'stop':\n        break\n    ismlar.append(ism)\nprint(ismlar)</code></pre>`,
    
    `### 2. While orqali Lug'atni to'ldirish\nXuddi ro'yxat kabi, foydalanuvchidan mahsulot nomi va narxini so'rab, cheksiz ravishda Lug'atga (Dictionary) kalit-qiymat qilib saqlab borish amaliyoti.\n<pre><code>savat = {}\nwhile True:\n    mahsulot = input(\"Mahsulot nomi: \")\n    if mahsulot == 'q': break\n    narx = input(f\"{mahsulot} narxi: \")\n    savat[mahsulot] = narx\nprint(savat)</code></pre>`,
    
    `### 3. While va .remove() orqali tozalash\nRo'yxat ichida biron elementdan bir nechta nusxada bo'lsa va ularning hammasini while orqali sug'urib tashlash kerak bo'lsa:\n<pre><code>mashinalar = ['Nexia', 'Lacetti', 'Nexia', 'Cobalt']\nwhile 'Nexia' in mashinalar:\n    mashinalar.remove('Nexia')\nprint(mashinalar)  # ['Lacetti', 'Cobalt']</code></pre>`,
    
    `### 4. Ro'yxatlararo ko'chirish (.pop)\nFoydalanuvchilar ro'yxatidan tasdiqlanmaganlarni sug'urib olib (\`.pop()\`), tasdiqlanganlar ro'yxatiga \`.append()\` qilish orqali o'tkazish logikasi while orqali mukammal ishlaydi. Bu real veb-saytlar admin panelining boshlang'ich mantiqidir.`
];

l[19] = [
    `# #19 FUNKSIYA (FUNCTION) - AMALIYOT\n\n### 1. Funksiya nima va nega to'garakda u muhim?\nTasavvur qiling, siz 50 qatorlik salomlashish yoki hisob-kitob kodi yozdingiz. Uni dasturning 5 ta joyida ishlatish uchun qayta-qayta yozib o'tirmaysiz. Uni \`def\` (define - aniqlash) kalit so'zi yordamida bitta qutiga o'rab, unga ism berasiz. Bu — **Funksiya** deyiladi. Bu Dasturlashdagi DRY (Don't Repeat Yourself - O'zingni takrorlama) qoidasining yuragidir.\n<pre><code>def salom_ber():\n    print("Assalomu alaykum, to'garak qatnashchilari!")\n\nsalom_ber()  # Chaqirsh</code></pre>`,
    
    `### 2. Parametr va Argumentlar\nFunksiya karlar kabi bir xil ishni qilavermasligi uchun, u tashqaridan ma'lumot (o'zgaruvchi) qabul qilib olib, o'shanga qarab turlicha ishlashi kerak. Qavs ichida yozilgan narsa — Parametr deyiladi.\n<pre><code>def talaba_salom(ism):\n    print(f"Salom, {ism}! Xush kelibsiz.")\n\ntalaba_salom("Kamronbek")\ntalaba_salom("Sardor")</code></pre>\nBu yerda \`ism\` — parametr, "Kamronbek" esa — Argument deb ataladi.`,
    
    `### 3. Docstring (Funksiya yo'riqnomasi)\nProfessional dasturlashda har bir funksiya nima ish qilishini boshqalar tushunishi uchun uning tagiga uchta qo'shtirnoq \`""" """\` ichida izoh yozib ketiladi. Bu **Docstring** deyiladi.\n<pre><code>def yigindi(a, b):\n    \"\"\"Bu funksiya ikkita sonni qabul qilib, ularning yig'indisini chiqaradi\"\"\"\n    print(a + b)</code></pre>`,
    
    `### 4. Pozitsion va Nomli (Positional & Keyword) argumentlar\nFunksiyaga bir nechta parametr bersak, ularning tartibi muhim (pozitsion). Ammo tartibini chalkashtirib yubormaslik uchun ularning to'g'ridan to'g'ri nomini aytib ham argument yuborishimiz mumkin:\n<pre><code>def tanishtir(ism, yosh):\n    print(f"{ism}, {yosh} yoshda")\n\ntanishtir(yosh=20, ism=\"Ali\")  # Tartib buzilsa ham xato emas</code></pre>`
];

l[20] = [
    `# #20 QIYMAT QAYTARUVCHI FUNKSIYA (RETURN)\n\n### 1. Print va Return farqi (Eng muhim joy!)\nShu paytgacha funksiyalarimiz faqat \`print()\` qilib ekranga yozuv chiqarardi. Lekin funksiya natijasini keyingi matematik amallarda ishlatib yoki o'zgaruvchiga saqlab bo'lmasdi. Funksiya o'zidan aniq javob qaytarishi uchun \`return\` so'zi ishlatiladi.\n<pre><code>def kopaytir(a, b):\n    return a * b  # Javobni tashqariga uloqtiradi\n\njavob = kopaytir(5, 4)\nprint(javob * 2)  # Natija: 40</code></pre>`,
    
    `### 2. Default (Odatiy / Zaxira) parametrlar\nAgar funksiyani chaqirayotganda foydalanuvchi biron argumentni berishni ununtib qo'ysa, dastur qulab tushmasligi uchun parametrga oldindan standart qiymat berib qo'yiladi.\n<pre><code>def oquvchi(ism, kurs=1):\n    print(f"{ism}, {kurs}-kurs talabasi")\n\noquvchi(\"Bekzod\")  # kurs yozilmasa ham avtomat 1 bo'lib ishlaydi</code></pre>`,
    
    `### 3. Funksiyadan Lug'at va Ro'yxat qaytarish\nReturn orqali biz nafaqat oddiy son yoki matnni, balki butun boshli murakkab Lug'at (dict) yoki Ro'yxatni ham ota-dasturga qaytarib berishimiz mumkin.\n<pre><code>def talaba_yasatchi(ism, yosh):\n    talaba = {'ism': ism, 'yosh': yosh}\n    return talaba\n\nbaza_elementi = talaba_yasatchi(\"Sardor\", 19)\nprint(baza_elementi)</code></pre>`,
    
    `### 4. Bir nechta qiymat qaytarish (Multiple returns)\nPythonda funksiya bitta vaqtning o'zida vergul yordamida ikkita yoki undan ko'p qiymatni Tuple qilib qaytarishi mumkin.\n<pre><code>def hisobla(a, b):\n    return a + b, a * b\n\nqoshuv, kopaytiruv = hisobla(3, 4)\nprint(qoshuv)      # 7\nprint(kopaytiruv)  # 12</code></pre>`
];


// ======================= MINI-TESTLAR =======================

miniTests[16] = [
    [ // 1-qadam
        {q: "Ro'yxat ichida Lug'atlar (List of Dictionaries) arxitekturasi nima maqsadda ishlatiladi?", opts: ["Bir nechta ob'ektlar (masalan bir nechta o'quvchi) haqidagi to'liq bazani bitta umumiy ro'yxatda tartibli saqlash uchun", "Faqat bitta o'quvchining fanlarini saqlash uchun", "Xatolarni o'chirish uchun", "Faqat raqamlar bilan ishlash uchun"], ans: 0},
        {q: "talabalar = [{'ism': 'Ali', 'yosh': 20}] bo'lsa, Alining yoshini olish kodi?", opts: ["talabalar[0]['yosh']", "talabalar['yosh'][0]", "talabalar[1]", "talabalar['ism']"], ans: 0},
        {q: "Ichma-ich tuzilmalarda (Nesting) birinchi ko'rsatiladigan kvadrat qavs [0] nimani bildiradi?", opts: ["Ro'yxatdagi qaysi lug'at (nechanchi element) ekanligini", "Lug'atning kalitini", "Matn uzunligini", "Xatolikni"], ans: 0},
        {q: "List of dicts tuzilmasida har bir element o'zi nima?", opts: ["Bitta to'laqonli Lug'at (Dictionary)", "Bitta oddiy son", "Bitta matn", "Bo'sh joy"], ans: 0},
        {q: "Bunday tuzilma qaysi real dunyo formatiga juda o'xshaydi?", opts: ["JSON / API ma'lumotlar bazasiga", "Oddiy matnli faylga", "Kalkulyator xotirasiga", "Faqat Excel jadvaliga"], ans: 0}
    ],
    [ // 2-qadam
        {q: "Lug'at ichida Ro'yxatlar (Dictionary of Lists) arxitekturasi qachon qo'llaniladi?", opts: ["Bitta ob'ektning (masalan talabaning) bitta xususiyati bir nechta elementdan (fanlardan) iborat bo'lganda", "Bir nechta talaba bo'lganda", "Faqat sonlar uchun", "List ishlatib bo'lmaganda"], ans: 0},
        {q: "talaba = {'ism': 'Kamron', 'fanlar': ['Mat', 'Fizika']}. Fizika fanini olish kodi?", opts: ["talaba['fanlar'][1]", "talaba[1]['fanlar']", "talaba['Fizika']", "talaba[0]"], ans: 0},
        {q: "Bu tuzilmada 'fanlar' kalitining qiymati (Value) o'zi nima?", opts: ["List (Ro'yxat)", "Oddiy matn", "Integer son", "Boshqa lug'at"], ans: 0},
        {q: "Lug'at ichidagi ro'yxatga element qo'shish uchun qaysi metod ishlatiladi?", opts: ["talaba['fanlar'].append('Kimyo')", "talaba.append('Kimyo')", "talaba['fanlar'] = append", "Iloji yo'q"], ans: 0},
        {q: "Bunday tuzilma inson uchun qanday qulaylik beradi?", opts: ["Bitta ob'ektga tegishli ko'plab qator ma'lumotlarni tartibli ismlab saqlash", "Kodni qisqartirish", "Xotirani to'ldirish", "Hech qanday"], ans: 0}
    ],
    [ // 3-qadam
        {q: "Lug'at ichida Lug'at (Dictionary of Dictionaries) tuzilmasining asosiy qudrati nimada?", opts: ["Katta bazalardagi har bir ob'ektga ID (kalit) berib, ularning ichki ma'lumotlarini to'liq boshqarishda", "Faqat bitta odamni saqlashda", "Listni o'rnini bosishda", "Xatolarni yashirishda"], ans: 0},
        {q: "bazalar = {'u1': {'ism': 'Ali'}} bo'lsa, Alining ismini olish kodi?", opts: ["bazalar['u1']['ism']", "bazalar['ism']['u1']", "bazalar[0][0]", "bazalar.Ali"], ans: 0},
        {q: "Bunday qavatma-qavat tuzilmalarda qidirish qanday amalga oshiriladi?", opts: ["Tashqi kalit va ichki kalit ketma-ket yoziladi", "Faqat for tsikl orqali", "Index orqali", "Mumkin emas"], ans: 0},
        {q: "Bu arxitektura qanday tizimlarda asosiy poydevor hisoblanadi?", opts: ["Ma'lumotlar bazalari (Databases) va foydalanuvchilar tizimida", "Faqat matematik hisoblarda", "Oddiy kalkulyatorda", "O'yin dizaynida"], ans: 0},
        {q: "Ichma-ich lug'atlarda kalitlar nima vazifani bajaradi?", opts: ["Unikal ID (kalit) vazifasini", "Indeks raqamni", "Matn uzunligini", "Rangni"], ans: 0}
    ],
    [ // 4-qadam
        {q: "Nesting (Ichma-ich tuzilmalar) bo'ylab ma'lumotlarni sug'urib olishda eng ko'p qo'llaniladigan yordamchi qurol?", opts: ["For sikli (For loop)", "If sharti", "While sikli", "Input funksiyasi"], ans: 0},
        {q: "for talaba in talabalar: print(talaba['ism']) kodi nima ish qiladi?", opts: ["Ro'yxatdagi har bir lug'atni bittalab olib, ularning ismlarini ekranga chiqaradi", "Faqat birinchi ismni chiqaradi", "Xato beradi", "Hamma ma'lumotni o'chiradi"], ans: 0},
        {q: "Ichma-ich lug'atlarni tsiklda aylanish uchun ko'pincha nima qilinadi?", opts: ["Metodlardan (.items()) yoki qavatma-qavat for tsikllaridan foydalaniladi", "Faqat len() ishlatiladi", "Tsikl ishlamaydi", "Listga aylantiriladi"], ans: 0},
        {q: "Nesting tushunchasining dasturlashdagi boshqa nomi nima?", opts: ["Ierarxik tuzilma yoki Matryoshka struktura", "Oddiy massiv", "Stream data", "Kompilyatsiya"], ans: 0},
        {q: "Agar nestingda noto'g'ri kalit yozib yuborilsa qanday xato chiqadi?", opts: ["KeyError", "IndexError", "TypeError", "SyntaxError"], ans: 0}
    ]
];

miniTests[17] = [
    [ // 1-qadam
        {q: "While siklining For siklidan asosiy va eng tub farqi nimada?", opts: ["While shart rost (True) bo'lib turguncha cheksiz aylanadi, For esa aniq ro'yxat oxirigacha aylanadi", "Farqi yo'q", "While faqat sonlar uchun", "For faqat matn uchun"], ans: 0},
        {q: "while son <= 5: kodi qachon o'z ishini to'xtatadi?", opts: ["son kaliti 5 dan katta bo'lib qolganda (shart yvolg'on bo'lganda)", "Son 0 bo'lganda", "Hech qachon", "Bir marta aylanib"], ans: 0},
        {q: "While siklida shartni o'zgartiruvchi amallarni (masalan son = son + 1) yozish nega shart?", opts: ["Aks holda shart doim True bo'lib qolib, kompyuter Cheksiz siklga (Infinity loop) tushib qoladi", "Kodni chiroyli qilish uchun", "Xatolik chiqarmaslik uchun", "Shart emas"], ans: 0},
        {q: "While siklining sintaksisida qaysi tinish belgisi majburiy?", opts: ["Ikki nuqta ( : )", "Nuqtali vergul", "Vergul", "Nuqta"], ans: 0},
        {q: "While sikli qanday masalalarda For ga qaraganda ancha qulayroq?", opts: ["Qachon tugashi oldindan noma'lum bo'lgan (foydalanuvchi 'stop' deguncha ishlaydigan) jarayonlarda", "Aniq 10 marta aylanishda", "Ro'yxatni chop etishda", "Faqat matematikada"], ans: 0}
    ],
    [ // 2-qadam
        {q: "Cheksiz sikl (Infinity loop) nima sababdan yuzaga keladi?", opts: ["While shartini o'zgartiruvchi (False qiluvchi) kod yozilmagani yoki shart hamisha True bo'lib qolgani uchun", "For sikli ishlatilganda", "Input xato bo'lsa", "Python yangilanmasa"], ans: 0},
        {q: "Agar kompyuteringizda cheksiz sikl ishlab ketib qotib qolsa uni qanday to'xtatasiz?", opts: ["Terminalda Ctrl + C tugmalarini bosish orqali", "Monitor o'chig'ichini bosib", "Kutib turish bilan", "Faylni o'chirish bilan"], ans: 0},
        {q: "while True: yozuvi nimani anglatadi?", opts: ["Doimiy cheksiz ravishda aylanadigan sikl (uni to'xtatish uchun ichida break bo'lishi shart)", "Bir marta ishlaydigan shart", "Xato yozuv", "Faqat True qaytaruvchi"], ans: 0},
        {q: "Cheksiz sikldan qutqaruvchi asosiy qutqaruvchi kalit so'z qaysi?", opts: ["break", "stop", "exit", "continue"], ans: 0},
        {q: "Infinity loop dasturning qaysi qismiga zarar yetkazadi?", opts: ["RAM xotirasini to'ldirib, protsessorni qizdirib qotirib qo'yadi", "Fayllarni o'chiradi", "Internetni uzadi", "Hech qanday zarari yo'q"], ans: 0}
    ],
    [ // 3-qadam
        {q: "Break kalit so'zining while siklidagi aniq vazifasi nima?", opts: ["Shart tugamasdan turib ham sikl devorini shu soniyada yorib chiqib ketish", "Siklni boshidan boshlash", "Dasturni o'chirish", "Xatoni tuzatish"], ans: 0},
        {q: "while True: ichida break ishlatilsa nima bo'ladi?", opts: ["Foydalanuvchi talab qilgan shart kelganda sikl to'xtaydi va pastdagi kodlar ishlaydi", "Dastur qotadi", "Xato beradi", "Cheksiz ishlayveradi"], ans: 0},
        {q: "Break qaysi sikllarda ishlaydi?", opts: ["Ham While, ham For sikllarida", "Faqat While da", "Faqat For da", "Faqat If ichida"], ans: 0},
        {q: "break so'zidan keyin yozilgan qatorlar o'qiladimi?", opts: ["Yo'q, break ishlagach sikl darhol to'xtaydi", "Ha, yana bir marta aylanadi", "Xato beradi", "Boshiga qaytadi"], ans: 0},
        {q: "Foydalanuvchi 'exit' yozganda sikldan chiqib ketish uchun nima qilinadi?", opts: ["if javob == 'exit': break", "break = 'exit'", "while exit:", "stop(javob)"], ans: 0}
    ],
    [ // 4-qadam
        {q: "continue so'zi while siklida qanday farqli ish bajaradi?", opts: ["Joriy qadamni shu yerda to'xtatib, sikl boshiga (tekshiruvga) qaytib sakrab o'tadi", "Siklni butunlay to'xtatadi", "Dasturni o'chiradi", "Hech narsa"], ans: 0},
        {q: "Flag (Bayroq) tushunchasi dasturlashda nimani anglatadi?", opts: ["Shartni boshqarish uchun ochilgan True/False qiymatli mantiqiy o'zgaruvchini", "Bayroq rasmini", "Xato kodni", "Terminal rangini"], ans: 0},
        {q: "faol = True; while faol: ... kodida tsiklni to'xtatish uchun nima qilinadi?", opts: ["faql = False qilib o'zgartiriladi", "break yoziladi", "faol.stop()", "while False"], ans: 0},
        {q: "Continue va Break farqi nima?", opts: ["Break siklni butunlay o'ldiradi, Continue esa faqat bitta qadamni o'tkazib yuborib davom etadi", "Farqi yo'q", "Continue siklni to'xtatadi", "Break qadamni tashlab yuboradi"], ans: 0},
        {q: "Bayroq (Flag) usulining asosiy ustunligi nimada?", opts: ["Kodning mantiqini juda tushunarli va boshqarishga oson qiladi", "Tezroq ishlaydi", "Xotira olmaydi", "Faqat Pythonda bor"], ans: 0}
    ]
];

miniTests[18] = [
    [ // 1-qadam
        {q: "While sikli yordamida foydalanuvchidan cheksiz ma'lumot so'rab Ro'yxatni (list) to'ldirish qanday amalga oshiriladi?", opts: ["Bo'sh list ochib, while ichida input olib .append() qilish va 'stop' da break qilish", "for sikli bilan", "input.append()", "Buning iloji yo'q"], ans: 0},
        {q: "ismlar = [] while True: ism = input(...) ismlar.append(ism) kodida 'stop' yozilsa nima bo'ladi?", opts: ["Break ishlaydi va sikl to'xtab, to'ldirilgan ro'yxat ekranga chiqadi", "Xato beradi", "Ism o'chib ketadi", "Cheksiz yozilaveradi"], ans: 0},
        {q: "Nima uchun bu amaliyot uchun For emas, While ishlatiladi?", opts: ["Chunki foydalanuvchi nechtasini kiritishini oldindan hech kim bilmaydi", "While tezroq ishlagani uchun", "For ro'yxatni qabul qilmaydi", "Shunchaki qulay"], ans: 0},
        {q: "While orqali ro'yxat to'ldirganda eng muhim narsa nima?", opts: ["To'xtatish sharti (break yoki flag) ning to'g'ri yozilgani", "Katta harf ishlatish", "Listni nomlash", "Probel tashlash"], ans: 0},
        {q: "Foydalanuvchi ma'lumot kiritishni tugatgach nima qilinadi?", opts: ["Tsikldan chiqib, tayyor ro'yxat ekranga print qilinadi", "Kompyuter o'chadi", "List tozalanadi", "Xato chiqadi"], ans: 0}
    ],
    [ // 2-qadam
        {q: "While orqali Lug'atni (Dictionary) to'ldirishda har bir kiritilgan narsa qanday saqlanadi?", opts: ["Kalit va Qiymat (Key-Value) juftligi sifatida lug'atga qo'shiladi", "Faqat oddiy ro'yxat bo'lib", "Indeks bo'yicha", "Faqat son bo'lib"], ans: 0},
        {q: "savat[mahsulot] = narx kodi while ichida nima vazifa bajaradi?", opts: ["Kiritilgan mahsulot nomini kalit, uning narxini esa qiymat qilib lug'atga yozadi", "Mahsulotni o'chiradi", "Xato beradi", "Narxni qo'shadi"], ans: 0},
        {q: "Bunday dastur yordamida real hayotda nimani yasash mumkin?", opts: ["Internet do'kon savatchasi yoki omborxona hisob-kitob dasturini", "Faqat kalkulyator", "O'yin", "Matn muharriri"], ans: 0},
        {q: "Lug'at to'ldirishda kalit takrorlanib qolsa nima bo'ladi?", opts: ["Eskisining ustidan yangi narx yozilib yangilanadi (Update)", "Ikkita bo'lib qoladi", "KeyError chiqadi", "Dastur qotadi"], ans: 0},
        {q: "To'ldirishni to'xtatish uchun while ichida nima ishlatiladi?", opts: ["if mahsulot == 'q': break", "stop()", "exit.dict", "clear()"], ans: 0}
    ],
    [ // 3-qadam
        {q: "Ro'yxat ichidan biron elementni (masalan 'Nexia'ni) while va .remove() yordamida to'liq tozalab tashlash qanday ishlaydi?", opts: ["while 'Nexia' in mashinalar: mashinalar.remove('Nexia')", "mashinalar.remove_all()", "while mashinalar: pop()", "for i in mashinalar:"], ans: 0},
        {q: "Nima uchun oddiy for sikli emas, while orqali remove qilish afzal (agar bir nechta bir xil element bo'lsa)?", opts: ["Chunki for sikli elementlar o'chganda indeksi siljigani sababli ba'zilarini o'tkazib yuboradi, while esa oxirigacha tozalaydi", "Farqi yo'q", "While tezroq", "For ishlamaydi"], ans: 0},
        {q: "while 'olma' in mevalar: shartining ma'nosi nima?", opts: ["To mevalar ro'yxatida 'olma' degan so'z bor ekan, sikl tinimsiz o'chiraver", "Olmani qo'shaver", "Olmani sanayver", "Xato"], ans: 0},
        {q: "Agar ro'yxatda 'Nexia' umuman yo'q bo'lsa, while sharti nima qaytaradi?", opts: ["False qaytaradi va while ichiga kirmasdan o'tib ketadi", "True", "ValueError", "KeyError"], ans: 0},
        {q: "Bu usul yordamida ro'yxatni nima qilish mumkin?", opts: ["Keraksiz dublikat elementlardan to'liq tozalash", "Tartiblash", "Kattalashtirish", "Faylga yozish"], ans: 0}
    ],
    [ // 4-qadam
        {q: "Ro'yxatlararo ma'lumot ko'chirishda while va .pop() birgalikda qanday ishlatiladi?", opts: ["Asl ro'yxatdan .pop() qilib sug'urib olingan element boshqa ro'yxatga .append() qilinadi", "Ro'yxat o'chib ketadi", "Xato beradi", "Faqat for ishlaydi"], ans: 0},
        {q: "Tasdiqlanmagan foydalanuvchilarni while orqali o'tkazishda asosiy maqsad nima?", opts: ["Barcha foydalanuvchilar tekshirilib bo'lguncha (ro'yxat bo'shaguncha) birma-bir ko'chirib chiqish", "Dasturni qotirish", "Ismlarni alifboda taxlash", "Xatolarni o'chirish"], ans: 0},
        {q: "while notqilingan_ishlar: bayonoti nimani anglatadi?", opts: ["Ro'yxat bo'shaguncha (False bo'lguncha) aylanishni", "Cheksiz aylanishni", "Xatoni", "Ro'yxat to'lishini"], ans: 0},
        {q: "pop() metodi ro'yxatni qanday o'zgartiradi?", opts: ["U ro'yxat uzunligini bittaga qisqartiradi va sug'urilgan elementni qaytaradi", "O'zgartirmaydi", "Kattalashtiradi", "Tartiblaydi"], ans: 0},
        {q: "Bu algoritm real veb dasturlashda nima deb ataladi?",opts: ["Navbatni boshqarish (Queue Processing) mantiqi", "Sorting", "Encryption", "Routing"], ans: 0}
    ]
];

miniTests[19] = [
    [ // 1-qadam
        {q: "Dasturlashda Funksiya (Function) tushunchasining asosiy va eng tub maqsadi nima?", opts: ["Takrorlanuvchi kodlarni bitta blokka yig'ib, nom berib, xohlagan joyda chaqirish (DRY qoidasi)", "Kodni sekinlashtirish", "Faqat matn chiqarish", "Xatolarni yashirish"], ans: 0},
        {q: "Pythonda yangi funksiya yaratish qaysi kalit so'z bilan boshlanadi?", opts: ["def", "function", "func", "create"], ans: 0},
        {q: "def salom(): qatorining oxirida qaysi tinish belgisi bo'lishi shart?", opts: ["Ikki nuqta ( : )", "Nuqtali vergul", "Vergul", "Nuqta"], ans: 0},
        {q: "Funksiyani yozgandan so'ng u o'z-o'zidan ishlab ketadimi?", opts: ["Yo'q, uni o'z nomi va qavslari bilan chaqirmaguncha (salom()) ishlamaydi", "Ha, avtomat ishlaydi", "Faqat fayl boshida ishlaydi", "Fayl yopilganda ishlaydi"], ans: 0},
        {q: "DRY qoidasining ochig'i nima?", opts: ["Don't Repeat Yourself (O'zingni takrorlama!)", "Do Repeat Yourself", "Data Right Year", "Dasturni tez yurgiz"], ans: 0}
    ],
    [ // 2-qadam
        {q: "Funksiyaga tashqaridan ma'lumot uzatish uchun mo'ljallangan qavs ichidagi o'zgaruvchilar nima deyiladi?", opts: ["Parametrlar va Argumentlar", "Metodlar va Sifatlar", "Tsikllar va Shartlar", "Modullar va Paketlar"], ans: 0},
        {q: "def talaba(ism): dagi 'ism' bu ... , talaba('Ali') dagi 'Ali' bu ... ?", opts: ["'ism' — Parametr, 'Ali' — Argument", "Ikkalasi ham Parametr", "Ikkalasi ham Argument", "'ism' — Argument, 'Ali' — Parametr"], ans: 0},
        {q: "Funksiya 2 ta parametr talab qilsayu, siz bitta argument yuborsangiz nima bo'ladi?", opts: ["TypeError xatosi kelib chiqadi", "O'zi to'ldirib oladi", "0 deb oladi", "Ishlayveradi"], ans: 0},
        {q: "Bir nechta parametrlarni funksiyaga berishda ularning orasi qanday ajratiladi?", opts: ["Vergul ( , ) bilan", "Nuqta bilan", "Probel bilan", "Plus bilan"], ans: 0},
        {q: "Parametrlar funksiyaga nima beradi?", opts: ["Moslashuvchanlik (Har safar har xil ma'lumot bilan ishlash imkoni)", "Xotirani to'ldirish", "Xatolik", "Cheksizlik"], ans: 0}
    ],
    [ // 3-qadam
        {q: "Docstring (Funksiya yo'riqnomasi) funksiya ichida qayerda va qanday yoziladi?", opts: ["def dan keyingi birinchi qatorda uchta qo'shtirnoq \"\"\" \"\"\" ichida", "Funksiyaning oxirida print qilib", "Fayl boshida", "Kommentariya (#) sifatida"], ans: 0},
        {q: "Docstring ning asosiy vazifasi nima?", opts: ["Boshqa dasturchilarga (yoki o'zingizga) bu funksiya nima ish qilishini tushuntirib ketish", "Dasturni tezlashtirish", "Xatoni to'g'rilash", "Qiymat qaytarish"], ans: 0},
        {q: "Docstring yozish majburiymi?", opts: ["Yo'q, u ixtiyoriy best practice (dasturlash madaniyati) hisoblanadi", "Ha, majburiy", "Sintaksis talab qiladi", "Aks holda error beradi"], ans: 0},
        {q: "Docstring qayerda ko'rinadi?", opts: ["help() funksiyasi chaqirilganda yoki IDE maslahatlarida", "Faqat ekranda print bo'lib", "Terminalda qizil yozuvda", "Hech qayerda"], ans: 0},
        {q: "Docstring uchun nechta qo'shtirnoq ishlatiladi?", opts: ["Uchtalik (\"\"\" yoki ''')", "Faqat bittalik", "Ikkitalik", "To'rttalik"], ans: 0}
    ],
    [ // 4-qadam
        {q: "Pozitsion (Positional) argumentlar deganda nimani tushunasiz?", opts: ["Funksiyaga yuborilayotgan qiymatlar aynan parametrlar tartibiga mos ravishda tushishini", "Faqat raqamli argumentlarni", "Nomlari ko'rsatilganlarni", "Cheksiz argumentlarni"], ans: 0},
        {q: "Nomli (Keyword) argumentlar qanday yoziladi?", opts: ["tanishtir(yosh=20, ism='Ali') tarzidagi ismini ko'rsatib yuborish", "tanishtir(20, 'Ali')", "tanishtir(ism, yosh)", "tanishtir('Ali' 20)"], ans: 0},
        {q: "Keyword argumentlarning asosiy afzalligi nima?", opts: ["Qavs ichidagi yozilish tartibini (qaysi biri oldin, qaysi biri keyin) adashtirib yuborishdan qo'rqmaslik", "Kodni uzun qilish", "Xotira tejash", "Tezlik"], ans: 0},
        {q: "Pozitsion va Keyword argumentlarni bitta funksiyada aralashtirib yuborsa bo'ladimi?", opts: ["Ha, lekin avval pozitsionlar, oxirida keyword argumentlar yozilishi shart", "Yo'q, taqiqlangan", "Faqat bittasini ishlatish kerak", "Farqi yo'q"], ans: 0},
        {q: "tanishtir(ism='Ali', 20) kodi nima beradi?", opts: ["SyntaxError (Pozitsion argument nomlidan keyin kelolmaydi)", "Ali 20 da", "Xato bermaydi", "None"], ans: 0}
    ]
];

miniTests[20] = [
    [ // 1-qadam
        {q: "Return operatorining print() dan asosiy va eng tub farqi nimada?", opts: ["Print shunchaki ekranga chiqaradi, Return эsa natijani dastur xotirasiga qaytarib beradi va uni keyinchalik boshqa amallarda ishlatish mumkin", "Farqi yo'q", "Return ekranga chiqarmaydi", "Print xotirada saqlaydi"], ans: 0},
        {q: "Return ishlagan zahoti funksiyada nima sodir bo'ladi?", opts: ["Funksiya ishi o'sha soniyada to'xtaydi va orqaga qaytadi", "Ishlashda davom etadi", "Sikl boshlanadi", "Pauza bo'ladi"], ans: 0},
        {q: "Agar funksiyada return yozilmasa, u o'zidan nimani qaytaradi?", opts: ["None ob'ektini qaytaradi", "0 ni", "Xato beradi", "False ni"], ans: 0},
        {q: "x = qoshish(2, 3) da x ga 5 tushishi uchun funksiyada nima bo'lishi shart?", opts: ["return a + b", "print(a + b)", "show(a + b)", "add(a + b)"], ans: 0},
        {q: "Return so'zidan keyin yozilgan kodlar ishlaydimi?", opts: ["Yo'q, ular 'o'lik kod' (dead code) hisoblanadi va aslo o'qilmaydi", "Ha, ishlayveradi", "Xato beradi", "Boshidan ishlaydi"], ans: 0}
    ],
    [ // 2-qadam
        {q: "Default (Odatiy / Zaxira) parametrlar nima uchun kerak?", opts: ["Foydalanuvchi argument berishni ununtirganda dastur qulab tushmasligi va zaxira qiymatdan foydalanishi uchun", "Kodni ko'paytirish uchun", "Faqat sonlar uchun", "Xatolarni o'chirish uchun"], ans: 0},
        {q: "def salom(ism='Mehmon'): bo'lsa va salom() deb chaqirsak nima chiqadi?", opts: ["Salom, Mehmon!", "TypeError", "Salom, None", "Xato"], ans: 0},
        {q: "Default parametrlarni funksiyada qayerga yozish qonun-qoidalarga mos keladi?", opts: ["Qat'iy ravishda zaxirasi yo'q majburiy parametrlardan keyin (o'ng tomonda) yozilishi shart", "Xohlagan joyga", "Eng boshiga", "Faqat oxiriga"], ans: 0},
        {q: "def test(a=5, b): kodi ishlaydimi?", opts: ["Yo'q, SyntaxError beradi (Majburiy parametr defaultdan keyin kelolmaydi)", "Ha, ishlaydi", "Warning beradi", "0 oladi"], ans: 0},
        {q: "Default qiymat sifatida ro'yxat [] berish tavsiya etiladimi?", opts: ["Yo'q, Pythonda bu xavfli buglarga olib kelishi mumkin (Mutable default argument)", "Ha, juda yaxshi", "Faqat Pythonda mumkin", "Farqi yo'q"], ans: 0}
    ],
    [ // 3-qadam
        {q: "Funksiyadan faqat matn emas, balki butun boshli Lug'at (Dictionary) qaytarish mumkinmi?", opts: ["Ha, bemalol! return yordamida ichkarida yasalgan lug'atni tashqariga to'liq uzatish mumkin", "Yo'q, faqat son", "Faqat ro'yxat", "Xato beradi"], ans: 0},
        {q: "def yasat(ism): return {'ism': ism} funksiyasi chaqirilganda nima qaytaradi?", opts: ["['ism': 'Ali'] ko'rinishidagi lug'atni", "Faqat matnni", "None", "TypeError"], ans: 0},
        {q: "Bu imkoniyat dasturlashda nima uchun kerak?", opts: ["Ma'lumotlarni funksiya ichida shakllantirib, asosiy dasturga quti (obyekt) ko'rinishida uzatish uchun", "Kodni qisqartirish", "Xotira tejash", "Fayl ochish"], ans: 0},
        {q: "Funksiyadan qaytgan lug'at ustida keyinchalik amallar bajarish mumkinmi?", opts: ["Ha, u oddiy lug'atdek ishlaydi (kalitlari orqali chaqiriladi)", "Yo'q, o'zgarmas bo'lib qoladi", "Faqat print qilinadi", "Xato beradi"], ans: 0},
        {q: "Lug'at qaytaruvchi funksiyaga return shartmi?", opts: ["Ha, return bo'lmasa None qaytarib yuboradi", "Yo'q", "Print yetarli", "Avtomat qaytaradi"], ans: 0}
    ],
    [ // 4-qadam
        {q: "Pythonda bitta funksiya ichidan return orqali vergul bilan bir nechta qiymat qaytarish mumkinmi?", opts: ["Ha, ular avtomatik ravishda Tuple ko'rinishida bittada qaytadi", "Yo'q, faqat bitta qiymat", "Xato beradi", "Faqat list qaytadi"], ans: 0},
        {q: "return a, b qilinganda tashqarida uni qanday qabul qilib olamiz?", opts: ["x, y = hisobla(2, 3) tarzida ikkita o'zgaruvchiga ajratib", "bitta o'zgaruvchiga", "qavs ichida", "qabul qilib bo'lmaydi"], ans: 0},
        {q: "Bir nechta qiymat qaytarganda aslida qanday ma'lumot turi qaytadi?", opts: ["Tuple (Kortej)", "List (Ro'yxat)", "Dictionary", "Integer"], ans: 0},
        {q: "Bu xususiyat dasturchiga qanday qulaylik beradi?", opts: ["Bir martalik funksiya chaqirig'ida bir nechta hisob-kitob natijalarini qo'lga kiritish", "Kodni ko'paytirish", "Xatolarni yashirish", "Xotirani tozalash"], ans: 0},
        {q: "return 1, 2, 3 yozilsa print(type(funksiya())) nima chiqadi?", opts: ["<class 'tuple'>", "<class 'int'>", "<class 'list'>", "<class 'dict'>"], ans: 0}
    ]
];


// ======================= YAKUNIY 20 TALIK NAZORAT TESTLARI =======================

finalQuestionBank[16] = [
    { q: "Ro'yxat ichida Lug'atlar (List of Dictionaries) arxitekturasi nima?", opts: ["Ko'plab ob'ektlar bazasini bitta ro'yxatda saqlash", "Faqat bitta lug'at", "Xatolarni o'chirish", "Matnlar bazasi"], ans: 0 },
    { q: "talabalar = [{'ism': 'Ali'}] bo'lsa, ismni olish kodi?", opts: ["talabalar[0]['ism']", "talabalar['ism'][0]", "talabalar[1]", "talabalar['Ali']"], ans: 0 },
    { q: "Lug'at ichida ro'yxat (Dict of Lists) qachon ishlatiladi?", opts: ["Bitta ob'ektning bir nechta xususiyatlari ro'yxat bo'lganda", "Bir nechta talaba bo'lganda", "Faqat sonlar uchun", "List ishlamaganda"], ans: 0 },
    { q: "talaba = {'fanlar': ['Mat', 'Fizika']} da Fizika olish kodi?", opts: ["talaba['fanlar'][1]", "talaba[1]", "talaba['Fizika']", "talaba[0]"], ans: 0 },
    { q: "Lug'at ichida lug'at (Dict of Dictionaries) nima beradi?", opts: ["Har bir ob'ektga ID berib, ichki bazasini to'liq boshqarish", "Faqat bitta matn", "Xato", "Oddiy list"], ans: 0 },
    { q: "bazalar = {'u1': {'ism': 'Ali'}} da ismni olish kodi?", opts: ["bazalar['u1']['ism']", "bazalar['ism']['u1']", "bazalar[0]", "bazalar.Ali"], ans: 0 },
    { q: "Nesting tuzilmalari bo'ylab yurishda nima ko'p ishlatiladi?", opts: ["For sikli (For loop)", "Input", "Print", "Return"], ans: 0 },
    { q: "for t in talabalar: print(t['ism']) nima qiladi?", opts: ["Har bir lug'atni olib ismini chiqaradi", "Faqat birinchisini", "Xato", "O'chiradi"], ans: 0 },
    { q: "Ichma-ich tuzilmalar qanday nomlanadi?", opts: ["Nesting (Matryoshka struktura)", "Simple list", "Single dict", "Flat data"], ans: 0 },
    { q: "Nestingda noto'g'ri kalit yozilsa nima chiqadi?", opts: ["KeyError", "IndexError", "TypeError", "SyntaxError"], ans: 0 },
    { q: "JSON va API formatlari qanday arxitekturaga asoslangan?", opts: ["Nesting (Ichma-ich lug'at va ro'yxat)", "Faqat string", "Faqat int", "Oddiy print"], ans: 0 },
    { q: "talaba = {'kurs': [1, 2, 3]} da 2-kursni olish kodi?", opts: ["talaba['kurs'][1]", "talaba['kurs'][2]", "talaba[1]", "talaba[2]"], ans: 0 },
    { q: "Lug'at ichidagi ro'yxatga element qo'shish kodi?", opts: ["talaba['fanlar'].append('Kimyo')", "talaba.append()", "talaba['fanlar'] = 'Kimyo'", "Iloji yo'q"], ans: 0 },
    { q: "Ichma-ich lug'atlarda kalitlar vazifasi?", opts: ["Unikal ID va nom", "Indeks raqam", "Matn uzunligi", "Rang"], ans: 0 },
    { q: "bazalar['u2']['kurs'] = 3 kodi nima qiladi?", opts: ["u2 ning kursini 3 ga o'zgartiradi", "Xato beradi", "Yangi baza ochadi", "O'chiradi"], ans: 0 },
    { q: "Nestingda ma'lumot izlash tezligi qanday?", opts: ["Kalitlar orqali juda tez topiladi", "Sekin", "Topib bo'lmaydi", "Faqat boshidan"], ans: 0 },
    { q: "talabalar = [{'id': 1}, {'id': 2}] da 2-talaba ID si?", opts: ["talabalar[1]['id']", "talabalar[2]['id']", "talabalar['id'][1]", "talabalar[0]"], ans: 0 },
    { q: "Nesting lug'atida len(bazalar) nimani beradi?", opts: ["Tashqi kalitlar (talabalar) sonini", "Hamma elementlarni", "Xato", "0"], ans: 0 },
    { q: "Ichma-ich listlarda elementlar qanday olinadi?", opts: ["matritsa[qator][ustun]", "matritsa[ustun, qator]", "matritsa.get()", "Olib bo'lmaydi"], ans: 0 },
    { q: "Nima uchun Nesting o'rganiladi?", opts: ["Real hayotdagi murakkab va qavatli bazalarni boshqarish uchun", "Vaqt o'tkazish uchun", "Kodni ko'paytirish uchun", "Fayl ochish uchun"], ans: 0 }
];

finalQuestionBank[17] = [
    { q: "While sikli qachon ishlashdan to'xtaydi?", opts: ["Shart False (yolg'on) bo'lib qolganda", "Bir marta aylanib", "Xato berganda", "Fayl yopilganda"], ans: 0 },
    { q: "Cheksiz sikl (Infinity loop) nima sababdan kelib chiqadi?", opts: ["Shartni o'zgartiruvchi kod yozilmagani uchun", "For ishlatilganda", "Input xato bo'lsa", "Print ko'p bo'lsa"], ans: 0 },
    { q: "Cheksiz sikldan chiqib ketish uchun maxsus buyruq?", opts: ["break", "stop", "exit", "continue"], ans: 0 },
    { q: "continue so'zi while siklida nima qiladi?", opts: ["Joriy qadamni tashlab yuborib, sikl boshiga qaytadi", "Siklni o'ldiradi", "Dasturni o'chiradi", "Hech narsa"], ans: 0 },
    { q: "Flag (Bayroq) tushunchasi nimani anglatadi?", opts: ["Shartni boshqaruvchi True/False o'zgaruvchini", "Bayroq rasmini", "Xatoni", "Terminal rangini"], ans: 0 },
    { q: "Terminalda cheksiz siklni to'xtatish tugmalari?", opts: ["Ctrl + C", "Ctrl + V", "Ctrl + Z", "Alt + F4"], ans: 0 },
    { q: "while True: konstruksiyasi nimani bildiradi?", opts: ["Cheksiz sikl (ichida break bo'lishi shart)", "Bir martalik shart", "Xato", "False sikl"], ans: 0 },
    { q: "faol = True; while faol: da tsiklni to'xtatish usuli?", opts: ["faol = False qilish", "break", "stop", "while False"], ans: 0 },
    { q: "While siklining For dan farqi?", opts: ["While shart bo'yicha, For esa ro'yxat bo'yicha ishlaydi", "Farqi yo'q", "While sekin", "For cheksiz"], ans: 0 },
    { q: "While siklida sintaksis oxirida nima bo'lishi shart?", opts: ["Ikki nuqta ( : )", "Nuqtali vergul", "Vergul", "Nuqta"], ans: 0 },
    { q: "Foydalanuvchi 'exit' yozganda chiqish kodi?", opts: ["if javob == 'exit': break", "break = 'exit'", "while exit:", "stop()"], ans: 0 },
    { q: "While siklida shart qayerda tekshiriladi?", opts: ["Har bir qadam boshida", "Faqat oxirida", "O'rtasida", "Tekshirilmaydi"], ans: 0 },
    { q: "x = 1; while x < 3: print(x); x += 1 necha marta aylanadi?", opts: ["2 marta (1 va 2)", "3 marta", "1 marta", "Cheksiz"], ans: 0 },
    { q: "Continue so'zidan keyingi kodlar bajariladimi?", opts: ["O'sha qadam uchun bajarilmaydi, keyingi qadamga o'tadi", "Umuman ishlamaydi", "Dastur o'chadi", "Xato beradi"], ans: 0 },
    { q: "While siklida nima muhim?", opts: ["Shartni o'zgartiruvchi qadam (increment/decrement)", "Katta harf", "List", "Return"], ans: 0 },
    { q: "Parol topish o'yinida qaysi sikl qulayroq?", opts: ["While sikli", "For sikli", "If sharti", "Print"], ans: 0 },
    { q: "while not tugadi: nimani anglatadi?", opts: ["Tugadi False bo'lib turguncha aylan", "Tugadi True bo'lsa", "Xato", "Cheksiz"], ans: 0 },
    { q: "While siklida break qayerga yoziladi?", opts: ["If sharti ichiga", "Boshiga", "Tashqariga", "Yozib bo'lmaydi"], ans: 0 },
    { q: "Infinite loop RAM uchun qanday ta'sir qiladi?", opts: ["Xotirani to'ldirib protsessorni qizdiradi", "Foydasi tegadi", "Hech qanday", "Fayl ochadi"], ans: 0 },
    { q: "While sikli yordamida nima yasash mumkin?", opts: ["Menyu, o'yinlar va cheksiz so'rovlar", "Faqat print", "Veb dizayn", "CSS"], ans: 0 }
];

finalQuestionBank[18] = [
    { q: "While va .append() yordamida nima qilinadi?", opts: ["Foydalanuvchidan cheksiz ma'lumot olib ro'yxat to'ldiriladi", "Ro'yxat o'chiriladi", "Xato", "Sort qilinadi"], ans: 0 },
    { q: "While orqali lug'at to'ldirishda nima ishlatiladi?", opts: ["savat[kalit] = qiymat", "append()", "insert()", "pop()"], ans: 0 },
    { q: "while 'Nexia' in mashinalar: mashinalar.remove('Nexia') nima qiladi?", opts: ["Ro'yxatdagi hamma 'Nexia' larni tozalab tashlaydi", "Bitta Nexia qo'shadi", "Xato", "Sanaydi"], ans: 0 },
    { q: "Ro'yxatlararo ma'lumot ko'chirishda nima ishlatiladi?", opts: ["pop() va append()", "remove() va insert()", "del va clear", "sort()"], ans: 0 },
    { q: "While orqali ro'yxat to'ldirishda to'xtatish uchun nima shart?", opts: ["break yoki stop sharti", "For sikli", "Return", "Type"], ans: 0 },
    { q: "savat[mahsulot] = narx kodi lug'atga nima qiladi?", opts: ["Yangi kalit-qiymat qo'shadi yoki yangilaydi", "O'chiradi", "Xato beradi", "Sanaydi"], ans: 0 },
    { q: "While yordamida ro'yxat elementini o'chirish qachon qulay?", opts: ["Noma'lum miqdordagi dublikatlarni o'chirishda", "1 ta elementni o'chirishda", "Indeks bo'yicha", "Mumkin emas"], ans: 0 },
    { q: "Navbatni boshqarish (Queue Processing) mantiqi qaysi mavzuda ko'rildi?", opts: ["While va ro'yxatlar", "If shartlari", "Print", "String"], ans: 0 },
    { q: "While orqali input olishda stop so'zi kelsa nima qilinadi?", opts: ["break ishlaydi", "Dastur qotadi", "Xato", "Cheksiz ishlaydi"], ans: 0 },
    { q: "Lug'at to'ldirishda 'q' bosilsa to'xtash kodi?", opts: ["if mahsulot == 'q': break", "break = 'q'", "stop", "exit"], ans: 0 },
    { q: "While ro'yxat bilan ishlaganda xotirada nima bo'ladi?", opts: ["Elementlar dinamik ravishda qo'shilib yoki kamayib boradi", "O'zgarmaydi", "Xato", "O'chib ketadi"], ans: 0 },
    { q: "while notqilingan_ishlar: bayonoti nimani anglatadi?", opts: ["Ro'yxat bo'shaguncha sikl aylanishini", "Cheksiz", "Xato", "To'xtash"], ans: 0 },
    { q: "pop() metodi ro'yxatni qanday o'zgartiradi?", opts: ["Uzunligini bittaga qisqartiradi", "Kattalashtiradi", "O'zgarmaydi", "Tartiblaydi"], ans: 0 },
    { q: "While bilan lug'at yasashda foydalanuvchi nima kiritadi?", opts: ["Kalit va Qiymat", "Faqat son", "Faqat indeks", "Hech narsa"], ans: 0 },
    { q: "while True: ichida append ishlatilsa nima talab qilinadi?", opts: ["To'xtatish uchun break", "Return", "Print", "Xato"], ans: 0 },
    { q: "Ro'yxatdan remove qilishda element yo'q bo'lsa nima chiqadi?", opts: ["ValueError", "KeyError", "IndexError", "TypeError"], ans: 0 },
    { q: "While va list yordamida do'kon savatchasini yasash mumkinmi?", opts: ["Ha, juda oson va qulay", "Yo'q", "Faqat C++ da", "Xato"], ans: 0 },
    { q: "ismlar = [] while True: ism = input() ismlar.append(ism) kodida ism nima?", opts: ["Foydalanuvchi kiritgan qiymat", "List", "Indeks", "Xato"], ans: 0 },
    { q: "While sikli yordamida ro'yxatni teskari qilish mumkinmi?", opts: ["Ha, pop() va append() orqali", "Yo'q", "Faqat reverse()", "Xato"], ans: 0 },
    { q: "Bu kombinatsiya (While + List + Dict) nimaning asosi?", opts: ["Real Backend dasturlari va ma'lumotlar bazasining", "Faqat dizayn", "CSS", "HTML"], ans: 0 }
];

finalQuestionBank[19] = [
    { q: "Funksiya (def) yaratishdan asosiy maqsad?", opts: ["Kodni takror yozmaslik (DRY qoidasi) va tartibga solish", "Kodni sekinlashtirish", "Faqat print qilish", "Xato chiqarish"], ans: 0 },
    { q: "Pythonda funksiya qaysi kalit so'z bilan ochiladi?", opts: ["def", "function", "func", "create"], ans: 0 },
    { q: "def salom(): oxirida nima bo'lishi shart?", opts: ["Ikki nuqta ( : )", "Nuqtali vergul", "Vergul", "Nuqta"], ans: 0 },
    { q: "Funksiya qachon ishga tushadi?", opts: ["Uni nomi va qavslari bilan chaqirganda (salom())", "Yozilgan zahoti", "Fayl ochilganda", "Kompyuter yoqilganda"], ans: 0 },
    { q: "Parametr nima?", opts: ["Funksiyaga tashqaridan ma'lumot qabul qilish uchun berilgan vaqtincha o'zgaruvchi", "Doimiy son", "Xato", "List"], ans: 0 },
    { q: "Argument nima?", opts: ["Funksiya chaqirilganda parametrga yuborilgan aniq qiymat", "Parametr bilan bir xil", "Funksiya nomi", "Return"], ans: 0 },
    { q: "Docstring qayerda yoziladi?", opts: ["def dan keyingi qatorda uchtalik qo'shtirnoqda", "Oxirida print qilib", "Fayl boshida", "Yozilmaydi"], ans: 0 },
    { q: "Docstring nima uchun kerak?", opts: ["Funksiya nima qilishini boshqalarga tushuntirish uchun", "Tezlik uchun", "Xato uchun", "Return uchun"], ans: 0 },
    { q: "Pozitsion argumentlar qanday ishlaydi?", opts: ["Tartibiga qarab parametrga tushadi", "Ismi bilan uzatiladi", "Tasodifiy tushadi", "Ishlamaydi"], ans: 0 },
    { q: "Keyword argumentlar qanday yoziladi?", opts: ["tanishtir(yosh=20, ism='Ali')", "tanishtir(20, 'Ali')", "tanishtir(ism, yosh)", "tanishtir()"], ans: 0 },
    { q: "DRY qoidasining ma'nosi?", opts: ["Don't Repeat Yourself (O'zingni takrorlama)", "Do Repeat Yourself", "Data Right Year", "Dasturni yurgiz"], ans: 0 },
    { q: "Funksiya ichida o'zgaruvchi ochilsa u qanday bo'ladi?", opts: ["Local (mahalliy), tashqaridan ko'rinmaydi", "Global", "Doimiy", "Xato"], ans: 0 },
    { q: "Funksiyaga bir nechta parametr berishda nima ishlatiladi?", opts: ["Vergul ( , )", "Nuqta", "Probel", "Plus"], ans: 0 },
    { q: "talaba('Kamron') da 'Kamron' bu ...?", opts: ["Argument", "Parametr", "Funk", "Return"], ans: 0 },
    { q: "def talaba(ism): da 'ism' bu ...?", opts: ["Parametr", "Argument", "Return", "List"], ans: 0 },
    { q: "Funksiya ichida print qilingan narsa tashqarida ko'rinadimi?", opts: ["Ekranga chiqadi, lekin uni o'zgaruvchiga saqlab bo'lmaydi", "Ko'rinmaydi", "Xato beradi", "O'chib ketadi"], ans: 0 },
    { q: "Pozitsion argument nomlidan keyin kelishi mumkinmi?", opts: ["Yo'q, SyntaxError beradi", "Ha", "Faqat Pythonda", "Farqi yo'q"], ans: 0 },
    { q: "Funksiya nomi qanday qo'yilishi kerak?", opts: ["Mantiqiy va o'zgaruvchi nomlash qoidalariga mos", "Istalgancha", "Faqat bitta harf", "Raqam bilan"], ans: 0 },
    { q: "help(funksiya_nomi) nima ko'rsatadi?", opts: ["Docstring ma'lumotini", "Xatoni", "Kod sonini", "Returnni"], ans: 0 },
    { q: "Funksiyalar dasturni qanday qiladi?", opts: ["Tartibli, tushunarli va boshqarishga oson", "Sekin", "Xunuk", "Og'ir"], ans: 0 }
];

finalQuestionBank[20] = [
    { q: "Return operatorining print dan asosiy farqi?", opts: ["Return natijani dastur xotirasiga qaytaradi, print shunchaki ekranga chiqaradi", "Farqi yo'q", "Return ekranga chiqarmaydi", "Print xotirada saqlaydi"], ans: 0 },
    { q: "Return ishlaganda funksiyada nima bo'ladi?", opts: ["Funksiya ishi darhol to'xtaydi", "Davom etadi", "Sikl boshlanadi", "Pauza"], ans: 0 },
    { q: "Return yozilmasa funksiya nimani qaytaradi?", opts: ["None ob'ektini", "0 ni", "Xato", "False"], ans: 0 },
    { q: "Default parametr nima uchun kerak?", opts: ["Argument berilmaganda zaxira qiymat ishlatish uchun", "Kodni ko'paytirish", "Xato uchun", "List uchun"], ans: 0 },
    { q: "def salom(ism='Mehmon'): da ism berilmasa nima chiqadi?", opts: ["Mehmon", "TypeError", "None", "Xato"], ans: 0 },
    { q: "Default parametr qayerga yozilishi shart?", opts: ["Majburiy parametrlardan keyin (o'ng tomonda)", "Boshiga", "Xohlagan joyga", "Yozilmaydi"], ans: 0 },
    { q: "Funksiyadan lug'at (dict) qaytarish mumkinmi?", opts: ["Ha, return yordamida lug'atni ham uzatish mumkin", "Yo'q", "Faqat son", "Xato"], ans: 0 },
    { q: "Pythonda bitta funksiyadan bir nechta qiymat qaytarish?", opts: ["return a, b (Tuple ko'rinishida qaytadi)", "Mumkin emas", "List qilib", "Xato"], ans: 0 },
    { q: "return a, b qilganda tashqarida qanday qabul qilinadi?", opts: ["x, y = funksiya()", "bitta o'zgaruvchiga", "qavsda", "qabul qilib bo'lmaydi"], ans: 0 },
    { q: "Return dan keyingi kodlar ishlaydimi?", opts: ["Yo'q, o'lik kod (dead code) hisoblanadi", "Ha", "Xato", "Boshidan"], ans: 0 },
    { q: "Default qiymat sifatida ro'yxat [] berish tavsiya etiladimi?", opts: ["Yo'q, xavfli buglarga olib kelishi mumkin", "Ha", "Faqat Pythonda", "Farqi yo'q"], ans: 0 },
    { q: "Funksiyadan qaytgan qiymatni o'zgaruvchiga saqlash kodi?", opts: ["natija = funksiya(arg)", "funksiya(arg) = natija", "print(funksiya)", "save funksiya"], ans: 0 },
    { q: "Multiple returns ishlatganda aslida nima qaytadi?", opts: ["Tuple (Kortej)", "List", "Dict", "Int"], ans: 0 },
    { q: "def test(a=5, b): kodi ishlaydimi?", opts: ["Yo'q, SyntaxError beradi", "Ha", "Warning", "0"], ans: 0 },
    { q: "return 5 kodi funksiyani nima qiladi?", opts: ["5 ni qaytarib o'ldiradi", "Print qiladi", "Xato beradi", "Cheksiz ishlaydi"], ans: 0 },
    { q: "Funksiyadan qiymat qaytarmasa natija nima bo'ladi?", opts: ["None", "0", "False", "Error"], ans: 0 },
    { q: "def f(x): return x * 2; print(f(3)) natijasi?", opts: ["6", "3", "33", "Error"], ans: 0 },
    { q: "Return qaysi kalit so'z yoziladi?", opts: ["return", "give", "back", "out"], ans: 0 },
    { q: "Return operatori qayerda yoziladi?", opts: ["Funksiya ichida", "Tashqarida", "Fayl boshida", "Yozilmaydi"], ans: 0 },
    { q: "Return nima uchun dasturlashda muhim?", opts: ["Natijani ushlab qolib keyingi amallarda ishlatish uchun", "Ekranga chiqarish uchun", "Xato topish uchun", "Sikl uchun"], ans: 0 }
];