let activeLesson = 0; let pyodide = null; let currentUser = ""; let isAdmin = false; let isSuperAdmin = false; let allUsersData = {};
        let activeAdminChatUser = ""; let CURRENT_ADMIN_NAME = localStorage.getItem('pyMastersAdminName') || "admin";
        let adminChartInstance = null; let progressChartInstance = null;
        let globalLatestOutput = "";
        let studioSelectedIdx = 0; let studioQuill = null; let studioDirty = false; let isStudioLoading = false;
        let activeTestPoolSection = 'final';
        let codeEditorCM = null; let isProgrammaticCodeUpdate = false;

        let workspaceFiles = { "main.py": "" };
        let activeFileName = "main.py";

        let debugSteps = []; let currentDebugStepIdx = 0; let stepLineHandle = null; let stepAutoInterval = null;
        let terminalInputResolver = null;

        let activeBattleLessonIdx = 2;
        let battleTimerInterval = null;
        let battleSecondsLeft = 120;
        let battleTotalSeconds = 120;
        let battleBotTypingInterval = null;

        const PENALTY_THRESHOLDS = [80, 85, 90, 95, 100, 100];
        const DEFAULT_MOD_PERMS = { studio: true, users: true, inbox: true, ai: true, notify: false };

        function isLessonFinalPassed(idx, udata = null) {
            if (isAdmin) return true;
            if (idx <= 1) return true;
            const bankSize = (finalQuestionBank[idx] || []).length;
            if (bankSize === 0) return true;
            const u = udata || allUsersData[currentUser] || {};
            ensureUserMasteryStructs(u);
            return u.passedFinalLessons.includes(idx) || u.completedLessons.includes(idx);
        }

        function isLessonBattleWon(idx, udata = null) {
            if (isAdmin) return true;
            if (idx <= 1) return true;
            const u = udata || allUsersData[currentUser] || {};
            ensureUserMasteryStructs(u);
            return u.wonBattles.includes(idx) || u.completedLessons.includes(idx);
        }

        function logAuditAction(actionText) {
            let audits = JSON.parse(localStorage.getItem('pyMastersAuditLogs')) || [];
            audits.unshift({
                actor: currentUser || CURRENT_ADMIN_NAME,
                action: actionText,
                time: new Date().toLocaleString('uz-UZ')
            });
            if (audits.length > 80) audits = audits.slice(0, 80);
            localStorage.setItem('pyMastersAuditLogs', JSON.stringify(audits));
        }

        function renderAuditLogs() {
            const box = document.getElementById('audit-logs-list');
            if (!box) return;
            const audits = JSON.parse(localStorage.getItem('pyMastersAuditLogs')) || [];
            box.innerHTML = audits.length
                ? audits.map(a => `<div class="p-3 rounded-xl bg-slate-900/80 border border-white/5 flex flex-wrap justify-between items-center gap-2 text-xs"><div><span class="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold mr-2">${escapeHtml(a.actor)}</span><span class="text-gray-200">${escapeHtml(a.action)}</span></div><span class="text-gray-500 font-code">${escapeHtml(a.time)}</span></div>`).join('')
                : '<div class="text-center text-gray-500 text-xs py-8">Hozircha admin harakatlari jurnali bo\'sh</div>';
        }
        function clearAuditLogs() {
            if (!confirm("Audit jurnalini tozalaysizmi?")) return;
            localStorage.removeItem('pyMastersAuditLogs');
            renderAuditLogs();
        }

        function getPenaltyStatus(udata, lessonIdx) {
            ensureUserMasteryStructs(udata);
            const fails = parseInt(udata.penaltyFails[lessonIdx]) || 0;
            const isFinalLocked = !!udata.lockedFinals[lessonIdx];
            const clampedStep = Math.min(fails, PENALTY_THRESHOLDS.length - 1);
            const requiredPct = PENALTY_THRESHOLDS[clampedStep];
            const isLastChance = (fails === 5);
            const remainingAttempts = Math.max(0, 6 - fails);
            return {
                fails, requiredPct, isLastChance, remainingAttempts, isFinalLocked,
                stepLabel: isLastChance ? "⚠️ OXIRGI 1 IMKON (100%)" : `${fails + 1}-urinish • Talab: ${requiredPct}%`
            };
        }

        function escapeHtml(str) {
            return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
        }
        function getUserWorkspaceStorageKey(uname, lIdx) { return `saved_workspace_${uname}_lesson_${lIdx}`; }

        function setWorkspaceMode(openWorkspace) {
            const label = document.getElementById('top-workspace-label');
            if (openWorkspace) {
                document.body.classList.add('workspace-mode');
                if (label) label.innerText = 'Darslik';
                if (codeEditorCM) setTimeout(() => codeEditorCM.refresh(), 50);
            } else {
                document.body.classList.remove('workspace-mode');
                if (label) label.innerText = 'Pyodide';
            }
        }
        function toggleWorkspaceMode() { setWorkspaceMode(!document.body.classList.contains('workspace-mode')); }

        function openOnlineBattleComingSoon() {
            const targetIdx = activeLesson >= 2 ? activeLesson : 2;
            const practiceBtn = document.getElementById('soon-practice-btn');
            if (practiceBtn) {
                const canPractice = isLessonFinalPassed(targetIdx);
                if (canPractice) {
                    practiceBtn.disabled = false;
                    practiceBtn.className = "flex-1 bg-gradient-to-r from-amber-500 to-red-600 hover:from-amber-400 hover:to-red-500 text-white font-extrabold py-3 rounded-xl text-sm shadow-lg";
                    practiceBtn.innerHTML = `<i class="fas fa-robot mr-1.5"></i> ${targetIdx}-dars AI Bot mashqi`;
                    practiceBtn.onclick = () => { closeOnlineBattleComingSoon(); openCodeBattleModal(targetIdx, 'lesson'); };
                } else {
                    practiceBtn.disabled = true;
                    practiceBtn.className = "flex-1 bg-slate-800/70 text-gray-500 border border-white/10 font-bold py-3 rounded-xl text-xs cursor-not-allowed";
                    practiceBtn.innerHTML = `<i class="fas fa-lock mr-1.5"></i> Avval ${targetIdx}-dars yakuniy testini yeching`;
                    practiceBtn.onclick = null;
                }
            }
            const mod = document.getElementById('online-battle-soon-modal');
            mod.classList.remove('hidden'); mod.classList.add('flex');
        }
        function closeOnlineBattleComingSoon() {
            const mod = document.getElementById('online-battle-soon-modal');
            mod.classList.add('hidden'); mod.classList.remove('flex');
        }

        // ================= YAKUNIY TESTDAN KEYINGI AI BOT KOD JANGI =================
        function openCodeBattleModal(lessonIdx = null, mode = 'lesson') {
            const idx = (lessonIdx !== null && lessonIdx >= 2) ? lessonIdx : (activeLesson >= 2 ? activeLesson : 2);
            if (idx <= 1) {
                alert("ℹ️ 01-darsda Kod Jangi mavjud emas.");
                return;
            }
            if (!isLessonFinalPassed(idx)) {
                alert(`🔒 Kod Jangi qulflangan! Avval ${idx}-darsning Yakuniy Nazorat Testini muvaffaqiyatli yeching.`);
                return;
            }
            activeBattleLessonIdx = idx;
            const battle = getLessonBattleData(idx);

            document.getElementById('battle-modal-title').innerText = `⚔️ ${idx}-DARS KOD JANGI • ${battle.title}`;
            document.getElementById('battle-modal-subtitle').innerText = `AI Bot "${courseLessons[idx]}" mavzusi bo'yicha yechim kodini jonli yozmoqda — undan tezroq bajaring!`;

            battleTotalSeconds = parseInt(battle.time) || 120;
            battleSecondsLeft = battleTotalSeconds;
            updateBattleTimerUI();

            const botTargetCode = battle.botCode || `# ${battle.title}\nprint("TAYYOR")`;

            const body = document.getElementById('battle-arena-body');
            body.innerHTML = `
                <div class="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                    <div class="bg-slate-900/90 border border-blue-500/40 rounded-2xl p-3.5 sm:p-4">
                        <div class="flex justify-between items-center mb-2">
                            <span class="font-extrabold text-xs sm:text-sm text-blue-400"><i class="fas fa-user-astronaut mr-1.5"></i> Siz (${escapeHtml(currentUser || 'Jangchi')})</span>
                            <span id="battle-my-status" class="text-[11px] sm:text-xs font-bold text-gray-400">Kod yozilmoqda...</span>
                        </div>
                        <div class="w-full h-2.5 bg-slate-950 rounded-full overflow-hidden">
                            <div id="battle-my-bar" class="h-full bg-gradient-to-r from-blue-500 to-emerald-400 transition-all duration-300" style="width: 10%"></div>
                        </div>
                    </div>
                    <div class="bg-slate-900/90 border border-amber-500/40 rounded-2xl p-3.5 sm:p-4">
                        <div class="flex justify-between items-center mb-2">
                            <span class="font-extrabold text-xs sm:text-sm text-amber-400"><i class="fas fa-robot mr-1.5"></i> AI Bot (Raqib)</span>
                            <span id="battle-opp-status" class="text-[11px] sm:text-xs font-bold text-amber-300">0% yozdi</span>
                        </div>
                        <div class="w-full h-2.5 bg-slate-950 rounded-full overflow-hidden">
                            <div id="battle-opp-bar" class="h-full bg-gradient-to-r from-amber-500 to-red-500 transition-all duration-300" style="width: 0%"></div>
                        </div>
                    </div>
                </div>
                <div class="bg-gradient-to-r from-amber-500/15 to-slate-900 border border-amber-500/35 rounded-2xl p-4 sm:p-5">
                    <div class="flex flex-wrap justify-between items-center gap-2 mb-2">
                        <h4 class="text-sm sm:text-lg font-black text-amber-300 m-0">${escapeHtml(battle.title)}</h4>
                        <span class="text-[11px] sm:text-xs font-black px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40">+${battle.xp || 50} ball • ${battleTotalSeconds}s</span>
                    </div>
                    <p class="text-xs sm:text-sm text-gray-200 m-0 leading-relaxed">${escapeHtml(battle.desc)}</p>
                </div>
                <div class="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-4 flex-1">
                    <div class="lg:col-span-5 flex flex-col bg-slate-950 border border-blue-500/30 rounded-2xl overflow-hidden">
                        <div class="px-3 sm:px-4 py-2 bg-slate-900 border-b border-white/10 flex justify-between items-center">
                            <span class="text-xs font-code font-bold text-emerald-400"><i class="fab fa-python mr-1"></i> sizning_kodingiz.py</span>
                            <div class="flex gap-1.5">
                                <button type="button" onclick="runBattleCode(false)" class="bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold px-2.5 py-1.5 rounded-lg"><i class="fas fa-play text-emerald-400 mr-1"></i> Sinash</button>
                                <button type="button" onclick="runBattleCode(true)" class="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-extrabold px-3 py-1.5 rounded-lg shadow-lg"><i class="fas fa-bolt mr-1"></i> TOPSHIRISH</button>
                            </div>
                        </div>
                        <textarea id="battle-code-input" rows="8" spellcheck="false" oninput="document.getElementById('battle-my-bar').style.width = Math.min(90, 10 + this.value.length * 1.5) + '%'" class="w-full flex-1 bg-slate-950 text-emerald-300 font-code text-sm p-3.5 outline-none resize-none min-h-[160px]">${escapeHtml(battle.starter || '')}</textarea>
                    </div>
                    <div class="lg:col-span-4 flex flex-col bg-slate-950 border border-amber-500/35 rounded-2xl overflow-hidden">
                        <div class="px-3 sm:px-4 py-2 bg-slate-900 border-b border-amber-500/25 flex justify-between items-center">
                            <span class="text-xs font-code font-bold text-amber-400"><i class="fas fa-robot mr-1"></i> ai_bot_yechimi.py</span>
                            <span id="bot-typing-badge" class="text-[10px] font-black px-2 py-0.5 rounded bg-amber-500/20 text-amber-300">Yozmoqda...</span>
                        </div>
                        <pre id="battle-bot-live-code" class="m-0 p-3.5 font-code text-xs sm:text-sm text-amber-200/90 flex-1 overflow-y-auto whitespace-pre-wrap leading-relaxed bg-[#080b12] min-h-[120px]"></pre>
                    </div>
                    <div class="lg:col-span-3 flex flex-col bg-slate-950 border border-white/15 rounded-2xl overflow-hidden">
                        <div class="px-3 sm:px-4 py-2 bg-slate-900 border-b border-white/10 text-xs font-bold text-gray-300"><i class="fas fa-vial text-blue-400 mr-1"></i> Jang Hakami</div>
                        <div id="battle-output-box" class="p-3.5 font-code text-xs text-gray-300 flex-1 overflow-y-auto whitespace-pre-wrap min-h-[110px]">AI Bot mavzuga oid kodni yozishni boshladi! Tezroq o'z yechimingizni yozib "TOPSHIRISH" tugmasini bosing.</div>
                    </div>
                </div>`;

            document.getElementById('code-battle-modal').classList.add('active');
            startBattleTimersAndBotTyping(botTargetCode, battleTotalSeconds);
        }

        function updateBattleTimerUI() {
            const m = String(Math.floor(Math.max(0, battleSecondsLeft) / 60)).padStart(2, '0');
            const s = String(Math.max(0, battleSecondsLeft) % 60).padStart(2, '0');
            const el = document.getElementById('battle-timer-display');
            if (el) {
                el.innerText = `${m}:${s}`;
                el.className = battleSecondsLeft <= 15 ? "font-code font-black text-sm sm:text-base text-red-400 animate-pulse" : "font-code font-black text-sm sm:text-base text-amber-300";
            }
        }

        function startBattleTimersAndBotTyping(botCode, totalSec) {
            if (battleTimerInterval) clearInterval(battleTimerInterval);
            if (battleBotTypingInterval) clearInterval(battleBotTypingInterval);
            const totalChars = botCode.length; let charIdx = 0;
            const typingDurationMs = Math.max(12000, totalSec * 820);
            const charIntervalMs = Math.max(45, Math.floor(typingDurationMs / Math.max(1, totalChars)));

            battleBotTypingInterval = setInterval(() => {
                const codeBox = document.getElementById('battle-bot-live-code');
                const oppBar = document.getElementById('battle-opp-bar');
                const oppSt = document.getElementById('battle-opp-status');
                const badge = document.getElementById('bot-typing-badge');
                if (charIdx < totalChars) {
                    charIdx++;
                    const pct = Math.min(100, Math.round((charIdx / totalChars) * 100));
                    if (codeBox) codeBox.innerHTML = escapeHtml(botCode.slice(0, charIdx)) + '<span class="bot-typing-cursor"></span>';
                    if (oppBar) oppBar.style.width = pct + '%';
                    if (oppSt) oppSt.innerText = `${pct}% yozdi`;
                } else {
                    clearInterval(battleBotTypingInterval);
                    if (codeBox) codeBox.innerHTML = escapeHtml(botCode);
                    if (badge) { badge.innerText = "✅ TAYYOR!"; badge.className = "text-[10px] font-black px-2 py-0.5 rounded bg-red-500/25 text-red-300"; }
                    if (oppSt) oppSt.innerText = "100% — Bot tugatdi!";
                }
            }, charIntervalMs);

            battleTimerInterval = setInterval(() => {
                battleSecondsLeft--;
                updateBattleTimerUI();
                if (battleSecondsLeft <= 0) {
                    clearInterval(battleTimerInterval); clearInterval(battleBotTypingInterval);
                    const box = document.getElementById('battle-output-box');
                    if (box) box.innerHTML = `<div class="p-3 rounded-xl bg-red-500/20 border border-red-500/40 text-red-300 font-bold">⏰ Vaqt tugadi! AI Bot yechimni topshirib g'olib bo'ldi. Keyingi darsga o'tish uchun jangda g'alaba qozonishingiz shart!<br><br><button type="button" onclick="openCodeBattleModal(${activeBattleLessonIdx}, 'lesson')" class="mt-2 bg-red-600 text-white px-3 py-1.5 rounded-lg text-xs font-extrabold">Qayta bellashish</button></div>`;
                }
            }, 1000);
        }

        function closeCodeBattleModal() {
            if (battleTimerInterval) clearInterval(battleTimerInterval);
            if (battleBotTypingInterval) clearInterval(battleBotTypingInterval);
            document.getElementById('code-battle-modal').classList.remove('active');
        }

        async function runBattleCode(isSubmit) {
            if (!pyodide) { alert("Python muhiti yuklanmoqda..."); return; }
            const code = document.getElementById('battle-code-input').value;
            const outBox = document.getElementById('battle-output-box');
            const battle = getLessonBattleData(activeBattleLessonIdx);
            outBox.innerHTML = '<span class="text-blue-400">⏳ Kod tekshirilmoqda...</span>';
            const testLines = (battle.tests || '').split('\n').map(x => x.trim()).filter(Boolean);
            let allPassed = true; let report = [];
            try {
                for (let i = 0; i < Math.max(1, testLines.length); i++) {
                    const line = testLines[i] || "=> TAYYOR";
                    const parts = line.split('=>');
                    const inVal = parts.length > 1 ? parts[0].trim() : "";
                    const expVal = (parts.length > 1 ? parts[1] : parts[0]).trim();
                    const runner = `import io, sys\n_buf = io.StringIO()\n_old_out = sys.stdout\nsys.stdout = _buf\n_inputs = ${JSON.stringify(inVal ? inVal.split(',') : [])}\ndef input(prompt=""):\n    return _inputs.pop(0).strip() if _inputs else ""\ntry:\n    exec(${JSON.stringify(code)}, {"__name__": "__main__", "input": input})\nfinally:\n    sys.stdout = _old_out\n_buf.getvalue().strip()`;
                    const actual = String(await pyodide.runPythonAsync(runner)).trim();
                    if (actual === expVal) report.push(`✅ Test #${i + 1}: O'tdi! (Natija: ${actual})`);
                    else { allPassed = false; report.push(`❌ Test #${i + 1}: Xato!\n   Kutilgan: ${expVal}\n   Sizniki: ${actual || "(bo'sh)"}`); }
                }
                outBox.innerHTML = report.join('\n\n');
                if (allPassed && isSubmit) {
                    if (battleTimerInterval) clearInterval(battleTimerInterval);
                    if (battleBotTypingInterval) clearInterval(battleBotTypingInterval);
                    document.getElementById('battle-my-bar').style.width = '100%';
                    document.getElementById('battle-my-status').innerHTML = '<span class="text-emerald-400 font-black">🏆 G\'OLIB!</span>';
                    if (currentUser && allUsersData[currentUser]) {
                        ensureUserMasteryStructs(allUsersData[currentUser]);
                        if (!allUsersData[currentUser].wonBattles.includes(activeBattleLessonIdx)) allUsersData[currentUser].wonBattles.push(activeBattleLessonIdx);
                        localStorage.setItem('pyMastersAllUsers', JSON.stringify(allUsersData));
                        logLiveEvent(currentUser, 'code', `${activeBattleLessonIdx}-dars Kod Jangida AI Bot ustidan g'alaba qozondi!`);
                    }
                    outBox.innerHTML += `\n\n<div class="p-3 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 font-bold text-center mt-3">🏆 G'ALABA! Keyingi dars ochildi (+${battle.xp || 50} ball)!</div>`;
                    if (activeBattleLessonIdx === activeLesson && activeLesson >= 2) {
                        setTimeout(() => { closeCodeBattleModal(); completeLessonMastery(activeLesson); }, 1300);
                    }
                }
            } catch (err) { outBox.innerHTML = `<span class="text-red-400">⚠️ Xatolik:\n${escapeHtml(String(err))}</span>`; }
        }

        // ================= INTERAKTIV TERMINAL =================
        function appendTerminalLine(text, color = '#10b981') {
            const term = document.getElementById('terminal-output'); if (!term) return;
            const line = document.createElement('div'); line.style.color = color; line.textContent = text;
            term.appendChild(line); term.scrollTop = term.scrollHeight;
        }
        function requestTerminalUserInput(promptText) {
            return new Promise((resolve) => {
                if (promptText) appendTerminalLine(String(promptText), '#fbbf24');
                const row = document.getElementById('terminal-input-row');
                const sign = document.getElementById('terminal-prompt-sign');
                const inp = document.getElementById('terminal-cmd-input');
                row.classList.add('awaiting-input'); sign.innerText = 'INPUT >'; inp.value = ''; inp.focus();
                terminalInputResolver = resolve;
            });
        }
        function handleTerminalKeyDown(e) { if (e.key === 'Enter') { e.preventDefault(); submitTerminalInput(); } }
        async function submitTerminalInput() {
            const inp = document.getElementById('terminal-cmd-input');
            const row = document.getElementById('terminal-input-row');
            const sign = document.getElementById('terminal-prompt-sign');
            const val = inp.value;
            if (terminalInputResolver) {
                const resolver = terminalInputResolver; terminalInputResolver = null;
                row.classList.remove('awaiting-input'); sign.innerText = '>>>'; inp.value = '';
                appendTerminalLine('> ' + val, '#f8fafc'); resolver(val); return;
            }
            const cmd = val.trim(); if (!cmd) return; inp.value = '';
            if (cmd === 'clear' || cmd === 'cls') { clearTerminal(); return; }
            appendTerminalLine('>>> ' + cmd, '#60a5fa');
            if (!pyodide) return;
            try { await pyodide.runPythonAsync(`import ast\n_c=${JSON.stringify(cmd)}\ntry:\n _r=eval(compile(ast.parse(_c,mode='eval'),'<t>','eval'))\n if _r is not None: print(repr(_r))\nexcept SyntaxError:\n exec(compile(_c,'<t>','exec'))`); }
            catch (err) { appendTerminalLine(String(err), '#ef4444'); }
        }

        // ================= 7 TA DIZAYN MAVZUSI =================
        const DESIGN_THEMES = {
            midnight:  { label: "Midnight Blue", short: "Midnight", swatch: "linear-gradient(135deg, #090d16, #3b82f6)", cmTheme: "dracula" },
            cyberpunk: { label: "Cyberpunk Neon", short: "Cyberpunk", swatch: "linear-gradient(135deg, #0b0416, #d946ef)", cmTheme: "dracula" },
            emerald:   { label: "Emerald Matrix", short: "Emerald", swatch: "linear-gradient(135deg, #04110b, #10b981)", cmTheme: "monokai" },
            gold:      { label: "Royal Gold", short: "Gold", swatch: "linear-gradient(135deg, #110e08, #f59e0b)", cmTheme: "monokai" },
            ocean:     { label: "Ocean Breeze", short: "Ocean", swatch: "linear-gradient(135deg, #06141f, #06b6d4)", cmTheme: "dracula" },
            crimson:   { label: "Sunset Crimson", short: "Crimson", swatch: "linear-gradient(135deg, #14070a, #f43f5e)", cmTheme: "monokai" },
            nordic:    { label: "Nordic Frost (Oq)", short: "Nordic", swatch: "linear-gradient(135deg, #f8fafc, #2563eb)", cmTheme: "eclipse" }
        };
        function renderUserThemeMenu() {
            const listEl = document.getElementById('user-theme-list'); if (!listEl) return;
            const currentKey = localStorage.getItem('pyMastersDesignTheme') || 'midnight';
            listEl.innerHTML = Object.entries(DESIGN_THEMES).map(([key, info], idx) => `
                <div class="user-theme-opt ${key === currentKey ? 'active' : ''}" onclick="setDesignTheme('${key}')">
                    <div class="flex items-center gap-2.5"><span class="w-4 h-4 rounded-full border border-white/30" style="background: ${info.swatch};"></span><span>${idx + 1}. ${escapeHtml(info.label)}</span></div>
                    ${key === currentKey ? '<i class="fas fa-check text-emerald-400 text-xs"></i>' : ''}
                </div>`).join('');
        }
        function toggleUserThemeMenu(e) { if (e) e.stopPropagation(); renderUserThemeMenu(); document.getElementById('user-theme-dropdown').classList.toggle('open'); }
        document.addEventListener('click', () => document.getElementById('user-theme-dropdown')?.classList.remove('open'));
        function setDesignTheme(themeKey) {
            if (!DESIGN_THEMES[themeKey]) themeKey = 'midnight';
            document.body.className = 'theme-' + themeKey + (themeKey === 'nordic' ? ' light-mode' : '');
            localStorage.setItem('pyMastersDesignTheme', themeKey);
            const lbl = document.getElementById('current-theme-label'); if (lbl) lbl.innerText = DESIGN_THEMES[themeKey].short;
            if (codeEditorCM) codeEditorCM.setOption("theme", DESIGN_THEMES[themeKey].cmTheme);
            document.getElementById('user-theme-dropdown')?.classList.remove('open');
        }
        function applyTheme() { setDesignTheme(localStorage.getItem('pyMastersDesignTheme') || 'midnight'); }

        // ================= KO'P FAYL VA QADAMMA-QADAM =================
        function syncWorkspaceToStorage() {
            if (!currentUser) return;
            workspaceFiles[activeFileName] = getEditorCode();
            localStorage.setItem(getUserWorkspaceStorageKey(currentUser, activeLesson), JSON.stringify({ activeFile: activeFileName, files: workspaceFiles }));
        }
        function syncWorkspaceToPyodideFS() {
            if (!pyodide) return;
            workspaceFiles[activeFileName] = getEditorCode();
            for (const [fname, content] of Object.entries(workspaceFiles)) { try { pyodide.FS.writeFile(fname, content || "", { encoding: "utf8" }); } catch (e) {} }
        }
        function renderFileTabs() {
            const bar = document.getElementById('file-tabs-bar'); if (!bar) return; bar.innerHTML = '';
            Object.keys(workspaceFiles).forEach(fname => {
                const tab = document.createElement('div');
                tab.className = `file-tab ${fname === activeFileName ? 'active' : ''}`;
                tab.onclick = () => { workspaceFiles[activeFileName] = getEditorCode(); activeFileName = fname; setEditorCode(workspaceFiles[fname], true); renderFileTabs(); };
                tab.innerHTML = `<i class="fab fa-python text-blue-400"></i> <span>${escapeHtml(fname)}</span>`;
                bar.appendChild(tab);
            });
            const addBtn = document.createElement('button'); addBtn.type = 'button'; addBtn.className = 'add-file-btn'; addBtn.innerHTML = '<i class="fas fa-plus"></i> Fayl';
            addBtn.onclick = () => { let name = prompt("Fayl nomi:", "utils.py"); if (name) { workspaceFiles[name] = ""; activeFileName = name; setEditorCode("", true); renderFileTabs(); } };
            bar.appendChild(addBtn);
            document.getElementById('active-file-label').innerText = activeFileName;
        }

        function clearStepLineHighlight() {
            if (codeEditorCM && stepLineHandle !== null) { codeEditorCM.removeLineClass(stepLineHandle, "background", "cm-step-line"); stepLineHandle = null; }
        }
        function closeStepVisualizer() {
            if (stepAutoInterval) { clearInterval(stepAutoInterval); stepAutoInterval = null; }
            clearStepLineHighlight(); debugSteps = [];
            document.getElementById('step-debugger-bar')?.classList.remove('active');
        }
        async function startStepByStepVisualizer() {
            if (!pyodide) return;
            closeStepVisualizer();
            const code = getEditorCode();
            const tracerScript = `import sys, json\n_s=[]\ndef _t(f,e,a):\n if f.f_code.co_filename=="<string>" and e=="line" and len(_s)<200:\n  _s.append({"line":f.f_lineno,"func":f.f_code.co_name,"vars":{k:repr(v) for k,v in f.f_locals.items() if not k.startswith("_")}})\n return _t\nsys.settrace(_t)\ntry: exec(compile(${JSON.stringify(code)},"<string>","exec"),{"__name__":"__main__"})\nexcept Exception as e: pass\nfinally: sys.settrace(None)\njson.dumps(_s)`;
            const raw = await pyodide.runPythonAsync(tracerScript);
            debugSteps = JSON.parse(raw) || [];
            if (!debugSteps.length) return;
            currentDebugStepIdx = 0;
            document.getElementById('step-debugger-bar').classList.add('active');
            renderCurrentDebugStep();
        }
        function renderCurrentDebugStep() {
            const step = debugSteps[currentDebugStepIdx]; if (!step) return;
            document.getElementById('step-counter-label').innerText = `${currentDebugStepIdx + 1} / ${debugSteps.length}`;
            document.getElementById('step-line-info').innerText = `• ${step.line}-qator`;
            clearStepLineHighlight();
            if (codeEditorCM && step.line - 1 >= 0) stepLineHandle = codeEditorCM.addLineClass(step.line - 1, "background", "cm-step-line");
            const varsBox = document.getElementById('step-vars-box');
            const entries = Object.entries(step.vars || {});
            varsBox.innerHTML = entries.length ? entries.map(([k, v]) => `<span class="px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-[11px]"><b>${escapeHtml(k)}</b> = ${escapeHtml(v)}</span>`).join('') : '<span class="text-gray-500 text-xs">O\'zgaruvchi yo\'q</span>';
        }
        function stepMove(d) { const n = currentDebugStepIdx + d; if (n >= 0 && n < debugSteps.length) { currentDebugStepIdx = n; renderCurrentDebugStep(); } }
        function toggleStepAutoPlay() {
            if (stepAutoInterval) { clearInterval(stepAutoInterval); stepAutoInterval = null; }
            else stepAutoInterval = setInterval(() => stepMove(1), 900);
        }

        // ================= JONLI FAOLLIK =================
        function logLiveEvent(user, type, text) {
            if (!user || user.toLowerCase() === CURRENT_ADMIN_NAME.toLowerCase()) return;
            let logs = JSON.parse(localStorage.getItem('pyMastersLiveFeed')) || [];
            logs.unshift({ user, type, text, time: new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' }) });
            if (logs.length > 50) logs = logs.slice(0, 50);
            localStorage.setItem('pyMastersLiveFeed', JSON.stringify(logs));
        }
        function renderLiveFeed() {
            const feedEl = document.getElementById('live-activity-feed'); if (!feedEl) return;
            const logs = JSON.parse(localStorage.getItem('pyMastersLiveFeed')) || [];
            feedEl.innerHTML = logs.length ? logs.slice(0, 20).map(it => `<div class="p-2.5 rounded-xl bg-slate-900/75 border border-white/5 flex justify-between text-xs"><span class="text-white"><b>${escapeHtml(it.user)}</b> — ${escapeHtml(it.text)}</span><span class="text-gray-500 font-code">${it.time}</span></div>`).join('') : '<div class="text-gray-500 text-xs text-center py-6">Hozircha harakatlar yo\'q</div>';
        }

        function ensureUserMasteryStructs(udata) {
            if (!udata.completedLessons) udata.completedLessons = [];
            if (!udata.unlockedLessons) udata.unlockedLessons = [0, 1, 2];
            if (!udata.passedFinalLessons) udata.passedFinalLessons = [];
            if (!udata.wonBattles) udata.wonBattles = [];
            if (!udata.failCounts) udata.failCounts = {};
            if (!udata.penaltyFails) udata.penaltyFails = {};
            if (!udata.lockedFinals) udata.lockedFinals = {};
        }

        function initCodeMirrorEditor() {
            if (codeEditorCM) return;
            codeEditorCM = CodeMirror.fromTextArea(document.getElementById('code-editor'), {
                mode: { name: "python", version: 3 }, theme: "dracula", lineNumbers: true, indentUnit: 4, autoCloseBrackets: true, matchBrackets: true, styleActiveLine: true
            });
            codeEditorCM.on('change', () => { if (!isProgrammaticCodeUpdate && currentUser) syncWorkspaceToStorage(); });
        }
        function getEditorCode() { return codeEditorCM ? codeEditorCM.getValue() : document.getElementById('code-editor').value; }
        function setEditorCode(val, skipSave = false) {
            isProgrammaticCodeUpdate = true;
            if (codeEditorCM) { codeEditorCM.setValue(val || ""); setTimeout(() => codeEditorCM.refresh(), 10); }
            isProgrammaticCodeUpdate = false;
            if (!skipSave && currentUser) syncWorkspaceToStorage();
        }
        function loadUserLessonCode(lessonIdx) {
            closeStepVisualizer();
            const starter = (lessonMeta[lessonIdx]?.starterCode) || "";
            workspaceFiles = { "main.py": starter }; activeFileName = "main.py";
            renderFileTabs(); setEditorCode(starter, true);
        }

        function enhanceLessonDesign(board, index) {
            const rawTitle = courseLessons[index] || `${index}-dars`;
            const parts = rawTitle.trim().split(/\s+/);
            const numBadge = /^\d+$/.test(parts[0]) ? `${parts[0]}-DARS` : `${index}-DARS`;
            const cleanTitle = /^\d+$/.test(parts[0]) ? parts.slice(1).join(' ') : rawTitle;
            const firstH1 = board.querySelector('.markdown-body > h1:first-child');
            const displayTitle = firstH1 ? firstH1.innerText : cleanTitle;
            if (firstH1) firstH1.remove();

            board.insertAdjacentHTML('afterbegin', `
                <div class="lesson-hero-card">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <span class="px-3 py-1 rounded-lg text-xs font-extrabold uppercase tracking-wider text-blue-300 bg-blue-500/20 border border-blue-500/35"><i class="fab fa-python mr-1"></i> ${escapeHtml(numBadge)}</span>
                        <span class="text-xs font-bold text-emerald-300 bg-emerald-500/15 px-3 py-1 rounded-lg border border-emerald-500/30"><i class="fas fa-bolt mr-1"></i> Qisqa va lo'nda qo'llanma</span>
                    </div>
                    <h1 class="text-xl sm:text-3xl font-black text-white tracking-tight m-0">${escapeHtml(displayTitle)}</h1>
                </div>`);

            board.querySelectorAll('.markdown-body blockquote').forEach((bq) => {
                const card = document.createElement('div');
                card.className = 'lesson-callout';
                card.style.background = 'linear-gradient(135deg, rgba(59, 130, 246, 0.16), rgba(16, 185, 129, 0.12))';
                card.style.border = '1px solid rgba(59, 130, 246, 0.4)';
                card.style.borderLeft = '5px solid #3b82f6';
                card.innerHTML = `<div class="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center shrink-0 text-white text-sm"><i class="fas fa-lightbulb"></i></div><div class="text-sm sm:text-[15px] leading-relaxed flex-1">${bq.innerHTML}</div>`;
                bq.parentNode.replaceChild(card, bq);
            });
        }

        function enhanceLessonCodeBlocks(board, lessonIdx) {
            board.querySelectorAll('pre').forEach((pre) => {
                if (pre.parentElement?.classList.contains('code-block-wrapper')) return;
                const rawCode = pre.innerText.trim(); if (!rawCode) return;
                const wrapper = document.createElement('div'); wrapper.className = 'code-block-wrapper';
                pre.parentNode.insertBefore(wrapper, pre); wrapper.appendChild(pre);
                const toolbar = document.createElement('div'); toolbar.className = 'code-block-toolbar';
                toolbar.innerHTML = `<button type="button" class="code-action-btn" onclick="navigator.clipboard.writeText(${JSON.stringify(rawCode)})"><i class="fas fa-copy"></i> Nusxa</button>`;
                if (lessonIdx >= 2) {
                    const runBtn = document.createElement('button'); runBtn.type = 'button'; runBtn.className = 'code-action-btn run-snippet';
                    runBtn.innerHTML = '<i class="fas fa-play"></i> Sinash';
                    runBtn.onclick = () => { workspaceFiles["main.py"] = rawCode; activeFileName = "main.py"; renderFileTabs(); setEditorCode(rawCode, true); setWorkspaceMode(true); runPython(); };
                    toolbar.appendChild(runBtn);
                }
                wrapper.appendChild(toolbar);
            });
        }

        const defaultAIBrain = [{q: "salom", a: "Assalomu alaykum! Xatolarni topishda yordam beraman!"}, {q: "xato", a: "Xato nomini yozing (masalan: SyntaxError, NameError)."}];
        let aiBrain = JSON.parse(localStorage.getItem('pyMastersAIBrain')) || defaultAIBrain;

        function initStudioQuill() {
            if (studioQuill) return;
            studioQuill = new Quill('#studio-quill-editor', { theme: 'snow', modules: { toolbar: [[{ 'header': [1, 2, 3, false] }], ['bold', 'italic', 'underline'], [{ 'list': 'ordered'}, { 'list': 'bullet' }], ['code-block', 'blockquote'], [{ 'color': [] }], ['clean']] } });
            studioQuill.on('text-change', () => { if (!isStudioLoading) markStudioDirty(); });
        }
        function markStudioDirty() { studioDirty = true; document.getElementById('studio-dirty-dot')?.classList.remove('hidden'); }
        function clearStudioDirty() { studioDirty = false; document.getElementById('studio-dirty-dot')?.classList.add('hidden'); }

        function applyCustomTests() {
            let customF = JSON.parse(localStorage.getItem('pyMastersCustomFinalTests')) || {};
            let customM = JSON.parse(localStorage.getItem('pyMastersCustomMiniTests')) || {};
            let customB = JSON.parse(localStorage.getItem('pyMastersCodeBattles')) || {};
            for (let idx in customF) finalQuestionBank[idx] = customF[idx];
            for (let idx in customM) miniTests[idx] = customM[idx];
            for (let idx in customB) codeBattles[idx] = customB[idx];
        }
        function applyCustomLessons() {
            let titles = JSON.parse(localStorage.getItem('pyMastersCourseTitles'));
            let contents = JSON.parse(localStorage.getItem('pyMastersLessonContents'));
            let meta = JSON.parse(localStorage.getItem('pyMastersLessonMeta'));
            if (titles && contents) { courseLessons = titles; l = contents; }
            for (let k in BUILTIN_SHORT_LESSONS) { if (!l[k] || l[k].length < 80) l[k] = BUILTIN_SHORT_LESSONS[k]; }
            if (!l[0]) l[0] = DEFAULT_HOME_HTML;
            if (meta) lessonMeta = meta;
        }
        function saveCourseData() {
            localStorage.setItem('pyMastersCourseTitles', JSON.stringify(courseLessons));
            localStorage.setItem('pyMastersLessonContents', JSON.stringify(l));
            localStorage.setItem('pyMastersLessonMeta', JSON.stringify(lessonMeta));
        }
        function saveTestsData() {
            localStorage.setItem('pyMastersCustomFinalTests', JSON.stringify(finalQuestionBank));
            localStorage.setItem('pyMastersCustomMiniTests', JSON.stringify(miniTests));
            localStorage.setItem('pyMastersCodeBattles', JSON.stringify(codeBattles));
        }

        function applyModeratorSidebarRestrictions() {
            if (isSuperAdmin) return;
            const perms = Object.assign({}, DEFAULT_MOD_PERMS, allUsersData[currentUser]?.modPerms || {});
            const map = {
                'menu-studio': perms.studio,
                'menu-users': perms.users,
                'menu-inbox': perms.inbox,
                'menu-ai': perms.ai,
                'menu-notify': perms.notify,
                'menu-staff': false,
                'menu-audit': false,
                'menu-settings': false
            };
            for (const [id, allowed] of Object.entries(map)) {
                const el = document.getElementById(id);
                if (el) el.style.display = allowed ? 'flex' : 'none';
            }
            const roleEl = document.getElementById('admin-sidebar-role');
            if (roleEl) roleEl.innerText = 'Moderator / Ustoz rejimi';
        }

        function checkAuth() {
            const session = JSON.parse(document.getElementById('django-session').textContent);
            if (!session.authenticated) {
                document.getElementById('login-modal').classList.add('active');
                return;
            }
            currentUser = session.username;
            isSuperAdmin = !!session.is_staff;
            isAdmin = isSuperAdmin;
            allUsersData = allUsersData || {};
            allUsersData[currentUser] = allUsersData[currentUser] || { completedLessons: [], unlockedLessons: [0, 1, 2], passedFinalLessons: [], wonBattles: [], penaltyFails: {}, lockedFinals: {} };
            if (isAdmin) {
                document.getElementById('admin-panel-btn').style.display = 'flex';
            } else {
                document.getElementById('student-msg-btn').style.display = 'inline-block';
            }
            updateHeader();
            renderLessonsList();
        }
        async function saveUser() {
            const name = document.getElementById('username-input').value.trim();
            const pass = document.getElementById('password-input').value.trim();
            if (name.length < 2 || pass.length < 4) {
                alert("Login kamida 2, parol kamida 4 belgidan iborat bo'lishi kerak!");
                return;
            }
            try {
                const csrf = document.querySelector('[name=csrfmiddlewaretoken]').value;
                const response = await fetch('/login/', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json', 'X-CSRFToken': csrf },
                    body: JSON.stringify({ username: name, password: pass })
                });
                const data = await response.json();
                if (!response.ok || !data.ok) {
                    alert(data.error || 'Kirish amalga oshmadi!');
                    return;
                }
                window.location.reload();
            } catch (error) {
                alert('Serverga ulanishda xatolik yuz berdi!');
            }
        }
        function logoutUser() { window.location.href = "/logout/"; }
        function downloadCode() {
            let code = getEditorCode();
            let blob = new Blob([code], { type: "text/plain" }); let a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = activeFileName; a.click();
        }
        function updateHeader() {
            if (!currentUser) return;
            const isVip = !!allUsersData[currentUser]?.vip;
            document.getElementById('header-greeting').innerText = `Salom, ${currentUser}${isVip ? ' 👑' : ''}!`;
            document.getElementById('header-avatar').innerText = currentUser.charAt(0).toUpperCase();
        }
        function openProfile() {
            if (!allUsersData[currentUser]) return;
            const comp = (allUsersData[currentUser].completedLessons || []).length;
            const total = courseLessons.length || 42;
            const pct = Math.round((comp / total) * 100);
            document.getElementById('profile-name').innerText = currentUser;
            document.getElementById('profile-vip-badge').style.display = allUsersData[currentUser].vip ? 'inline-block' : 'none';
            document.getElementById('profile-avatar').innerText = currentUser.charAt(0).toUpperCase();
            document.getElementById('profile-stats').innerText = `${comp}/${total} (${pct}%)`;
            document.getElementById('profile-progress').style.width = `${pct}%`;
            document.getElementById('prof-streak').innerText = allUsersData[currentUser].streak || 1;
            document.getElementById('prof-battles').innerText = (allUsersData[currentUser].wonBattles || []).length;
            document.getElementById('get-cert-btn').style.display = (!isAdmin && comp >= total) ? 'block' : 'none';
            document.getElementById('student-contact-box').style.display = !isAdmin ? 'grid' : 'none';
            document.getElementById('profile-modal').classList.add('active');
        }
        function closeProfile() { document.getElementById('profile-modal').classList.remove('active'); }
        function showCertificate() { closeProfile(); document.getElementById('cert-name').innerText = currentUser; document.getElementById('cert-date').innerText = new Date().toLocaleDateString('uz-UZ'); document.getElementById('cert-modal').classList.remove('hidden'); document.getElementById('cert-modal').classList.add('flex'); }

        function showLeaderboard() {
            let list = Object.entries(allUsersData).filter(([u, d]) => u.toLowerCase() !== CURRENT_ADMIN_NAME.toLowerCase() && !d.banned).map(([u, d]) => {
                const c = (d.completedLessons || []).length;
                const w = (d.wonBattles || []).length;
                return { name: u, vip: !!d.vip, completed: c, wins: w, score: c * 20 + w * 50 };
            }).sort((a, b) => b.score - a.score);
            const cont = document.getElementById('leaderboard-list');
            cont.innerHTML = list.length ? list.map((it, i) => `<div class="flex justify-between items-center p-3 rounded-xl bg-slate-900 border border-white/10"><div><b class="text-white">${i + 1}. ${escapeHtml(it.name)} ${it.vip ? '👑' : ''}</b><div class="text-[11px] text-gray-400">${it.completed} dars • ${it.wins} jang g'alabasi</div></div><span class="text-amber-400 font-black text-sm">${it.score} ball</span></div>`).join('') : '<p class="text-center text-gray-500">Hozircha o\'quvchilar yo\'q</p>';
            document.getElementById('leaderboard-modal').classList.remove('hidden'); document.getElementById('leaderboard-modal').classList.add('flex');
        }

        // ================= MUNDARIJA =================
        function renderLessonsList() {
            const list = document.getElementById('lessons-list'); if (!list) return;
            const udata = allUsersData[currentUser] || { unlockedLessons: [0, 1, 2], completedLessons: [] };
            ensureUserMasteryStructs(udata);
            const pct = Math.min(100, Math.round((udata.completedLessons.length / (courseLessons.length || 1)) * 100));
            document.getElementById('sidebar-progress-text').innerText = `${pct}%`;
            document.getElementById('sidebar-progress-bar').style.width = `${pct}%`;

            list.innerHTML = '';
            courseLessons.forEach((lesson, index) => {
                if (lessonMeta[index]?.draft && !isAdmin) return;
                const isUnlocked = udata.unlockedLessons.includes(index) || isAdmin;
                const isCompleted = udata.completedLessons.includes(index);
                const div = document.createElement('div');
                div.className = `lesson-item ${index === activeLesson ? 'active' : ''} ${!isUnlocked ? 'locked' : ''}`;
                div.onclick = isUnlocked ? () => loadLesson(index) : () => alert("🔒 Bu dars qulflangan! Avval oldingi mavzuning yakuniy testi va AI Bot Kod Jangida g'alaba qozonishingiz shart.");
                div.innerHTML = `<i class="fas ${index === 0 ? 'fa-home text-blue-400' : 'fa-file-code'} w-5 text-center shrink-0"></i> <span class="truncate">${escapeHtml(lesson)}</span> ${!isUnlocked ? '<i class="fas fa-lock text-red-400 ml-auto"></i>' : (isCompleted ? '<i class="fas fa-check-circle text-emerald-400 ml-auto"></i>' : '')}`;
                list.appendChild(div);
            });
        }

        // KEYINGI DARSGA O'TISH (2-DARSDAN BOSHLAB KOD JANGI MAJBURIY)
        function completeLessonMastery(index, silent = false) {
            if (!allUsersData[currentUser]) return;
            ensureUserMasteryStructs(allUsersData[currentUser]);
            if (index >= 1 && !isLessonFinalPassed(index)) {
                alert(`🔒 Avval ${index}-darsning Yakuniy Nazorat Testini muvaffaqiyatli yeching!`);
                return;
            }
            if (index >= 2 && !isLessonBattleWon(index)) {
                alert(`⚔️ Keyingi darsga o'tish uchun avval ${index}-darsning AI Bot Kod Jangini bajarib g'alaba qozonishingiz shart!`);
                openCodeBattleModal(index, 'lesson');
                return;
            }
            if (!allUsersData[currentUser].completedLessons.includes(index)) {
                allUsersData[currentUser].completedLessons.push(index);
                logLiveEvent(currentUser, 'lesson', `"${courseLessons[index]}" mavzusini to'liq o'zlashtirdi!`);
            }
            let nextIdx = index + 1;
            while (nextIdx < courseLessons.length && !isAdmin && lessonMeta[nextIdx]?.draft) nextIdx++;
            if (nextIdx < courseLessons.length) {
                if (!allUsersData[currentUser].unlockedLessons.includes(nextIdx)) allUsersData[currentUser].unlockedLessons.push(nextIdx);
                localStorage.setItem('pyMastersAllUsers', JSON.stringify(allUsersData));
                renderLessonsList();
                if (!silent && index > 0) alert(`🏆 ${index}-mavzu to'liq o'zlashtirildi!`);
                loadLesson(nextIdx);
            } else {
                localStorage.setItem('pyMastersAllUsers', JSON.stringify(allUsersData));
                renderLessonsList();
                alert("🎉 Tabriklaymiz! Barcha mavzularni yakunladingiz!");
            }
        }

        // ================= MINI-TESTLAR VA 02-DARS QULFNI OCHISH LOGIKASI =================
        const OPT_LETTERS = ['A', 'B', 'C'];
        let currentMiniTestState = {}; let activeMiniTestPool = {};
        function getThreeShuffledOptions(opts, ansIdx) {
            let list = (opts || []).map((opt, idx) => ({ text: opt, isCorrect: idx === ansIdx }));
            if (list.length > 3) {
                const c = list.find(x => x.isCorrect) || list[0];
                const w = list.filter(x => !x.isCorrect).sort(() => 0.5 - Math.random()).slice(0, 2);
                list = [c, ...w];
            }
            return list.sort(() => 0.5 - Math.random());
        }
        function checkIfAllMiniTestsCompleted() {
            const keys = Object.keys(activeMiniTestPool);
            if (keys.length === 0) return true;
            return keys.every(bIdx => (currentMiniTestState[bIdx] || 0) >= (activeMiniTestPool[bIdx] || []).length);
        }
        function renderMiniTest(lessonIdx, blockIdx) {
            const container = document.getElementById(`mini-test-container-${blockIdx}`); if (!container) return;
            const qIndex = currentMiniTestState[blockIdx];
            const questions = activeMiniTestPool[blockIdx] || [];
            if (!questions || qIndex >= questions.length) {
                container.innerHTML = `<div class="max-w-[1240px] mx-auto p-4 rounded-2xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-400 font-bold text-sm">✅ Mini-test yakunlandi!</div>`;
                if (lessonIdx === 2 && allUsersData[currentUser]) {
                    ensureUserMasteryStructs(allUsersData[currentUser]);
                    if (allUsersData[currentUser].lockedFinals[2] && checkIfAllMiniTestsCompleted()) {
                        delete allUsersData[currentUser].lockedFinals[2];
                        allUsersData[currentUser].penaltyFails[2] = 0;
                        localStorage.setItem('pyMastersAllUsers', JSON.stringify(allUsersData));
                        logLiveEvent(currentUser, 'lesson', `02-dars mini-testlarini yechib yakuniy test qulfini ochdi!`);
                        setTimeout(() => { alert("🔓 Ajoyib! Barcha mini-testlarni yechdingiz. 02-darsning Yakuniy testi qulfi ochildi (o'tish bali: 80%)!"); loadLesson(2); }, 450);
                    }
                }
                return;
            }
            const mq = questions[qIndex];
            let optsHtml = getThreeShuffledOptions(mq.opts, mq.ans).map((optObj, oidx) => `
                <button type="button" class="test-btn" onclick="handleMiniTestChoice(${lessonIdx}, ${blockIdx}, this, ${optObj.isCorrect})">
                    <span class="test-opt-letter">${OPT_LETTERS[oidx]}</span>
                    <span class="flex-1">${escapeHtml(optObj.text)}</span>
                </button>`).join('');
            container.innerHTML = `<div class="mini-test-card"><div class="flex justify-between mb-3 text-xs font-extrabold text-blue-400"><span>⚡ Tezkor Sinov</span><span>${qIndex + 1} / ${questions.length}</span></div><p class="font-bold mb-3 text-base">${escapeHtml(mq.q)}</p><div>${optsHtml}</div></div>`;
        }
        function handleMiniTestChoice(lessonIdx, blockIdx, btn, isCorrect) {
            btn.parentElement.querySelectorAll('button').forEach(b => b.disabled = true);
            if (isCorrect) { btn.classList.add('correct'); setTimeout(() => { currentMiniTestState[blockIdx]++; renderMiniTest(lessonIdx, blockIdx); }, 700); }
            else { btn.classList.add('wrong'); setTimeout(() => { renderMiniTest(lessonIdx, blockIdx); }, 950); }
        }

        // ================= YAKUNIY TEST VA JAZO SHKALASI =================
        let currentFinalQuestions = []; let currentFinalQIndex = 0; let currentFinalCorrect = 0; let currentFinalWrong = 0;

        function getLessonMiniCount(index) {
            if (!miniTests[index]) return 0;
            let cnt = 0;
            for (let b in miniTests[index]) cnt += (miniTests[index][b] || []).length;
            return cnt;
        }
        function initFinalTest(index) {
            if (allUsersData[currentUser]) {
                ensureUserMasteryStructs(allUsersData[currentUser]);
                if (!isAdmin && allUsersData[currentUser].lockedFinals[index]) {
                    alert("🔒 Bu yakuniy test qulflangan! Avval ushbu darsdagi mini-testlarni yechib chiqing.");
                    return;
                }
            }
            let bank = (finalQuestionBank[index] && finalQuestionBank[index].length > 0) ? [...finalQuestionBank[index]] : [];
            if (bank.length === 0) {
                if (index >= 2) openCodeBattleModal(index, 'lesson');
                else completeLessonMastery(index);
                return;
            }
            currentFinalQuestions = bank.sort(() => 0.5 - Math.random()).slice(0, 20);
            currentFinalQIndex = 0; currentFinalCorrect = 0; currentFinalWrong = 0;
            document.getElementById('start-final-test-btn').style.display = 'none';
            document.getElementById('final-test-area').style.display = 'block';
            renderFinalQuestion(index);
        }

        function unlockLessonBattleUI(index) {
            const battleCard = document.getElementById(`lesson-battle-card-${index}`);
            const battleBtn = document.getElementById(`start-lesson-battle-btn-${index}`);
            const battleBadge = document.getElementById(`battle-lock-badge-${index}`);
            const nextBtn = document.getElementById(`next-lesson-btn-${index}`);
            const battleWon = isLessonBattleWon(index);

            if (battleCard) {
                battleCard.className = "rounded-2xl p-5 border border-amber-500/45 bg-gradient-to-r from-amber-500/15 to-red-500/10 transition-all duration-300";
            }
            if (battleBadge) {
                battleBadge.className = "text-[11px] font-black px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40";
                battleBadge.innerHTML = `<i class="fas fa-unlock mr-1"></i> OCHILDI • Keyingi dars uchun majburiy`;
            }
            if (battleBtn) {
                battleBtn.disabled = false;
                battleBtn.className = "bg-gradient-to-r from-amber-500 to-red-600 hover:from-amber-400 hover:to-red-500 text-white font-black py-3 px-6 rounded-xl text-sm shadow-lg flex items-center gap-2 cursor-pointer";
                battleBtn.innerHTML = `<i class="fas fa-robot"></i> AI Bot bilan Kod Jangini boshlash`;
                battleBtn.onclick = () => openCodeBattleModal(index, 'lesson');
            }
            if (nextBtn) {
                nextBtn.style.display = battleWon ? 'inline-flex' : 'none';
            }
        }

        function renderFinalQuestion(index) {
            const area = document.getElementById('final-test-area');
            const total = currentFinalQuestions.length;
            const answeredCount = currentFinalCorrect + currentFinalWrong;
            const currentPct = total > 0 ? Math.round((currentFinalCorrect / total) * 100) : 0;
            const accuracyPct = answeredCount > 0 ? Math.round((currentFinalCorrect / answeredCount) * 100) : 0;
            const udata = allUsersData[currentUser] || {};
            const pStatus = getPenaltyStatus(udata, index);
            const reqPct = isAdmin ? 80 : pStatus.requiredPct;

            if (currentFinalQIndex >= total) {
                const pct = Math.round((currentFinalCorrect / total) * 100);
                if (pct >= reqPct) {
                    if (allUsersData[currentUser]) {
                        ensureUserMasteryStructs(allUsersData[currentUser]);
                        if (!allUsersData[currentUser].passedFinalLessons.includes(index)) allUsersData[currentUser].passedFinalLessons.push(index);
                        allUsersData[currentUser].penaltyFails[index] = 0;
                        delete allUsersData[currentUser].lockedFinals[index];
                        localStorage.setItem('pyMastersAllUsers', JSON.stringify(allUsersData));
                    }
                    logLiveEvent(currentUser, 'test_pass', `${index}-mavzu yakuniy testidan ${pct}% (talab: ${reqPct}%) bilan o'tdi!`);
                    if (index >= 2) unlockLessonBattleUI(index);

                    const battleWonNow = isLessonBattleWon(index);
                    const nextStepHtml = index === 1
                        ? `<p class="text-sm text-gray-200 mb-5">Ajoyib! 01-dars yakuniy testidan muvaffaqiyatli o'tdingiz. Endi 02-darsga o'tishingiz mumkin!</p>
                           <div class="flex flex-wrap justify-center gap-3">
                               <button type="button" onclick="completeLessonMastery(1)" class="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-black py-3.5 px-7 rounded-2xl shadow-xl text-sm sm:text-base"><i class="fas fa-arrow-right mr-2"></i> 02-DARSGA O'TISH</button>
                           </div>`
                        : `<p class="text-sm text-gray-200 mb-5">Endi <b>Kod Jangi</b> ochildi! Keyingi mavzuga o'tish uchun <b>AI Bot</b> bilan ushbu mavzuga oid <b>Kod Jangida g'alaba qozonishingiz shart</b>!</p>
                           <div class="flex flex-wrap justify-center gap-3">
                               <button type="button" onclick="openCodeBattleModal(${index}, 'lesson')" class="bg-gradient-to-r from-amber-500 to-red-600 hover:from-amber-400 hover:to-red-500 text-white font-black py-3.5 px-7 rounded-2xl shadow-xl text-sm sm:text-base"><i class="fas fa-swords mr-2"></i> AI BOT BILAN KOD JANGINI BOSHLASH</button>
                               ${battleWonNow ? `<button type="button" onclick="completeLessonMastery(${index}, true)" class="bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3.5 px-6 rounded-2xl text-sm">Keyingi mavzuga o'tish →</button>` : ''}
                           </div>`;

                    area.innerHTML = `
                    <div class="text-center p-5 sm:p-7 rounded-2xl bg-emerald-500/15 border border-emerald-500/45">
                        <h3 class="text-xl sm:text-2xl font-black text-emerald-400 mb-2">🎓 Yakuniy Test Yakunlandi: ${pct}% (Talab: ${reqPct}%)</h3>
                        <div class="flex flex-wrap justify-center gap-3 text-xs sm:text-sm font-extrabold mb-5">
                            <span class="px-3.5 py-1.5 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">✅ To'g'ri: ${currentFinalCorrect} ta (${pct}%)</span>
                            <span class="px-3.5 py-1.5 rounded-xl bg-red-500/20 text-red-300 border border-red-500/40">❌ Noto'g'ri: ${currentFinalWrong} ta (${100 - pct}%)</span>
                        </div>
                        ${nextStepHtml}
                    </div>`;
                } else {
                    if (allUsersData[currentUser] && !isAdmin) {
                        ensureUserMasteryStructs(allUsersData[currentUser]);
                        allUsersData[currentUser].failCounts[index] = (allUsersData[currentUser].failCounts[index] || 0) + 1;
                        const newFails = (allUsersData[currentUser].penaltyFails[index] || 0) + 1;
                        allUsersData[currentUser].penaltyFails[index] = newFails;

                        if (newFails >= 6) {
                            if (index >= 3 && index <= 41) {
                                allUsersData[currentUser].unlockedLessons = allUsersData[currentUser].unlockedLessons.filter(x => x !== index);
                                allUsersData[currentUser].completedLessons = allUsersData[currentUser].completedLessons.filter(x => x !== index);
                                allUsersData[currentUser].passedFinalLessons = allUsersData[currentUser].passedFinalLessons.filter(x => x !== index);
                                allUsersData[currentUser].penaltyFails[index] = 0;
                                const prevIdx = index - 1;
                                allUsersData[currentUser].completedLessons = allUsersData[currentUser].completedLessons.filter(x => x !== prevIdx);
                                allUsersData[currentUser].passedFinalLessons = allUsersData[currentUser].passedFinalLessons.filter(x => x !== prevIdx);
                                allUsersData[currentUser].penaltyFails[prevIdx] = 0;
                                delete allUsersData[currentUser].lockedFinals[prevIdx];
                                if (!allUsersData[currentUser].unlockedLessons.includes(prevIdx)) allUsersData[currentUser].unlockedLessons.push(prevIdx);
                                localStorage.setItem('pyMastersAllUsers', JSON.stringify(allUsersData));
                                logLiveEvent(currentUser, 'test_fail', `Jazo shkalasi: ${index}-dars qulflandi va ${prevIdx}-darsga qaytarildi!`);
                                area.innerHTML = `<div class="text-center p-6 bg-red-950/60 rounded-2xl border-2 border-red-500"><div class="text-4xl mb-2">🔒</div><h3 class="text-xl sm:text-2xl font-black text-red-400 mb-2">JAZO SHKALASI: ${index}-DARS QULFLANDI!</h3><p class="text-xs sm:text-sm text-gray-200 mb-4">80% → 85% → 90% → 95% → 100% va oxirgi 1 imkondan ham foydalana olmadingiz. Shu sababli <b>${index}-dars qulflandi</b> va siz <b>${prevIdx}-darsga</b> qaytarildingiz!</p><button type="button" onclick="loadLesson(${prevIdx})" class="bg-red-600 hover:bg-red-500 text-white font-black py-3 px-7 rounded-xl shadow-lg"><i class="fas fa-arrow-left mr-2"></i> ${prevIdx}-darsga o'tish</button></div>`;
                                renderLessonsList(); setTimeout(() => loadLesson(prevIdx), 2400); return;
                            } else if (index === 2) {
                                const miniCount = getLessonMiniCount(2);
                                if (miniCount > 0) {
                                    allUsersData[currentUser].lockedFinals[2] = true;
                                    localStorage.setItem('pyMastersAllUsers', JSON.stringify(allUsersData));
                                    logLiveEvent(currentUser, 'test_fail', `Jazo shkalasi: 02-dars yakuniy testi qulflandi!`);
                                    area.innerHTML = `<div class="text-center p-6 bg-amber-950/60 rounded-2xl border-2 border-amber-500"><div class="text-4xl mb-2">🔐</div><h3 class="text-xl sm:text-2xl font-black text-amber-400 mb-2">02-DARS YAKUNIY TESTI QULFLANDI!</h3><p class="text-xs sm:text-sm text-gray-200 mb-4">Barcha imkoniyatlar tugadi. Yakuniy testni qayta ochish uchun yuqoridagi <b>02-darsning barcha mini-testlarini</b> yechib chiqing!</p><button type="button" onclick="loadLesson(2)" class="bg-amber-600 hover:bg-amber-500 text-white font-black py-3 px-7 rounded-xl shadow-lg"><i class="fas fa-bolt mr-2"></i> Mini-testlarni yechishga o'tish</button></div>`;
                                    return;
                                } else { allUsersData[currentUser].penaltyFails[2] = 0; }
                            } else { allUsersData[currentUser].penaltyFails[index] = 0; }
                        }
                        localStorage.setItem('pyMastersAllUsers', JSON.stringify(allUsersData));
                    }
                    const nextStatus = getPenaltyStatus(allUsersData[currentUser] || {}, index);
                    logLiveEvent(currentUser, 'test_fail', `${index}-mavzu testidan ${pct}% to'pladi (Keyingi talab: ${nextStatus.requiredPct}%)`);
                    area.innerHTML = `<div class="text-center p-5 sm:p-6 bg-red-900/25 rounded-2xl border border-red-500/50"><h3 class="text-xl sm:text-2xl font-bold text-red-400 mb-2">Yetarli emas: ${pct}% (Talab: ${reqPct}%)</h3><div class="flex flex-wrap justify-center gap-3 text-xs sm:text-sm font-extrabold mb-3"><span class="px-3 py-1.5 rounded-xl bg-emerald-500/20 text-emerald-300">✅ To'g'ri: ${currentFinalCorrect} ta (${pct}%)</span><span class="px-3 py-1.5 rounded-xl bg-red-500/20 text-red-300">❌ Noto'g'ri: ${currentFinalWrong} ta (${100 - pct}%)</span></div><div class="inline-block px-4 py-2 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-black mb-4">⚖️ Jazo shkalasi: Keyingi urinishda kamida ${nextStatus.requiredPct}% to'plashingiz shart! (${nextStatus.isLastChance ? '⚠️ BU OXIRGI 1 IMKON!' : `Qolgan urinishlar: ${nextStatus.remainingAttempts} ta`})</div><br><button type="button" onclick="initFinalTest(${index})" class="bg-red-600 hover:bg-red-500 text-white font-bold py-3 px-7 rounded-xl"><i class="fas fa-redo mr-2"></i> Qayta urinish (Talab: ${nextStatus.requiredPct}%)</button></div>`;
                }
                return;
            }

            const qObj = currentFinalQuestions[currentFinalQIndex];
            const progressPct = Math.round((currentFinalQIndex / total) * 100);
            let optsHtml = getThreeShuffledOptions(qObj.opts, qObj.ans).map((optObj, oidx) => `
                <button type="button" class="test-btn" onclick="handleFinalAnswer(${index}, this, ${optObj.isCorrect})">
                    <span class="test-opt-letter">${OPT_LETTERS[oidx]}</span>
                    <span class="flex-1 leading-snug">${escapeHtml(optObj.text)}</span>
                </button>`).join('');

            area.innerHTML = `
            <div class="p-4 sm:p-6 rounded-2xl border border-[var(--border-color)] bg-slate-900/80">
                <div class="w-full h-1.5 bg-white/5 rounded-full overflow-hidden mb-4">
                    <div class="h-full bg-gradient-to-r from-blue-500 to-emerald-400 transition-all duration-300" style="width: ${progressPct}%"></div>
                </div>
                <div class="flex flex-wrap justify-between items-center gap-2 mb-4 pb-3 border-b border-[var(--border-color)]">
                    <div class="flex items-center gap-2">
                        <span class="text-xs font-extrabold uppercase text-blue-400 bg-blue-500/15 border border-blue-500/30 px-2.5 py-1 rounded-full">Savol ${currentFinalQIndex + 1} / ${total}</span>
                        <span class="text-xs font-extrabold text-amber-300 bg-amber-500/15 border border-amber-500/35 px-2.5 py-1 rounded-full">O'tish: ${reqPct}%</span>
                    </div>
                    <div class="flex flex-wrap items-center gap-1.5 text-[11px] sm:text-xs font-extrabold">
                        <span class="px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-400"><i class="fas fa-check-circle mr-1"></i> ${currentFinalCorrect}</span>
                        <span class="px-2.5 py-1 rounded-full bg-red-500/15 border border-red-500/35 text-red-400"><i class="fas fa-times-circle mr-1"></i> ${currentFinalWrong}</span>
                        <span class="px-2.5 py-1 rounded-full bg-amber-500/15 border border-amber-500/35 text-amber-300">${currentPct}% (Aniqlik: ${accuracyPct}%)</span>
                    </div>
                </div>
                <h4 class="text-base sm:text-lg font-extrabold text-[var(--text-main)] mb-4 leading-relaxed">${escapeHtml(qObj.q)}</h4>
                <div>${optsHtml}</div>
            </div>`;
        }

        function handleFinalAnswer(index, btn, isCorrect) {
            const allBtns = btn.parentElement.querySelectorAll('button');
            allBtns.forEach(b => { b.disabled = true; b.style.opacity = '0.68'; b.style.cursor = 'default'; });
            if (isCorrect) { currentFinalCorrect++; btn.classList.add('correct'); btn.insertAdjacentHTML('beforeend', '<i class="fas fa-check-circle text-emerald-400 text-lg shrink-0"></i>'); btn.style.opacity = '1'; }
            else { currentFinalWrong++; btn.classList.add('wrong'); btn.insertAdjacentHTML('beforeend', '<span class="text-xs font-extrabold text-red-400 ml-2 shrink-0"><i class="fas fa-times-circle"></i> Noto\'g\'ri</span>'); btn.style.opacity = '1'; }
            setTimeout(() => { currentFinalQIndex++; renderFinalQuestion(index); }, 950);
        }

        // ================= DARSLIK YUKLASH =================
        function loadLesson(index) {
            if (index < 0 || index >= courseLessons.length) index = 0;
            activeLesson = index;
            setWorkspaceMode(false);
            renderLessonsList();

            const board = document.getElementById('theory-board');
            board.scrollTop = 0;

            let rawContent = l[index] || BUILTIN_SHORT_LESSONS[index] || (index === 0 ? DEFAULT_HOME_HTML : `# ${courseLessons[index]}\n\nBu mavzu bo'yicha qisqa va lo'nda qo'llanma tayyorlanmoqda.`);
            if (index === 0) { board.innerHTML = rawContent; }
            else {
                const isHtml = /<(p|div|h1|h2|h3|ul|ol|pre|blockquote|table|img)\b/i.test(rawContent);
                board.innerHTML = `<div class="markdown-body">${isHtml ? rawContent : marked.parse(rawContent)}</div>`;
                enhanceLessonDesign(board, index);
                enhanceLessonCodeBlocks(board, index);
            }
            loadUserLessonCode(index);

            const udata = allUsersData[currentUser] || {};
            ensureUserMasteryStructs(udata);
            const bankSize = (finalQuestionBank[index] || []).length;
            const finalPassed = isLessonFinalPassed(index, udata);
            const battleWon = isLessonBattleWon(index, udata);
            const battleData = getLessonBattleData(index);
            const pStatus = getPenaltyStatus(udata, index);

            if (index > 0) {
                currentMiniTestState = {}; activeMiniTestPool = {};
                if (miniTests[index]) {
                    const preBlocks = board.querySelectorAll('.markdown-body pre');
                    Object.keys(miniTests[index]).forEach(blockIdx => {
                        const rawMini = miniTests[index][blockIdx] || [];
                        if (rawMini.length > 0) {
                            activeMiniTestPool[blockIdx] = [...rawMini].sort(() => 0.5 - Math.random()).slice(0, 5);
                            currentMiniTestState[blockIdx] = 0;
                            const targetPre = preBlocks[blockIdx];
                            const targetEl = targetPre?.parentElement?.classList.contains('code-block-wrapper') ? targetPre.parentElement : targetPre;
                            const testBox = document.createElement('div');
                            testBox.id = `mini-test-container-${blockIdx}`;
                            if (targetEl) targetEl.insertAdjacentElement('afterend', testBox);
                            else board.appendChild(testBox);
                            renderMiniTest(index, blockIdx);
                        }
                    });
                }

                const isLocked02 = (!isAdmin && index === 2 && pStatus.isFinalLocked);
                const penaltyBadgeHtml = !isAdmin
                    ? `<span class="text-[11px] font-black px-3 py-1 rounded-full ${pStatus.fails > 0 ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' : 'bg-white/10 text-gray-200'}">⚖️ ${pStatus.stepLabel}</span>`
                    : `<span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-white/10 text-gray-200">${bankSize > 0 ? `${Math.min(20, bankSize)} ta savol • O'tish: 80%` : 'Savollar kiritilmagan'}</span>`;

                const finalActionHtml = isLocked02
                    ? `<div class="p-4 rounded-xl bg-amber-500/15 border border-amber-500/40 text-amber-300 text-xs sm:text-sm font-bold flex items-center gap-3"><i class="fas fa-lock text-xl text-amber-400"></i><div><div class="font-black text-amber-300">🔐 02-dars yakuniy testi jazo shkalasi sababli qulflangan!</div><div class="text-gray-300 font-medium mt-0.5">Qulfni ochish uchun yuqoridagi <b>barcha mini-testlarni</b> yechib chiqing.</div></div></div>`
                    : (bankSize > 0
                        ? `<button type="button" id="start-final-test-btn" onclick="initFinalTest(${index})" class="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-extrabold py-3 px-6 rounded-xl text-xs sm:text-sm shadow-lg"><i class="fas fa-play-circle mr-2"></i> ${finalPassed ? 'Yakuniy testni qayta topshirish' : `Yakuniy testni boshlash (Talab: ${pStatus.requiredPct}%)`}</button>`
                        : `<span class="text-xs text-emerald-400 font-bold"><i class="fas fa-check-circle mr-1"></i> Test bosqichi avtomatik o'tildi</span>`);

                // 01-DARSDA KOD JANGI YO'Q; 02-DARSDAN BOSHLAB KOD JANGIDA G'ALABA QOZONMASA KEYINGI DARSGA O'TOLMAYDI
                let secondStageHtml = '';
                if (index === 1) {
                    secondStageHtml = finalPassed
                        ? `<div class="flex flex-wrap items-center gap-3 mt-2">
                               <button type="button" onclick="completeLessonMastery(1)" class="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold py-3 px-6 rounded-xl text-sm shadow-lg">02-darsga o'tish <i class="fas fa-arrow-right ml-1.5"></i></button>
                           </div>`
                        : '';
                } else {
                    const battleLocked = !finalPassed;
                    secondStageHtml = `
                        <div id="lesson-battle-card-${index}" class="rounded-2xl p-4 sm:p-5 border transition-all duration-300 ${battleLocked ? 'border-white/10 bg-slate-950/60 opacity-75' : 'border-amber-500/45 bg-gradient-to-r from-amber-500/15 to-red-500/10'}">
                            <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                                <span class="text-sm font-black ${battleLocked ? 'text-gray-400' : 'text-amber-300'}"><i class="fas fa-swords mr-1.5"></i> 2-BOSQICH: AI BOT BILAN KOD JANGI (MAJBURIY)</span>
                                <span id="battle-lock-badge-${index}" class="text-[11px] font-black px-2.5 py-0.5 rounded-full ${battleLocked ? 'bg-red-500/20 text-red-300 border border-red-500/40' : (battleWon ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' : 'bg-amber-500/20 text-amber-300 border border-amber-500/40')}">
                                    ${battleLocked ? '<i class="fas fa-lock mr-1"></i> QULFLANGAN (Avval yakuniy testni yeching)' : (battleWon ? '<i class="fas fa-trophy mr-1"></i> G\'ALABA QOZONILGAN!' : '<i class="fas fa-unlock mr-1"></i> OCHILDI • AI Bot Duel')}
                                </span>
                            </div>
                            <p class="text-xs text-gray-300 mb-4">
                                <b>${escapeHtml(battleData.title)}</b> — ${escapeHtml(battleData.desc)}<br>
                                <span class="text-amber-300/90 mt-1 inline-block"><i class="fas fa-info-circle mr-1"></i> Keyingi darsga o'tish uchun AI Botdan oldin kodni bajarib g'alaba qozonishingiz shart!</span>
                            </p>
                            <div class="flex flex-wrap items-center gap-3">
                                <button type="button" id="start-lesson-battle-btn-${index}" ${battleLocked ? 'disabled' : `onclick="openCodeBattleModal(${index}, 'lesson')"`} class="${battleLocked ? 'bg-slate-800 text-gray-500 border border-white/10 cursor-not-allowed' : 'bg-gradient-to-r from-amber-500 to-red-600 hover:from-amber-400 hover:to-red-500 text-white shadow-lg cursor-pointer'} font-black py-3 px-6 rounded-xl text-xs sm:text-sm flex items-center gap-2">
                                    <i class="fas ${battleLocked ? 'fa-lock' : 'fa-robot'}"></i>
                                    <span>${battleLocked ? 'Yakuniy testdan keyin ochiladi' : (battleWon ? 'AI Bot bilan qayta bellashish' : 'AI Bot bilan Kod Jangini boshlash')}</span>
                                </button>
                                <button type="button" id="next-lesson-btn-${index}" onclick="completeLessonMastery(${index}, true)" style="display: ${battleWon ? 'inline-flex' : 'none'};" class="bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 px-5 rounded-xl text-xs sm:text-sm items-center gap-1.5 shadow-lg">Keyingi darsga o'tish <i class="fas fa-arrow-right"></i></button>
                            </div>
                        </div>`;
                }

                board.insertAdjacentHTML('beforeend', `
                <div class="final-test-panel">
                    <div class="flex flex-wrap items-center justify-between gap-3 mb-5 pb-4 border-b border-[var(--border-color)]">
                        <div class="flex items-center gap-3">
                            <div class="w-11 h-11 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center text-white text-lg shrink-0"><i class="fas fa-trophy"></i></div>
                            <div>
                                <h3 class="text-lg sm:text-xl font-black m-0">Mavzu Yakuniy Nazorati</h3>
                                <p class="text-xs text-[var(--text-muted)] m-0">${index === 1 ? "Yakuniy testdan o'tsangiz 02-dars ochiladi" : "1. Yakuniy testdan o'ting → 2. AI Bot bilan Kod Jangida g'alaba qozoning"}</p>
                            </div>
                        </div>
                        <span class="px-3 py-1.5 rounded-xl text-xs font-extrabold ${finalPassed ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' : 'bg-blue-500/20 text-blue-300 border border-blue-500/40'}">
                            ${finalPassed ? '✅ Yakuniy test o\'tilgan' : '⏳ Test topshirilmagan'}
                        </span>
                    </div>

                    <div class="flex flex-col gap-4">
                        <div class="rounded-2xl p-4 sm:p-5 border border-blue-500/30 bg-blue-500/5">
                            <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                                <span class="text-sm font-black text-blue-400"><i class="fas fa-graduation-cap mr-1.5"></i> 1-BOSQICH: YAKUNIY NAZORAT TESTI</span>
                                ${penaltyBadgeHtml}
                            </div>
                            <p class="text-xs text-[var(--text-muted)] mb-4">Jazo shkalasi: 80% → 85% → 90% → 95% → 100% → Oxirgi 1 imkon. Unda ham o'tolmasa dars qulflanadi.</p>
                            ${finalActionHtml}
                            <div id="final-test-area" class="mt-4" style="display:none;"></div>
                        </div>
                        ${secondStageHtml}
                    </div>
                </div>`);
            }

            if (window.innerWidth <= 768) {
                document.querySelector('.sidebar')?.classList.remove('open');
                document.getElementById('sidebar-overlay')?.classList.remove('active');
            }
        }

        // ================= PYTHON RUNTIME =================
        async function initPyodide() {
            const term = document.getElementById('terminal-output');
            term.innerHTML = "<div class='text-yellow-400 animate-pulse'>⏳ Python 3.11 muhiti tayyorlanmoqda...</div>";
            try {
                pyodide = await loadPyodide();
                window._pyWriteOut = (s) => { globalLatestOutput += s; appendTerminalLine(s, '#10b981'); };
                window._pyWriteErr = (s) => appendTerminalLine(s, '#ef4444');
                window._pyGetInput = (p) => requestTerminalUserInput(p);
                await pyodide.runPythonAsync(`import sys, builtins, js\nclass _O:\n def write(self,s):\n  if s: js._pyWriteOut(str(s))\n def flush(self): pass\nclass _E:\n def write(self,s):\n  if s: js._pyWriteErr(str(s))\n def flush(self): pass\nsys.stdout=_O()\nsys.stderr=_E()\nasync def _ai(p=""):\n return str(await js._pyGetInput(str(p)))\nbuiltins.input=_ai`);
                term.innerHTML = "<div class='text-emerald-400 font-bold'>✅ Python 3.11 tayyor!</div>";
            } catch (e) { term.innerHTML = "<div class='text-red-400'>⚠️ Xatolik: Internetni tekshiring.</div>"; }
        }
        async function runPython() {
            if (!pyodide) return;
            globalLatestOutput = ""; syncWorkspaceToPyodideFS();
            const code = getEditorCode();
            appendTerminalLine(`--- ${activeFileName} ishga tushirildi ---`, '#60a5fa');
            try {
                const indented = code.split('\n').map(line => '    ' + line).join('\n') || '    pass';
                await pyodide.runPythonAsync(`async def __run():\n${indented}\nawait __run()`);
            } catch (err) { appendTerminalLine(String(err), '#ef4444'); }
        }
        function clearTerminal() { document.getElementById('terminal-output').innerHTML = ""; }

        function toggleSidebar() { document.querySelector('.sidebar').classList.toggle('open'); document.getElementById('sidebar-overlay').classList.toggle('active'); }
        function toggleChat() { document.getElementById('chat-modal').classList.toggle('active'); }
        function sendMessage() {
            const inp = document.getElementById('chat-input'); const text = inp.value.trim(); if (!text) return;
            const msgs = document.getElementById('chat-messages');
            msgs.innerHTML += `<div class="msg user">${escapeHtml(text)}</div>`; inp.value = "";
            let reply = "Xato matnini yozing yoki qaysi mavzuda qiynalayotganingizni tushuntiring!";
            for (let it of aiBrain) if (text.toLowerCase().includes(it.q.toLowerCase())) reply = it.a;
            setTimeout(() => { msgs.innerHTML += `<div class="msg bot">${escapeHtml(reply)}</div>`; msgs.scrollTop = msgs.scrollHeight; }, 350);
        }

        // ================= ADMIN FUNKSIYALARI =================
        let selectedUsernames = new Set();

        function updateAdminClock() {
            const el = document.getElementById('admin-topbar-clock');
            if (el) el.innerText = new Date().toLocaleString('uz-UZ');
        }
        setInterval(updateAdminClock, 1000);

        function toggleAdminPanel() {
            const m = document.getElementById('admin-modal');
            m.classList.toggle('active');
            if (m.classList.contains('active')) {
                updateAdminClock();
                updateDashboardStats();
                renderAdminTable();
                renderAdminInbox();
                renderAIKnowledge();
                renderStaffList();
                renderAuditLogs();
                loadSystemSettingsUI();
                document.getElementById('current-admin-display').innerText = CURRENT_ADMIN_NAME;
                document.getElementById('admin-announcement').value = localStorage.getItem('pyMastersAnnouncement') || '';
            }
        }
        function switchAdminTab(tab, el) {
            document.querySelectorAll('.admin-tab').forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.admin-menu-item').forEach(m => m.classList.remove('active'));
            document.getElementById(`admin-tab-${tab}`).classList.add('active');
            if (el) el.classList.add('active');
            const area = document.getElementById('admin-content-area');
            if (tab === 'studio') { area.classList.add('studio-mode'); initStudioQuill(); renderStudioList(); studioSelectLesson(studioSelectedIdx, true); }
            else area.classList.remove('studio-mode');
            if (tab === 'dashboard') updateDashboardStats();
            if (tab === 'users') renderAdminTable();
            if (tab === 'staff') renderStaffList();
            if (tab === 'audit') renderAuditLogs();
            if (tab === 'settings') loadSystemSettingsUI();
        }

        // Tezkor qidiruv (Ctrl + K)
        document.addEventListener('keydown', (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
                if (document.getElementById('admin-modal')?.classList.contains('active')) {
                    e.preventDefault();
                    openAdminCmd();
                }
            }
            if (e.key === 'Escape') closeAdminCmd();
        });
        function openAdminCmd() {
            const m = document.getElementById('admin-cmd-modal');
            m.classList.remove('hidden'); m.classList.add('flex');
            const inp = document.getElementById('admin-cmd-input');
            inp.value = ''; inp.focus();
            renderAdminCmdResults();
        }
        function closeAdminCmd() {
            const m = document.getElementById('admin-cmd-modal');
            m.classList.add('hidden'); m.classList.remove('flex');
        }
        function renderAdminCmdResults() {
            const q = (document.getElementById('admin-cmd-input').value || '').toLowerCase().trim();
            const box = document.getElementById('admin-cmd-results');
            let items = [];
            Object.entries(allUsersData).forEach(([u, d]) => {
                if (u.toLowerCase() === CURRENT_ADMIN_NAME.toLowerCase()) return;
                if (!q || u.toLowerCase().includes(q)) {
                    items.push(`<div onclick="closeAdminCmd(); switchAdminTab('users', document.getElementById('menu-users')); openEditUserModal('${escapeHtml(u)}')" class="p-2.5 rounded-xl hover:bg-blue-600/20 cursor-pointer flex justify-between items-center text-xs text-white"><span><i class="fas fa-user text-emerald-400 mr-2"></i> Foydalanuvchi: <b>${escapeHtml(u)}</b></span><span class="text-gray-400">Boshqarish →</span></div>`);
                }
            });
            courseLessons.forEach((title, idx) => {
                if (!q || title.toLowerCase().includes(q)) {
                    items.push(`<div onclick="closeAdminCmd(); switchAdminTab('studio', document.getElementById('menu-studio')); studioSelectLesson(${idx}, true)" class="p-2.5 rounded-xl hover:bg-indigo-600/20 cursor-pointer flex justify-between items-center text-xs text-white"><span><i class="fas fa-book text-indigo-400 mr-2"></i> Mavzu: <b>${escapeHtml(title)}</b></span><span class="text-gray-400">Tahrirlash →</span></div>`);
                }
            });
            box.innerHTML = items.slice(0, 12).join('') || '<div class="text-center text-gray-500 text-xs py-6">Hech narsa topilmadi</div>';
        }

        // STUDIO
        function renderStudioList() {
            const listEl = document.getElementById('studio-lessons-list'); if (!listEl) return;
            const query = (document.getElementById('studio-search')?.value || '').toLowerCase().trim();
            document.getElementById('studio-count').innerText = courseLessons.length;
            listEl.innerHTML = '';
            courseLessons.forEach((title, idx) => {
                if (query && !title.toLowerCase().includes(query)) return;
                const fCount = (finalQuestionBank[idx] || []).length;
                const hasCustomBattle = !!(codeBattles[idx] && codeBattles[idx].title);
                const div = document.createElement('div');
                div.className = `studio-lesson-item ${idx === studioSelectedIdx ? 'active' : ''}`;
                div.onclick = () => studioSelectLesson(idx);
                div.innerHTML = `<div class="min-w-0 flex-1"><div class="text-xs font-bold text-white truncate">${escapeHtml(title)}</div><div class="text-[10px] text-gray-400">Test: ${fCount} ta ${idx >= 2 ? (hasCustomBattle ? '• ⚔️ Maxsus Jang' : '• ⚔️ Standart Jang') : ''}</div></div>`;
                listEl.appendChild(div);
            });
        }
        function studioSelectLesson(idx, force = false) {
            if (!force && studioDirty && !confirm("Saqlanmagan o'zgarishlar bor. Davom etasizmi?")) return;
            studioSelectedIdx = idx; isStudioLoading = true;
            document.getElementById('studio-active-badge').innerText = `#${idx}`;
            document.getElementById('studio-active-title').innerText = courseLessons[idx] || '';
            document.getElementById('studio-title-input').value = courseLessons[idx] || '';
            document.getElementById('studio-module-input').value = lessonMeta[idx]?.module || '';
            document.getElementById('studio-draft-toggle').checked = !!lessonMeta[idx]?.draft;
            initStudioQuill();
            let raw = l[idx] || '';
            studioQuill.root.innerHTML = /<(p|div|h1|h2|h3|ul|ol|pre|blockquote)\b/i.test(raw) ? raw : marked.parse(raw);
            document.getElementById('studio-starter-code').value = lessonMeta[idx]?.starterCode || '';
            document.getElementById('studio-task-desc').value = lessonMeta[idx]?.taskDesc || '';
            document.getElementById('studio-task-expected').value = lessonMeta[idx]?.taskExpected || '';

            const noticeBox = document.getElementById('studio-battle-disabled-notice');
            const editorBox = document.getElementById('studio-battle-editor-box');
            if (idx <= 1) {
                if (noticeBox) noticeBox.style.display = 'block';
                if (editorBox) editorBox.style.display = 'none';
            } else {
                if (noticeBox) noticeBox.style.display = 'none';
                if (editorBox) editorBox.style.display = 'block';
                const battle = getLessonBattleData(idx);
                document.getElementById('studio-battle-title').value = battle.title || '';
                document.getElementById('studio-battle-time').value = battle.time || 120;
                document.getElementById('studio-battle-xp').value = battle.xp || 50;
                document.getElementById('studio-battle-desc').value = battle.desc || '';
                document.getElementById('studio-battle-starter').value = battle.starter || '';
                document.getElementById('studio-battle-botcode').value = battle.botCode || '';
                document.getElementById('studio-battle-tests').value = battle.tests || '';
            }

            isStudioLoading = false; clearStudioDirty(); renderStudioList(); renderStudioTests();
        }
        function switchStudioSubTab(tab) {
            ['content', 'practice', 'tests', 'battle'].forEach(t => {
                document.getElementById(`studio-pane-${t}`).style.display = (t === tab) ? 'block' : 'none';
                document.getElementById(`st-tab-${t}`).classList.toggle('active', t === tab);
            });
        }
        function switchTestPoolSection(section) {
            activeTestPoolSection = section;
            document.getElementById('pool-section-final').style.display = (section === 'final') ? 'block' : 'none';
            document.getElementById('pool-section-mini').style.display = (section === 'mini') ? 'block' : 'none';
            document.getElementById('pool-btn-final').className = `test-pool-switch-btn ${section === 'final' ? 'active-final' : ''}`;
            document.getElementById('pool-btn-mini').className = `test-pool-switch-btn ${section === 'mini' ? 'active-mini' : ''}`;
        }

        // STUDIO: YAKUNIY VA MINI TESTLARNI TAHRIRLASH (TO'G'RI JAVOBNI RADIO TUGMA BILAN BELGILASH)
        function setStudioFinalAnswer(qIdx, ansIdx) {
            if (!finalQuestionBank[studioSelectedIdx] || !finalQuestionBank[studioSelectedIdx][qIdx]) return;
            finalQuestionBank[studioSelectedIdx][qIdx].ans = ansIdx;
            markStudioDirty();
            renderStudioTests();
        }

        function setStudioMiniAnswer(blockIdx, qIdx, ansIdx) {
            if (!miniTests[studioSelectedIdx] || !miniTests[studioSelectedIdx][blockIdx] || !miniTests[studioSelectedIdx][blockIdx][qIdx]) return;
            miniTests[studioSelectedIdx][blockIdx][qIdx].ans = ansIdx;
            markStudioDirty();
            renderStudioTests();
        }

        function renderStudioTests() {
            const idx = studioSelectedIdx;
            const fList = finalQuestionBank[idx] || [];
            document.getElementById('st-final-count').innerText = fList.length;
            document.getElementById('final-pool-badge').innerText = `Baza: ${fList.length} ta`;
            const fCont = document.getElementById('studio-final-list');
            fCont.innerHTML = fList.length ? fList.map((item, qIdx) => {
                const currentAns = parseInt(item.ans) || 0;
                const optsInputs = [0, 1, 2].map(oIdx => {
                    const isCorrect = currentAns === oIdx;
                    return `
                    <div class="flex items-center gap-2 p-2 rounded-xl border transition ${isCorrect ? 'bg-emerald-500/15 border-emerald-500/50' : 'bg-slate-950/60 border-white/10'}">
                        <label class="flex items-center gap-1.5 cursor-pointer shrink-0 select-none" title="To'g'ri javob qilib belgilash">
                            <input type="radio" name="final-ans-${idx}-${qIdx}" ${isCorrect ? 'checked' : ''} onchange="setStudioFinalAnswer(${qIdx}, ${oIdx})" class="w-4 h-4 accent-emerald-500 cursor-pointer">
                            <span class="text-xs font-black px-2 py-0.5 rounded ${isCorrect ? 'bg-emerald-500 text-white' : 'bg-white/10 text-gray-300'}">${OPT_LETTERS[oIdx]}</span>
                        </label>
                        <input type="text" value="${escapeHtml(item.opts[oIdx] || '')}" oninput="finalQuestionBank[${idx}][${qIdx}].opts[${oIdx}]=this.value; markStudioDirty()" placeholder="${OPT_LETTERS[oIdx]} variant matni..." class="flex-1 bg-transparent text-white text-xs sm:text-sm outline-none min-w-0">
                        ${isCorrect ? '<span class="text-[10px] font-extrabold text-emerald-400 shrink-0"><i class="fas fa-check-circle mr-1"></i>To\'g\'ri</span>' : ''}
                    </div>`;
                }).join('');

                return `
                <div class="bg-slate-900/90 border border-white/10 rounded-2xl p-4">
                    <div class="flex justify-between items-center gap-2 mb-2.5">
                        <span class="text-xs font-black text-blue-400">Savol #${qIdx + 1}</span>
                        <button type="button" onclick="finalQuestionBank[${idx}].splice(${qIdx},1); markStudioDirty(); renderStudioTests();" class="text-red-400 hover:text-red-300 text-xs font-bold px-2.5 py-1 rounded-lg bg-red-500/10"><i class="fas fa-trash mr-1"></i> O'chirish</button>
                    </div>
                    <input type="text" value="${escapeHtml(item.q)}" oninput="finalQuestionBank[${idx}][${qIdx}].q=this.value; markStudioDirty()" placeholder="Savol matnini kiriting..." class="w-full bg-slate-950 border border-white/15 text-white text-sm font-semibold p-2.5 rounded-xl mb-3 outline-none">
                    <div class="flex flex-col gap-2">${optsInputs}</div>
                </div>`;
            }).join('') : '<div class="text-center text-gray-500 text-sm py-8 border border-dashed border-white/10 rounded-2xl">Hozircha yakuniy test savollari yo\'q. "+ Savol qo\'shish" tugmasini bosing.</div>';

            const mObj = miniTests[idx] || {};
            let totalMini = 0;
            for (let b in mObj) totalMini += (mObj[b] || []).length;
            document.getElementById('st-mini-count').innerText = totalMini;
            document.getElementById('mini-pool-badge').innerText = `Baza: ${totalMini} ta`;
            document.getElementById('st-tests-total-count').innerText = fList.length + totalMini;

            const mCont = document.getElementById('studio-mini-list');
            let mHtml = [];
            Object.keys(mObj).forEach(bIdx => {
                (mObj[bIdx] || []).forEach((mq, qIdx) => {
                    const currentAns = parseInt(mq.ans) || 0;
                    const miniOptsHtml = [0, 1, 2].map(oIdx => {
                        const isCorrect = currentAns === oIdx;
                        return `
                        <div class="flex items-center gap-2 p-2 rounded-xl border transition ${isCorrect ? 'bg-emerald-500/15 border-emerald-500/50' : 'bg-slate-950/60 border-white/10'}">
                            <label class="flex items-center gap-1.5 cursor-pointer shrink-0 select-none" title="To'g'ri javob qilib belgilash">
                                <input type="radio" name="mini-ans-${idx}-${bIdx}-${qIdx}" ${isCorrect ? 'checked' : ''} onchange="setStudioMiniAnswer('${bIdx}', ${qIdx}, ${oIdx})" class="w-4 h-4 accent-emerald-500 cursor-pointer">
                                <span class="text-xs font-black px-2 py-0.5 rounded ${isCorrect ? 'bg-emerald-500 text-white' : 'bg-white/10 text-gray-300'}">${OPT_LETTERS[oIdx]}</span>
                            </label>
                            <input type="text" value="${escapeHtml(mq.opts[oIdx] || '')}" oninput="miniTests[${idx}]['${bIdx}'][${qIdx}].opts[${oIdx}]=this.value; markStudioDirty()" placeholder="${OPT_LETTERS[oIdx]} variant..." class="flex-1 bg-transparent text-white text-xs sm:text-sm outline-none min-w-0">
                            ${isCorrect ? '<span class="text-[10px] font-extrabold text-emerald-400 shrink-0"><i class="fas fa-check-circle mr-1"></i>To\'g\'ri</span>' : ''}
                        </div>`;
                    }).join('');

                    mHtml.push(`
                    <div class="bg-slate-900/90 border border-amber-500/30 rounded-2xl p-4">
                        <div class="flex justify-between items-center gap-2 mb-2.5">
                            <span class="text-xs font-black text-amber-400">⚡ Blok #${bIdx} • Mini-savol #${qIdx + 1}</span>
                            <button type="button" onclick="miniTests[${idx}]['${bIdx}'].splice(${qIdx},1); markStudioDirty(); renderStudioTests();" class="text-red-400 hover:text-red-300 text-xs font-bold px-2.5 py-1 rounded-lg bg-red-500/10"><i class="fas fa-trash mr-1"></i> O'chirish</button>
                        </div>
                        <input type="text" value="${escapeHtml(mq.q)}" oninput="miniTests[${idx}]['${bIdx}'][${qIdx}].q=this.value; markStudioDirty()" placeholder="Mini-savol matnini kiriting..." class="w-full bg-slate-950 border border-white/15 text-white text-sm font-semibold p-2.5 rounded-xl mb-3 outline-none">
                        <div class="flex flex-col gap-2">${miniOptsHtml}</div>
                    </div>`);
                });
            });
            mCont.innerHTML = mHtml.length ? mHtml.join('') : '<div class="text-center text-gray-500 text-sm py-8 border border-dashed border-white/10 rounded-2xl">Hozircha mini-test savollari yo\'q. "+ Mini savol" tugmasini bosing.</div>';
        }

        function studioAddFinalQ() {
            if (!finalQuestionBank[studioSelectedIdx]) finalQuestionBank[studioSelectedIdx] = [];
            finalQuestionBank[studioSelectedIdx].push({ q: "Yangi savol matni?", opts: ["To'g'ri javob", "Noto'g'ri variant 1", "Noto'g'ri variant 2"], ans: 0 });
            markStudioDirty(); renderStudioTests();
        }
        function studioAddMiniQ() {
            if (!miniTests[studioSelectedIdx]) miniTests[studioSelectedIdx] = {};
            if (!miniTests[studioSelectedIdx][0]) miniTests[studioSelectedIdx][0] = [];
            miniTests[studioSelectedIdx][0].push({ q: "Tezkor mini savol?", opts: ["To'g'ri javob", "Noto'g'ri variant 1", "Noto'g'ri variant 2"], ans: 0 });
            markStudioDirty(); renderStudioTests();
        }
        function studioSaveAll() {
            const idx = studioSelectedIdx;
            courseLessons[idx] = document.getElementById('studio-title-input').value.trim() || courseLessons[idx];
            l[idx] = studioQuill.root.innerHTML;
            lessonMeta[idx] = {
                module: document.getElementById('studio-module-input').value.trim(),
                draft: document.getElementById('studio-draft-toggle').checked,
                starterCode: document.getElementById('studio-starter-code').value,
                taskDesc: document.getElementById('studio-task-desc').value.trim(),
                taskExpected: document.getElementById('studio-task-expected').value.trim()
            };
            if (idx >= 2) {
                codeBattles[idx] = {
                    title: document.getElementById('studio-battle-title').value.trim() || `${idx}-Dars Kod Jangi`,
                    time: parseInt(document.getElementById('studio-battle-time').value) || 120,
                    xp: parseInt(document.getElementById('studio-battle-xp').value) || 50,
                    desc: document.getElementById('studio-battle-desc').value.trim(),
                    starter: document.getElementById('studio-battle-starter').value,
                    botCode: document.getElementById('studio-battle-botcode').value,
                    tests: document.getElementById('studio-battle-tests').value.trim()
                };
            }
            saveCourseData(); saveTestsData(); clearStudioDirty(); renderStudioList(); renderLessonsList();
            logAuditAction(`#${idx} "${courseLessons[idx]}" mavzusi, testlari va Kod Jangini yangiladi`);
            alert("✅ Barcha o'zgarishlar (Matn, Testlar to'g'ri javoblari va AI Bot Kod Jangi) saqlandi!");
        }
        function studioCreateNew() {
            const title = prompt("Yangi mavzu nomi:", `${courseLessons.length} YANGI MAVZU`);
            if (!title) return;
            const newIdx = courseLessons.length;
            courseLessons.push(title); l[newIdx] = `<h1>${escapeHtml(title)}</h1><p>Mavzu matni...</p>`;
            saveCourseData(); studioSelectLesson(newIdx, true); renderLessonsList();
            logAuditAction(`Yangi mavzu yaratdi: "${title}"`);
        }
        function studioViewLesson() {
            if (studioDirty && confirm("Saqlaysizmi?")) studioSaveAll();
            toggleAdminPanel(); loadLesson(studioSelectedIdx);
        }

        // BULK IMPORT
        let bulkImportType = 'final';
        function openBulkImportModal(type) {
            bulkImportType = type;
            const sel = document.getElementById('bulk-target-lesson');
            sel.innerHTML = courseLessons.map((t, i) => `<option value="${i}" ${i === studioSelectedIdx ? 'selected' : ''}>${escapeHtml(t)}</option>`).join('');
            document.getElementById('bulk-target-type').value = type;
            onBulkTargetTypeChange();
            document.getElementById('bulk-import-modal').classList.remove('hidden'); document.getElementById('bulk-import-modal').classList.add('flex');
        }
        function closeBulkImportModal() { document.getElementById('bulk-import-modal').classList.add('hidden'); document.getElementById('bulk-import-modal').classList.remove('flex'); }
        function onBulkTargetLessonChange() {}
        function onBulkTargetTypeChange() {
            bulkImportType = document.getElementById('bulk-target-type').value;
            document.getElementById('bulk-mini-block-row').style.display = (bulkImportType === 'mini') ? 'flex' : 'none';
        }
        function processBulkImport() {
            const targetIdx = parseInt(document.getElementById('bulk-target-lesson').value);
            const lines = document.getElementById('bulk-import-text').value.split('\n').filter(x => x.trim());
            let added = 0;
            lines.forEach(line => {
                const p = line.split('|').map(x => x.trim());
                if (p.length >= 5) {
                    const obj = { q: p[0], opts: [p[1], p[2], p[3]], ans: Math.max(0, Math.min(2, parseInt(p[4]) || 0)) };
                    if (bulkImportType === 'final') { if (!finalQuestionBank[targetIdx]) finalQuestionBank[targetIdx] = []; finalQuestionBank[targetIdx].push(obj); }
                    else { const b = document.getElementById('bulk-target-mini-block').value; if (!miniTests[targetIdx]) miniTests[targetIdx] = {}; if (!miniTests[targetIdx][b]) miniTests[targetIdx][b] = []; miniTests[targetIdx][b].push(obj); }
                    added++;
                }
            });
            saveTestsData(); closeBulkImportModal();
            if (targetIdx === studioSelectedIdx) renderStudioTests();
            logAuditAction(`#${targetIdx} mavzuga ${added} ta savol ommaviy qo'shdi`);
            alert(`✅ ${added} ta savol qo'shildi!`);
        }

        // DASHBOARD
        function updateDashboardStats(showAlert = false) {
            const users = Object.entries(allUsersData).filter(([u]) => u.toLowerCase() !== CURRENT_ADMIN_NAME.toLowerCase());
            const badge = document.getElementById('sidebar-users-badge');
            if (badge) badge.innerText = users.length;
            document.getElementById('stat-users').innerText = users.length;
            let totalCompleted = 0, online = 0, totalBattles = 0;
            let masteryBuckets = [0, 0, 0, 0];
            let failStats = {};

            users.forEach(([u, d]) => {
                const comp = (d.completedLessons || []).length;
                const wins = (d.wonBattles || []).length;
                totalCompleted += comp;
                totalBattles += wins;
                if (d.lastActiveTs && Date.now() - d.lastActiveTs < 600000) online++;

                const pct = Math.round((comp / (courseLessons.length || 42)) * 100);
                if (pct === 0) masteryBuckets[0]++;
                else if (pct <= 40) masteryBuckets[1]++;
                else if (pct <= 80) masteryBuckets[2]++;
                else masteryBuckets[3]++;

                if (d.failCounts) {
                    for (let k in d.failCounts) failStats[k] = (failStats[k] || 0) + (parseInt(d.failCounts[k]) || 0);
                }
            });

            document.getElementById('stat-online').innerText = online;
            document.getElementById('stat-battles').innerText = totalBattles;
            let totalTests = 0;
            for (let k in finalQuestionBank) totalTests += (finalQuestionBank[k] || []).length;
            document.getElementById('stat-lessons').innerText = totalTests;
            const avgPct = users.length ? Math.round((totalCompleted / (users.length * (courseLessons.length || 42))) * 100) : 0;
            document.getElementById('stat-users-sub').innerText = `O'rtacha o'zlashtirish: ${avgPct}%`;
            document.getElementById('stat-time-sub').innerText = `Hozir faol: ${online} ta`;

            const storageBytes = new Blob([JSON.stringify(localStorage)]).size;
            document.getElementById('stat-db-sub').innerText = `${courseLessons.length} mavzu • ${(storageBytes / 1024).toFixed(1)} KB`;

            renderLiveFeed();
            renderDashboardCharts(masteryBuckets, failStats);
            if (showAlert) alert("✅ Dashboard statistikasi yangilandi!");
        }

        function renderDashboardCharts(masteryBuckets, failStats) {
            const c1 = document.getElementById('adminChart');
            const c2 = document.getElementById('progressDoughnutChart');
            if (c1 && typeof Chart !== 'undefined') {
                if (adminChartInstance) adminChartInstance.destroy();
                const sortedFails = Object.entries(failStats).sort((a, b) => b[1] - a[1]).slice(0, 6);
                const labels = sortedFails.length ? sortedFails.map(([idx]) => `${idx}-dars`) : ['2-dars', '3-dars', '4-dars'];
                const values = sortedFails.length ? sortedFails.map(([, cnt]) => cnt) : [0, 0, 0];
                adminChartInstance = new Chart(c1.getContext('2d'), {
                    type: 'bar',
                    data: { labels, datasets: [{ label: 'Test xatolari soni', data: values, backgroundColor: 'rgba(239, 68, 68, 0.65)', borderColor: '#ef4444', borderWidth: 1, borderRadius: 8 }] },
                    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, ticks: { color: '#94a3b8' } }, x: { ticks: { color: '#94a3b8' } } } }
                });
            }
            if (c2 && typeof Chart !== 'undefined') {
                if (progressChartInstance) progressChartInstance.destroy();
                progressChartInstance = new Chart(c2.getContext('2d'), {
                    type: 'doughnut',
                    data: {
                        labels: ['Boshlamagan (0%)', 'Boshlang\'ich (1-40%)', 'O\'rta (41-80%)', 'Pro (81-100%)'],
                        datasets: [{ data: masteryBuckets, backgroundColor: ['#475569', '#3b82f6', '#f59e0b', '#10b981'], borderWidth: 0 }]
                    },
                    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { color: '#cbd5e1', font: { size: 11 } } } } }
                });
            }
        }

        // ================= FOYDALANUVCHILARNI TO'LIQ NAZORAT QILISH =================
        function renderAdminTable() {
            const tbody = document.getElementById('admin-table-body'); if (!tbody) return;
            const q = (document.getElementById('admin-user-search')?.value || '').toLowerCase().trim();
            const filter = document.getElementById('admin-user-filter')?.value || 'all';
            const sortBy = document.getElementById('admin-user-sort')?.value || 'recent';

            let entries = Object.entries(allUsersData).filter(([u, d]) => {
                if (u.toLowerCase() === CURRENT_ADMIN_NAME.toLowerCase()) return false;
                if (q && !u.toLowerCase().includes(q) && !(d.note || '').toLowerCase().includes(q)) return false;
                if (filter === 'active' && d.banned) return false;
                if (filter === 'banned' && !d.banned) return false;
                if (filter === 'vip' && !d.vip) return false;
                if (filter === 'moderator' && d.role !== 'moderator') return false;
                return true;
            });

            entries.sort((a, b) => {
                const [uA, dA] = a; const [uB, dB] = b;
                const scoreA = (dA.completedLessons?.length || 0) * 20 + (dA.wonBattles?.length || 0) * 50;
                const scoreB = (dB.completedLessons?.length || 0) * 20 + (dB.wonBattles?.length || 0) * 50;
                if (sortBy === 'score') return scoreB - scoreA;
                if (sortBy === 'progress') return (dB.completedLessons?.length || 0) - (dA.completedLessons?.length || 0);
                if (sortBy === 'name') return uA.localeCompare(uB);
                return (dB.lastActiveTs || 0) - (dA.lastActiveTs || 0);
            });

            tbody.innerHTML = entries.length ? entries.map(([u, d]) => {
                ensureUserMasteryStructs(d);
                const comp = d.completedLessons.length;
                const total = courseLessons.length || 42;
                const pct = Math.min(100, Math.round((comp / total) * 100));
                const maxUnlocked = d.unlockedLessons.length ? Math.max(...d.unlockedLessons) : 0;
                const wins = d.wonBattles.length;
                const score = comp * 20 + wins * 50;
                const hasPenaltyLock = Object.keys(d.lockedFinals).length > 0 || Object.values(d.penaltyFails).some(v => v > 0);
                const isOnline = d.lastActiveTs && (Date.now() - d.lastActiveTs < 600000);
                const isChecked = selectedUsernames.has(u);

                return `
                <tr class="${d.banned ? 'bg-red-950/20' : ''}">
                    <td><input type="checkbox" ${isChecked ? 'checked' : ''} onchange="toggleSingleUserSelect('${escapeHtml(u)}', this.checked)" class="accent-blue-500 w-4 h-4"></td>
                    <td>
                        <div class="flex items-center gap-2.5">
                            <div class="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white font-black text-sm shrink-0">${escapeHtml(u.charAt(0).toUpperCase())}</div>
                            <div>
                                <div class="font-bold text-white flex items-center gap-1.5">
                                    <span>${escapeHtml(u)}</span>
                                    ${d.vip ? '<span class="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[9px] font-black">👑 VIP</span>' : ''}
                                    ${d.role === 'moderator' ? '<span class="px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 text-[10px] font-black">MOD</span>' : ''}
                                    ${isOnline ? '<span class="w-2 h-2 rounded-full bg-emerald-400" title="Onlayn"></span>' : ''}
                                </div>
                                <div class="text-[11px] text-gray-400">${d.note ? `📝 ${escapeHtml(d.note)}` : `🔥 ${d.streak || 1} kun streak`}</div>
                            </div>
                        </div>
                    </td>
                    <td>
                        <div class="text-xs font-bold text-emerald-400 mb-1">${comp}/${total} dars (${pct}%) • Ochilgan: #${maxUnlocked}</div>
                        <div class="w-32 h-1.5 bg-slate-900 rounded-full overflow-hidden"><div class="h-full bg-emerald-500" style="width: ${pct}%"></div></div>
                    </td>
                    <td>
                        <div class="text-xs font-bold text-amber-400">⚔️ ${wins} jang g'alabasi</div>
                        <div class="text-[11px] text-gray-400">🏆 ${score} reyting ball</div>
                    </td>
                    <td>
                        ${d.banned
                            ? '<span class="px-2.5 py-1 rounded-full bg-red-500/20 text-red-400 border border-red-500/40 text-[11px] font-extrabold">🚫 Bloklangan</span>'
                            : (hasPenaltyLock
                                ? '<span class="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[11px] font-extrabold">⚠️ Jazo/Qulf faol</span>'
                                : '<span class="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 text-[11px] font-extrabold">✅ Faol</span>')}
                        <div class="text-[10px] text-gray-500 mt-1">${escapeHtml(d.lastSeen || '-')}</div>
                    </td>
                    <td class="text-right whitespace-nowrap">
                        <button type="button" onclick="openEditUserModal('${escapeHtml(u)}')" class="user-action-btn bg-blue-600/20 hover:bg-blue-600 text-blue-300 hover:text-white" title="To'liq tahrirlash va nazorat"><i class="fas fa-user-cog"></i></button>
                        <button type="button" onclick="openUserAnalytics('${escapeHtml(u)}')" class="user-action-btn bg-indigo-600/20 hover:bg-indigo-600 text-indigo-300 hover:text-white" title="Tahlil"><i class="fas fa-chart-line"></i></button>
                        <button type="button" onclick="openAdminChat('${escapeHtml(u)}')" class="user-action-btn bg-purple-600/20 hover:bg-purple-600 text-purple-300 hover:text-white" title="Xabar yozish"><i class="fas fa-comment-dots"></i></button>
                        <button type="button" onclick="quickToggleBanUser('${escapeHtml(u)}')" class="user-action-btn ${d.banned ? 'bg-emerald-600/20 hover:bg-emerald-600 text-emerald-300' : 'bg-amber-600/20 hover:bg-amber-600 text-amber-300'} hover:text-white" title="${d.banned ? 'Blokdan ochish' : 'Bloklash'}"><i class="fas ${d.banned ? 'fa-unlock' : 'fa-ban'}"></i></button>
                        <button type="button" onclick="quickDeleteUser('${escapeHtml(u)}')" class="user-action-btn bg-red-600/20 hover:bg-red-600 text-red-400 hover:text-white" title="O'chirish"><i class="fas fa-trash-alt"></i></button>
                    </td>
                </tr>`;
            }).join('') : '<tr><td colspan="6" class="text-center text-gray-500 py-8">Foydalanuvchilar topilmadi</td></tr>';
            updateBulkUsersBar();
        }

        function toggleSingleUserSelect(uname, checked) {
            if (checked) selectedUsernames.add(uname);
            else selectedUsernames.delete(uname);
            updateBulkUsersBar();
        }
        function toggleSelectAllUsers(checked) {
            selectedUsernames.clear();
            if (checked) {
                Object.keys(allUsersData).forEach(u => {
                    if (u.toLowerCase() !== CURRENT_ADMIN_NAME.toLowerCase()) selectedUsernames.add(u);
                });
            }
            renderAdminTable();
        }
        function updateBulkUsersBar() {
            const bar = document.getElementById('bulk-users-bar');
            const cnt = document.getElementById('selected-users-count');
            if (!bar || !cnt) return;
            cnt.innerText = selectedUsernames.size;
            bar.style.display = selectedUsernames.size > 0 ? 'flex' : 'none';
        }
        function bulkUsersAction(action) {
            if (selectedUsernames.size === 0) return;
            const list = Array.from(selectedUsernames);
            list.forEach(u => {
                const d = allUsersData[u];
                if (!d) return;
                ensureUserMasteryStructs(d);
                if (action === 'unlock_all') {
                    d.unlockedLessons = courseLessons.map((_, i) => i);
                    d.lockedFinals = {}; d.penaltyFails = {};
                } else if (action === 'bonus') {
                    d.wonBattles.push(999 + d.wonBattles.length);
                } else if (action === 'ban') {
                    d.banned = true;
                } else if (action === 'unban') {
                    d.banned = false;
                }
            });
            localStorage.setItem('pyMastersAllUsers', JSON.stringify(allUsersData));
            logAuditAction(`Ommaviy amal (${action}): ${list.length} ta foydalanuvchiga qo'llandi`);
            selectedUsernames.clear();
            const chk = document.getElementById('select-all-users-chk');
            if (chk) chk.checked = false;
            renderAdminTable(); updateDashboardStats();
            alert(`✅ ${list.length} ta foydalanuvchiga amal muvaffaqiyatli qo'llandi!`);
        }

        // YANGI FOYDALANUVCHI QO'SHISH MODALI
        function openAddUserModal(defaultRole = 'student') {
            const sel = document.getElementById('new-user-start-lesson');
            sel.innerHTML = courseLessons.map((title, i) => `<option value="${i}" ${i === 2 ? 'selected' : ''}>${escapeHtml(title)}</option>`).join('');
            document.getElementById('new-user-login').value = '';
            document.getElementById('new-user-pass').value = '';
            document.getElementById('new-user-role').value = defaultRole;
            document.getElementById('new-user-wins').value = 0;
            document.getElementById('new-user-streak').value = 1;
            document.getElementById('new-user-vip').checked = false;
            const modal = document.getElementById('admin-add-user-modal');
            modal.classList.remove('hidden'); modal.classList.add('flex');
        }
        function closeAddUserModal() {
            const modal = document.getElementById('admin-add-user-modal');
            modal.classList.add('hidden'); modal.classList.remove('flex');
        }
        function adminCreateNewUser() {
            const login = document.getElementById('new-user-login').value.trim();
            const pass = document.getElementById('new-user-pass').value.trim();
            const role = document.getElementById('new-user-role').value;
            const startUpto = parseInt(document.getElementById('new-user-start-lesson').value) || 2;
            const winsCount = Math.max(0, parseInt(document.getElementById('new-user-wins').value) || 0);
            const streakVal = Math.max(1, parseInt(document.getElementById('new-user-streak').value) || 1);
            const isVip = document.getElementById('new-user-vip').checked;

            if (login.length < 2) { alert("Login kamida 2 ta belgidan iborat bo'lsin!"); return; }
            if (pass.length < 4) { alert("Parol kamida 4 ta belgidan iborat bo'lsin!"); return; }
            if (allUsersData[login] || login.toLowerCase() === CURRENT_ADMIN_NAME.toLowerCase()) {
                alert("⚠️ Bunday loginli foydalanuvchi allaqachon mavjud!"); return;
            }

            let unlocked = [];
            for (let i = 0; i <= startUpto; i++) unlocked.push(i);
            let completed = [];
            for (let i = 0; i < startUpto; i++) completed.push(i);
            let winsArr = [];
            for (let i = 0; i < winsCount; i++) winsArr.push(i + 2);

            allUsersData[login] = {
                password: btoa(pass),
                completedLessons: completed,
                unlockedLessons: unlocked,
                passedFinalLessons: [...completed],
                wonBattles: winsArr,
                failCounts: {},
                penaltyFails: {},
                lockedFinals: {},
                timeSpent: 0,
                chatHistory: [],
                notifs: true,
                banned: false,
                vip: isVip,
                note: '',
                role: role,
                modPerms: Object.assign({}, DEFAULT_MOD_PERMS),
                lastSeen: new Date().toLocaleString('uz-UZ'),
                lastActiveTs: Date.now(),
                streak: streakVal
            };

            localStorage.setItem('pyMastersAllUsers', JSON.stringify(allUsersData));
            logLiveEvent(login, 'register', `Admin tomonidan platformaga qo'shildi!`);
            logAuditAction(`Yangi foydalanuvchi yaratdi: "${login}" (${role})`);
            closeAddUserModal();
            renderAdminTable(); renderStaffList(); updateDashboardStats();
            alert(`✅ "${login}" muvaffaqiyatli yaratildi!`);
        }

        // FOYDALANUVCHINI TO'LIQ BOSHQARISH / TAHRIRLASH MODALI
        function toggleEditModPermsBox() {
            const role = document.getElementById('edit-user-role').value;
            document.getElementById('edit-mod-perms-box').style.display = (role === 'moderator') ? 'block' : 'none';
        }
        function openEditUserModal(uname) {
            const d = allUsersData[uname];
            if (!d) return;
            ensureUserMasteryStructs(d);
            document.getElementById('edit-user-target').value = uname;
            document.getElementById('edit-user-avatar').innerText = uname.charAt(0).toUpperCase();
            document.getElementById('edit-user-title').innerText = `${uname} — To'liq Boshqaruv`;
            document.getElementById('edit-user-pass').value = '';
            document.getElementById('edit-user-role').value = d.role || 'student';
            document.getElementById('edit-user-wins').value = d.wonBattles.length;
            document.getElementById('edit-user-streak').value = d.streak || 1;
            document.getElementById('edit-user-note').value = d.note || '';
            document.getElementById('edit-user-vip').checked = !!d.vip;

            const perms = Object.assign({}, DEFAULT_MOD_PERMS, d.modPerms || {});
            document.getElementById('perm-studio').checked = !!perms.studio;
            document.getElementById('perm-users').checked = !!perms.users;
            document.getElementById('perm-inbox').checked = !!perms.inbox;
            document.getElementById('perm-ai').checked = !!perms.ai;
            document.getElementById('perm-notify').checked = !!perms.notify;
            toggleEditModPermsBox();

            const maxUnlocked = d.unlockedLessons.length ? Math.max(...d.unlockedLessons) : 2;
            const sel = document.getElementById('edit-user-unlock-upto');
            sel.innerHTML = courseLessons.map((title, i) => `<option value="${i}" ${i === maxUnlocked ? 'selected' : ''}>${escapeHtml(title)}</option>`).join('');

            const modal = document.getElementById('admin-edit-user-modal');
            modal.classList.remove('hidden'); modal.classList.add('flex');
        }
        function closeEditUserModal() {
            const modal = document.getElementById('admin-edit-user-modal');
            modal.classList.add('hidden'); modal.classList.remove('flex');
        }
        function adminSaveUserEdits() {
            const uname = document.getElementById('edit-user-target').value;
            const d = allUsersData[uname];
            if (!d) return;
            ensureUserMasteryStructs(d);

            const newPass = document.getElementById('edit-user-pass').value.trim();
            if (newPass.length >= 4) d.password = btoa(newPass);
            else if (newPass.length > 0 && newPass.length < 4) { alert("Yangi parol kamida 4 belgi bo'lishi kerak!"); return; }

            d.role = document.getElementById('edit-user-role').value;
            if (d.role === 'moderator') {
                d.modPerms = {
                    studio: document.getElementById('perm-studio').checked,
                    users: document.getElementById('perm-users').checked,
                    inbox: document.getElementById('perm-inbox').checked,
                    ai: document.getElementById('perm-ai').checked,
                    notify: document.getElementById('perm-notify').checked
                };
            }

            const unlockUpto = parseInt(document.getElementById('edit-user-unlock-upto').value) || 2;
            let unlocked = [];
            for (let i = 0; i <= unlockUpto; i++) unlocked.push(i);
            d.unlockedLessons = unlocked;

            const winsTarget = Math.max(0, parseInt(document.getElementById('edit-user-wins').value) || 0);
            let winsArr = [];
            for (let i = 0; i < winsTarget; i++) winsArr.push(i + 2);
            d.wonBattles = winsArr;

            d.streak = Math.max(0, parseInt(document.getElementById('edit-user-streak').value) || 1);
            d.note = document.getElementById('edit-user-note').value.trim();
            d.vip = document.getElementById('edit-user-vip').checked;

            localStorage.setItem('pyMastersAllUsers', JSON.stringify(allUsersData));
            logAuditAction(`"${uname}" ma'lumotlari va ruxsatlarini tahrirladi`);
            closeEditUserModal();
            renderAdminTable(); renderStaffList(); updateDashboardStats();
            alert(`✅ ${uname} ma'lumotlari saqlandi!`);
        }
        function adminResetUserPenalties() {
            const uname = document.getElementById('edit-user-target').value;
            const d = allUsersData[uname]; if (!d) return;
            d.penaltyFails = {}; d.lockedFinals = {};
            localStorage.setItem('pyMastersAllUsers', JSON.stringify(allUsersData));
            logAuditAction(`"${uname}" uchun jazo shkalasi va qulflarni nolladi`);
            renderAdminTable();
            alert(`🔓 ${uname} uchun barcha jazo shkalasi va test qulflari olib tashlandi!`);
        }
        function adminUnlockAllForUser() {
            const uname = document.getElementById('edit-user-target').value;
            const d = allUsersData[uname]; if (!d) return;
            d.unlockedLessons = courseLessons.map((_, i) => i);
            d.lockedFinals = {}; d.penaltyFails = {};
            document.getElementById('edit-user-unlock-upto').value = courseLessons.length - 1;
            localStorage.setItem('pyMastersAllUsers', JSON.stringify(allUsersData));
            logAuditAction(`"${uname}" uchun barcha ${courseLessons.length} ta darsni ochdi`);
            renderAdminTable();
            alert(`🔑 ${uname} uchun barcha ${courseLessons.length} ta dars ochildi!`);
        }
        function adminResetUserProgress() {
            const uname = document.getElementById('edit-user-target').value;
            if (!confirm(`${uname} ning barcha o'zlashtirgan darslari va ballarini 0 ga tushirasizmi?`)) return;
            const d = allUsersData[uname]; if (!d) return;
            d.completedLessons = []; d.unlockedLessons = [0, 1, 2]; d.passedFinalLessons = []; d.wonBattles = []; d.penaltyFails = {}; d.lockedFinals = {}; d.failCounts = {};
            localStorage.setItem('pyMastersAllUsers', JSON.stringify(allUsersData));
            logAuditAction(`"${uname}" progressini 0 ga tushirdi`);
            closeEditUserModal(); renderAdminTable(); updateDashboardStats();
            alert(`🔄 ${uname} progressi 0 ga tushirildi!`);
        }
        function adminDeleteUserConfirm() {
            const uname = document.getElementById('edit-user-target').value;
            if (!confirm(`⚠️ "${uname}" foydalanuvchisini butunlay o'chirasizmi?`)) return;
            delete allUsersData[uname];
            localStorage.setItem('pyMastersAllUsers', JSON.stringify(allUsersData));
            logAuditAction(`"${uname}" foydalanuvchisini o'chirdi`);
            closeEditUserModal(); renderAdminTable(); renderStaffList(); updateDashboardStats();
        }
        function quickToggleBanUser(uname) {
            const d = allUsersData[uname]; if (!d) return;
            d.banned = !d.banned;
            localStorage.setItem('pyMastersAllUsers', JSON.stringify(allUsersData));
            logAuditAction(`"${uname}" holatini o'zgartirdi: ${d.banned ? 'Bloklandi' : 'Blokdan ochildi'}`);
            renderAdminTable();
        }
        function quickDeleteUser(uname) {
            if (!confirm(`⚠️ "${uname}" ni o'chirishni tasdiqlaysizmi?`)) return;
            delete allUsersData[uname];
            localStorage.setItem('pyMastersAllUsers', JSON.stringify(allUsersData));
            logAuditAction(`"${uname}" ni ro'yxatdan o'chirdi`);
            renderAdminTable(); renderStaffList(); updateDashboardStats();
        }
        function openUserAnalytics(uname) {
            const d = allUsersData[uname]; if (!d) return;
            ensureUserMasteryStructs(d);
            const comp = d.completedLessons.length;
            const pct = Math.round((comp / (courseLessons.length || 42)) * 100);
            document.getElementById('an-name').innerText = uname;
            document.getElementById('an-mastery').innerText = `${comp}/${courseLessons.length} (${pct}%)`;
            document.getElementById('an-battles').innerText = `${d.wonBattles.length} g'alaba`;
            document.getElementById('an-lastseen').innerText = d.lastSeen || '-';

            let items = [];
            for (let k in d.failCounts) {
                if (d.failCounts[k] > 0) items.push(`<div class="flex justify-between p-2 rounded-lg bg-red-500/10 border border-red-500/20 text-xs"><span>${escapeHtml(courseLessons[k] || k + '-dars')}</span><b class="text-red-400">${d.failCounts[k]} marta xato</b></div>`);
            }
            for (let k in d.lockedFinals) {
                if (d.lockedFinals[k]) items.push(`<div class="p-2 rounded-lg bg-amber-500/15 border border-amber-500/30 text-xs text-amber-300 font-bold">🔐 ${escapeHtml(courseLessons[k] || k + '-dars')} yakuniy testi qulflangan</div>`);
            }
            document.getElementById('an-hardest').innerHTML = items.length ? items.join('') : '<span class="text-emerald-400 text-xs">✅ Hozircha jiddiy xatolar yo\'q</span>';
            const m = document.getElementById('analytics-modal');
            m.classList.remove('hidden'); m.classList.add('flex');
        }

        function renderAdminInbox() {
            const list = document.getElementById('admin-inbox-list'); if (!list) return;
            let entries = Object.entries(allUsersData).filter(([u]) => u.toLowerCase() !== CURRENT_ADMIN_NAME.toLowerCase());
            list.innerHTML = entries.map(([u, d]) => {
                const lastMsg = (d.chatHistory && d.chatHistory.length) ? d.chatHistory[d.chatHistory.length - 1].text : "Xabarlar tarixi yo'q";
                return `<div class="p-4 rounded-2xl bg-slate-900 border border-white/10 flex justify-between items-center gap-3"><div><b class="text-white">${escapeHtml(u)}</b><div class="text-xs text-gray-400 truncate max-w-md">${escapeHtml(lastMsg)}</div></div><button type="button" onclick="openAdminChat('${escapeHtml(u)}')" class="bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold px-4 py-2 rounded-xl shrink-0">Chatni ochish</button></div>`;
            }).join('');
        }
        function openAdminChat(user) { activeAdminChatUser = user; document.getElementById('admin-chat-title').innerText = user; document.getElementById('admin-chat-modal').classList.add('active'); renderAdminChatMsgs(); }
        function closeAdminChat() { document.getElementById('admin-chat-modal').classList.remove('active'); }
        function renderAdminChatMsgs() {
            const box = document.getElementById('admin-chat-messages');
            const hist = allUsersData[activeAdminChatUser]?.chatHistory || [];
            box.innerHTML = hist.map(m => `<div class="msg ${m.sender === 'admin' ? 'user' : 'bot'}">${escapeHtml(m.text)}</div>`).join('');
        }
        function sendAdminChatMsg() {
            const inp = document.getElementById('admin-chat-input'); const t = inp.value.trim(); if (!t) return;
            allUsersData[activeAdminChatUser].chatHistory.push({ sender: 'admin', text: t, time: new Date().toLocaleTimeString() });
            localStorage.setItem('pyMastersAllUsers', JSON.stringify(allUsersData)); inp.value = ""; renderAdminChatMsgs();
        }
        function massMessage() {
            const txt = prompt("Barcha o'quvchilarga yuboriladigan ommaviy xabar:");
            if (!txt || !txt.trim()) return;
            let count = 0;
            for (let u in allUsersData) {
                if (u.toLowerCase() !== CURRENT_ADMIN_NAME.toLowerCase()) {
                    if (!allUsersData[u].chatHistory) allUsersData[u].chatHistory = [];
                    allUsersData[u].chatHistory.push({ sender: 'admin', text: "📢 OMMAVIY XABAR: " + txt.trim(), time: new Date().toLocaleTimeString() });
                    count++;
                }
            }
            localStorage.setItem('pyMastersAllUsers', JSON.stringify(allUsersData));
            logAuditAction(`${count} ta foydalanuvchiga ommaviy xabar yubordi`);
            alert(`✅ ${count} ta foydalanuvchiga xabar yuborildi!`);
        }

        function toggleStudentInbox() { document.getElementById('student-inbox-modal').classList.toggle('active'); renderStudentInboxMsgs(); }
        function renderStudentInboxMsgs() {
            const box = document.getElementById('student-inbox-messages');
            const hist = allUsersData[currentUser]?.chatHistory || [];
            box.innerHTML = hist.length ? hist.map(m => `<div class="msg ${m.sender === 'student' ? 'user' : 'bot'}">${escapeHtml(m.text)}</div>`).join('') : '<div class="text-center text-gray-500 text-sm">Adminga savolingizni yozing!</div>';
        }
        function sendToAdmin() {
            const inp = document.getElementById('student-inbox-input'); const t = inp.value.trim(); if (!t) return;
            allUsersData[currentUser].chatHistory.push({ sender: 'student', text: t, time: new Date().toLocaleTimeString() });
            localStorage.setItem('pyMastersAllUsers', JSON.stringify(allUsersData)); inp.value = ""; renderStudentInboxMsgs();
        }

        function renderAIKnowledge() {
            const list = document.getElementById('ai-knowledge-list');
            list.innerHTML = aiBrain.map((it, i) => `<div class="flex justify-between p-3 border-b border-white/10"><div><b class="text-purple-400">${escapeHtml(it.q)}:</b> <span class="text-sm">${escapeHtml(it.a)}</span></div><button type="button" onclick="aiBrain.splice(${i},1); localStorage.setItem('pyMastersAIBrain',JSON.stringify(aiBrain)); renderAIKnowledge();" class="text-red-400 text-xs">O'chirish</button></div>`).join('');
        }
        function addAIKnowledge() {
            const q = document.getElementById('ai-q-input').value.trim(); const a = document.getElementById('ai-a-input').value.trim();
            if (q && a) { aiBrain.push({ q, a }); localStorage.setItem('pyMastersAIBrain', JSON.stringify(aiBrain)); renderAIKnowledge(); document.getElementById('ai-q-input').value = ''; document.getElementById('ai-a-input').value = ''; }
        }
        function sendAnnouncement() {
            const t = document.getElementById('admin-announcement').value.trim();
            if (t) { localStorage.setItem('pyMastersAnnouncement', t); logAuditAction(`Global e'lon joyladi: "${t}"`); checkAnnouncement(); alert("✅ E'lon joylandi!"); }
        }
        function clearAnnouncement() {
            localStorage.removeItem('pyMastersAnnouncement');
            document.getElementById('admin-announcement').value = '';
            document.getElementById('global-notification').style.display = 'none';
            logAuditAction(`Global e'lonni o'chirdi`);
            alert("🗑️ Global e'lon o'chirildi!");
        }
        function checkAnnouncement() {
            const t = localStorage.getItem('pyMastersAnnouncement');
            if (t) { document.getElementById('notif-text').innerText = "📢 " + t; document.getElementById('global-notification').style.display = 'block'; }
        }
        function dismissNotification() { document.getElementById('global-notification').style.display = 'none'; }

        function renderStaffList() {
            const box = document.getElementById('admin-staff-list');
            if (!box) return;
            const mods = Object.entries(allUsersData).filter(([, d]) => d.role === 'moderator');
            let html = `
            <div class="p-4 rounded-2xl bg-gradient-to-r from-amber-500/15 to-slate-900 border border-amber-500/40 flex flex-wrap justify-between items-center gap-3">
                <div>
                    <span class="px-2.5 py-0.5 rounded bg-amber-500 text-slate-950 text-[10px] font-black uppercase mr-2">ASOSIY ADMIN</span>
                    <b class="text-white text-base">${escapeHtml(CURRENT_ADMIN_NAME)}</b>
                    <div class="text-xs text-gray-400 mt-1">Barcha bo'limlar, foydalanuvchilar, testlar va tizim sozlamalari ustidan mutlaq nazorat</div>
                </div>
            </div>`;
            html += mods.length ? mods.map(([u, d]) => `
            <div class="p-4 rounded-2xl bg-slate-900/90 border border-cyan-500/35 flex flex-wrap justify-between items-center gap-3">
                <div>
                    <span class="px-2.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 text-[10px] font-black uppercase mr-2">MODERATOR</span>
                    <b class="text-white text-sm">${escapeHtml(u)}</b>
                    <div class="text-xs text-gray-400 mt-1">Oxirgi faollik: ${escapeHtml(d.lastSeen || '-')}</div>
                </div>
                <div class="flex gap-2">
                    <button type="button" onclick="openEditUserModal('${escapeHtml(u)}')" class="bg-blue-600/20 hover:bg-blue-600 text-blue-300 hover:text-white text-xs font-bold px-3.5 py-2 rounded-xl">Ruxsatlar</button>
                    <button type="button" onclick="allUsersData['${escapeHtml(u)}'].role='student'; localStorage.setItem('pyMastersAllUsers', JSON.stringify(allUsersData)); renderStaffList(); renderAdminTable();" class="bg-red-500/20 hover:bg-red-600 text-red-300 hover:text-white text-xs font-bold px-3.5 py-2 rounded-xl">Lavozimdan olish</button>
                </div>
            </div>`).join('') : '<div class="text-gray-400 text-xs p-4 bg-slate-900/60 rounded-2xl border border-white/5">Hozircha qo\'shimcha moderatorlar yo\'q. Yuqoridagi tugma orqali qo\'shishingiz mumkin.</div>';
            box.innerHTML = html;
        }

        function loadSystemSettingsUI() {
            const allowReg = localStorage.getItem('pyMastersAllowRegister') !== 'false';
            const maintMode = localStorage.getItem('pyMastersMaintenance') === 'true';
            const chkReg = document.getElementById('setting-allow-register');
            const lblReg = document.getElementById('setting-reg-label');
            if (chkReg) chkReg.checked = allowReg;
            if (lblReg) {
                lblReg.innerText = allowReg ? 'Ruxsat berilgan' : 'Yopilgan (Faqat Admin)';
                lblReg.className = allowReg ? 'text-xs font-extrabold text-emerald-400' : 'text-xs font-extrabold text-red-400';
            }
            const chkMaint = document.getElementById('setting-maintenance-mode');
            const lblMaint = document.getElementById('setting-maint-label');
            if (chkMaint) chkMaint.checked = maintMode;
            if (lblMaint) {
                lblMaint.innerText = maintMode ? 'YOQILGAN (Faqat Admin)' : 'O\'chirilgan';
                lblMaint.className = maintMode ? 'text-xs font-extrabold text-amber-400' : 'text-xs font-extrabold text-gray-400';
            }
        }
        function toggleRegistrationSetting() {
            const checked = document.getElementById('setting-allow-register').checked;
            localStorage.setItem('pyMastersAllowRegister', checked ? 'true' : 'false');
            logAuditAction(`Mustaqil ro'yxatdan o'tishni ${checked ? 'yoqdi' : 'o\'chirdi'}`);
            loadSystemSettingsUI();
        }
        function toggleMaintenanceSetting() {
            const checked = document.getElementById('setting-maintenance-mode').checked;
            localStorage.setItem('pyMastersMaintenance', checked ? 'true' : 'false');
            logAuditAction(`Texnik ishlar rejimini ${checked ? 'yoqdi' : 'o\'chirdi'}`);
            loadSystemSettingsUI();
        }
        function giveBonusToAllUsers() {
            if (!confirm("Barcha faol o'quvchilarga +1 Kod Jangi g'alabasi (+50 ball) bonus berilsinmi?")) return;
            let count = 0;
            for (let u in allUsersData) {
                if (u.toLowerCase() !== CURRENT_ADMIN_NAME.toLowerCase() && !allUsersData[u].banned) {
                    ensureUserMasteryStructs(allUsersData[u]);
                    allUsersData[u].wonBattles.push(100 + allUsersData[u].wonBattles.length);
                    count++;
                }
            }
            localStorage.setItem('pyMastersAllUsers', JSON.stringify(allUsersData));
            logAuditAction(`${count} ta o'quvchiga +50 ball bonus berdi`);
            renderAdminTable(); updateDashboardStats();
            alert(`🎁 ${count} ta faol o'quvchiga +50 ball bonus berildi!`);
        }

        function exportFullSystemBackup() {
            const backup = {
                version: "PYMASTERS_FULL_2026",
                date: new Date().toISOString(),
                users: allUsersData,
                titles: courseLessons,
                contents: l,
                meta: lessonMeta,
                finalTests: finalQuestionBank,
                miniTests: miniTests,
                codeBattles: codeBattles,
                aiBrain: aiBrain
            };
            const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
            const a = document.createElement('a');
            a.href = URL.createObjectURL(blob);
            a.download = `pymasters_full_backup_${new Date().toISOString().slice(0,10)}.json`;
            a.click();
            logAuditAction(`To'liq tizim zaxirasini eksport qildi`);
        }
        function importFullSystemBackup(e) {
            const file = e.target.files[0]; if (!file) return;
            const reader = new FileReader();
            reader.onload = (ev) => {
                try {
                    const data = JSON.parse(ev.target.result);
                    if (data.users) { allUsersData = data.users; localStorage.setItem('pyMastersAllUsers', JSON.stringify(allUsersData)); }
                    if (data.titles && data.contents) {
                        courseLessons = data.titles; l = data.contents; lessonMeta = data.meta || {};
                        finalQuestionBank = data.finalTests || {}; miniTests = data.miniTests || {}; codeBattles = data.codeBattles || {};
                        saveCourseData(); saveTestsData();
                    }
                    if (data.aiBrain) { aiBrain = data.aiBrain; localStorage.setItem('pyMastersAIBrain', JSON.stringify(aiBrain)); }
                    logAuditAction(`To'liq tizim zaxirasini tikladi (Import)`);
                    renderAdminTable(); renderLessonsList(); updateDashboardStats();
                    alert("✅ To'liq tizim zaxirasi muvaffaqiyatli tiklandi!");
                } catch (err) { alert("❌ Zaxira fayli formati noto'g'ri!"); }
            };
            reader.readAsText(file);
        }

        function changeAdminName() { const n = document.getElementById('new-admin-name').value.trim(); if (n.length >= 3) { CURRENT_ADMIN_NAME = n; localStorage.setItem('pyMastersAdminName', n); localStorage.setItem('pyMastersUser', n); alert("Yangilandi!"); } }
        function changeAdminPassword() { const p = document.getElementById('new-admin-pass').value.trim(); if (p.length >= 4) { localStorage.setItem('pyMastersAdminCode', btoa(p)); alert("Yangilandi!"); } }
        function exportFullCourse() {
            const blob = new Blob([JSON.stringify({ titles: courseLessons, contents: l, meta: lessonMeta, finalTests: finalQuestionBank, miniTests: miniTests, codeBattles: codeBattles }, null, 2)], { type: "application/json" });
            const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = "pymasters_kurs.json"; a.click();
        }
        function importFullCourse(e) {
            const file = e.target.files[0]; if (!file) return;
            const reader = new FileReader();
            reader.onload = (ev) => {
                const data = JSON.parse(ev.target.result);
                if (data.titles && data.contents) {
                    courseLessons = data.titles; l = data.contents; lessonMeta = data.meta || {};
                    finalQuestionBank = data.finalTests || {}; miniTests = data.miniTests || {}; codeBattles = data.codeBattles || {};
                    saveCourseData(); saveTestsData(); studioSelectLesson(0, true); renderLessonsList(); alert("Tiklandi!");
                }
            };
            reader.readAsText(file);
        }
        function exportToCSV() {
            let csv = "Login,Rol,VIP,Holati,O'zlashtirilgan_darslar,Kod_Jangi_Galabalari,Reyting_Ball,Oxirgi_Faollik\n";
            Object.entries(allUsersData).forEach(([u, d]) => {
                if (u.toLowerCase() === CURRENT_ADMIN_NAME.toLowerCase()) return;
                const comp = d.completedLessons?.length || 0;
                const wins = d.wonBattles?.length || 0;
                csv += `"${u}","${d.role || 'student'}","${d.vip ? 'Ha' : 'Yoq'}","${d.banned ? 'Bloklangan' : 'Faol'}",${comp},${wins},${comp * 20 + wins * 50},"${d.lastSeen || '-'}"\n`;
            });
            const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' })); a.download = "pymasters_users.csv"; a.click();
        }

        window.onload = function() {
            applyTheme(); applyCustomLessons(); applyCustomTests(); checkAnnouncement(); checkAuth(); initCodeMirrorEditor(); loadLesson(0); initPyodide();
        };
