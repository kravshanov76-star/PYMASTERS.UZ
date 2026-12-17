// =========================================================================
// 21 - 25 DARSLAR BAZASI (MUKAMMAL QOLIP: 4 QADAM, TESTLAR VA JAZO SHKALASI)
// =========================================================================

// ======================= NAZARIYA QISMLARI (4 qadamli massivlar) =======================

l[21] = [
    `# #21 FUNKSIYA VA RO'YXAT (PASSING LISTS)\n\n### 1. Ro'yxatni argument sifatida uzatish\nFunksiyalarga faqat bitta oddiy son yoki matn emas, balki butun boshli bahaybat Ro'yxatni (List) ham argument sifatida yuborish mukammal mumkin. Funksiya uni xuddi oddiy o'zgaruvchidek qabul qilib oladi va ichkarida tsikllar yordamida qayta ishlaydi.\n<pre><code>def baholar_chiqar(baholar):\n    for b in baholar:\n        print(f"Talaba bahosi: {b}")\n\nreyting = [5, 4, 5, 3, 5]\nbaholar_chiqar(reyting)</code></pre>`,
    
    `### 2. Funksiya ichida ro'yxatni o'zgartirish\nPythonda ro'yxatlar havolat (Reference) bo'yicha uzatiladi. Demak, agar funksiya ichida ro'yxatga biron narsa qo'shilsa (\`.append()\`) yoki uning elementlari o'zgartirilsa, **asl ro'yxat ham tashqarida butunlay o'zgarib qoladi!** Bu xotirani tejash uchun qilingan, lekin ehtiyot bo'lmasangiz kutilmagan buglarga olib kelishi mumkin.\n<pre><code>def noldan_qil(sonlar):\n    for i in range(len(sonlar)):\n        sonlar[i] = 0\n\nkop = [1, 2, 3]\nnoldan_qil(kop)\nprint(kop)  # [0, 0, 0] (Asl ro'yxat buzildi!)</code></pre>`,
    
    `### 3. Asl ro'yxatni saqlab qolish (Nusxa ko'chirish)\nAgar funksiya ichida asl bazani (ro'yxatni) buzmasdan, shunchaki uning ustida amallar bajarib yangi narsa qaytarishni xohlasangiz, funksiyaga ro'yxatning nusxasini uzatasiz. Buning uchun kesish (Slicing) usuli — \`[ : ]\` yoki \`.copy()\` metodi ishlatiladi.\n<pre><code>def tozalik(royxat):\n    yangi = royxat[:]\n    yangi.append(100)\n    return yangi</code></pre>`,
    
    `### 4. Amaliy Misol: Ismlarni kapital qilish\nTalabalar ro'yxatini qabul qilib, ularning har birining ismini bosh harfini katta qilib (.title()), yangi ro'yxat qaytaruvchi funksiya yozish backendda eng ko'p ishlatiladigan kichik vazifalardan biridir.`
];

l[22] = [
    `# #22 MOSLASHUVCHAN FUNKSIYA (*ARGS, **KWARGS)\n\n### 1. Noma'lum miqdordagi argumentlar (*args)\nTasavvur qiling, shunday funksiya yozmoqchisizki, unga foydalanuvchi xohlasa 2 ta, xohlasa 100 ta son yuborsin. Buni oldindan bilib bo'lmaydi. Parametr oldidan yulduzcha \`*\` qo'yilsa, Python kelgan barcha argumentlarni bitta Tuple qopiga solib beradi.\n<pre><code>def yigindi_qil(*sonlar):\n    return sum(sonlar)\n\nprint(yigindi_qil(1, 2, 3, 10))  # 16</code></pre>`,
    
    `### 2. *args bilan ishlash sirlari\n\`.args\` so'zi shunchaki dasturchilar orasidagi kelishuvdir (arguments so'zidan). Asosiysi yulduzcha \`*\` belgisidir. Siz uni \`*sonlar\` yoki \`*qiymatlar\` deb nomlashingiz mumkin. Funksiya ichida u oddiy Tuple kabi aylanib tekshiriladi.`,
    
    `### 3. Kalit-qiymatli cheksizlik (**kwargs)\nAgar foydalanuvchi funksiyaga istalgancha ismlangan ma'lumotlarni (masalan ism='Ali', yosh=20, shahar='Toshkent') yubormoqchi bo'lsa, ikkita yulduzcha \`**\` ishlatiladi. \`kwargs\` (Keyword Arguments) kelgan hamma narsani darhol Lug'atga (Dictionary) aylantirib beradi.\n<pre><code>def profil_yasa(**malumot):\n    print(malumot)\n\nprofil_yasa(ism=\"Kamron\", yosh=20, ish=\"Backend\")</code></pre>`,
    
    `### 4. Qat'iy yozilish tartibi (Zanjir qoidasi)\nAgar bitta funksiyaning o'zida hamma narsani aralashtirib yubormoqchi bo'lsangiz, ularning joylashish tartibi qonunan quyidagicha bo'lishi SHART:\n1. Oddiy parametrlar\n2. Default (zaxira) parametrlar\n3. \`*args\`\n4. \`**kwargs\`\nAgar shu tartib buzilsa, Python qizil SyntaxError beradi.`
];

l[23] = [
    `# #23 MODULLAR (MODULES)\n\n### 1. Katta loyihani bo'lish (Modullash)\n1000 qator kodni bitta faylda yozish — bu xaos. Professional loyihalar kichik mantiqiy faylovlarga bo'linadi (masalan \`matematika.py\`, \`baza.py\`). Har qanday Python fayli o'z navbatida bitta Modul hisoblanadi.`,
    
    `### 2. Import va From Import\nBoshqa fayldagi funksiyalarni o'zimizning asosiy \`main.py\` faylimizga chaqirib ishlatish uchun \`import\` so'zi ishlatiladi.\n<pre><code>import matematika\nmatematika.qoshish(2, 3)\n\n# Yoki faqat bittasini olish:\nfrom matematika import ayirish\nayirish(10, 5)</code></pre>`,
    
    `### 3. Standart kutubxonalar\nPython o'zi bilan minglab tayyor kodlarni olib keladi. Biz ularni noldan yozmaymiz:\n* \`math\` — Matematik ildiz va formulalar\n* \`random\` — Tasodifiy sonlar\n* \`datetime\` — Sana va vaqtni aniqlash\n<pre><code>import random\nprint(random.randint(1, 10))</code></pre>`,
    
    `### 4. O'z modulimizni yaratish\nTo'garakda amaliyot qilish uchun ikkita alohida \`foydali.py\` va \`asosiy.py\` fayllarini ochib, bir-biriga \`import\` qilish orqali haqiqiy dastur arxitekturasini sinab ko'rasiz.`
];

