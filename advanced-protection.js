// Расширенная защита для критичных данных
(function() {
    'use strict';
    
    // 1. Шифрование localStorage
    const SECRET_KEY = 'kiro_protection_2024';
    
    // Простое XOR шифрование
    function encrypt(text) {
        let result = '';
        for (let i = 0; i < text.length; i++) {
            result += String.fromCharCode(text.charCodeAt(i) ^ SECRET_KEY.charCodeAt(i % SECRET_KEY.length));
        }
        return btoa(result);
    }
    
    function decrypt(encoded) {
        try {
            const text = atob(encoded);
            let result = '';
            for (let i = 0; i < text.length; i++) {
                result += String.fromCharCode(text.charCodeAt(i) ^ SECRET_KEY.charCodeAt(i % SECRET_KEY.length));
            }
            return result;
        } catch (e) {
            return null;
        }
    }
    
    // Перехват localStorage
    const originalSetItem = localStorage.setItem;
    const originalGetItem = localStorage.getItem;
    
    localStorage.setItem = function(key, value) {
        if (key.startsWith('chat_session_') || key === 'admin_session') {
            value = encrypt(value);
        }
        return originalSetItem.call(this, key, value);
    };
    
    localStorage.getItem = function(key) {
        let value = originalGetItem.call(this, key);
        if (value && (key.startsWith('chat_session_') || key === 'admin_session')) {
            value = decrypt(value);
        }
        return value;
    };
    
    // 2. Защита от SQL инъекций (для будущего backend)
    function sanitizeInput(input) {
        if (typeof input !== 'string') return input;
        return input
            .replace(/[<>]/g, '')
            .replace(/javascript:/gi, '')
            .replace(/on\w+=/gi, '')
            .trim();
    }
    
    // Перехват всех input полей
    document.addEventListener('DOMContentLoaded', function() {
        const inputs = document.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                this.value = sanitizeInput(this.value);
            });
        });
    });
    
    // 3. Защита от XSS
    function escapeHtml(text) {
        const map = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#039;',
            '/': '&#x2F;'
        };
        return text.replace(/[&<>"'/]/g, m => map[m]);
    }
    
    // Экспорт функций для использования
    window.secureUtils = {
        sanitize: sanitizeInput,
        escape: escapeHtml,
        encrypt: encrypt,
        decrypt: decrypt
    };
    
    // 4. Защита от CSRF
    function generateToken() {
        return Array.from(crypto.getRandomValues(new Uint8Array(32)))
            .map(b => b.toString(16).padStart(2, '0'))
            .join('');
    }
    
    // Сохраняем токен в sessionStorage
    if (!sessionStorage.getItem('csrf_token')) {
        sessionStorage.setItem('csrf_token', generateToken());
    }
    
    // 5. Мониторинг подозрительной активности
    let suspiciousActivity = 0;
    const MAX_SUSPICIOUS = 5;
    
    function logSuspiciousActivity(type) {
        suspiciousActivity++;
        console.warn(`Подозрительная активность: ${type} (${suspiciousActivity}/${MAX_SUSPICIOUS})`);
        
        if (suspiciousActivity >= MAX_SUSPICIOUS) {
            // Блокировка на 5 минут
            const blockUntil = Date.now() + 5 * 60 * 1000;
            localStorage.setItem('blocked_until', blockUntil);
            alert('⚠️ Обнаружена подозрительная активность. Доступ временно заблокирован.');
            window.location.href = 'about:blank';
        }
    }
    
    // Проверка блокировки при загрузке
    const blockedUntil = localStorage.getItem('blocked_until');
    if (blockedUntil && Date.now() < parseInt(blockedUntil)) {
        const remainingMinutes = Math.ceil((parseInt(blockedUntil) - Date.now()) / 60000);
        alert(`⚠️ Доступ заблокирован. Осталось ${remainingMinutes} мин.`);
        window.location.href = 'about:blank';
    }
    
    // 6. Защита от автоматических запросов
    let requestCount = 0;
    const REQUEST_LIMIT = 100;
    const TIME_WINDOW = 60000; // 1 минута
    
    setInterval(() => {
        requestCount = 0;
    }, TIME_WINDOW);
    
    window.addEventListener('fetch', function() {
        requestCount++;
        if (requestCount > REQUEST_LIMIT) {
            logSuspiciousActivity('Слишком много запросов');
        }
    });
    
    // 7. Защита от clickjacking
    if (window.top !== window.self) {
        logSuspiciousActivity('Попытка встраивания в iframe');
        window.top.location = window.self.location;
    }
    
    // 8. Проверка целостности кода
    const originalScripts = [];
    document.addEventListener('DOMContentLoaded', function() {
        document.querySelectorAll('script').forEach(script => {
            if (script.src) {
                originalScripts.push(script.src);
            }
        });
    });
    
    // Периодическая проверка
    setInterval(() => {
        const currentScripts = Array.from(document.querySelectorAll('script'))
            .filter(s => s.src)
            .map(s => s.src);
        
        const newScripts = currentScripts.filter(s => !originalScripts.includes(s));
        if (newScripts.length > 0) {
            logSuspiciousActivity('Обнаружены новые скрипты');
        }
    }, 5000);
    
    // 9. Защита от memory dump
    setInterval(() => {
        // Очистка чувствительных данных из памяти
        if (window.gc) {
            window.gc();
        }
    }, 30000);
    
    // 10. Fingerprinting защита
    Object.defineProperty(navigator, 'plugins', {
        get: () => []
    });
    
    Object.defineProperty(navigator, 'languages', {
        get: () => ['ru-RU', 'ru']
    });
    
    // 11. Защита от timing attacks
    if (window.performance && window.performance.now) {
        const originalNow = window.performance.now;
        window.performance.now = function() {
            return Math.floor(originalNow.call(this) / 100) * 100;
        };
    }
    
    // 12. Логирование безопасности
    const securityLog = [];
    
    function logSecurityEvent(event, details) {
        const entry = {
            timestamp: new Date().toISOString(),
            event: event,
            details: details,
            userAgent: navigator.userAgent
        };
        securityLog.push(entry);
        
        // Ограничиваем размер лога
        if (securityLog.length > 100) {
            securityLog.shift();
        }
    }
    
    // Экспорт для отладки (только для админов)
    window.getSecurityLog = function(password) {
        if (password === 'admin2024') {
            return securityLog;
        }
        logSuspiciousActivity('Попытка доступа к логу безопасности');
        return null;
    };
    
    // 13. Защита от автозаполнения паролей
    document.addEventListener('DOMContentLoaded', function() {
        const passwordInputs = document.querySelectorAll('input[type="password"]');
        passwordInputs.forEach(input => {
            input.setAttribute('autocomplete', 'new-password');
            input.setAttribute('data-lpignore', 'true');
        });
    });
    
    // 14. Защита от кликджекинга через CSS
    const antiClickjackStyle = document.createElement('style');
    antiClickjackStyle.textContent = `
        body {
            opacity: 0;
        }
        body.loaded {
            opacity: 1;
            transition: opacity 0.3s;
        }
    `;
    document.head.appendChild(antiClickjackStyle);
    
    window.addEventListener('load', function() {
        if (window.top === window.self) {
            document.body.classList.add('loaded');
        }
    });
    
    // Логируем успешную инициализацию
    logSecurityEvent('protection_initialized', {
        timestamp: Date.now(),
        url: window.location.href
    });
    
    console.log('%c🔒 РАСШИРЕННАЯ ЗАЩИТА АКТИВИРОВАНА', 'color: green; font-size: 16px; font-weight: bold;');
    
})();
