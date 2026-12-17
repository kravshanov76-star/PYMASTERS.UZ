let courseLessons = [
            "00 BOSH SAHIFA", "01 KERAKLI DASTURLAR", "02 HELLO WORLD!", "03 PRINT(), SINTAKS VA ARIFMETIK AMALLAR", "04 O'ZGARUVCHILAR", "05 STRING (MATN)", "06 SONLAR", "07 LIST (RO'YXAT)", "08 RO'YXATLAR BILAN ISHLASH", "09 FOR TAKRORLASH OPERATORI", "10 IF-ELSE", "11 BIR NECHTA SHARTLARNI TEKSHIRISH", "12 XATOLAR BILAN ISHLASH", "13 GitHub PORTFOLIO", "14 LUG'AT BILAN TANISHUV", "15 LUG'AT ELEMENTLARI BILAN ISHLASH", "16 NESTING", "17 WHILE TSIKLI", "18 WHILE, RO'YXATLAR VA LUG'ATLAR", "19 FUNKSIYA", "20 QIYMAT QAYTARUVCHI FUNKSIYA", "21 FUNKSIYA VA RO'YXAT", "22 MOSLASHUVCHAN FUNKSIYA (*args, **kwargs)", "23 MODULLAR", "24 FUNKSIYALAR. SO'NGSO'Z", "25 \"SON TOPISH\" O'YINI", "26 \"SO'Z TOPISH\" O'YINI", "27 KIRILL-LOTIN TELEGRAM BOT", "28 KLASSLAR", "29 OBYEKTLAR BILAN ISHLASH", "30 VORISLIK VA POLIMORFIZM", "31 INKAPSULYATSIYA", "32 DUNDER METODLAR", "33 FAYLLAR BILAN ISHLASH", "34 JSON", "35 XATOLAR BILAN ISHLASH (TRY-EXCEPT)", "36 FUNKSIYANI TEKSHIRISH", "37 KLASSNI TEKSHIRISH", "38 PYTHON STANDART KUTUBXONASI", "39 PIP VA TASHQI KUTUBXONALAR", "40 SO'NGSO'Z VA KEYINGI QADAMLAR", "41 RegEx"
        ];
        let l = {}; let miniTests = {}; let finalQuestionBank = {}; let lessonMeta = {}; let codeBattles = {};

        const DEFAULT_HOME_HTML = `
<div class="max-w-5xl mx-auto">
    <div class="text-center mb-8 pt-2">
        <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-widest mb-4" style="background: rgba(59, 130, 246, 0.15); border: 1px solid rgba(59, 130, 246, 0.35); color: var(--accent);">
            <i class="fab fa-python"></i> PYMASTERS.UZ AKADEMIYASI
        </div>
        <h1 class="text-2xl sm:text-4xl font-black mb-3 tracking-tight" style="background-image: linear-gradient(90deg, #60a5fa, #34d399, #fbbf24); -webkit-background-clip: text; background-clip: text; color: transparent;">
            Python Dasturlash Tilini Qisqa, Lo'nda va Amaliy O'rganing!
        </h1>
        <p class="text-sm sm:text-base text-[var(--text-muted)] max-w-2xl mx-auto">
            Har bir mavzu qisqa tushuntirishlar, yakuniy test (Jazo shkalasi: 80% → 85% → 90% → 95% → 100% → 1 imkon) va <b class="text-amber-400">AI Bot bilan Kod Jangi</b> bilan mustahkamlanadi!
        </p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 mb-8">
        <div class="rounded-2xl p-5 sm:p-6" style="background: linear-gradient(135deg, rgba(37, 99, 235, 0.2), rgba(30, 41, 59, 0.85)); border: 1px solid rgba(59, 130, 246, 0.4);">
            <h3 class="text-base sm:text-lg font-extrabold text-blue-400 mb-2"><i class="fas fa-graduation-cap mr-2"></i> 1. Yakuniy Nazorat Testi &amp; Jazo Shkalasi</h3>
            <p class="text-xs sm:text-sm text-gray-300 m-0">O'tish bali 80% dan boshlanadi. Har yiqilganda 85%, 90%, 95%, 100% va oxirgi 1 imkon beriladi. Unda ham o'tolmasa dars qulflanib oldingi darsga qaytariladi.</p>
        </div>
        <div class="rounded-2xl p-5 sm:p-6" style="background: linear-gradient(135deg, rgba(245, 158, 11, 0.2), rgba(30, 41, 59, 0.85)); border: 1px solid rgba(245, 158, 11, 0.45);">
            <h3 class="text-base sm:text-lg font-extrabold text-amber-400 mb-2"><i class="fas fa-swords mr-2"></i> 2. AI Bot bilan Majburiy Kod Jangi</h3>
            <p class="text-xs sm:text-sm text-gray-300 m-0">2-darsdan boshlab yakuniy testdan o'tganingizdan so'ng Kod Jangi ochiladi. AI Botdan oldin kodingizni yozib g'alaba qozonmasangiz, keyingi darsga o'ta olmaysiz!</p>
        </div>
    </div>

    <div class="text-center mt-6">
        <button type="button" onclick="completeLessonMastery(0)" class="px-8 sm:px-10 py-3.5 sm:py-4 rounded-2xl text-white font-extrabold text-sm sm:text-base uppercase tracking-wider cursor-pointer transition transform hover:-translate-y-0.5 shadow-xl" style="background: linear-gradient(135deg, #10b981, #059669); border: none;">
            KURSNI BOSHLASH <i class="fas fa-rocket ml-2"></i>
        </button>
    </div>
</div>`;
        l[0] = DEFAULT_HOME_HTML;

        const BUILTIN_SHORT_LESSONS = {
            12: `
<h1>12. Xatolar bilan ishlash (Sintaksis va Mantiqiy xatolar)</h1>
<p>Dasturlashda xato qilish — tabiiy jarayon. Python xatolarni <strong>3 ta asosiy turga</strong> ajratadi:</p>
<ul>
    <li><strong>SyntaxError</strong> — imlo yoki tinish belgisi xatosi (masalan, qavs yoki ikki nuqta <code>:</code> unutilganda).</li>
    <li><strong>IndentationError</strong> — bo'sh joy (Tab / 4 ta probel) noto'g'ri tashlanganda.</li>
    <li><strong>Runtime / Mantiqiy xatolar</strong> — <code>NameError</code> (o'zgaruvchi topilmadi), <code>TypeError</code> (tur mos emas), <code>ZeroDivisionError</code> (nolga bo'lish).</li>
</ul>
<pre><code># Noto'g'ri: print("Salom"  -> SyntaxError
# To'g'ri:
son = 10
if son > 5:
    print("Katta son:", son)</code></pre>
<blockquote><strong>💡 Qoida:</strong> Xato chiqqanda terminaldagi eng oxirgi qatorni o'qing — Python xato turi va qator raqamini aniq ko'rsatadi.</blockquote>`,
            24: `
<h1>24. Funksiyalar. So'ngso'z va Toza Kod (Clean Code)</h1>
<p>Funksiyalar dasturni kichik, qayta ishlatiladigan bo'laklarga ajratadi. Professional dasturchi quyidagi <strong>3 qoidaga</strong> amal qiladi:</p>
<ul>
    <li><strong>Aniq nomlash:</strong> Funksiya nomi fe'l bilan boshlansin (masalan, <code>hisobla_yigindi()</code>, <code>foydalanuvchi_ol()</code>).</li>
    <li><strong>Bitta vazifa:</strong> Har bir funksiya faqat bitta aniq ishni bajarsin.</li>
    <li><strong>Qisqa docstring:</strong> Funksiya nima qilishini 1 qator izoh bilan yozing.</li>
</ul>
<pre><code>def kvadrat_hisobla(son: int) -> int:
    """Berilgan sonning kvadratini qaytaradi."""
    return son ** 2

print(kvadrat_hisobla(6))  # Natija: 36</code></pre>
<blockquote><strong>🚀 Tabriklaymiz!</strong> Siz funksiyalar bo'limini yakunladingiz. Endi yakuniy test va Kod Jangida kuchingizni sinang!</blockquote>`
        };

        function getLessonBattleData(idx) {
            if (codeBattles[idx] && codeBattles[idx].title) return codeBattles[idx];
            const presets = {
                2: { title: "2-Dars Jangi: Hello World!", desc: "Ekranga Hello World! matnini chiqaring.", starter: "print('')", botCode: "# Birinchi dastur\nprint('Hello World!')", tests: "=> Hello World!", time: 90, xp: 40 },
                3: { title: "3-Dars Jangi: Arifmetik hisob", desc: "15 va 27 sonlarining yig'indisini ekranga chiqaring.", starter: "# 15 + 27 natijasini chiqaring\n", botCode: "# Arifmetik amal\na = 15\nb = 27\nprint(a + b)", tests: "=> 42", time: 100, xp: 50 },
                4: { title: "4-Dars Jangi: O'zgaruvchilar", desc: "a = 8 va b = 5 o'zgaruvchilarini ochib, ularning ko'paytmasini ekranga chiqaring.", starter: "a = 8\nb = 5\n", botCode: "a = 8\nb = 5\nnatija = a * b\nprint(natija)", tests: "=> 40", time: 110, xp: 50 },
                5: { title: "5-Dars Jangi: String metodlari", desc: "Berilgan 'python' so'zini katta harflarda (PYTHON) ekranga chiqaring.", starter: "til = 'python'\n", botCode: "til = 'python'\nkatta = til.upper()\nprint(katta)", tests: "=> PYTHON", time: 110, xp: 50 },
                12: { title: "12-Dars Jangi: Xatoni tuzating!", desc: "Quyidagi koddagi sintaksis va tur xatosini tuzating, natija 25 chiqsin.", starter: "x = '20'\ny = 5\nprint(int(x) + y", botCode: "# Xatolar tuzatildi\nx = '20'\ny = 5\nprint(int(x) + y)", tests: "=> 25", time: 120, xp: 70 },
                24: { title: "24-Dars Jangi: Funksiya ustasi", desc: "ikkiga_kopaytir(n) funksiyasini yozing va 9 soni uchun natijani (18) ekranga chiqaring.", starter: "def ikkiga_kopaytir(n):\n    pass\n\nprint(ikkiga_kopaytir(9))", botCode: "def ikkiga_kopaytir(n):\n    return n * 2\n\nprint(ikkiga_kopaytir(9))", tests: "=> 18", time: 140, xp: 80 }
            };
            if (presets[idx]) return presets[idx];
            const cleanName = (courseLessons[idx] || `${idx}-dars`).replace(/^\d+\s*/, '');
            return {
                title: `${idx}-Dars Kod Jangi: ${cleanName}`,
                desc: `Ushbu mavzu (${cleanName}) bo'yicha tezkor Python dasturini yozing va ekranga 'TAYYOR' so'zini chiqaring.`,
                starter: `# ${cleanName} - Kod Jangi\n`,
                botCode: `# ${cleanName} yechimi\nholat = "TAYYOR"\nprint(holat)`,
                tests: "=> TAYYOR",
                time: 120,
                xp: 50
            };
        }