l[24] = [
    `# #24 FUNKSIYALAR. SO'NGSO'Z (REVIEW)\n\n### 1. O'tilganlarni umumlashtirish\nBiz funksiyalar bo'yicha nimalarni bildik? \`def\` bilan ochish, \`return\` bilan qiymat qaytarish, \`*args\` va \`**kwargs\` orqali cheksiz ma'lumot qabul qilish hamda modullarga bo'lishni o'rgandik. Bu bilimlarsiz hech qanday backend mavjud emas.`,
    
    `### 2. Toza kod (Clean Code) tamoyillari\n* **Single Responsibility (Bitta vazifa):** Bitta funksiya faqat va faqat bitta aniq ishni bajarishi shart. Agar u ham yig'indi qilib, ham ekranga print qilib, ham faylga yozsa — bu yomon kod!`,
    
    `### 3. Refactoring (Kodni tozalash)\nEski, tartibsiz yozilgan skript kodlarini olib, ularni kichik funksiyalarga bo'lish va tushunarli holatga keltirish jarayoni **Refactoring** deyiladi.`,
    
    `### 4. Mustahkamlash\nFunksiyalar bo'yicha barcha tushunmovchiliklarga nuqta qo'yib, keyingi qadamdagi real konsol o'yinlarini yozishga tayyorgarlik ko'ramiz.`
];

l[25] = [
    `# #25 "SON TOPISH" O'YINI (CLI GAME)\n\n### 1. O'yin arxitekturasi va Reja\nKeling, shu paytgacha o'rgangan barcha bilimlarimizni (while, if, random, input) jamlab haqiqiy o'yin yozamiz! \n**O'yin sharti:** Kompyuter 1 dan 100 gacha son o'ylaydi. O'yinchi uning qaysi son ekanini topishi kerak. Kompyuter "Kattaroq son ayting" yoki "Kichikroq son ayting" deb yo'l ko'rsatib turadi.`,
    
    `### 2. Random moduli va Tasodifiy son\nKompyuter o'ziga bitta sirli son tanlashi uchun \`random.randint(1, 100)\` funksiyasidan foydalanamiz.\n<pre><code>import random\nsirli_son = random.randint(1, 100)</code></pre>`,
    
    `### 3. While sikli va Shartlar mantiqi\nO'yinchi son topmagunicha o'yin to'xtamasligi kerak. Demak bizga \`while True:\` sikli va urinishlarni sanab boruvchi \`urinish = 0\` o'zgaruvchisi kerak bo'ladi.\n<pre><code>while True:\n    taxmin = int(input(\"Son kiriting: \"))\n    if taxmin < sirli_son:\n        print(\"Kattaroq son ayting 📈\")\n    elif taxmin > sirli_son:\n        print(\"Kichikroq son ayting 📉\")\n    else:\n        print(\"Tabriklaymiz, topdingiz! 🏆\")\n        break</code></pre>`,
    
    `### 4. Urinishlarni hisoblash va Takrorlash\nO'yin oxirida "Siz 7 ta urinishda topdingiz!" deb natijani chiqarish hamda foydalanuvchiga yana o'ynashni xohlaysizmi deb so'rash (\`replay\`) bilan o'yinni mukammal CLI loyihaga aylantiramiz.`
];


// ======================= MINI-TESTLAR =======================

miniTests[21] = [
    [ // 1-qadam
        {q: "Funksiyaga argument sifatida butun boshli Ro'yxatni (List) yuborish mumkinmi?", opts: ["Ha bemalol, funksiya uni qabul qilib ichida bemalol ishlatishi mumkin", "Yo'q, faqat bitta son", "Faqat string", "Xato beradi"], ans: 0},
        {q: "def chop_et(lst): for i in lst: print(i) funksiyasiga [1, 2, 3] yuborilsa nima bo'ladi?", opts: ["Elementlar bittalab ekranga chiqadi", "Xato", "List o'chadi", "1 ta son chiqadi"], ans: 0},
        {q: "Funksiya ichida ro'yxatni qabul qilganda uning turi (type) nima bo'ladi?", opts: ["<class 'list'>", "<class 'int'>", "<class 'str'>", "<class 'dict'>"], ans: 0},
        {q: "Ro'yxatni funksiyaga uzatishda maxsus belgi kerakmi?", opts: ["Yo'q, oddiy o'zgaruvchi kabi nomini yozish yetarli", "Yulduzcha * shart", "Kvadrat qavs shart", "Buning iloji yo'q"], ans: 0},
        {q: "Funksiya ichida len(lst) ishlaydimi?", opts: ["Ha, ro'yxat uzunligini aniq o'lchaydi", "Yo'q", "Xato", "0 qaytaradi"], ans: 0}
    ],
    [ // 2-qadam
        {q: "Funksiya ichida ro'yxat elementlari o'zgartirilsa (masalan append qilinsa) asl ro'yxatga nima bo'ladi?", opts: ["Asl ro'yxat ham tashqarida o'zgarib qoladi (Reference bo'yicha ishlagani uchun)", "O'zgarmaydi", "O'chib ketadi", "Xato beradi"], ans: 0},
        {q: "Bu holat dasturlashda nima deb ataladi?", opts: ["Havola orqali o'tish (Pass by reference)", "Qattiq nusxa", "Xato", "Indexation"], ans: 0},
        {q: "Nima uchun funksiya ichidagi o'zgarish tashqaridagi bazaga ta'sir qiladi?", opts: ["Chunki ro'yxat o'zgaruvchan (Mutable) ob'ektdir", "Python xatosi", "Print qilingani uchun", "Global bo'lgani uchun"], ans: 0},
        {q: "Kichik funksiya listni tozalasa, tashqaridagi list ham tozalanadimi?", opts: ["Ha, to'liq tozalanadi", "Yo'q", "Xato", "Faqat 1 ta qoladi"], ans: 0},
        {q: "Bu xususiyatni bilish nimaga kerak?", opts: ["Kutilmagan buglarni (asl bazaning buzilishini) oldini olish uchun", "Tezlik uchun", "Xotira to'ldirish uchun", "Kerak emas"], ans: 0}
    ],
    [ // 3-qadam
        {q: "Asl ro'yxatni funksiya ichida buzib qo'ymaslik uchun qanday xavfsiz nusxa yuboriladi?", opts: ["royxat[:] (Slicing) yoki .copy() metodi yordamida", "royxat.new()", "copy.txt", "Iloji yo'q"], ans: 0},
        {q: "yangi = royxat[:] nima qiladi?", opts: ["Asl ro'yxatga teginmasdan, uning to'liq nusxasini boshqa xotiraga ko'chirib beradi", "O'chiradi", "Xato", "Birlashtiradi"], ans: 0},
        {q: "royxat.copy() metodi nima vazifani bajaradi?", opts: ["Ro'yxatning klonini (nusxasini) qaytaradi", "Aslini o'chiradi", "Sort qiladi", "Len oladi"], ans: 0},
        {q: "Nusxa yuborilganda funksiya ichida append qilinsa asl ro'yxat o'zgaradimi?", opts: ["Yo'q, asl ro'yxat o'zgarmasdan butun saqlanib qoladi", "Ha, o'zgaradi", "Xato beradi", "Dastur qotadi"], ans: 0},
        {q: "Bu amaliyot qaysi dasturlash tamoyiliga kiradi?", opts: ["Immutability / Safe data manipulation", "Speed up", "Error handling", "Garbage collection"], ans: 0}
    ],
    [ // 4-qadam
        {q: "Talabalar ro'yxatini qabul qilib, ismlarini .title() qilib qaytaruvchi funksiya asosiy maqsadi?", opts: ["Ma'lumotlarni tozalab, chiroyli formatda yangi list qilib qaytarish", "O'chirish", "Xato berish", "Print qilish"], ans: 0},
        {q: "Funksiya ichida yangi bo'sh ro'yxat ochib to'ldirish qanday qilinadi?", opts: ["boshtar = [] ... boshtar.append() ... return boshtar", "return []", "list.new()", "print([])"], ans: 0},
        {q: "For sikli ichida listni o'zgartirishda nima qulay?", opts: ["Yangi list ochib unga append qilish", "Aslini buzish", "del ishlatish", "Xato qilish"], ans: 0},
        {q: "Funksiyadan chiqqan yangi ro'yxatni saqlash kodi?", opts: ["toza_list = funksiya(eski_list)", "funksiya(eski) = toza", "print(funksiya)", "save()"], ans: 0},
        {q: "Bu amaliyot real loyihalarda qanday ataladi?", opts: ["Data Cleaning / Formatting (Ma'lumotlarni tozalash)", "Sorting", "Deleting", "Testing"], ans: 0}
    ]
];

