// ================= js/app.js =================
const App = {
    currentTestQuestions: [],
    currentTestQuestionIndex: 0,

    init() {
        UI.renderHeader();
        UI.renderRoadmap();
    },

    startLesson(id) {
        if(State.hearts <= 0) {
            alert("Jonlaringiz tugagan! Biroz kuting yoki video ko'rib jon oling.");
            return;
        }
        State.currentLessonId = id;
        State.currentStepIndex = 0;
        State.isFinalTest = false;
        
        UI.showLessonModal();
        this.loadStep();
    },

    loadStep() {
        // Agar 4 ta qadam tugagan bo'lsa -> Final testga
        if (State.currentStepIndex >= 4) {
            this.startFinalTest();
            return;
        }
        // Nazariyani chiqarish
        UI.renderTheory(State.currentLessonId, State.currentStepIndex);
    },

    startMiniTest() {
        // Joriy qadam ucnun mini testlarni olish (5 ta test)
        this.currentTestQuestions = miniTests[State.currentLessonId][State.currentStepIndex];
        this.currentTestQuestionIndex = 0;
        this.loadTestQuestion();
    },

    startFinalTest() {
        State.isFinalTest = true;
        this.currentTestQuestions = finalQuestionBank[State.currentLessonId];
        this.currentTestQuestionIndex = 0;
        this.loadTestQuestion();
    },

    loadTestQuestion() {
        if (this.currentTestQuestionIndex >= this.currentTestQuestions.length) {
            // Test tugadi
            if (State.isFinalTest) {
                this.finishLesson();
            } else {
                // Mini test tugadi -> Keyingi qadamga o'tish
                State.currentStepIndex++;
                this.loadStep();
            }
            return;
        }

        const q = this.currentTestQuestions[this.currentTestQuestionIndex];
        UI.renderTest(q, State.isFinalTest);
    },

    checkAnswer(selectedIndex, correctIndex) {
        const buttons = document.querySelectorAll('.option-btn');
        // Tugmalarni passiv qilish (2 marta bosmaslik ucnun)
        buttons.forEach(btn => btn.disabled = true);

        if (selectedIndex === correctIndex) {
            // To'g'ri javob
            UI.flashResult(true, buttons[selectedIndex]);
            setTimeout(() => {
                this.currentTestQuestionIndex++;
                this.loadTestQuestion();
            }, 1000);
        } else {
            // Noto'g'ri javob
            UI.flashResult(false, buttons[selectedIndex]);
            UI.flashResult(true, buttons[correctIndex]); // To'g'risini ham ko'rsatish
            
            const remainingHearts = State.decreaseHeart();
            UI.renderHeader();

            if (remainingHearts <= 0) {
                setTimeout(() => {
                    alert("Game Over! Jonlaringiz tugadi. Darsni boshidan boshlaysiz.");
                    UI.closeLessonModal();
                }, 1500);
            } else {
                setTimeout(() => {
                    this.currentTestQuestionIndex++;
                    this.loadTestQuestion();
                }, 1500);
            }
        }
    },

    finishLesson() {
        alert("Tabriklaymiz! Siz ushbu darsni muvaffaqiyatli yakunladingiz! 🚀 +10 ⭐");
        State.completeLesson(State.currentLessonId);
        
        // Keyingi darsni ochish (Agar 41-dars bo'lmasa)
        if(State.currentLessonId < 41) {
            State.unlockLesson(State.currentLessonId + 1);
        }
        
        UI.renderHeader();
        UI.renderRoadmap();
        UI.closeLessonModal();
    }
};

// Ilova yuklanganda ishga tushirish
document.addEventListener("DOMContentLoaded", () => {
    App.init();
});