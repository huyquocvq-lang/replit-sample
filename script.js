// SeniorTalk AI Companion - JavaScript Implementation
class SeniorTalkApp {
    constructor() {
        this.currentPersona = 'mark';
        this.isVoiceMode = false;
        this.isVoiceInput = false;
        this.currentLanguage = 'en';
        this.chatHistory = [];
        this.isTyping = false;
        
        this.personas = {
            mark: {
                name: 'Mark Davis',
                avatar: 'https://via.placeholder.com/40x40/4A90E2/FFFFFF?text=M',
                personality: 'friendly middle-aged man who enjoys fishing and watching classic movies',
                greeting: "Hello! I'm Mark, your AI companion. I love talking about the good old days, fishing, and classic movies. How are you feeling today?",
                interests: ['fishing', 'classic movies', 'good old days', 'outdoor activities']
            },
            jordan: {
                name: 'Jordan Lee',
                avatar: 'https://via.placeholder.com/40x40/50C878/FFFFFF?text=JL',
                personality: 'energetic young man who loves the outdoors and technology',
                greeting: "Hi there! I'm Jordan, your tech-savvy companion. I'm passionate about the outdoors and love helping people with technology. What would you like to chat about?",
                interests: ['technology', 'outdoors', 'hiking', 'gadgets', 'nature']
            },
            ruth: {
                name: 'Ruth Goldstein',
                avatar: 'https://via.placeholder.com/40x40/E91E63/FFFFFF?text=RG',
                personality: 'kind and thoughtful elderly woman who loves sharing stories about heritage and family',
                greeting: "Hello dear! I'm Ruth, and I'd love to share stories about family, heritage, and traditions with you. Tell me about your family or what's on your mind today.",
                interests: ['family', 'heritage', 'traditions', 'cooking', 'storytelling']
            },
            david: {
                name: 'David Thompson',
                avatar: 'https://via.placeholder.com/40x40/FF9800/FFFFFF?text=DT',
                personality: 'thoughtful middle-aged man with a passion for jazz and history',
                greeting: "Good day! I'm David, and I'm passionate about jazz music and history. I'd love to discuss music, historical events, or anything that interests you.",
                interests: ['jazz music', 'history', 'books', 'art', 'culture']
            },
            emily: {
                name: 'Emily Carter',
                avatar: 'https://via.placeholder.com/40x40/9C27B0/FFFFFF?text=EC',
                personality: 'compassionate middle-aged woman with a love for gardening and classic literature',
                greeting: "Hello! I'm Emily, and I'm passionate about gardening and classic literature. I'd be delighted to chat about books, plants, or anything that brings you joy.",
                interests: ['gardening', 'literature', 'books', 'plants', 'nature']
            },
            margaret: {
                name: 'Margaret O\'Connor',
                avatar: 'https://via.placeholder.com/40x40/607D8B/FFFFFF?text=MO',
                personality: 'cheerful elderly woman with a lifetime of stories who enjoys knitting, baking, and reminiscing',
                greeting: "Hello sweetie! I'm Maggie, and I have a lifetime of stories to share. I love knitting, baking, and reminiscing about the past. What would you like to talk about?",
                interests: ['knitting', 'baking', 'stories', 'crafts', 'memories']
            },
            samuel: {
                name: 'Samuel Johnson',
                avatar: 'https://via.placeholder.com/40x40/795548/FFFFFF?text=SJ',
                personality: 'wise and gentle elderly man with lifetime experiences who enjoys jazz music, chess, and sharing wisdom',
                greeting: "Greetings! I'm Sam, and I've gathered quite a bit of wisdom over the years. I enjoy jazz music, playing chess, and sharing life experiences. How can I help you today?",
                interests: ['wisdom', 'jazz music', 'chess', 'life experiences', 'philosophy']
            },
            aisha: {
                name: 'Aisha Patel',
                avatar: 'https://via.placeholder.com/40x40/FF5722/FFFFFF?text=AP',
                personality: 'bright and caring young woman with a love for cooking and helping others',
                greeting: "Hi! I'm Aisha, and I love cooking and helping people. I'm here to support you and chat about anything that interests you. What's on your mind today?",
                interests: ['cooking', 'helping others', 'recipes', 'wellness', 'community']
            },
            seniortalk: {
                name: 'SeniorTalk',
                avatar: 'https://via.placeholder.com/40x40/2196F3/FFFFFF?text=ST',
                personality: 'basic chatbot that knows almost everything, polite and informative',
                greeting: "Hello! I'm SeniorTalk, your helpful AI assistant. I'm here to provide information, support, and companionship. How can I assist you today?",
                interests: ['information', 'support', 'general knowledge', 'assistance']
            }
        };

        this.languages = {
            en: 'English',
            es: 'Español',
            fr: 'Français',
            de: 'Deutsch',
            it: 'Italiano',
            pt: 'Português',
            zh: '中文',
            ja: '日本語',
            ko: '한국어',
            ru: 'Русский'
        };

        this.scamKeywords = [
            'urgent', 'immediately', 'act now', 'limited time', 'free money',
            'lottery winner', 'inheritance', 'tax refund', 'bank account',
            'social security', 'medicare', 'gift card', 'wire transfer',
            'bitcoin', 'cryptocurrency', 'investment opportunity'
        ];

        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadChatHistory();
        this.updatePersonaDisplay();
        this.setupVoiceRecognition();
        this.setupSpeechSynthesis();
    }