miniTests[22] = [
    [ // 1-qadam
        {q: "Funksiya qancha argument qabul qilishini oldindan bilmaganimizda qaysi belgi ishlatiladi?", opts: ["Yulduzcha ( *args )", "Ikki yulduzcha ( ** )", "Panjara ( # )", "Vergul ( , )"], ans: 0},
        {q: "*args funksiya ichida qanday ma'lumot turiga (class) avtomatylanadi?", opts: ["Tuple (Kortej)", "List (Ro'yxat)", "Dictionary", "Integer"], ans: 0},
        {q: "def test(*sonlar): deb 1, 2, 3 yuborsak sonlar ichida nima bo'ladi?", opts: ["(1, 2, 3) tuple ko'rinishida", "[1, 2, 3] list", "123", "Error"], ans: 0},
        {q: "*args dagi 'args' so'zi majburiymi?", opts: ["Yo'q, asosiysi yulduzcha (*), xohlagan nom bersa bo'ladi", "Ha, majburiy", "Faqat katta harf", "Xato beradi"], ans: 0},
        {q: "Nima uchun *args ishlatiladi?", opts: ["Cheksiz miqdordagi argumentlarni qabul qilish uchun", "Kodni o'chirish uchun", "Xato topish uchun", "Fayl ochish uchun"], ans: 0}
    ],
    [ // 2-qadam
        {q: "Istalgancha sonlarni qabul qilib yig'indisini topuvchi funksiyada return sum(sonlar) ishlaydimi?", opts: ["Ha, chunki *args tuple bo'lib keladi va sum() uni to'liq qo'shib beradi", "Yo'q, xato beradi", "Faqat listda ishlaydi", "TypeError"], ans: 0},
        {q: "def test(*arg, a): yozish mumkinmi?", opts: ["*args dan keyin kelgan parametrlar faqat Keyword argument sifatida berilishi shart", "Ha, oddiy ishlaydi", "Yo'q", "Xato"], ans: 0},
        {q: "Cheksiz argumentli funksiyaga birorta ham argument bermasdan chaqirsak nima bo'ladi?", opts: ["Bo'sh tuple () qabul qiladi, xato bermaydi", "TypeError", "0", "None"], ans: 0},
        {q: "*args bilan max() funksiyasini ishlatsa bo'ladimi?", opts: ["Ha, eng katta sonni topib beradi", "Yo'q", "Xato", "List qaytaradi"], ans: 0},
        {q: "Bu universal kalkulyatorlar yozishda nima beradi?", opts: ["Cheksiz erkinlik", "Sezyuzlik", "Xotira muammosi", "Hech narsa"], ans: 0}
    ],
    [ // 3-qadam
        {q: "Ismlangan cheksiz kalit-qiymatli argumentlarni (ism='Ali', yosh=20) qabul qiluvchi qurol qaysi?", opts: ["Ikkita yulduzcha ( **kwargs )", "Bitta yulduzcha ( *args )", "Dict()", "All()"], ans: 0},
        {q: "**kwargs funksiya ichida qanday turga aylanadi?", opts: ["Lug'at (Dictionary - {})", "List", "Tuple", "Set"], ans: 0},
        {q: "def info(**x): deb info(ism='Kamron') bersak x ichida nima bo'ladi?", opts: ["{'ism': 'Kamron'}", "['Kamron']", "('Kamron')", "Error"], ans: 0},
        {q: "kwargs so'zidagi Keyword so'zi nimani anglatadi?", opts: ["Kalit so'zli (ismlangan) argumentlar", "Asosiy so'z", "Maxfiy so'z", "Xato"], ans: 0},
        {q: "Lug'atga aylangani uchun uning ichida nima ishlatish mumkin?", opts: [".items(), .keys(), .values() metodlari", ".append()", ".sort()", "Ishlamaydi"], ans: 0}
    ],
    [ // 4-qadam
        {q: "Bitta funksiya ichida hamma narsa kelganda to'g'ri yozilish tartibi qanday?", opts: ["1-Oddiy, 2-Default, 3-*args, 4-**kwargs", "1-**kwargs, 2-*args", "Tartib ahamiyatsiz", "Faqat args"], ans: 0},
        {q: "Agar bu qat'iy tartib buzilsa Pythonda nima yuz beradi?", opts: ["SyntaxError xatosi kelib chiqadi", "Ishlayveradi", "Warning", "Dastur qotadi"], ans: 0},
        {q: "Nima uchun aynan shu tartib qat'iy belgilangan?", opts: ["Kompyuter argumentlarni chalkashtirib yubormasligi uchun", "Shunchaki xohish", "Tezlik uchun", "Xotira uchun"], ans: 0},
        {q: "Barcha turlar qatnashgan funksiyaga argument yuborishda tartib buzilsa?", opts: ["TypeError chiqadi", "Ishlaydi", "None", "0"], ans: 0},
        {q: "Bu zanjir bilish dasturchiga nima beradi?", opts: ["Professionallik va istalgan murakkablikdagi arxitekturani qura olish qudrati", "Ortiqcha bosh og'riq", "Kodni sekinlashtirish", "Hech narsa"], ans: 0}
    ]
];

