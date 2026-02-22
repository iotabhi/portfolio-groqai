document.addEventListener('DOMContentLoaded', () => {
    console.log('Portfolio Dashboard Loaded');

    // Chatbot Elements
    const chatbotToggle = document.getElementById('chatbot-toggle');
    const chatbotWindow = document.getElementById('chatbot-window');
    const chatbotMinimize = document.getElementById('chatbot-minimize');
    const chatbotSend = document.getElementById('chatbot-send');
    const chatbotInput = document.getElementById('chatbot-input-field');
    const chatbotMessages = document.getElementById('chatbot-messages');

    // Toggle Chatbot Window
    chatbotToggle.addEventListener('click', () => {
        chatbotWindow.classList.toggle('hidden');
        if (!chatbotWindow.classList.contains('hidden')) {
            chatbotInput.focus();
        }
    });

    // Minimize Chatbot Window
    chatbotMinimize.addEventListener('click', () => {
        chatbotWindow.classList.add('hidden');
    });

    // Send Message Function
    const sendMessage = async () => {
        const message = chatbotInput.value.trim();
        if (!message) return;

        // Append User Message
        appendMessage('user', message);
        chatbotInput.value = '';

        // Add pseudo-loading/typing indicator
        const typingIndicator = document.createElement('div');
        typingIndicator.className = 'typing-indicator';
        typingIndicator.innerText = 'AI is thinking...';
        chatbotMessages.appendChild(typingIndicator);
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;

        try {
            const response = await fetch('/chat', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ message })
            });

            const data = await response.json();
            chatbotMessages.removeChild(typingIndicator);

            if (data.response) {
                appendMessage('ai', data.response);
            } else {
                appendMessage('ai', 'Sorry, I encountered an error. Please try again.');
            }
        } catch (error) {
            chatbotMessages.removeChild(typingIndicator);
            appendMessage('ai', 'Error connecting to the server.');
            console.error('Chat error:', error);
        }
    };

    // Append Message to UI
    const appendMessage = (sender, text) => {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;
        messageDiv.innerText = text;
        chatbotMessages.appendChild(messageDiv);
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    };

    // Event Listeners for Send
    chatbotSend.addEventListener('click', sendMessage);
    chatbotInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });

    // Project Cards Hover (from original)
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            // subtle visual feedback if needed beyond CSS
        });
    });

    // Profile Image Click Effect
    const profileImg = document.querySelector('.profile-img');
    if (profileImg) {
        profileImg.addEventListener('click', () => {
            profileImg.classList.add('clicked-effect');
            setTimeout(() => {
                profileImg.classList.remove('clicked-effect');
            }, 400); // Matches animation duration
        });
    }
});
