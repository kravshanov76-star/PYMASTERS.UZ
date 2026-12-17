// ================= js/state.js =================
const State = {
    hearts: 5,
    stars: 0,
    currentLessonId: null,
    currentStepIndex: 0,
    isFinalTest: false,
    
    // Foydalanuvchi progressi (Qaysi dars ochilgan, qaysi tugatilgan)
    progress: {},

    init() {
        // LocalStorage dan o'qiymiz
        const savedProgress = localStorage.getItem('pyMastersProgress');
        if (savedProgress) {
            this.progress = JSON.parse(savedProgress);
        } else {
            // Birinchi marta kirganda 0-dars ochiq bo'ladi
            this.progress[0] = { unlocked: true, completed: false };
            this.save();
        }

        const savedStats = localStorage.getItem('pyMastersStats');
        if(savedStats) {
            const stats = JSON.parse(savedStats);
            this.hearts = stats.hearts;
            this.stars = stats.stars;
        }
    },

    save() {
        localStorage.setItem('pyMastersProgress', JSON.stringify(this.progress));
        localStorage.setItem('pyMastersStats', JSON.stringify({hearts: this.hearts, stars: this.stars}));
    },

    unlockLesson(id) {
        if (!this.progress[id]) {
            this.progress[id] = { unlocked: true, completed: false };
            this.save();
        }
    },

    completeLesson(id) {
        if (this.progress[id]) {
            this.progress[id].completed = true;
            this.stars += 10; // Har bir dars ucnun 10 yulduz
            this.save();
        }
    },

    decreaseHeart() {
        if (this.hearts > 0) {
            this.hearts--;
            this.save();
        }
        return this.hearts;
    },
    
    addHeart(amount) {
        this.hearts += amount;
        if(this.hearts > 5) this.hearts = 5; // Max 5 ta jon
        this.save();
    }
};

// Ilovani yuklashda stateni inisializatsiya qilamiz
State.init();