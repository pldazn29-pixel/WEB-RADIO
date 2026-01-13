// ===== LOGIN =====
const loginModal = document.getElementById('loginModal');
const passwordInput = document.getElementById('passwordInput');
const loginBtn = document.getElementById('loginBtn');
const logoutBtn = document.getElementById('logoutBtn');

const ADMIN_PASSWORD = 'admin123';

function checkLogin() {
    const isLoggedIn = sessionStorage.getItem('adminLoggedIn');
    if (!isLoggedIn) {
        loginModal.classList.add('active');
    } else {
        loginModal.classList.remove('active');
        loadMessages();
        loadConfig();
    }
}

loginBtn.addEventListener('click', function() {
    if (passwordInput.value === ADMIN_PASSWORD) {
        sessionStorage.setItem('adminLoggedIn', 'true');
        loginModal.classList.remove('active');
        loadMessages();
        loadConfig();
    } else {
        alert('❌ Senha incorreta!');
        passwordInput.value = '';
    }
});

passwordInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        loginBtn.click();
    }
});

logoutBtn.addEventListener('click', function() {
    sessionStorage.removeItem('adminLoggedIn');
    sessionStorage.removeItem('selectedMessage');
    window.location.reload();
});

// ===== NAVIGATION =====
const navItems = document.querySelectorAll('.nav-item[data-section]');
const contentSections = document.querySelectorAll('.content-section');

navItems.forEach(item => {
    item.addEventListener('click', function(e) {
        e.preventDefault();
        
        const section = this.dataset.section;
        
        navItems.forEach(i => i.classList.remove('active'));
        this.classList.add('active');
        
        contentSections.forEach(s => s.classList.remove('active'));
        document.getElementById(`${section}-section`).classList.add('active');
    });
});

// ===== MESSAGES MANAGEMENT =====
let selectedMessageId = null;

function loadMessages() {
    const messages = JSON.parse(localStorage.getItem('chatMessages') || '[]');
    const messagesList = document.getElementById('messagesList');
    const messageBadge = document.getElementById('messageBadge');
    
    const unansweredCount = messages.filter(m => !m.answered).length;
    messageBadge.textContent = unansweredCount;
    
    if (messages.length === 0) {
        messagesList.innerHTML = '<div class="empty-state"><p>📭 Nenhuma mensagem no momento</p></div>';
        return;
    }
    
    messagesList.innerHTML = '';
    messages.reverse().forEach(msg => {
        const msgDiv = document.createElement('div');
        msgDiv.className = `message-item ${msg.answered ? '' : ''}`;
        msgDiv.dataset.id = msg.id;
        
        const time = new Date(msg.timestamp).toLocaleString('pt-BR');
        
        msgDiv.innerHTML = `
            <div class="message-header">
                <span class="message-sender">${msg.sender}</span>
                <span class="message-time">${time}</span>
            </div>
            <div class="message-text">${msg.text}</div>
            <div class="message-status">
                <span class="status-badge ${msg.answered ? 'answered' : 'unanswered'}">
                    ${msg.answered ? '✅ Respondida' : '⏳ Aguardando resposta'}
                </span>
            </div>
            ${msg.answer ? `<div class="message-text" style="color: var(--primary-color); background: rgba(255,107,53,0.1); padding: 10px; border-radius: 5px; margin-top: 10px;"><strong>Sua resposta:</strong> ${msg.answer}</div>` : ''}
        `;
        
        msgDiv.addEventListener('click', function() {
            selectMessage(msg.id, msg.sender, msg.text);
        });
        
        messagesList.appendChild(msgDiv);
    });
}

function selectMessage(id, sender, text) {
    selectedMessageId = id;
    
    document.querySelectorAll('.message-item').forEach(item => {
        item.classList.remove('selected');
    });
    
    document.querySelector(`[data-id="${id}"]`).classList.add('selected');
    
    document.getElementById('selectedInfo').style.display = 'flex';
    document.getElementById('replyingTo').textContent = sender;
    document.getElementById('replyText').focus();
    
    // Carregar resposta anterior se existir
    const messages = JSON.parse(localStorage.getItem('chatMessages') || '[]');
    const message = messages.find(m => m.id === id);
    if (message && message.answer) {
        document.getElementById('replyText').value = message.answer;
    }
}

