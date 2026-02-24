// Защита от открытия DevTools
(function() {
    'use strict';
    
    // Блокировка контекстного меню
    document.addEventListener('contextmenu', function(e) {
        e.preventDefault();
        return false;
    });
    
    // Блокировка горячих клавиш
    document.addEventListener('keydown', function(e) {
        // F12
        if (e.keyCode === 123) {
            e.preventDefault();
            return false;
        }
        
        // Ctrl+Shift+I (DevTools)
        if (e.ctrlKey && e.shiftKey && e.keyCode === 73) {
            e.preventDefault();
            return false;
        }
        
        // Ctrl+Shift+J (Console)
        if (e.ctrlKey && e.shiftKey && e.keyCode === 74) {
            e.preventDefault();
            return false;
        }
        
        // Ctrl+Shift+C (Inspect Element)
        if (e.ctrlKey && e.shiftKey && e.keyCode === 67) {
            e.preventDefault();
            return false;
        }
        
        // Ctrl+U (View Source)
        if (e.ctrlKey && e.keyCode === 85) {
            e.preventDefault();
            return false;
        }
        
        // Ctrl+S (Save Page)
        if (e.ctrlKey && e.keyCode === 83) {
            e.preventDefault();
            return false;
        }
    });
    
    // Обнаружение открытия DevTools по размеру окна
    let devtoolsOpen = false;
    const threshold = 160;
    
    const detectDevTools = () => {
        const widthThreshold = window.outerWidth - window.innerWidth > threshold;
        const heightThreshold = window.outerHeight - window.innerHeight > threshold;
        
        if (widthThreshold || heightThreshold) {
            if (!devtoolsOpen) {
                devtoolsOpen = true;
                handleDevToolsOpen();
            }
        } else {
            devtoolsOpen = false;
        }
    };
    
    // Обработка открытия DevTools
    function handleDevToolsOpen() {
        // Очищаем страницу
        document.body.innerHTML = `
            <div style="
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                height: 100vh;
                background: linear-gradient(135deg, #0f0f1e 0%, #1a1a2e 50%, #16213e 100%);
                color: #e2e8f0;
                font-family: 'Segoe UI', sans-serif;
                text-align: center;
                padding: 20px;
            ">
                <svg width="120" height="120" viewBox="0 0 24 24" fill="none" style="margin-bottom: 30px;">
                    <circle cx="12" cy="12" r="10" stroke="#ef4444" stroke-width="2"/>
                    <path d="M12 8V12M12 16H12.01" stroke="#ef4444" stroke-width="2" stroke-linecap="round"/>
                </svg>
                <h1 style="font-size: 2.5em; margin-bottom: 20px; color: #ef4444;">Доступ запрещен</h1>
                <p style="font-size: 1.2em; color: #94a3b8; max-width: 600px; line-height: 1.6;">
                    Обнаружена попытка открытия инструментов разработчика.<br>
                    Для защиты данных пользователей доступ к этой странице был заблокирован.
                </p>
                <p style="margin-top: 30px; color: #64748b; font-size: 0.9em;">
                    Закройте инструменты разработчика и обновите страницу
                </p>
            </div>
        `;
    }
    
    // Проверка каждые 500ms
    setInterval(detectDevTools, 500);
    
    // Дополнительная защита через debugger
    setInterval(function() {
        const start = new Date();
        debugger;
        const end = new Date();
        if (end - start > 100) {
            handleDevToolsOpen();
        }
    }, 1000);
    
    // Защита от копирования
    document.addEventListener('copy', function(e) {
        e.preventDefault();
        return false;
    });
    
    // Защита от выделения текста
    document.addEventListener('selectstart', function(e) {
        if (e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA') {
            e.preventDefault();
            return false;
        }
    });
    
    // Блокировка drag & drop
    document.addEventListener('dragstart', function(e) {
        e.preventDefault();
        return false;
    });
    
    console.log('%c⚠️ ВНИМАНИЕ!', 'color: red; font-size: 40px; font-weight: bold;');
    console.log('%cИспользование консоли может привести к блокировке доступа!', 'color: orange; font-size: 20px;');
    console.log('%cЭтот сайт защищен от несанкционированного доступа.', 'color: yellow; font-size: 16px;');
    
})();