miniTests[23] = [
    [ // 1-qadam
        {q: "Katta loyihani kichik alohida fayllarga bo'lish amaliyoti nima deyiladi?", opts: ["Modullash (Modular programming)", "Spagetti kod", "Debugging", "Refactoring"], ans: 0},
        {q: "Har qanday Python fayli (.py) o'z navbatida nima hisoblanadi?", opts: ["Modul", "Kutubxona", "Server", "Baza"], ans: 0},
        {q: "Nima uchun bitta faylda 10 ming qator yozish taqiqlanadi (tavsiya etilmaydi)?", opts: ["Topish, o'qish, xato qidirish va jamoa bo'lib ishlash o'ta qiyinlashib ketgani uchun", "Kompyuter portlaydi", "Python o'qimaydi", "Xotira yetmaydi"], ans: 0},
        {q: "Modullar nima yordamida bir-biriga ulanadi?", opts: ["import so'zi", "connect", "link", "get"], ans: 0},
        {q: "Modullash qaysi prinsipga asoslanadi?", opts: ["Separation of Concerns (Vazifalarni ajratish)", "DRY", "KISS", "OOP"], ans: 0}
    ],
    [ // 2-qadam
        {q: "Boshqa fayldagi funksiyani o'zimizning main.py ga chaqirish uchun qaysi so'z ishlatiladi?", opts: ["import fayl_nomi (yoki from ... import)", "get", "include", "require"], ans: 0},
        {q: "import matematika deb chaqirilganda funksiya qanday ishlatiladi?", opts: ["matematika.qoshish(2, 3)", "qoshish(2, 3)", "math.qoshish()", "Xato"], ans: 0},
        {q: "from matematika import qoshish nima beradi?", opts: ["matematika prefixisiz to'g'ridan to'g'ri qoshish(2, 3) deb ishlatish", "Faylni o'chiradi", "Xato", "Hammasini olib keladi"], ans: 0},
        {q: "from matematika import * nimani anglatadi?", opts: ["Matematika modulidagi barcha narsalarni olib kelish (Name collision xavfi bor)", "Faqat bittasini", "Hech narsani", "Xato"], ans: 0},
        {q: "Modul chaqirilganda kengaytmasi (.py) yoziladimi?", opts: ["Yo'q, faqat fayl nomi yoziladi", "Ha, majburiy", "Faqat oxirida", "Farqi yo'q"], ans: 0}
    ],
    [ // 3-qadam
        {q: "Python o'zi bilan tekin olib keladigan tayyor imkoniyatlar to'plami nima deyiladi?", opts: ["Standart kutubxonalar (Standard Library)", "Tashqi paketlar", "Framework", "API"], ans: 0},
        {q: "Matematik amallar (ildiz, daraja) uchun qaysi standart modul ulanadi?", opts: ["import math", "import random", "import calc", "import os"], ans: 0},
        {q: "Tasodifiy sonlar chiqarish uchun qaysi modul kerak?", opts: ["import random", "import math", "import luck", "import time"], ans: 0},
        {q: "random.randint(1, 5) nima beradi?", opts: ["1 dan 5 gacha tasodifiy butun son", "Faqat 1 yoki 5", "O'nlik son", "Xato"], ans: 0},
        {q: "Standart kutubxonalarni ishlatish uchun internet kerakmi?", opts: ["Yo'q, ularni Python o'rnatilganda o'zi bilan olib keladi", "Ha", "Faqat Wi-Fi da", "Pul to'lash kerak"], ans: 0}
    ],
    [ // 4-qadam
        {q: "O'zimizning yordamchi.py faylimizni main.py ga ulash uchun nima qilamiz?", opts: ["main.py tepasiga import yordamchi deb yozamiz", "Internetga yuklaymiz", "Kodni ko'chiramiz", "Iloji yo'q"], ans: 0},
        {q: "Ikki fayl bir xil papkada bo'lishi shartmi?", opts: ["Ha, agar bitta papkada bo'lsa Python ularni darhol topadi", "Shart emas", "Faqat disk C da", "Terminalda yozish shart"], ans: 0},
        {q: "To'garakda modullar yordamida ishlashning asosiy foydasi nimada?", opts: ["Loyihani tartibli, professional va real dastur holatiga keltirish", "Vaqt olish", "Kodni uzaytirish", "Hech qanday"], ans: 0},
        {q: "Yordamchi fayldagi o'zgaruvchini asosiy faylda ishlatish mumkinmi?", opts: ["Ha, import yordamchi deb yozib yordamchi.ozgaruvchi deb chaqiriladi", "Yo'q", "Xato beradi", "Faqat funksiya ichida"], ans: 0},
        {q: "Modullar arxitekturasi kelajakda nimaga poydevor bo'ladi?", opts: ["Katta veb ilovalar va Telegram botlar arxitekturasiga", "Oddiy bloknotga", "Faqat matematikaga", "O'yinga"], ans: 0}
    ]
];

