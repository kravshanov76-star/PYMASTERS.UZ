// ================= js/auth.js =================
const Auth = {
    currentUser: null,

    init() {
        const savedUser = localStorage.getItem('pyMastersCurrentUser');
        if (savedUser) {
            this.currentUser = JSON.parse(savedUser);
            this.updateUIAfterLogin();
        } else {
            this.showLoginModal();
        }
    },

    register(username, password) {
        if (!username || !password) return alert("Barcha maydonlarni to'ldiring!");
        
        let users = JSON.parse(localStorage.getItem('pyMastersUsers')) || {};
        if (users[username]) {
            return alert("Bu ism band! Boshqa login tanlang.");
        }

        users[username] = { password: password, progress: {}, hearts: 5, stars: 0 };
        localStorage.setItem('pyMastersUsers', JSON.stringify(users));
        
        this.login(username, password);
    },

    login(username, password) {
        let users = JSON.parse(localStorage.getItem('pyMastersUsers')) || {};
        
        if (users[username] && users[username].password === password) {
            this.currentUser = username;
            localStorage.setItem('pyMastersCurrentUser', JSON.stringify(username));
            alert(`Xush kelibsiz, ${username}!`);
            
            this.updateUIAfterLogin();
        } else {
            alert("Login yoki parol noto'g'ri!");
        }
    },

    logout() {
        this.currentUser = null;
        localStorage.removeItem('pyMastersCurrentUser');
        window.location.reload(); // Sahifani yangilash
    },

    updateUIAfterLogin() {
        document.getElementById('auth-modal').style.display = 'none';
        // Bu yerda State.js ga xabar berib, aynan shu userning progressini yuklash mumkin
        console.log("Foydalanuvchi tizimda:", this.currentUser);
    },

    showLoginModal() {
        document.getElementById('auth-modal').style.display = 'flex';
    }
};

// Ilova yuklanganda Auth ni tekshiramiz
document.addEventListener("DOMContentLoaded", () => {
    Auth.init();
});