// ================= js/chat.js =================
const Chat = {
    toggle() {
        const chatBox = document.getElementById('chat-modal');
        if (chatBox.style.display === 'none' || chatBox.style.display === '') {
            chatBox.style.display = 'flex';
        } else {
            chatBox.style.display = 'none';
        }
    },

    sendMessage() {
        const inputField = document.getElementById('chat-input');
        const text = inputField.value.trim();
        if (!text) return;

        this.appendMessage(text, 'user');
        inputField.value = '';

        // "Sun'iy intellekt" javobi ucnun kuttiramiz
        setTimeout(() => {
            this.generateResponse(text);
        }, 1000);
    },

    appendMessage(text, sender) {
        const chatBody = document.getElementById('chat-body');
        const msgDiv = document.createElement('div');
        msgDiv.classList.add('chat-message', sender);
        msgDiv.innerText = text;
        chatBody.appendChild(msgDiv);
        chatBody.scrollTop = chatBody.scrollHeight; // Pastga tushirib turish
    },

    generateResponse(userText) {
        let text = userText.toLowerCase();
        let botReply = "Kechirasiz, tushunmadim. Kod haqida batafsilroq savol bering.";

        // Oddiy mantiqiy chatbot dori (Mock AI)
        if (text.includes("salom")) {
            botReply = "Assalomu alaykum! Python boyicha savolingiz bormi?";
        } else if (text.includes("error") || text.includes("xato")) {
            botReply = "Qizil xato oldingizmi? SyntaxError (qavs xatosi) yoxud IndentationError (probel xatosi) emasligini tekshiring!";
        } else if (text.includes("print")) {
            botReply = "print() bu Pythonda ekranga ma'lumot chiqarish funksiyasi. Masalan: print('Salom')";
        } else if (text.includes("for") || text.includes("tsikl")) {
            botReply = "For tsikli ro'yxat yoki matn ichida aylanib chiqish uchun ishlatiladi. Davom eting, o'rganib olasiz!";
        }

        this.appendMessage("🤖 Bot: " + botReply, 'bot');
    }
};