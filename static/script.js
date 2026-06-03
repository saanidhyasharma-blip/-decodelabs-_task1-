document.addEventListener('DOMContentLoaded', () => {
    const chatForm = document.getElementById('chat-form');
    const userInput = document.getElementById('user-input');
    const sendBtn = document.getElementById('send-btn');
    const chatBox = document.getElementById('chat-box');
    const clearBtn = document.getElementById('clear-chat-btn');
    const suggestionsBox = document.getElementById('suggestions-box');

    let isTyping = false;
    let isTerminated = false;

    // Set dynamic current time for the initial system greeting
    const systemInitMsg = document.querySelector('.bot-message .message-timestamp');
    if (systemInitMsg) {
        systemInitMsg.textContent = getFormattedTime();
    }

    // Helper: Formats time as HH:MM
    function getFormattedTime() {
        const now = new Date();
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        return `${hours}:${minutes}`;
    }

    // Auto-scrolls chat window to the bottom smoothly
    function scrollToBottom() {
        chatBox.scrollTo({
            top: chatBox.scrollHeight,
            behavior: 'smooth'
        });
    }

    // Appends a new message bubble (User or Bot) to the chat box
    function appendMessage(sender, text, timestamp = null) {
        const isBot = sender === 'bot';
        const msgDiv = document.createElement('div');
        msgDiv.className = `message ${isBot ? 'bot-message' : 'user-message'} fade-in-up`;

        const avatarDiv = document.createElement('div');
        avatarDiv.className = isBot ? 'bot-avatar' : 'user-avatar';
        avatarDiv.innerHTML = isBot ? '<i class="fa-solid fa-robot"></i>' : '<i class="fa-solid fa-user-astronaut"></i>';

        const wrapperDiv = document.createElement('div');
        wrapperDiv.className = 'message-bubble-wrapper';

        const bubbleDiv = document.createElement('div');
        bubbleDiv.className = 'message-bubble';
        
        const textSpan = document.createElement('span');
        textSpan.className = 'message-text';
        
        // Use textContent for safety, but check if we want emoji support (built-in browser handles emojis in textContent)
        textSpan.textContent = text;
        bubbleDiv.appendChild(textSpan);
        wrapperDiv.appendChild(bubbleDiv);

        const timeSpan = document.createElement('span');
        timeSpan.className = 'message-timestamp';
        timeSpan.textContent = timestamp || getFormattedTime();
        wrapperDiv.appendChild(timeSpan);

        msgDiv.appendChild(avatarDiv);
        msgDiv.appendChild(wrapperDiv);
        chatBox.appendChild(msgDiv);

        scrollToBottom();
        return textSpan;
    }

    // Appends a typing animation bubble to indicate bot is thinking
    function appendTypingIndicator() {
        const msgDiv = document.createElement('div');
        msgDiv.className = 'message bot-message fade-in-up';
        msgDiv.id = 'typing-indicator-msg';

        const avatarDiv = document.createElement('div');
        avatarDiv.className = 'bot-avatar';
        avatarDiv.innerHTML = '<i class="fa-solid fa-robot"></i>';

        const wrapperDiv = document.createElement('div');
        wrapperDiv.className = 'message-bubble-wrapper';

        const bubbleDiv = document.createElement('div');
        bubbleDiv.className = 'message-bubble';
        bubbleDiv.innerHTML = `
            <div class="typing-indicator">
                <span class="typing-dot"></span>
                <span class="typing-dot"></span>
                <span class="typing-dot"></span>
            </div>
        `;
        wrapperDiv.appendChild(bubbleDiv);
        msgDiv.appendChild(avatarDiv);
        msgDiv.appendChild(wrapperDiv);
        chatBox.appendChild(msgDiv);

        scrollToBottom();
    }

    // Removes the typing animation bubble
    function removeTypingIndicator() {
        const indicator = document.getElementById('typing-indicator-msg');
        if (indicator) {
            indicator.remove();
        }
    }

    // Handles the character-by-character voice-typing effect
    function typeReveal(element, text, speed = 20, callback = null) {
        element.textContent = '';
        element.classList.add('typing-active');
        let index = 0;

        function typeNext() {
            if (index < text.length) {
                element.textContent += text.charAt(index);
                index++;
                scrollToBottom();
                setTimeout(typeNext, speed);
            } else {
                element.classList.remove('typing-active');
                if (callback) callback();
            }
        }
        typeNext();
    }

    // Freezes input and buttons when terminal is shut down (on bye/exit)
    function terminateChatSession() {
        isTerminated = true;
        userInput.placeholder = "CONNECTION TERMINATED. RE-OPEN TO CHAT.";
        userInput.disabled = true;
        sendBtn.disabled = true;
        if (suggestionsBox) {
            suggestionsBox.style.opacity = '0.5';
            suggestionsBox.style.pointerEvents = 'none';
        }
        
        // Show system warning bubble
        setTimeout(() => {
            const warningDiv = document.createElement('div');
            warningDiv.className = 'suggestions-container';
            warningDiv.style.borderColor = '#ff0055';
            warningDiv.style.background = 'rgba(255, 0, 85, 0.05)';
            warningDiv.innerHTML = `
                <p style="color: #ff0055; font-family: var(--font-header); font-size: 11px; margin: 0; text-align: center;">
                    <i class="fa-solid fa-triangle-exclamation"></i> Apex-9 session terminated. Refresh page to establish a new connection.
                </p>
            `;
            chatBox.appendChild(warningDiv);
            scrollToBottom();
        }, 1000);
    }

    // Function to submit message to the Flask API
    async function sendMessage(text) {
        if (!text || isTyping || isTerminated) return;

        // Hide suggestions once user starts chatting
        if (suggestionsBox) {
            suggestionsBox.style.display = 'none';
        }

        // Add user message to display
        appendMessage('user', text);
        userInput.value = '';
        
        // Set state to typing
        isTyping = true;
        userInput.disabled = true;
        sendBtn.disabled = true;

        // Show typing indicator
        appendTypingIndicator();

        try {
            // Send query payload to Flask
            const response = await fetch('/chat', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ message: text })
            });

            if (!response.ok) {
                throw new Error('Server returned an error');
            }

            const data = await response.json();
            
            // Introduce a small realistic delay for typing
            setTimeout(() => {
                removeTypingIndicator();
                
                // Append message structure and get target text span for typing reveal
                const textSpan = appendMessage('bot', '');
                
                typeReveal(textSpan, data.response, 18, () => {
                    isTyping = false;
                    
                    if (data.is_exit) {
                        terminateChatSession();
                    } else {
                        userInput.disabled = false;
                        sendBtn.disabled = false;
                        userInput.focus();
                    }
                });
            }, 600);

        } catch (error) {
            console.error('Error during chat query:', error);
            setTimeout(() => {
                removeTypingIndicator();
                const errorSpan = appendMessage('bot', 'CRITICAL ERROR: Failed to transmit data to the AI core. Please verify your connection.');
                errorSpan.style.color = '#ff0055';
                isTyping = false;
                userInput.disabled = false;
                sendBtn.disabled = false;
            }, 600);
        }
    }

    // Submit handler
    chatForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = userInput.value.trim();
        sendMessage(text);
    });

    // Clear chat handler
    clearBtn.addEventListener('click', () => {
        // Clear all except the first element (the initial bot message)
        const messages = Array.from(chatBox.querySelectorAll('.message'));
        const dynamicElements = Array.from(chatBox.querySelectorAll('.suggestions-container'));
        
        messages.forEach((msg, idx) => {
            if (idx > 0) msg.remove();
        });
        
        dynamicElements.forEach(elem => {
            if (elem.id !== 'suggestions-box') elem.remove();
        });

        // Re-display suggestion tag container
        if (suggestionsBox) {
            suggestionsBox.style.display = 'block';
            suggestionsBox.style.opacity = '1';
            suggestionsBox.style.pointerEvents = 'auto';
        }

        // Reset session if it was terminated
        isTerminated = false;
        isTyping = false;
        userInput.disabled = false;
        userInput.placeholder = "Transmit query to core... (e.g. hello, help)";
        userInput.value = '';
        sendBtn.disabled = false;
        
        // System clear log bubble
        const infoDiv = document.createElement('div');
        infoDiv.className = 'fade-in-up';
        infoDiv.style.textAlign = 'center';
        infoDiv.style.margin = '10px 0';
        infoDiv.innerHTML = `
            <span style="font-family: var(--font-header); font-size: 10px; color: var(--primary); background: rgba(0, 240, 255, 0.05); padding: 4px 10px; border-radius: 12px; border: var(--border-glass);">
                <i class="fa-solid fa-arrows-rotate"></i> Terminal screen cleared. Session initialized.
            </span>
        `;
        chatBox.appendChild(infoDiv);
        // Move suggestions to the bottom
        chatBox.appendChild(suggestionsBox);
        scrollToBottom();
    });

    // Expose sendSuggestion globally so HTML tags can call it
    window.sendSuggestion = function(text) {
        userInput.value = text;
        sendMessage(text);
    };
});