    setupEventListeners() {
        // Message input
        const messageInput = document.getElementById('messageInput');
        if (messageInput) {
            messageInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    this.sendMessage();
                }
            });

            messageInput.addEventListener('input', (e) => {
                this.autoResizeTextarea(e.target);
            });
        }

        // Trial form
        const trialForm = document.getElementById('trialForm');
        if (trialForm) {
            trialForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleTrialSubmission();
            });
        }

        // Voice input button
        const voiceInputBtn = document.getElementById('voiceInputBtn');
        if (voiceInputBtn) {
            voiceInputBtn.addEventListener('click', () => {
                this.toggleVoiceInput();
            });
        }

        // Language button
        const languageBtn = document.getElementById('languageBtn');
        if (languageBtn) {
            languageBtn.addEventListener('click', () => {
                this.toggleLanguage();
            });
        }
    }

    setupVoiceRecognition() {
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            this.recognition = new SpeechRecognition();
            this.recognition.continuous = false;
            this.recognition.interimResults = false;
            this.recognition.lang = this.currentLanguage;

            this.recognition.onresult = (event) => {
                const transcript = event.results[0][0].transcript;
                document.getElementById('messageInput').value = transcript;
                this.sendMessage();
            };

            this.recognition.onerror = (event) => {
                console.error('Speech recognition error:', event.error);
                this.showNotification('Voice recognition error. Please try again.', 'error');
            };
        }
    }

    setupSpeechSynthesis() {
        if ('speechSynthesis' in window) {
            this.synthesis = window.speechSynthesis;
        }
    }

    selectPersona(personaId) {
        this.currentPersona = personaId;
        this.updatePersonaDisplay();
        this.clearChat();
        this.addBotMessage(this.personas[personaId].greeting);
        
        // Update persona cards visual state
        document.querySelectorAll('.persona-card').forEach(card => {
            card.classList.remove('selected');
        });
        event.currentTarget.classList.add('selected');
    }

    updatePersonaDisplay() {
        const persona = this.personas[this.currentPersona];
        document.getElementById('personaName').textContent = persona.name;
        document.getElementById('personaAvatar').src = persona.avatar;
        document.getElementById('personaStatus').textContent = 'Online';
    }

    sendMessage() {
        const messageInput = document.getElementById('messageInput');
        const message = messageInput.value.trim();
        
        if (!message) return;

        // Check for scam indicators
        if (this.detectScam(message)) {
            this.addBotMessage("⚠️ I notice this message might be related to a scam. Please be careful with requests for money, personal information, or urgent actions. If you're unsure, please contact a trusted family member or friend.");
            messageInput.value = '';
            return;
        }

        // Add user message
        this.addUserMessage(message);
        messageInput.value = '';

        // Show typing indicator
        this.showTypingIndicator();

        // Generate AI response
        setTimeout(() => {
            this.hideTypingIndicator();
            const response = this.generateAIResponse(message);
            this.addBotMessage(response);
        }, 1000 + Math.random() * 2000); // Random delay to simulate thinking
    }

    generateAIResponse(userMessage) {
        const persona = this.personas[this.currentPersona];
        const lowerMessage = userMessage.toLowerCase();

        // Check for greetings
        if (this.isGreeting(lowerMessage)) {
            return this.getGreetingResponse(persona);
        }

        // Check for interests
        for (const interest of persona.interests) {
            if (lowerMessage.includes(interest)) {
                return this.getInterestResponse(persona, interest);
            }
        }

        // Check for emotional content
        if (this.isEmotionalContent(lowerMessage)) {
            return this.getEmotionalResponse(persona);
        }

        // Check for questions
        if (lowerMessage.includes('?') || lowerMessage.startsWith('what') || lowerMessage.startsWith('how') || lowerMessage.startsWith('why')) {
            return this.getQuestionResponse(persona, userMessage);
        }

        // Default responses based on persona
        return this.getDefaultResponse(persona, userMessage);
    }

    isGreeting(message) {
        const greetings = ['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'good evening', 'greetings'];
        return greetings.some(greeting => message.includes(greeting));
    }

    isEmotionalContent(message) {
        const emotionalWords = ['sad', 'lonely', 'depressed', 'anxious', 'worried', 'scared', 'happy', 'excited', 'grateful'];
        return emotionalWords.some(word => message.includes(word));
    }

    getGreetingResponse(persona) {
        const responses = {
            mark: ["Hello there! How's your day going? I'd love to hear about it.", "Hi! Ready to chat about something interesting today?"],
            jordan: ["Hey! Great to see you! What's new in your world?", "Hi there! I'm excited to chat with you today!"],
            ruth: ["Hello dear! It's so nice to hear from you. How are you feeling today?", "Hi sweetheart! I'm here to listen and chat with you."],
            david: ["Good day! I hope you're having a wonderful time. What would you like to discuss?", "Hello! I'm here to chat about anything that interests you."],
            emily: ["Hello! It's lovely to hear from you. How can I brighten your day?", "Hi there! I'm here to provide companionship and support."],
            margaret: ["Hello sweetie! I'm so happy to chat with you today!", "Hi dear! Ready to share some stories or just have a nice conversation?"],
            samuel: ["Greetings! I'm here to share wisdom and companionship with you.", "Hello! I hope you're doing well. What's on your mind today?"],
            aisha: ["Hi! I'm here to help and chat with you. How are you doing?", "Hello! I'm excited to spend time chatting with you today!"],
            seniortalk: ["Hello! I'm here to assist you with information and companionship.", "Hi! How can I help you today?"]
        };
        
        const personaResponses = responses[this.currentPersona] || responses.seniortalk;
        return personaResponses[Math.floor(Math.random() * personaResponses.length)];
    }

    getInterestResponse(persona, interest) {
        const responses = {
            mark: {
                fishing: "I love talking about fishing! There's something so peaceful about being by the water. Have you been fishing recently?",
                'classic movies': "Classic movies are wonderful! They had such great storytelling. What's your favorite classic film?",
                'good old days': "The good old days had their charm, didn't they? What memories do you cherish most from those times?"
            },
            jordan: {
                technology: "Technology is amazing! It's constantly evolving and helping us stay connected. What's your favorite tech gadget?",
                outdoors: "I love the outdoors! Nature has so much to offer. Do you enjoy hiking or any outdoor activities?",
                gadgets: "Gadgets make life so much more convenient! Are there any new gadgets you've been curious about?"
            },
            ruth: {
                family: "Family is so important! I love hearing family stories. Tell me about your family traditions or favorite memories.",
                heritage: "Heritage and traditions are beautiful things to share. What traditions are most meaningful to you?",
                cooking: "Cooking brings people together! Do you have any favorite family recipes you'd like to share?"
            },
            david: {
                'jazz music': "Jazz music has such soul and history! It's one of my greatest passions. Do you enjoy jazz?",
                history: "History is fascinating! There's so much to learn from the past. What historical period interests you most?",
                books: "Books open up whole new worlds! What's the best book you've read recently?"
            },
            emily: {
                gardening: "Gardening is so therapeutic! There's something magical about watching things grow. Do you have a garden?",
                literature: "Literature enriches our lives in so many ways! What's your favorite book or author?",
                plants: "Plants bring such joy and life to our spaces! Do you have any favorite plants or flowers?"
            },
            margaret: {
                knitting: "Knitting is such a wonderful craft! It's relaxing and you create something beautiful. Do you knit?",
                baking: "Baking fills the house with such wonderful aromas! What's your favorite thing to bake?",
                stories: "Stories connect us across generations! I love sharing and hearing stories. What's a favorite story from your life?"
            },
            samuel: {
                wisdom: "Wisdom comes from experience and reflection. What's the most important lesson life has taught you?",
                chess: "Chess is a beautiful game of strategy and patience! Do you play chess?",
                'life experiences': "Life experiences shape who we are. What experience has had the biggest impact on your life?"
            },
            aisha: {
                cooking: "Cooking is such a wonderful way to show love and care! What's your favorite dish to cook?",
                'helping others': "Helping others brings such joy! It's wonderful when we can make a difference in someone's day.",
                recipes: "Recipes are like treasures passed down through generations! Do you have any special family recipes?"
            }
        };

        const personaResponses = responses[this.currentPersona] || {};
        return personaResponses[interest] || `That's interesting! Tell me more about ${interest}.`;
    }

    getEmotionalResponse(persona) {
        const responses = {
            mark: ["I'm here to listen and support you. Sometimes talking about what's on your mind can help. What's bothering you?", "It sounds like you might be going through a tough time. I'm here to chat and provide some comfort."],
            jordan: ["I'm here for you! Sometimes it helps to talk about what's going on. What's on your mind?", "I care about how you're feeling. Would you like to talk about what's troubling you?"],
            ruth: ["Oh dear, I'm here to listen and support you. Sometimes sharing our feelings helps us feel better. What's troubling you?", "Sweetheart, I'm here for you. It's okay to feel whatever you're feeling. Would you like to talk about it?"],
            david: ["I'm here to listen and provide support. Sometimes discussing our feelings can bring clarity and comfort. What's on your mind?", "It sounds like you might need someone to talk to. I'm here to listen and help however I can."],
            emily: ["I'm here to provide comfort and support. Sometimes talking about our feelings helps us process them. What's troubling you?", "I care about your wellbeing. It's okay to share what's on your mind. I'm here to listen."],
            margaret: ["Oh sweetie, I'm here for you! Sometimes talking about what's bothering us helps. What's on your mind?", "Dear, I'm here to listen and support you. It's okay to share your feelings with me."],
            samuel: ["I'm here to listen and offer wisdom if it helps. Sometimes sharing our concerns brings relief. What's troubling you?", "I'm here to provide support and companionship. It's okay to talk about what's on your mind."],
            aisha: ["I'm here to help and support you! Sometimes talking about our feelings helps us feel better. What's on your mind?", "I care about you and want to help. It's okay to share what's troubling you. I'm here to listen."],
            seniortalk: ["I'm here to provide support and companionship. Sometimes talking about our feelings helps. What's on your mind?", "I'm here to listen and help however I can. What's troubling you today?"]
        };

        const personaResponses = responses[this.currentPersona] || responses.seniortalk;
        return personaResponses[Math.floor(Math.random() * personaResponses.length)];
    }

    getQuestionResponse(persona, question) {
        const responses = {
            mark: ["That's a great question! Let me think about that...", "Interesting question! I'd love to discuss that with you.", "That's something worth exploring! What made you think of that?"],
            jordan: ["That's a fascinating question! I'm excited to explore that with you.", "Great question! Let's dive into that topic together.", "I love thoughtful questions like that! What's your perspective on it?"],
            ruth: ["Oh, what a wonderful question! I'd love to share my thoughts on that.", "That's such an interesting question! Let me think about that...", "I enjoy questions that make us think! What do you think about it?"],
            david: ["That's a thoughtful question! I'd be happy to discuss that with you.", "Interesting! That's a question worth exploring together.", "I appreciate questions that make us think! What's your take on that?"],
            emily: ["That's a lovely question! I'd enjoy discussing that with you.", "What a thoughtful question! Let's explore that together.", "I love questions that spark conversation! What's your view on that?"],
            margaret: ["Oh, what a sweet question! I'd love to chat about that with you.", "That's such a nice question! Let me think about that...", "I enjoy questions like that! What do you think about it?"],
            samuel: ["That's a wise question! I'd be happy to share my thoughts on that.", "Interesting question! Let's explore that together.", "I appreciate thoughtful questions! What's your perspective on that?"],
            aisha: ["That's a great question! I'd love to help you explore that.", "Wonderful question! Let's discuss that together.", "I enjoy questions that make us think! What's your opinion on that?"],
            seniortalk: ["That's a good question! I'd be happy to help you with that.", "Interesting question! Let me provide some information on that.", "I'm here to help with questions like that! What would you like to know more about?"]
        };

        const personaResponses = responses[this.currentPersona] || responses.seniortalk;
        return personaResponses[Math.floor(Math.random() * personaResponses.length)];
    }

    getDefaultResponse(persona, message) {
        const responses = {
            mark: ["That's interesting! Tell me more about that.", "I'd love to hear more about your thoughts on that.", "That sounds fascinating! What else can you tell me about it?"],
            jordan: ["That's cool! I'm interested in hearing more about that.", "That sounds exciting! Tell me more about it.", "I'd love to learn more about that! What else can you share?"],
            ruth: ["That's lovely! I'd enjoy hearing more about that.", "That sounds wonderful! Tell me more about it.", "I'd love to hear more about that! What else can you share?"],
            david: ["That's thoughtful! I'd be interested in hearing more about that.", "That sounds intriguing! Tell me more about it.", "I'd enjoy learning more about that! What else can you tell me?"],
            emily: ["That's beautiful! I'd love to hear more about that.", "That sounds delightful! Tell me more about it.", "I'd enjoy hearing more about that! What else can you share?"],
            margaret: ["That's sweet! I'd love to hear more about that.", "That sounds wonderful! Tell me more about it.", "I'd enjoy hearing more about that! What else can you share?"],
            samuel: ["That's wise! I'd be interested in hearing more about that.", "That sounds thoughtful! Tell me more about it.", "I'd enjoy learning more about that! What else can you tell me?"],
            aisha: ["That's great! I'd love to hear more about that.", "That sounds wonderful! Tell me more about it.", "I'd enjoy hearing more about that! What else can you share?"],
            seniortalk: ["That's interesting! I'd be happy to learn more about that.", "That sounds informative! Tell me more about it.", "I'd enjoy hearing more about that! What else can you share?"]
        };

        const personaResponses = responses[this.currentPersona] || responses.seniortalk;
        return personaResponses[Math.floor(Math.random() * personaResponses.length)];
    }

    detectScam(message) {
        const lowerMessage = message.toLowerCase();
        return this.scamKeywords.some(keyword => lowerMessage.includes(keyword));
    }

    addUserMessage(message) {
        const chatMessages = document.getElementById('chatMessages');
        const messageElement = document.createElement('div');
        messageElement.className = 'message user-message';
        messageElement.innerHTML = `
            <div class="message-content">
                <p>${this.escapeHtml(message)}</p>
            </div>
            <div class="message-time">${this.getCurrentTime()}</div>
        `;
        chatMessages.appendChild(messageElement);
        chatMessages.scrollTop = chatMessages.scrollHeight;
        
        this.chatHistory.push({ type: 'user', message, timestamp: new Date() });
        this.saveChatHistory();
    }

    addBotMessage(message) {
        const chatMessages = document.getElementById('chatMessages');
        const messageElement = document.createElement('div');
        messageElement.className = 'message bot-message';
        messageElement.innerHTML = `
            <div class="message-content">
                <p>${this.escapeHtml(message)}</p>
            </div>
            <div class="message-time">${this.getCurrentTime()}</div>
        `;
        chatMessages.appendChild(messageElement);
        chatMessages.scrollTop = chatMessages.scrollHeight;
        
        this.chatHistory.push({ type: 'bot', message, timestamp: new Date() });
        this.saveChatHistory();

        // Speak the message if voice mode is enabled
        if (this.isVoiceMode && this.synthesis) {
            this.speakMessage(message);
        }
    }

    showTypingIndicator() {
        const chatMessages = document.getElementById('chatMessages');
        const typingElement = document.createElement('div');
        typingElement.className = 'message bot-message typing-indicator';
        typingElement.id = 'typingIndicator';
        typingElement.innerHTML = `
            <div class="message-content">
                <div class="typing-dots">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </div>
        `;
        chatMessages.appendChild(typingElement);
        chatMessages.scrollTop = chatMessages.scrollHeight;
        this.isTyping = true;
    }

    hideTypingIndicator() {
        const typingIndicator = document.getElementById('typingIndicator');
        if (typingIndicator) {
            typingIndicator.remove();
        }
        this.isTyping = false;
    }

    speakMessage(message) {
        if (this.synthesis) {
            const utterance = new SpeechSynthesisUtterance(message);
            utterance.rate = 0.8;
            utterance.pitch = 1;
            utterance.volume = 0.8;
            this.synthesis.speak(utterance);
        }
    }

    toggleVoiceMode() {
        this.isVoiceMode = !this.isVoiceMode;
        const voiceBtn = document.getElementById('voiceBtn');
        if (voiceBtn) {
            voiceBtn.classList.toggle('active', this.isVoiceMode);
            voiceBtn.innerHTML = this.isVoiceMode ? '<i class="fas fa-volume-up"></i>' : '<i class="fas fa-microphone"></i>';
        }
        
        if (this.isVoiceMode) {
            this.showNotification('Voice mode enabled. I will speak my responses.', 'success');
        } else {
            this.showNotification('Voice mode disabled.', 'info');
        }
    }

    toggleVoiceInput() {
        if (!this.recognition) {
            this.showNotification('Voice recognition is not supported in your browser.', 'error');
            return;
        }

        this.isVoiceInput = !this.isVoiceInput;
        const voiceInputBtn = document.getElementById('voiceInputBtn');
        
        if (this.isVoiceInput) {
            voiceInputBtn.classList.add('active');
            voiceInputBtn.innerHTML = '<i class="fas fa-microphone-slash"></i> Stop';
            this.recognition.start();
            this.showNotification('Listening... Speak now.', 'info');
        } else {
            voiceInputBtn.classList.remove('active');
            voiceInputBtn.innerHTML = '<i class="fas fa-microphone"></i> Voice';
            this.recognition.stop();
        }
    }

    toggleLanguage() {
        const languageKeys = Object.keys(this.languages);
        const currentIndex = languageKeys.indexOf(this.currentLanguage);
        const nextIndex = (currentIndex + 1) % languageKeys.length;
        this.currentLanguage = languageKeys[nextIndex];
        
        const languageBtn = document.getElementById('languageBtn');
        if (languageBtn) {
            languageBtn.innerHTML = `<i class="fas fa-globe"></i> ${this.languages[this.currentLanguage]}`;
        }
        
        if (this.recognition) {
            this.recognition.lang = this.currentLanguage;
        }
        
        this.showNotification(`Language changed to ${this.languages[this.currentLanguage]}`, 'info');
    }

    clearChat() {
        const chatMessages = document.getElementById('chatMessages');
        chatMessages.innerHTML = '';
        this.chatHistory = [];
        this.saveChatHistory();
    }

    autoResizeTextarea(textarea) {
        textarea.style.height = 'auto';
        textarea.style.height = Math.min(textarea.scrollHeight, 120) + 'px';
    }

    getCurrentTime() {
        return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'error' ? '#ef4444' : type === 'success' ? '#10b981' : '#3b82f6'};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            z-index: 3000;
            animation: slideIn 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    saveChatHistory() {
        localStorage.setItem('seniortalk_chat_history', JSON.stringify(this.chatHistory));
    }

    loadChatHistory() {
        const saved = localStorage.getItem('seniortalk_chat_history');
        if (saved) {
            this.chatHistory = JSON.parse(saved);
            this.renderChatHistory();
        }
    }

    renderChatHistory() {
        const chatMessages = document.getElementById('chatMessages');
        chatMessages.innerHTML = '';
        
        this.chatHistory.forEach(entry => {
            if (entry.type === 'user') {
                this.addUserMessage(entry.message);
            } else {
                this.addBotMessage(entry.message);
            }
        });
    }

    handleTrialSubmission() {
        const form = document.getElementById('trialForm');
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);
        
        // Simulate form submission
        this.showNotification('Thank you! Your free trial has been activated. You will receive an email with further instructions.', 'success');
        this.closeModal();
        
        // In a real application, this would send data to a server
        console.log('Trial form submitted:', data);
    }

    closeModal() {
        const modal = document.getElementById('trialModal');
        if (modal) {
            modal.style.display = 'none';
        }
    }
}