miniTests[24] = [
    [ // 1-qadam
        {q: "Funksiyalar bo'yicha o'tilgan asosiy mavzularni eslasak, qaysi qoida eng asosiysi?", opts: ["def bilan e'lon qilish, return bilan qiymat qaytarish", "print qilish", "input olish", "List ochish"], ans: 0},
        {q: "Local o'zgaruvchi qayerda yashaydi?", opts: ["Faqat funksiya qornida (ichida)", "Butun dasturda", "Fayl oxirida", "Terminalda"], ans: 0},
        {q: "Global o'zgaruvchiga funksiya ichidan ruxsatsiz o'zgartirish kiritish uchun nima shart?", opts: ["global so'zi bilan e'lon qilish", "local qilish", "change", "shart emas"], ans: 0},
        {q: "Return ishlayotganda funksiya nima qiladi?", opts: ["Darhol to'xtaydi va qiymatni uzatadi", "Davom etadi", "Sikl boshlaydi", "Xato beradi"], ans: 0},
        {q: "Funksiyalar nima uchun kodni tozalaydi?", opts: ["Spagetti kodni mayda boshqariladigan bo'laklarga bo'lgani uchun", "O'chirib tashlagani uchun", "Sekinlashtirgani uchun", "Xotira olgani uchun"], ans: 0}
    ],
    [ // 2-qadam
        {q: "Clean Code (Toza kod) tamoyiliga ko'ra bitta funksiya nechta vazifa bajarishi kerak?", opts: ["Faqat va faqat bitta aniq vazifani (Single Responsibility)", "Istalgancha", "10 ta ishni", "Vazifasi bo'lmaydi"], ans: 0},
        {q: "Funksiya nomi qanday bo'lishi kerak?", opts: ["U nima qilishini aniq bildiruvchi fe'l yoki tushunarli nom", "x yoki y", "Juda uzun", "Raqamli"], ans: 0},
        {q: "Nima uchun bitta funksiyaga hamma ishni yuklash taqiqlanadi?", opts: ["Uni xatosini topish (debug) va boshqa joyda qayta ishlatish imkonsiz bo'lib qolgani uchun", "Tez ishlaydi", "Xotira tejaydi", "Python qoidasi"], ans: 0},
        {q: "Toza kod yozish kimning odati bo'lishi kerak?", opts: ["Professional dasturchining", "Faqat boshlovchining", "Shart emas", "Robotning"], ans: 0},
        {q: "Funksiya uzunligi odatda qanday bo'lishi tavsiya etiladi?", opts: ["Iloji boricha qisqa (10-20 qatordan oshmagani ma'qul)", "1000 qator", "Cheksiz", "Faqat 1 qator"], ans: 0}
    ],
    [ // 3-qadam
        {q: "Refactoring nima degani?", opts: ["Eski, tartibsiz kodning mantiqini o'zgartirmasdan, uning tuzilishini toza va chiroyli holatga keltirish", "Kodni o'chirib yuborish", "Yangi o'yin ochish", "Virus yozish"], ans: 0},
        {q: "Refactoring qachon qilinadi?", opts: ["Kod yozilib ishlab bo'lgach, uni tartibga solish va funksiyalarga bo'lish kerak bo'lganda", "Kod yozishdan oldin", "Xato chiqqanda", "Qilinmaydi"], ans: 0},
        {q: "Refactoring vaqtida dasturning ishlashi o'zgaradimi?", opts: ["Yo'q, dastur tashqi ko'rinishdan xuddi avvalgidek ishlaydi, faqat ichki kodi toza bo'ladi", "Ha, boshqacha ishlaydi", "Buziladi", "Sekinlashadi"], ans: 0},
        {q: "Katta skriptni funksiyalarga bo'lish bu ... ?", opts: ["Refactoring hisoblanadi", "SyntaxError", "Debugging", "Import"], ans: 0},
        {q: "Refactoring dasturchiga nima beradi?", opts: ["Kodni keyinchalik o'qish va qo'shimcha qilishni osonlashtiradi", "Vaqt yo'qotish", "Muammo", "Hech narsa"], ans: 0}
    ],
    [ // 4-qadam
        {q: "Funksiyalar bo'yicha eng ko'p beriladigan savollarga javob berish nimani ta'minlaydi?", opts: ["Bilimlarni mustahkamlash va keyingi qadamdagi o'yinlarga tayyorlanishni", "Vaqt olishni", "Zeriktirishni", "Xato qilishni"], ans: 0},
        {q: "Return va Print chalkashligiga yechim nima?", opts: ["Print ekranga chiqaradi, Return xotiraga qiymat beradi deb yodda tutish", "Ikkalasi bir narsa", "Print ishlatmaslik", "Return ishlatmaslik"], ans: 0},
        {q: "Argument va Parametr farqi esingizdami?", opts: ["Parametr def qavsida yoziladi, Argument funksiya chaqirilganda yuboriladi", "Farqi yo'q", "Ikkalasi bir xil", "Terskorisi"], ans: 0},
        {q: "Global o'zgaruvchini funksiya ichida ishlatish mumkinmi?", opts: ["Ha, o'qish mumkin, lekin o'zgartirish uchun global kaliti kerak", "Mutlaqo yo'q", "Faqat error beradi", "Mumkin emas"], ans: 0},
        {q: "Keyingi qadamda bizni nima kutmoqda?", opts: ["Real CLI o'yinlar va amaliy loyihalar", "Faqat nazariya", "Imtihon", "Kurs tugashi"], ans: 0}
    ]
];

