// ================= js/ui.js =================
const UI = {
    renderHeader() {
        document.getElementById('hearts-count').innerText = State.hearts;
        document.getElementById('stars-count').innerText = State.stars;
    },

    renderRoadmap() {
        const container = document.getElementById('roadmap');
        container.innerHTML = ''; // Tozalash

        // Jami 42 ta dars (0 dan 41 gacha)
        for (let i = 0; i <= 41; i++) {
            const node = document.createElement('div');
            node.classList.add('lesson-node');
            
            // Zig-zag effekti ucnun css ga variable beramiz
            node.style.setProperty('--tz', i % 2 === 0 ? 1 : -1);
            
            // Agar progressda bo'lsa va ochilgan bo'lsa
            if (State.progress[i] && State.progress[i].completed) {
                node.classList.add('completed');
                node.innerHTML = '⭐'; // Yoki tugaganlik belgisi
            } else if (State.progress[i] && State.progress[i].unlocked) {
                node.classList.add('active');
                node.innerText = i;
            } else {
                node.classList.add('locked');
                node.innerHTML = '🔒';
            }

            // Bosish hodisasi
            node.addEventListener('click', () => {
                if (State.progress[i] && (State.progress[i].unlocked || State.progress[i].completed)) {
                    App.startLesson(i);
                } else {
                    alert("Avval oldingi darslarni tugating!");
                }
            });

            container.appendChild(node);
        }
    },

    showLessonModal() {
        document.getElementById('lesson-modal').style.display = 'block';
    },

    closeLessonModal() {
        document.getElementById('lesson-modal').style.display = 'none';
    },

    // HTML teglariga almashtirish (Nazariya uchun)
    formatMarkdown(text) {
        let html = text.replace(/### (.*?)\n/g, '<h3>$1</h3>');
        html = html.replace(/# (.*?)\n/g, '<h1>$1</h1>');
        html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
        html = html.replace(/\*(.*?)\n/g, '<li>$1</li>');
        html = html.replace(/`(.*?)`/g, '<code style="background:#f0f0f0; padding:2px 5px; border-radius:4px; color:#d32f2f;">$1</code>');
        return html;
    },

    renderTheory(lessonId, stepIndex) {
        const contentBox = document.getElementById('lesson-content');
        const rawText = l[lessonId][stepIndex];
        contentBox.innerHTML = this.formatMarkdown(rawText);
        
        document.getElementById('btn-next').innerText = "Tushundim, Testga o'tish";
        document.getElementById('btn-next').onclick = () => App.startMiniTest();
    },

    renderTest(questionObj, isFinal = false) {
        const contentBox = document.getElementById('lesson-content');
        let html = `<h3>${isFinal ? "🏆 Yakuniy Nazorat" : "🧠 Mini Test"}</h3>`;
        html += `<h2 style="margin-bottom: 20px;">${questionObj.q}</h2>`;
        
        questionObj.opts.forEach((opt, index) => {
            html += `<button class="option-btn" onclick="App.checkAnswer(${index}, ${questionObj.ans})">${opt}</button>`;
        });
        
        contentBox.innerHTML = html;
        document.getElementById('btn-next').style.display = 'none'; // Testda button yashiriladi
    },
    
    showNextButton(text, action) {
        const btn = document.getElementById('btn-next');
        btn.innerText = text;
        btn.style.display = 'block';
        btn.onclick = action;
    },

    flashResult(isCorrect, btnElement) {
        if (isCorrect) {
            btnElement.classList.add('correct');
            // Tovush qoshish mumkin
        } else {
            btnElement.classList.add('wrong');
        }
    }
};