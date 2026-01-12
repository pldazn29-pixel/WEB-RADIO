// PLAYER VARIABLES
const audioPlayer = document.getElementById('audioPlayer');
const playBtn = document.getElementById('playBtn');
const stopBtn = document.getElementById('stopBtn');
const volumeSlider = document.getElementById('volumeSlider');
const volumeValue = document.getElementById('volumeValue');
const stationName = document.getElementById('stationName');

let isPlaying = false;

// URL DA RÁDIO MEGA BRASIL SUL TOP
const STATION_URL = "https://stm23.voxhd.com.br:10326/stream";

// Inicializar volume
audioPlayer.volume = 0.7;

// PLAYER FUNCTIONS
playBtn.addEventListener('click', function() {
    if (!isPlaying) {
        audioPlayer.src = STATION_URL;
        audioPlayer.play().catch(err => {
            console.log('Erro ao tocar:', err);
            alert('Não foi possível conectar à estação. Verifique sua conexão de internet.');
        });
        isPlaying = true;
        playBtn.style.opacity = '0.7';
        playBtn.textContent = '⏸️ TOCANDO';
    }
});

stopBtn.addEventListener('click', function() {
    audioPlayer.pause();
    audioPlayer.currentTime = 0;
    isPlaying = false;
    playBtn.style.opacity = '1';
    playBtn.textContent = '▶️ PLAY';
});

// Volume Control
volumeSlider.addEventListener('input', function() {
    audioPlayer.volume = this.value / 100;
    volumeValue.textContent = this.value + '%';
});

// Atualizar status
audioPlayer.addEventListener('play', function() {
    isPlaying = true;
    playBtn.style.opacity = '0.7';
});

audioPlayer.addEventListener('pause', function() {
    isPlaying = false;
    playBtn.style.opacity = '1';
});

audioPlayer.addEventListener('error', function() {
    console.log('Erro de conexão com a estação');
    alert('Falha na conexão. Tente novamente ou verifique sua internet.');
});

// ===== CAROUSEL PARA ANÚNCIOS =====
let currentSlide = 0;
const slides = document.querySelectorAll('.carousel-item');
const indicators = document.querySelectorAll('.indicator');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

function showSlide(n) {
    if (n >= slides.length) {
        currentSlide = 0;
    }
    if (n < 0) {
        currentSlide = slides.length - 1;
    }
    
    slides.forEach(slide => slide.classList.remove('active'));
    indicators.forEach(indicator => indicator.classList.remove('active'));
    
    slides[currentSlide].classList.add('active');
    indicators[currentSlide].classList.add('active');
}

function nextSlide() {
    currentSlide++;
    showSlide(currentSlide);
}

function prevSlide() {
    currentSlide--;
    showSlide(currentSlide);
}

// Event listeners para botões do carousel
nextBtn.addEventListener('click', nextSlide);
prevBtn.addEventListener('click', prevSlide);

// Clicar nos indicadores
indicators.forEach((indicator, index) => {
    indicator.addEventListener('click', function() {
        currentSlide = index;
        showSlide(currentSlide);
    });
});

// Auto-avanço do carousel a cada 5 segundos
setInterval(nextSlide, 5000);

// ===== ACTION BUTTONS =====
const actionBtns = document.querySelectorAll('.action-btn');

actionBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        const action = this.textContent.trim();
        
        if (action.includes('Newsletter')) {
            alert('📧 Inscreva-se na nossa newsletter em: contato@megabrasiltop.com.br');
        } else if (action.includes('Promoções')) {
            alert('🎁 Confira nossas promoções especiais na seção de Anúncios!');
        } else if (action.includes('Programas')) {
            alert('🎙️ Confira nossos programas especiais em breve!');
        } else if (action.includes('Whatsapp')) {
            alert('📱 Entre em contato conosco pelo WhatsApp: (XX) 99999-9999');
        } else if (action.includes('Playlist')) {
            alert('🎵 Acesse nossas playlists em nossa plataforma!');
        } else if (action.includes('Pedidos')) {
            alert('⭐ Peça sua música: contato@megabrasiltop.com.br');
        }
    });
});