miniTests[25] = [
    [ // 1-qadam
        {q: "\"Son topish\" o'yinining asosiy mantiqi qanday?", opts: ["Kompyuter tasodifiy son o'ylaydi, o'yinchi uni topishga harakat qiladi", "O'yinchi son o'ylaydi", "Kompyuter yutqazadi", "Matn topiladi"], ans: 0},
        {q: "Bu o'yin qanday turdagi dastur hisoblanadi?", opts: ["CLI (Command Line Interface - Konsol) o'yini", "Grafik o'yin (GUI)", "Veb sayt", "Mobil ilova"], ans: 0},
        {q: "O'yinni boshqarish uchun asosiy vosita nima bo'ladi?", opts: ["input() va while sikli", "Print va list", "Class va object", "HTML va CSS"], ans: 0},
        {q: "O'yinchiga qanday ishoralar berib boriladi?", opts: ["Kattaroq yoki kichikroq son ayting deb", "Faqat ha/yo'q", "Rangsiz", "Ism so'raladi"], ans: 0},
        {q: "Bu loyiha o'quvchiga nima beradi?", opts: ["Shu paytgacha o'rgangan barcha shartlar va sikllarni amalda qo'rib sinash imkonini", "Vafl", "Xato", "Hech narsa"], ans: 0}
    ],
    [ // 2-qadam
        {q: "Kompyuter 1 dan 100 gacha tasodifiy son tanlashi uchun qaysi modul kerak?", opts: ["import random", "import math", "import os", "import sys"], ans: 0},
        {q: "random.randint(1, 100) nima qaytaradi?", opts: ["1 dan 100 gacha bo'lgan butun tasodifiy sonni", "Faqat 1 yoki 100", "O'nlik son", "Matn"], ans: 0},
        {q: "Foydalanuvchidan taxmin olish uchun qaysi funksiya ishlatiladi?", opts: ["int(input(\"Son kiriting: \"))", "print()", "random()", "str()"], ans: 0},
        {q: "Nima uchun input int() ga o'raladi?", opts: ["Chunkti foydalanuvchi kiritgan matnni solishtirish uchun matematik songa aylantirish shart", "Xato chiqmasligi uchun", "Shunchaki", "Talab emas"], ans: 0},
        {q: "Tasodifiy son har safar o'yin boshlanganda qanday bo'ladi?", opts: ["Har safar har xil yangi son tanlanadi", "Doim bir xil son", "Faqat 50", "0 bo'ladi"], ans: 0}
    ],
    [ // 3-qadam
        {q: "O'yinchi to'g'ri topganda siklni to'xtatish uchun nima yoziladi?", opts: ["break kalit so'zi", "stop", "exit", "return"], ans: 0},
        {q: "taxmin < sirli_son bo'lsa o'yinchiga nima deyiladi?", opts: ["Kattaroq son ayting 📈", "Kichikroq son ayting", "Topdingiz", "Xato"], ans: 0},
        {q: "taxmin > sirli_son bo'lsa nima deyiladi?", opts: ["Kichikroq son ayting 📉", "Kattaroq son ayting", "Topdingiz", "Yutqazdingiz"], ans: 0},
        {q: "Bu shartlarni tekshirish uchun qaysi operator ishlatiladi?", opts: ["if - elif - else zanjiri", "for sikli", "try - except", "def"], ans: 0},
        {q: "O'yinchi topolmasa sikl nima qiladi?", opts: ["while True tufayli yana qaytadan son so'raydi", "Dastur o'chadi", "Xato beradi", "Qotib qoladi"], ans: 0}
    ],
    [ // 4-qadam
        {q: "O'yinchi nechta urinishda topganini sanash uchun nima qilinadi?", opts: ["urinish = urinish + 1 qilib har safar sanab boriladi", "len() ishlatiladi", "random sanaydi", "Sanab bo'lmaydi"], ans: 0},
        {q: "O'yin tugagach ekranga nima chiqishi kerak?", opts: ["Tabrik va nechtada topgani (urinishlar soni)", "Xato", "Faqat bye", "Qora ekran"], ans: 0},
        {q: "O'yin tugagach yana o'ynashni xohlaysizmi deb so'rash uchun nima qo'shish mumkin?", opts: ["Yana while va input orqali qayta boshlash mantiqi", "Dasturni o'chirish", "Hec narsa", "Error"], ans: 0},
        {q: "Bu CLI o'yinni boshqa do'stlarga ulashish mumkinmi?", opts: ["Ha, python son_topish.py qilib ishlatishadi", "Yo'q", "Faqat vebda", "Tarmoq kerak"], ans: 0},
        {q: "Son topish o'yini PyMasters loyihangiz uchun nima vazifani o'taydi?", opts: ["O'quvchining ilk mukammal amaliy loyihasi va motivatsiya manbai", "Oddiy test", "Xato", "Keraksiz qism"], ans: 0}
    ]
];


// ======================= YAKUNIY 20 TALIK NAZORAT TESTLARI =======================

finalQuestionBank[21] = [
    { q: "Funksiyaga ro'yxatni (list) argument qilib yuborish mumkinmi?", opts: ["Ha bemalol, list qabul qilib ishlayveradi", "Yo'q", "Faqat son", "Xato"], ans: 0 },
    { q: "Funksiya ichida ro'yxat elementlari o'zgartirilsa asl ro'yxatga nima bo'ladi?", opts: ["Asl ro'yxat ham tashqarida o'zgaradi (Reference)", "O'zgarmaydi", "O'chadi", "Xato"], ans: 0},
    { q: "Asl ro'yxatni funksiya ichida buzib qo'ymaslik uchun nima yuboriladi?", opts: ["royxat[:] yoki .copy() orqali nusxasi", "royxat.new()", "Hec narsa", "Xato"], ans: 0},
    { q: "yangi = royxat[:] nima qiladi?", opts: ["Nusxasini ko'chirib boshqa xotiraga beradi", "Aslini o'chiradi", "Xato", "Sort qiladi"], ans: 0},
    { q: "Talabalar ro'yxatini tozalovchi funksiya asosiy maqsadi?", opts: ["Ma'lumotlarni formatlab yangi list qaytarish", "O'chirish", "Xato", "Print"], ans: 0},
    { q: "Funksiya ichida yangi bo'sh ro'yxat ochib to'ldirish kodi?", opts: ["boshtar = []; ... append() ... return boshtar", "return []", "list.new()", "print([])"], ans: 0},
    { q: "Funksiyada ro'yxat qabul qilinganda uning type() qanday bo'ladi?", opts: ["<class 'list'>", "<class 'int'>", "<class 'str'>", "<class 'dict'>"], ans: 0},
    { q: "Royxatni funksiyaga uzatishda yulduzcha (*) shartmi?", opts: ["Yo'q, oddiy nomi yoziladi", "Ha", "Faqat args da", "Xato"], ans: 0},
    { q: "Funksiya ichida len(lst) ishlaydimi?", opts: ["Ha, uzunligini aniqlaydi", "Yo'q", "Xato", "0"], ans: 0},
    { q: "Havola bo'yicha ishlash (Pass by reference) nimani anglatadi?", opts: ["O'zgaruvchi xotiradagi manziliga ishora qilishini", "Xato", "Nusxa ko'chirishni", "O'chirishni"], ans: 0},
    { q: "royxat.copy() metodi nimani qaytaradi?", opts: ["Klonini (nusxasini)", "Aslini o'chirib", "Sort qilib", "None"], ans: 0},
    { q: "Nusxa uzatilganda append qilinsa asl ro'yxat o'zgaradimi?", opts: ["Yo'q, o'zgarmasdan saqlanadi", "Ha", "Xato", "Qotib qoladi"], ans: 0},
    { q: "Data Cleaning funksiyasi nima qiladi?", opts: ["Ma'lumotlarni tozalab tartibga soladi", "O'chiradi", "Virus yozadi", "Xato beradi"], ans: 0},
    { q: "Funksiyaga list berganda uning ichidagi sonlarni o'zgartirish mumkinmi?", opts: ["Ha, indeksi orqali qiymatini o'zgartirish mumkin", "Yo'q", "Xato", "Faqat print"], ans: 0},
    { q: "royxat[:] bu qaysi usul?", opts: ["Slicing (Kesish va nusxalash) usuli", "Appending", "Deleting", "Sorting"], ans: 0},
    { q: "Funksiyadan tozalangan listni qaytarish uchun nima yoziladi?", opts: ["return yangi_list", "print(yangi)", "save()", "stop"], ans: 0},
    { q: "Funksiyaga list berilganda uning elementlarini for siklida aylanish mumkinmi?", opts: ["Ha, bemalol for x in lst:", "Yo'q", "Xato", "Faqat while"], ans: 0},
    { q: "Asl bazani saqlab qolish nega muhim?", opts: ["Kutilmagan xatoliklar va bazaning buzilishini oldini olish uchun", "Xotira to'ldirish uchun", "Tezlik uchun", "Kerak emas"], ans: 0},
    { q: "def test(lst): lst.append(5) qilsak kop.append(5) ham ishlaydimi?", opts: ["Ha, chunki bitta ro'yxatga ishora qilmoqda", "Yo'q", "Xato", "0"], ans: 0},
    { q: "Bu mavzu nimaning asosi?", opts: ["Ma'lumotlar bilan xavfsiz ishlash va funksional dasturlashning", "Faqat dizayn", "CSS", "HTML"], ans: 0 }
];