document.getElementById('cancelReplyBtn').addEventListener('click', function() {
    selectedMessageId = null;
    document.getElementById('selectedInfo').style.display = 'none';
    document.getElementById('replyText').value = '';
    document.querySelectorAll('.message-item').forEach(item => {
        item.classList.remove('selected');
    });
});

document.getElementById('sendReplyBtn').addEventListener('click', function() {
    if (!selectedMessageId) {
        alert('❌ Selecione uma mensagem primeiro!');
        return;
    }
    
    const replyText = document.getElementById('replyText').value.trim();
    if (!replyText) {
        alert('❌ Digite uma resposta!');
        return;
    }
    
    const messages = JSON.parse(localStorage.getItem('chatMessages') || '[]');
    const messageIndex = messages.findIndex(m => m.id === selectedMessageId);
    
    if (messageIndex !== -1) {
        messages[messageIndex].answer = replyText;
        messages[messageIndex].answered = true;
        messages[messageIndex].answeredAt = new Date().toISOString();
        
        localStorage.setItem('chatMessages', JSON.stringify(messages));
        
        alert('✅ Resposta enviada com sucesso!');
        
        document.getElementById('replyText').value = '';
        document.getElementById('selectedInfo').style.display = 'none';
        selectedMessageId = null;
        
        loadMessages();
    }
});

// ===== REFRESH E CLEAR =====
document.getElementById('refreshBtn').addEventListener('click', function() {
    loadMessages();
    alert('🔄 Mensagens atualizadas!');
});

document.getElementById('clearBtn').addEventListener('click', function() {
    if (confirm('⚠️ Tem certeza que deseja limpar as mensagens?')) {
        localStorage.setItem('chatMessages', '[]');
        loadMessages();
        alert('🗑️ Mensagens limpas!');
    }
});

// ===== CONFIGURAÇÕES =====
function loadConfig() {
    const config = JSON.parse(localStorage.getItem('radioConfig') || '{"email":"","phone":"","status":"online"}');
    document.getElementById('emailConfig').value = config.email || '';
    document.getElementById('phoneConfig').value = config.phone || '';
    document.getElementById('statusConfig').value = config.status || 'online';
}

document.getElementById('saveEmailBtn').addEventListener('click', function() {
    const email = document.getElementById('emailConfig').value;
    const config = JSON.parse(localStorage.getItem('radioConfig') || '{}');
    config.email = email;
    localStorage.setItem('radioConfig', JSON.stringify(config));
    alert('✅ Email salvo!');
});

document.getElementById('savePhoneBtn').addEventListener('click', function() {
    const phone = document.getElementById('phoneConfig').value;
    const config = JSON.parse(localStorage.getItem('radioConfig') || '{}');
    config.phone = phone;
    localStorage.setItem('radioConfig', JSON.stringify(config));
    alert('✅ Telefone salvo!');
});

document.getElementById('saveStatusBtn').addEventListener('click', function() {
    const status = document.getElementById('statusConfig').value;
    const config = JSON.parse(localStorage.getItem('radioConfig') || '{}');
    config.status = status;
    localStorage.setItem('radioConfig', JSON.stringify(config));
    alert('✅ Status salvo!');
});

document.getElementById('clearAllBtn').addEventListener('click', function() {
    if (confirm('⚠️ Tem certeza? Isso vai limpar TUDO!')) {
        localStorage.clear();
        alert('🗑️ Dados limpos! A página será recarregada.');
        location.reload();
    }
});

// ===== INICIALIZAR =====
checkLogin();

// ===== AUTO REFRESH =====
setInterval(() => {
    if (sessionStorage.getItem('adminLoggedIn')) {
        loadMessages();
    }
}, 3000); // Atualiza a cada 3 segundos