// ===== SCROLL SUAVE =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== CHAT WIDGET =====
const chatWidget = document.querySelector('.chat-widget');
const chatToggle = document.getElementById('chatToggle');
const chatInput = document.getElementById('chatInput');
const chatSendBtn = document.getElementById('chatSendBtn');
const chatMessages = document.getElementById('chatMessages');
const chatWidgetHeader = document.getElementById('chatWidgetHeader');

let isChatMinimized = false;

const chatResponses = {
    'oi': 'Olá! Como podemos ajudar você? 😊',
    'olá': 'Oi! Bem-vindo à Mega Brasil Sul Top! 👋',
    'programação': 'Nossa programação funciona 24 horas por dia com as melhores músicas!',
    'como funciona': 'Clique em PLAY para ouvir! Você pode ajustar o volume com o controle deslizante.',
    'qual é o link': 'Nosso link é: https://stm23.voxhd.com.br:10326/stream',
    'música': 'Temos várias músicas! Clique em Pedidos para pedir sua música favorita! 🎵',
    'contato': 'Entre em contato: 📧 contato@megabrasiltop.com.br ou 📱 (XX) 99999-9999',
    'whatsapp': 'Clique no botão Whatsapp para conversar conosco!',
    'obrigado': 'De nada! Estamos sempre aqui! 😊',
    'obrigada': 'De nada! Estamos sempre aqui! 😊',
    'valeu': 'Valeu! Aproveite a transmissão! 🎶',
    'tchau': 'Até logo! Continue nos ouvindo! 👋',
};

function getAutoResponse(message) {
    const lowerMessage = message.toLowerCase().trim();
    
    for (let key in chatResponses) {
        if (lowerMessage.includes(key)) {
            return chatResponses[key];
        }
    }
    
    return '👋 Ótima pergunta! Para mais informações, entre em contato conosco ou navegue pelo site!';
}

function addMessage(text, isUser = false) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `chat-message ${isUser ? 'user-message' : 'bot-message'}`;
    
    const now = new Date();
    const timeStr = now.getHours().toString().padStart(2, '0') + ':' + 
                    now.getMinutes().toString().padStart(2, '0');
    
    messageDiv.innerHTML = `
        <span class="message-text">${text}</span>
        <span class="message-time">${timeStr}</span>
    `;
    
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function sendMessage() {
    const message = chatInput.value.trim();
    
    if (message === '') return;
    
    addMessage(message, true);
    
    // Salvar mensagem no localStorage
    const messageObj = {
        id: Date.now().toString(),
        sender: 'Ouvinte Anônimo',
        text: message,
        timestamp: new Date().toISOString(),
        answered: false,
        answer: ''
    };
    
    const allMessages = JSON.parse(localStorage.getItem('chatMessages') || '[]');
    allMessages.push(messageObj);
    localStorage.setItem('chatMessages', JSON.stringify(allMessages));
    
    chatInput.value = '';
    
    setTimeout(() => {
        // Verificar se há resposta do admin
        const updatedMessages = JSON.parse(localStorage.getItem('chatMessages') || '[]');
        const thisMessage = updatedMessages.find(m => m.id === messageObj.id);
        
        if (thisMessage && thisMessage.answered && thisMessage.answer) {
            addMessage(thisMessage.answer, false);
        } else {
            const response = getAutoResponse(message);
            addMessage(response, false);
        }
    }, 500);
}

chatSendBtn.addEventListener('click', sendMessage);
chatInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        sendMessage();
    }
});

chatWidgetHeader.addEventListener('click', function(e) {
    if (e.target.closest('.chat-widget-close')) return;
    
    isChatMinimized = !isChatMinimized;
    
    if (isChatMinimized) {
        chatWidget.classList.add('minimized');
        chatToggle.textContent = '+';
    } else {
        chatWidget.classList.remove('minimized');
        chatToggle.textContent = '−';
        setTimeout(() => chatInput.focus(), 100);
    }
});

chatToggle.addEventListener('click', function(e) {
    e.stopPropagation();
    
    if (chatWidget.classList.contains('collapsed')) {
        chatWidget.classList.remove('collapsed');
        chatToggle.textContent = '−';
        chatInput.focus();
    } else {
        chatWidget.classList.add('collapsed');
        chatToggle.textContent = '+';
    }
});