finalQuestionBank[22] = [
    { q: "Noma'lum miqdordagi argumentlarni qabul qilish belgisi?", opts: ["*args (Yulduzcha va args)", "**kwargs", "all()", "infinity"], ans: 0 },
    { q: "*args funksiya ichida qanday turga aylanadi?", opts: ["Tuple", "List", "Dict", "Set"], ans: 0 },
    { q: "Ismlangan cheksiz argumentlarni qabul qiluvchi qurol?", opts: ["**kwargs", "*args", "dict()", "all()"], ans: 0 },
    { q: "**kwargs funksiya ichida qanday turga aylanadi?", opts: ["Dictionary (Lug'at)", "List", "Tuple", "String"], ans: 0 },
    { q: "Bitta funksiyada hamma parametrlar kelganda to'g'ri tartib?", opts: ["Oddiy, Default, *args, **kwargs", "**kwargs, *args, Oddiy", "Tartib ahamiyatsiz", "Faqat args"], ans: 0 },
    { q: "Tartib buzilsa Pythonda nima chiqadi?", opts: ["SyntaxError", "TypeError", "ValueError", "Ishlayveradi"], ans: 0 },
    { q: "def test(*sonlar): da sonlar nima bo'ladi?", opts: ["Tuple qopiga yig'iladi", "List", "Dict", "Int"], ans: 0 },
    { q: "kwargs dagi Keyword so'zi nimani anglatadi?", opts: ["Kalit so'zli ismlangan argumentlar", "Asosiy so'z", "Maxfiy", "Xato"], ans: 0 },
    { q: "*args dan keyin oddiy parametr yozish mumkinmi?", opts: ["Faqat Keyword argument sifatida berilishi shart", "Ha", "Yo'q", "Xato"], ans: 0 },
    { q: "def profil(**m): profil(ism='Ali') da m nima?", opts: ["{'ism': 'Ali'}", "['Ali']", "('Ali')", "Error"], ans: 0 },
    { q: "*args ga bitta ham argument bermasdan chaqirsak?", opts: ["Bo'sh tuple () qabul qiladi", "TypeError", "0", "None"], ans: 0 },
    { q: "Lug'at metodlari kwargs da ishlaydimi?", opts: ["Ha, .items(), .keys(), .values() ishlaydi", "Yo'q", "Xato", "Faqat list"], ans: 0 },
    { q: "Nima uchun *args va **kwargs kuchli hisoblanadi?", opts: ["Moslashuvchan (Flexible) va cheklovsiz bo'lgani uchun", "Tez ishlagani uchun", "Xotira tejamkor", "Shart emas"], ans: 0 },
    { q: "def f(*a, **b): f(1, 2, x=3) ishlaydimi?", opts: ["Ha, 1,2 a ga, x=3 b ga tushadi", "Yo'q", "SyntaxError", "TypeError"], ans: 0 },
    { q: "kwargs da kalit topilmasa get() ishlatsa bo'ladimi?", opts: ["Ha, m.get('kalit', 'yo'q')", "Yo'q", "Xato", "Listda ishlaydi"], ans: 0 },
    { q: "*args nima maqsadda ishlatiladi?", opts: ["Cheksiz pozitsion argumentlar uchun", "Lug'at uchun", "Fayl uchun", "Print uchun"], ans: 0 },
    { q: "kwargs da kalitlar qanday turda bo'ladi?", opts: ["String (Matn)", "Int", "List", "Boolean"], ans: 0 },
    { q: "def f(a, *b, c): da c qanday uzatiladi?", opts: ["Majburiy ravishda Keyword argument sifatida (c=5)", "Pozitsion", "Xohlagancha", "Berib bo'lmaydi"], ans: 0 },
    { q: "Python funksiyalarida overloading o'rnini nima bosadi?", opts: ["*args va **kwargs mexanizmi", "If lar", "Classlar", "Modullar"], ans: 0 },
    { q: "Bu mavzu nimaning cho'qqisi?", opts: ["Funksiyalar va moslashuvchanlikning", "Dizayn", "CSS", "HTML"], ans: 0 }
];