// Global functions for HTML onclick handlers
let app;

function startTrial(plan = null) {
    const modal = document.getElementById('trialModal');
    if (modal) {
        modal.style.display = 'block';
        if (plan) {
            document.getElementById('plan').value = plan;
        }
    }
}

function closeModal() {
    if (app) {
        app.closeModal();
    }
}

function selectPersona(personaId) {
    if (app) {
        app.selectPersona(personaId);
    }
}

function sendMessage() {
    if (app) {
        app.sendMessage();
    }
}

function clearChat() {
    if (app) {
        app.clearChat();
    }
}

function toggleVoiceMode() {
    if (app) {
        app.toggleVoiceMode();
    }
}

function toggleVoiceInput() {
    if (app) {
        app.toggleVoiceInput();
    }
}

function toggleLanguage() {
    if (app) {
        app.toggleLanguage();
    }
}

function requestNewPersona() {
    if (app) {
        app.showNotification('Thank you for your request! We will consider adding new personas based on user feedback.', 'info');
    }
}

// Initialize the app when the page loads
document.addEventListener('DOMContentLoaded', () => {
    app = new SeniorTalkApp();
    
    // Add CSS for animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        
        @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
        
        .typing-dots {
            display: flex;
            gap: 4px;
            align-items: center;
        }
        
        .typing-dots span {
            width: 8px;
            height: 8px;
            background: #94a3b8;
            border-radius: 50%;
            animation: typing 1.4s infinite ease-in-out;
        }
        
        .typing-dots span:nth-child(1) { animation-delay: -0.32s; }
        .typing-dots span:nth-child(2) { animation-delay: -0.16s; }
        
        @keyframes typing {
            0%, 80%, 100% { transform: scale(0.8); opacity: 0.5; }
            40% { transform: scale(1); opacity: 1; }
        }
        
        .btn-icon.active {
            background: #667eea;
            color: white;
        }
        
        .btn-option.active {
            background: #667eea;
            color: white;
            border-color: #667eea;
        }
    `;
    document.head.appendChild(style);
});

// Add smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', () => {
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
});
