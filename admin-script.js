// Получение всех сессий пользователей
function getAllSessions() {
    const sessions = [];
    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key.startsWith('chat_session_')) {
            const sessionData = JSON.parse(localStorage.getItem(key));
            sessions.push({
                id: key.replace('chat_session_', ''),
                ...sessionData
            });
        }
    }
    return sessions.sort((a, b) => new Date(b.lastActivity) - new Date(a.lastActivity));
}

// Обновление статистики
function updateStats() {
    const sessions = getAllSessions();
    document.getElementById('totalUsers').textContent = sessions.length;
    
    const now = Date.now();
    const activeChats = sessions.filter(s => now - new Date(s.lastActivity).getTime() < 3600000).length;
    document.getElementById('activeChats').textContent = activeChats;
}

// Форматирование времени
function formatTime(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now - date;
    
    if (diff < 60000) return 'только что';
    if (diff < 3600000) return `${Math.floor(diff / 60000)} мин назад`;
    if (diff < 86400000) return `${Math.floor(diff / 3600000)} ч назад`;
    
    return date.toLocaleDateString('ru-RU', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
}

// Отображение списка пользователей
function renderUsersList() {
    const sessions = getAllSessions();
    const usersList = document.getElementById('usersList');
    
    if (sessions.length === 0) {
        usersList.innerHTML = `
            <div style="text-align: center; padding: 40px; color: #64748b;">
                <p>Пока нет активных пользователей</p>
                <p style="font-size: 0.9em; margin-top: 10px;">Пользователи появятся после прохождения теста</p>
            </div>
        `;
        return;
    }
    
    usersList.innerHTML = sessions.map(session => `
        <div class="user-item" data-user-id="${session.id}">
            <div class="user-header">
                <span class="user-id">Пользователь #${session.id.substring(0, 8)}</span>
                <span class="user-time">${formatTime(session.lastActivity)}</span>
            </div>
            ${session.adminCalled ? '<div class="admin-called-badge">📞 Вызвал админа</div>' : ''}
            <div class="user-profession">Профессия: ${session.profession || 'не определена'}</div>
            <div class="user-messages">${session.messages.length} сообщений</div>
        </div>
    `).join('');
    
    // Добавляем обработчики кликов
    document.querySelectorAll('.user-item').forEach(item => {
        item.addEventListener('click', () => {
            const userId = item.dataset.userId;
            selectUser(userId);
        });
    });
}

// Выбор пользователя
let selectedUserId = null;

function selectUser(userId) {
    selectedUserId = userId;
    
    // Обновляем активный класс
    document.querySelectorAll('.user-item').forEach(item => {
        item.classList.remove('active');
        if (item.dataset.userId === userId) {
            item.classList.add('active');
        }
    });
    
    // Отображаем чат
    renderChat(userId);
    
    // Показываем кнопки управления ботом
    updateBotControlButtons(userId);
}

// Отображение чата
function renderChat(userId) {
    const sessionKey = `chat_session_${userId}`;
    const sessionData = JSON.parse(localStorage.getItem(sessionKey));
    
    if (!sessionData) {
        document.getElementById('chatView').innerHTML = `
            <div class="empty-state">
                <p>Сессия не найдена</p>
            </div>
        `;
        return;
    }
    
    // Обновляем заголовок
    document.getElementById('chatTitle').textContent = `Пользователь #${userId.substring(0, 8)}`;
    document.getElementById('chatSubtitle').textContent = `Профессия: ${sessionData.profession || 'не определена'} • ${sessionData.messages.length} сообщений`;
    
    // Показываем кнопки
    document.getElementById('clearChatBtn').style.display = 'block';
    document.getElementById('adminMessageForm').style.display = 'flex';
    document.getElementById('botControlButtons').style.display = 'flex';
    
    // Отображаем сообщения
    const chatView = document.getElementById('chatView');
    chatView.innerHTML = sessionData.messages.map(msg => {
        if (msg.sender === 'system') {
            return `
                <div style="text-align: center; padding: 10px; margin: 15px 0;">
                    <span style="background: rgba(100, 116, 139, 0.2); padding: 8px 16px; border-radius: 20px; font-size: 0.85em; color: #94a3b8;">
                        ${msg.text}
                    </span>
                </div>
            `;
        }
        return `
            <div class="chat-message ${msg.sender}">
                <div class="message-header">
                    <span class="message-sender ${msg.sender}">
                        ${msg.sender === 'user' ? 'Пользователь' : msg.sender === 'admin' ? 'Админ' : 'Бот'}
                    </span>
                    <span class="message-time">${formatTime(msg.timestamp)}</span>
                </div>
                <div class="message-content">${msg.text}</div>
            </div>
        `;
    }).join('');
    
    // Прокрутка вниз
    chatView.scrollTop = chatView.scrollHeight;
}

// Отправка сообщения от админа
function sendAdminMessage() {
    if (!selectedUserId) return;
    
    const input = document.getElementById('adminMessageInput');
    const text = input.value.trim();
    
    if (!text) return;
    
    const sessionKey = `chat_session_${selectedUserId}`;
    const sessionData = JSON.parse(localStorage.getItem(sessionKey));
    
    if (!sessionData) return;
    
    // Удаляем последнее сообщение бота если оно содержит "Администратор вызван"
    if (sessionData.messages.length > 0) {
        const lastMessage = sessionData.messages[sessionData.messages.length - 1];
        if (lastMessage.sender === 'bot' && lastMessage.text.includes('Администратор вызван')) {
            sessionData.messages.pop(); // Удаляем это сообщение
        }
    }
    
    // Добавляем сообщение
    sessionData.messages.push({
        sender: 'admin',
        text: text,
        timestamp: new Date().toISOString()
    });
    
    sessionData.lastActivity = new Date().toISOString();
    
    // Сохраняем
    localStorage.setItem(sessionKey, JSON.stringify(sessionData));
    
    // Очищаем поле ввода
    input.value = '';
    
    // Обновляем отображение
    renderChat(selectedUserId);
    renderUsersList();
}

// Очистка чата
function clearChat() {
    if (!selectedUserId) return;
    
    if (!confirm('Вы уверены, что хотите удалить этот чат?')) return;
    
    const sessionKey = `chat_session_${selectedUserId}`;
    localStorage.removeItem(sessionKey);
    
    selectedUserId = null;
    
    // Обновляем интерфейс
    document.getElementById('chatView').innerHTML = `
        <div class="empty-state">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none">
                <path d="M21 15C21 15.5304 20.7893 16.0391 20.4142 16.4142C20.0391 16.7893 19.5304 17 19 17H7L3 21V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H19C19.5304 3 20.0391 3.21071 20.4142 3.58579C20.7893 3.96086 21 4.46957 21 5V15Z" stroke="#60a5fa" stroke-width="2"/>
            </svg>
            <p>Выберите пользователя для просмотра диалога</p>
        </div>
    `;
    document.getElementById('chatTitle').textContent = 'Выберите пользователя';
    document.getElementById('chatSubtitle').textContent = '';
    document.getElementById('clearChatBtn').style.display = 'none';
    document.getElementById('adminMessageForm').style.display = 'none';
    
    renderUsersList();
    updateStats();
}

// Управление ботом
function updateBotControlButtons(userId) {
    const sessionKey = `chat_session_${userId}`;
    const sessionData = JSON.parse(localStorage.getItem(sessionKey));
    
    if (!sessionData) return;
    
    const botEnabled = sessionData.botEnabled !== false; // По умолчанию включен
    
    const enableBtn = document.getElementById('enableBotBtn');
    const disableBtn = document.getElementById('disableBotBtn');
    
    if (botEnabled) {
        enableBtn.classList.add('active');
        disableBtn.classList.remove('active');
    } else {
        enableBtn.classList.remove('active');
        disableBtn.classList.add('active');
    }
}

function enableBot() {
    if (!selectedUserId) return;
    
    const sessionKey = `chat_session_${selectedUserId}`;
    const sessionData = JSON.parse(localStorage.getItem(sessionKey));
    
    if (!sessionData) return;
    
    sessionData.botEnabled = true;
    sessionData.adminCalled = false; // Сбрасываем флаг вызова админа
    localStorage.setItem(sessionKey, JSON.stringify(sessionData));
    
    updateBotControlButtons(selectedUserId);
    
    // Добавляем системное сообщение
    sessionData.messages.push({
        sender: 'system',
        text: 'Бот включен. Теперь бот будет отвечать на сообщения пользователя.',
        timestamp: new Date().toISOString()
    });
    localStorage.setItem(sessionKey, JSON.stringify(sessionData));
    
    renderChat(selectedUserId);
}

function disableBot() {
    if (!selectedUserId) return;
    
    const sessionKey = `chat_session_${selectedUserId}`;
    const sessionData = JSON.parse(localStorage.getItem(sessionKey));
    
    if (!sessionData) return;
    
    sessionData.botEnabled = false;
    sessionData.adminCalled = false; // Сбрасываем флаг вызова админа
    localStorage.setItem(sessionKey, JSON.stringify(sessionData));
    
    updateBotControlButtons(selectedUserId);
    
    // Добавляем системное сообщение
    sessionData.messages.push({
        sender: 'system',
        text: 'Бот выключен. Теперь только администратор может отвечать пользователю.',
        timestamp: new Date().toISOString()
    });
    localStorage.setItem(sessionKey, JSON.stringify(sessionData));
    
    renderChat(selectedUserId);
}

// Обработчики событий
document.getElementById('refreshBtn').addEventListener('click', () => {
    renderUsersList();
    updateStats();
    if (selectedUserId) {
        renderChat(selectedUserId);
    }
});

document.getElementById('sendAdminMessageBtn').addEventListener('click', sendAdminMessage);

document.getElementById('adminMessageInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendAdminMessage();
    }
});

document.getElementById('clearChatBtn').addEventListener('click', clearChat);

document.getElementById('enableBotBtn').addEventListener('click', enableBot);

document.getElementById('disableBotBtn').addEventListener('click', disableBot);

// Отметка, что админ онлайн
function markAdminOnline() {
    localStorage.setItem('admin_online_check', new Date().toISOString());
}

// Автообновление каждые 5 секунд
setInterval(() => {
    markAdminOnline(); // Отмечаем, что админ онлайн
    renderUsersList();
    updateStats();
    if (selectedUserId) {
        renderChat(selectedUserId);
    }
}, 5000);

// Инициализация
markAdminOnline(); // Отмечаем при загрузке
renderUsersList();
updateStats();
