// AI Assistant functionality
const aiAssistant = document.getElementById('aiAssistant');
const aiAssistantToggle = document.getElementById('aiAssistantToggle');
const aiAssistantClose = document.getElementById('aiAssistantClose');
const aiMessages = document.getElementById('aiMessages');
const aiInput = document.getElementById('aiInput');
const aiSendBtn = document.getElementById('aiSendBtn');

// Knowledge base for the AI assistant
const knowledgeBase = {
    cylinders: {
        keywords: ['cylinder', 'cylinders', 'tank', 'tanks', 'size', 'sizes', '3kg', '5kg', '9kg', '19kg', '48kg'],
        response: "We offer LPG cylinders in 5 sizes:\n\n• 3kg - Compact & portable\n• 5kg - Small households\n• 9kg - Most popular for homes\n• 19kg - Large households\n• 48kg - Commercial use\n\nAll available in single or double valve. Would you like to order?"
    },
    appliances: {
        keywords: ['appliance', 'appliances', 'hob', 'stove', 'geyser', 'heater', 'cooking'],
        response: "Our gas appliances include:\n\n🔥 Gas Hobs (2 & 4 burner)\n🍳 Gas Stoves with oven\n🌡️ Gas Geysers (instant hot water)\n♨️ Gas Heaters\n\nAll are energy-efficient and certified. Which one interests you?"
    },
    accessories: {
        keywords: ['accessory', 'accessories', 'regulator', 'hose', 'fitting', 'connector', 'valve'],
        response: "We stock all LPG accessories:\n\n⚙️ Gas Regulators\n〰️ Gas Hoses\n🔧 Fittings & Connectors\n🔒 Safety Valves\n\nAll safety certified. What do you need?"
    },
    delivery: {
        keywords: ['deliver', 'delivery', 'shipping', 'ship', 'area', 'areas', 'location', 'where'],
        response: "We deliver nationwide across South Africa and to neighboring countries:\n\n🇿🇦 All SA provinces\n🌍 Botswana, Namibia, Zimbabwe, Mozambique\n\nFast and reliable delivery. Where are you located?"
    },
    order: {
        keywords: ['order', 'buy', 'purchase', 'price', 'cost', 'how much'],
        response: "To place an order:\n\n1. Click the WhatsApp button on any product\n2. Use our Order Form page\n3. Call us: +27 12 345 6789\n4. Email: info@elefantgas.co.za\n\nWould you like me to connect you via WhatsApp?"
    },
    installation: {
        keywords: ['install', 'installation', 'setup', 'service', 'services'],
        response: "We offer professional installation services:\n\n✓ Domestic installations\n✓ Commercial setups\n✓ Safety inspections\n✓ Maintenance services\n\nOur certified technicians ensure safe installation. Need a quote?"
    },
    contact: {
        keywords: ['contact', 'phone', 'email', 'hours', 'time', 'open'],
        response: "Contact us:\n\n📞 +27 12 345 6789\n📧 info@elefantgas.co.za\n\n🕐 Mon-Fri: 8AM-5PM\n🕐 Saturday: 8AM-1PM\n🕐 Sunday: Closed\n\nHow can we help you?"
    }
};

// Toggle AI Assistant
if (aiAssistantToggle) {
    aiAssistantToggle.addEventListener('click', () => {
        aiAssistant.classList.add('active');
        aiAssistantToggle.style.display = 'none';
        aiInput.focus();
    });
}

if (aiAssistantClose) {
    aiAssistantClose.addEventListener('click', () => {
        aiAssistant.classList.remove('active');
        aiAssistantToggle.style.display = 'flex';
    });
}

// Add message to chat
function addMessage(text, isBot = false) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `ai-message ${isBot ? 'ai-message-bot' : 'ai-message-user'}`;

    const contentDiv = document.createElement('div');
    contentDiv.className = 'ai-message-content';
    contentDiv.textContent = text;

    messageDiv.appendChild(contentDiv);
    aiMessages.appendChild(messageDiv);

    // Scroll to bottom
    aiMessages.scrollTop = aiMessages.scrollHeight;
}

// Get AI response based on keywords
function getAIResponse(userMessage) {
    const lowerMessage = userMessage.toLowerCase();

    // Check each category in knowledge base
    for (const [category, data] of Object.entries(knowledgeBase)) {
        if (data.keywords.some(keyword => lowerMessage.includes(keyword))) {
            return data.response;
        }
    }

    // Default response if no match
    return "I'd be happy to help! You can ask me about:\n\n• LPG Cylinders\n• Gas Appliances\n• Accessories\n• Delivery areas\n• How to order\n• Installation services\n• Contact information\n\nWhat would you like to know?";
}

// Handle sending messages
function sendMessage() {
    const message = aiInput.value.trim();
    if (!message) return;

    // Add user message
    addMessage(message, false);
    aiInput.value = '';

    // Simulate typing delay
    setTimeout(() => {
        const response = getAIResponse(message);
        addMessage(response, true);

        // Add action buttons based on context
        if (response.includes('order') || response.includes('WhatsApp')) {
            addActionButtons();
        }
    }, 500);
}

// Add action buttons
function addActionButtons() {
    const lastMessage = aiMessages.lastElementChild;
    const buttonsDiv = document.createElement('div');
    buttonsDiv.className = 'ai-quick-replies';
    buttonsDiv.style.marginTop = '10px';

    const whatsappBtn = document.createElement('button');
    whatsappBtn.className = 'ai-quick-reply';
    whatsappBtn.textContent = '💬 WhatsApp Us';
    whatsappBtn.onclick = () => {
        window.open('https://wa.me/27123456789?text=Hi, I need help with an order', '_blank');
    };

    const orderBtn = document.createElement('button');
    orderBtn.className = 'ai-quick-reply';
    orderBtn.textContent = '📝 Order Form';
    orderBtn.onclick = () => {
        window.location.href = 'order.html';
    };

    buttonsDiv.appendChild(whatsappBtn);
    buttonsDiv.appendChild(orderBtn);
    lastMessage.querySelector('.ai-message-content').appendChild(buttonsDiv);
}

// Event listeners
if (aiSendBtn) {
    aiSendBtn.addEventListener('click', sendMessage);
}

if (aiInput) {
    aiInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
}

// Handle quick reply buttons
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('ai-quick-reply')) {
        const message = e.target.getAttribute('data-message');
        if (message) {
            aiInput.value = message;
            sendMessage();
        }
    }
});

// Auto-open assistant after 5 seconds on first visit
setTimeout(() => {
    if (!sessionStorage.getItem('aiAssistantShown')) {
        aiAssistant.classList.add('active');
        aiAssistantToggle.style.display = 'none';
        sessionStorage.setItem('aiAssistantShown', 'true');
    }
}, 5000);
