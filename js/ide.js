// ================= js/ide.js =================
const IDE = {
    toggle() {
        const ideModal = document.getElementById('ide-modal');
        if (ideModal.style.display === 'none' || ideModal.style.display === '') {
            ideModal.style.display = 'flex';
        } else {
            ideModal.style.display = 'none';
        }
    },

    async runCode() {
        const codeInput = document.getElementById('python-code').value;
        const outputBox = document.getElementById('ide-output');
        const runBtn = document.getElementById('run-btn');

        if (!codeInput.trim()) {
            outputBox.innerText = "Avval kod yozing!";
            return;
        }

        runBtn.innerText = "Ishlamoqda 🏃‍♂️...";
        runBtn.disabled = true;
        outputBox.style.color = "#d4d4d4";
        outputBox.innerText = "Serverga ulanmoqda... Javob kuting!";

        try {
            // Piston API (Tekin va ochiq Python compiler API)
            const response = await fetch('https://emkc.org/api/v2/piston/execute', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    language: "python",
                    version: "3.10.0", // Python versiyasi
                    files: [{ content: codeInput }]
                })
            });

            const data = await response.json();
            
            if (data.run.stderr) {
                // Xato bo'lsa qizil rangda chiqaramiz
                outputBox.style.color = "#ff4b4b";
                outputBox.innerText = data.run.stderr;
            } else {
                // To'g'ri bo'lsa oq rangda
                outputBox.style.color = "#58cc02";
                outputBox.innerText = data.run.output || "Dastur tugadi. Ekranga hech narsa chiqmadi.";
            }

        } catch (error) {
            outputBox.style.color = "#ff4b4b";
            outputBox.innerText = "Ulanishda xatolik yuz berdi. Internetni tekshiring!";
        } finally {
            runBtn.innerText = "▶ Kodni Yurgizish";
            runBtn.disabled = false;
        }
    }
};