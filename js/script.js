// ВЕСЬ JAVASCRIPT (с уведомлением о генерации)

// Получаем элементы
const passwordInput = document.getElementById('passwordOutput');
const lengthSlider = document.getElementById('lengthSlider');
const lengthValue = document.getElementById('lengthValue');
const useUpper = document.getElementById('useUpper');
const useLower = document.getElementById('useLower');
const useDigits = document.getElementById('useDigits');
const useSymbols = document.getElementById('useSymbols');
const generateBtn = document.getElementById('generateBtn');
const copyBtn = document.getElementById('copyBtn');
const toast = document.getElementById('toastMsg');
const generateToast = document.getElementById('generateToast');  // НОВЫЙ элемент

// Наборы символов
const upperSet = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
const lowerSet = 'abcdefghijkmnopqrstuvwxyz';
const digitSet = '23456789';
const symbolSet = '!@#$%^&*()_+[]{}<>?/\\|';

// Функция получения пула символов
function getCharacterPool() {
    let pool = '';
    
    if (useUpper.checked) pool += upperSet;
    if (useLower.checked) pool += lowerSet;
    if (useDigits.checked) pool += digitSet;
    if (useSymbols.checked) pool += symbolSet;
    
    return pool;
}

// Генерация пароля
function generatePassword(length, pool) {
    if (!pool || pool.length === 0) return '';
    
    let result = '';
    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * pool.length);
        result += pool[randomIndex];
    }
    return result;
}

// Функция показа уведомлений (универсальная)
function showNotification(toastElement, message, duration = 1800) {
    if (!toastElement) return;
    
    toastElement.textContent = message;
    toastElement.classList.add('show');
    
    setTimeout(() => {
        toastElement.classList.remove('show');
        // Восстанавливаем стандартное сообщение
        setTimeout(() => {
            if (toastElement.id === 'toastMsg') {
                toastElement.textContent = '✓ Скопировано!';
            } else if (toastElement.id === 'generateToast') {
                toastElement.textContent = '🎲 Пароль сгенерирован!';
            }
        }, 200);
    }, duration);
}

// Обновление пароля (С УВЕДОМЛЕНИЕМ)
function refreshPassword() {
    const length = parseInt(lengthSlider.value);
    const pool = getCharacterPool();
    
    // Проверка на ошибки
    if (pool.length === 0) {
        passwordInput.value = '⚠️ Выберите тип символов';
        showNotification(generateToast, '⚠️ Выберите символы для генерации', 2000);
        return;
    }
    
    // Генерируем новый пароль
    const newPassword = generatePassword(length, pool);
    passwordInput.value = newPassword;
    
    // ПОКАЗЫВАЕМ УВЕДОМЛЕНИЕ О ГЕНЕРАЦИИ
    showNotification(generateToast, '🎲 Новый пароль сгенерирован!', 1500);
}

// Копирование в буфер
async function copyToClipboard() {
    const text = passwordInput.value;
    
    if (!text || text.includes('⚠️') || text === '') {
        showNotification(toast, '❌ Нечего копировать', 1500);
        return;
    }
    
    try {
        await navigator.clipboard.writeText(text);
        showNotification(toast, '✅ Пароль скопирован!', 1500);
    } catch (err) {
        // Fallback для старых браузеров
        const textarea = document.createElement('textarea');
        textarea.value = text;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        showNotification(toast, '📋 Скопировано!', 1500);
    }
}

// Обработчики событий
lengthSlider.addEventListener('input', () => {
    lengthValue.textContent = lengthSlider.value;
    refreshPassword();  // При изменении длины тоже генерируем новый пароль
});

// При изменении настроек - генерируем новый пароль
useUpper.addEventListener('change', refreshPassword);
useLower.addEventListener('change', refreshPassword);
useDigits.addEventListener('change', refreshPassword);
useSymbols.addEventListener('change', refreshPassword);

// Кнопка генерации (тоже показывает уведомление)
generateBtn.addEventListener('click', refreshPassword);

// Кнопка копирования
copyBtn.addEventListener('click', copyToClipboard);

// Запуск при загрузке страницы
refreshPassword();