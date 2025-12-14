// Клас Cipher для шифрування та розшифрування повідомлень
class Cipher {
    constructor() {
        this.messages = [];
    }

    addMessage(msg) {
        this.messages.push(msg);
    }

    // Шифрування всіх повідомлень
    encodeAll(key) {
        this.messages = this.messages.map(msg => this.shiftString(msg, key));
    }

    // Дешифрування всіх повідомлень
    decodeAll(key) {
        this.messages = this.messages.map(msg => this.shiftString(msg, -key));
    }

    // Метод для зсуву символів
    shiftString(str, key) {
        // Підтримка кирилиці (А-Я, а-я) та латиниці (A-Z, a-z)
        return Array.from(str).map(char => {
            // Кирилиця великі
            if (char >= 'А' && char <= 'Я') {
                let code = char.charCodeAt(0) - 1040;
                let newCode = (code + key + 32) % 32;
                if (newCode < 0) newCode += 32;
                return String.fromCharCode(1040 + newCode);
            }
            // Кирилиця малі
            if (char >= 'а' && char <= 'я') {
                let code = char.charCodeAt(0) - 1072;
                let newCode = (code + key + 32) % 32;
                if (newCode < 0) newCode += 32;
                return String.fromCharCode(1072 + newCode);
            }
            // Латиниця великі
            if (char >= 'A' && char <= 'Z') {
                let code = char.charCodeAt(0) - 65;
                let newCode = (code + key + 26) % 26;
                if (newCode < 0) newCode += 26;
                return String.fromCharCode(65 + newCode);
            }
            // Латиниця малі
            if (char >= 'a' && char <= 'z') {
                let code = char.charCodeAt(0) - 97;
                let newCode = (code + key + 26) % 26;
                if (newCode < 0) newCode += 26;
                return String.fromCharCode(97 + newCode);
            }
            // Інші символи не змінюємо
            return char;
        }).join('');
    }
}

// Приклад використання
const cipher = new Cipher();
cipher.addMessage("Привіт!");
cipher.addMessage("Секретне повідомлення");
cipher.addMessage("Це третє секретне повідомлення!");

console.log("До шифрування:", cipher.messages);

cipher.encodeAll(2); // зсув на 2
console.log("Після шифрування (key=2):", cipher.messages);

cipher.decodeAll(2); // зсув назад
console.log("Після розшифрування (key=2):", cipher.messages);

// Додатково: тест з іншим ключем
cipher.encodeAll(5);
console.log("Після шифрування (key=5):", cipher.messages);
cipher.decodeAll(5);
console.log("Після розшифрування (key=5):", cipher.messages);