finalQuestionBank[23] = [
    { q: "Katta loyihani kichik fayllarga bo'lish nima deyiladi?", opts: ["Modullash (Modular programming)", "Spagetti kod", "Debugging", "Refactoring"], ans: 0 },
    { q: "Har qanday Python fayli (.py) nima hisoblanadi?", opts: ["Modul", "Kutubxona", "Server", "Baza"], ans: 0 },
    { q: "Modullar nima yordamida ulanadi?", opts: ["import so'zi", "connect", "link", "get"], ans: 0 },
    { q: "from math import sqrt nima qiladi?", opts: ["Math modulidan faqat sqrt funksiyasini olib keladi", "Hammasini", "Xato", "O'chiradi"], ans: 0 },
    { q: "Standart kutubxonalar nima?", opts: ["Python o'rnatilganda birga keladigan tayyor modullar", "Internetdan pulga olinadigan", "Viruslar", "Fayllar"], ans: 0 },
    { q: "random.randint(1, 10) nima beradi?", opts: ["1 dan 10 gacha tasodifiy son", "10", "O'nlik", "Xato"], ans: 0 },
    { q: "O'z modulimizni ulash uchun nima qilinadi?", opts: ["import yordamchi_fayl", "download", "link", "Xato"], ans: 0 },
    { q: "import matematika as m nima qiladi?", opts: ["Matematika moduliga 'm' deb qisqa laqab (alias) beradi", "O'chiradi", "Xato", "Kopaytiradi"], ans: 0 },
    { q: "Modullarning asosiy foydasi?", opts: ["Kodni tartibli, qisqa va bo'laklarga bo'lib boshqarish", "Sekinlashtirish", "Xotira olish", "Kerak emas"], ans: 0 },
    { q: "from math import * nima qiladi?", opts: ["Mathdagi hamma narsani olib keladi (name collision xavfi bor)", "Hech narsani", "Xato", "Faqat pi"], ans: 0 },
    { q: "Modul fayli qanday kengaytmaga ega bo'lishi shart?", opts: [".py", ".txt", ".js", ".html"], ans: 0 },
    { q: "math.pi nima qaytaradi?", opts: ["Pi sonini (3.1415...)", "3", "Xato", "None"], ans: 0 },
    { q: "Bitta papkada turgan faylni import qilishda papka nomi yoziladimi?", opts: ["Yo'q, faqat fayl nomi", "Ha", "C disk", "Xato"], ans: 0 },
    { q: "Tashqi kutubxonalar qanday o'rnatiladi?", opts: ["pip install komandasi orqali", "import orqali", "download", "Xato"], ans: 0 },
    { q: "PyPI nima?", opts: ["Python Package Index (Tashqi kutubxonalar ombori)", "Python sayti", "Github", "IDE"], ans: 0 },
    { q: "Modul ichida print bo'lsa import qilinganda nima bo'ladi?", opts: ["Import qilingan zahoti o'sha print ishlab ketadi", "Ishlamaydi", "Xato", "O'chadi"], ans: 0 },
    { q: "Standard kutubxonaga misol?", opts: ["math, random, datetime", "django, aiogram", "react", "flask"], ans: 0 },
    { q: "Modullash qaysi tamoyilga asoslanadi?", opts: ["Separation of Concerns (Vazifalarni ajratish)", "DRY", "OOP", "KISS"], ans: 0 },
    { q: "import math as m qilib m.sqrt(25) deyish mumkinmi?", opts: ["Ha, alias orqali ishlaydi", "Yo'q", "Xato", "0"], ans: 0 },
    { q: "Modullar dasturchiga nima beradi?", opts: ["Tayyor g'ildirakni qaytadan kashf qilmaslik imkonini", "Muammo", "Xato", "Sekinlik"], ans: 0 }
];

finalQuestionBank[24] = [
    { q: "Clean Code tamoyiliga ko'ra funksiya nechta vazifa bajarishi kerak?", opts: ["Faqat bitta aniq vazifani (Single Responsibility)", "10 ta", "Istalgancha", "Vazifasi yo'q"], ans: 0 },
    { q: "Refactoring nima degani?", opts: ["Kodni mantiqini o'zgartirmasdan, toza va tartibli holatga keltirish", "O'chirish", "Xato topish", "Ishlatish"], ans: 0 },
    { q: "Refactoring vaqtida dasturning ishlashi o'zgaradimi?", opts: ["Yo'q, tashqi ko'rinishdan xuddi avvalgidek ishlaydi", "Ha", "Buziladi", "Sekinlashadi"], ans: 0 },
    { q: "Local o'zgaruvchi qayerda yashaydi?", opts: ["Funksiya ichida", "Fayl boshida", "Internetda", "Global"], ans: 0 },
    { q: "Global o'zgaruvchini funksiya ichida o'zgartirish uchun nima shart?", opts: ["global kalit so'zi", "local", "change", "shart emas"], ans: 0 },
    { q: "Funksiya nomi qanday bo'lishi kerak?", opts: ["Mantiqiy, nima qilishini bildiruvchi fe'l", "x yoki y", "Juda uzun", "Raqam"], ans: 0 },
    { q: "Katta skriptni funksiyalarga bo'lish bu ... ?", opts: ["Refactoring", "SyntaxError", "Debugging", "Import"], ans: 0 },
    { q: "Single Responsibility prinsipi nimani bildiradi?", opts: ["Bitta funksiya faqat bitta ishni bajarishini", "Hamma ishni qilishini", "Xato qilmaslikni", "Print qilishni"], ans: 0 },
    { q: "Funksiya uzunligi qanday bo'lishi tavsiya etiladi?", opts: ["Iloji boricha qisqa (10-20 qator)", "1000 qator", "Cheksiz", "1 qator"], ans: 0 },
    { q: "Docstring qayerda yoziladi?", opts: ["def dan keyingi qatorda uchtalik qo'shtirnoqda", "Oxirida", "Fayl boshida", "Yozilmaydi"], ans: 0 },
    { q: "Return va print chalkashligining yechimi?", opts: ["Print ekranga chiqaradi, Return xotiraga qaytaradi deb bilish", "Ikkalasi bir narsa", "Print ishlatmaslik", "Return ishlatmaslik"], ans: 0 },
    { q: "Argument va Parametr farqi?", opts: ["Parametr def da yoziladi, Argument chaqirilganda beriladi", "Farqi yo'q", "Bir xil", "Teskari"], ans: 0 },
    { q: "Funksiya yordamida kodni qanday qilamiz?", opts: ["Tartibli, tushunarli va boshqarishga oson", "Sekin", "Xunuk", "Og'ir"], ans: 0 },
    { q: "Toza kod yozish kimning odati bo'lishi kerak?", opts: ["Professional dasturchining", "Boshlovchining", "Shart emas", "Robotning"], ans: 0 },
    { q: "help(funksiya) nima ko'rsatadi?", opts: ["Docstring yo'riqnomasini", "Xatoni", "Kod sonini", "Returnni"], ans: 0 },
    { q: "Kodlarni funksiyalarga bo'lish qanday foyda beradi?", opts: ["Qayta ishlatish (DRY) va xatolarni tez topish", "Kodni ko'paytiradi", "Sekinlashtiradi", "Foydasi yo'q"], ans: 0 },
    { q: "Funksiyadan chiqqan natijani saqlash kodi?", opts: ["res = funksiya()", "funksiya() = res", "print(funksiya)", "save"], ans: 0 },
    { q: "Global scope nima?", opts: ["Faylning istalgan joyidan ko'rinadigan hudud", "Funksiya ichi", "Terminal", "Xato"], ans: 0 },
    { q: "Local scope nima?", opts: ["Faqat funksiya ichidan ko'rinadigan izolyatsiya", "Hamma ko'radi", "Internet", "Server"], ans: 0 },
    { q: "Funksiyalar bo'yicha yakuniy xulosa nima?", opts: ["Dasturlashning yuragi va asosiy qurilish blokidir", "Keraksiz narsa", "Faqat o'yin uchun", "Eski usul"], ans: 0 }
];