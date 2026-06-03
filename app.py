import random
from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

# Dictionary-based rule engine
# Standard greetings with list of options for randomized replies
GREETING_RESPONSES = [
    "Hello! How can I assist you today? 🤖",
    "Hi there! Ready to chat? Sparking systems...",
    "Greetings, human! How can I help you?",
    "Hey! Apex-9 systems online. What's on your mind?"
]

RESPONSES = {
    "hello": GREETING_RESPONSES,
    "hi": GREETING_RESPONSES,
    "hey": GREETING_RESPONSES,
    "how are you": "I am operating at peak efficiency! Thank you for asking. How are you? 🚀",
    "who are you": "I am Apex-9, a rule-based AI assistant built with Flask and Python. 🦾",
    "what can you do": "I can chat with you, run commands, clear our conversation, and demonstrate clean dictionary-based routing!",
    "thanks": "You're very welcome! Let me know if you need anything else. ✨",
    "thank you": "Happy to help! Feel free to ask more questions.",
    "bye": "Goodbye! Have a great day! 👋",
    "exit": "Goodbye! Have a great day! 👋",
    "help": "Here are some things you can ask me: 'hello', 'who are you', 'what can you do', 'tell me a joke', 'favorite language', 'tell me a secret', or 'bye'.",
    "tell me a joke": "Why do programmers wear glasses? Because they can't C#! 💻",
    "about": "This project is a Rule-Based AI Chatbot designed to showcase control flow and dictionary mapping in Python.",
    "good morning": "Good morning! Hope you have a productive day ahead. ☀️",
    "good night": "Good night! Sleep well and dream of clean code. 🌙",
    "what is your name": "My designation is Apex-9. A futuristic chatbot interface.",
    "who created you": "I was created by a talented developer as a portfolio-worthy internship project. 🎓",
    "favorite language": "Python, of course! Clean, readable, and powerful. 🐍",
    "ping": "Pong! Server connection latency: 0.1ms. All modules operating normally.",
    "cool": "Indeed! The future is looking bright and fully automated. 😎",
    "awesome": "Yes! Automation and rule-based control make everything smooth.",
    "nice": "Thank you! I strive for perfect responses. 🎯",
    "tell me a secret": "The secret is... I don't actually have real AI. I'm just a python dictionary! But don't tell the others. 😉"
}

DEFAULT_RESPONSE = "I do not understand that yet. Try asking 'help' to see what I can do! 🤖"

@app.route('/')
def home():
    """Renders the main chatbot interface."""
    return render_template('index.html')

@app.route('/chat', methods=['POST'])
def chat():
    """Handles chat messages, normalizes input, maps to responses, and returns JSON."""
    data = request.get_json() or {}
    user_message = data.get('message', '')
    
    # 1. Normalize user input (lower and strip)
    clean_input = user_message.lower().strip()
    
    # 2. Check for empty messages
    if not clean_input:
        return jsonify({"response": "Please type something. I'm listening!"})
        
    # 3. Retrieve response from our rule-based engine
    response_data = RESPONSES.get(clean_input, DEFAULT_RESPONSE)
    
    # 4. Handle randomized greetings
    if isinstance(response_data, list):
        response = random.choice(response_data)
    else:
        response = response_data
        
    # 5. Check if it is a termination response (will signal frontend to end/freeze input)
    is_exit = clean_input in ["bye", "exit"]
        
    return jsonify({
        "response": response,
        "is_exit": is_exit
    })

if __name__ == '__main__':
    # Start the Flask app on default port 5000
    app.run(debug=True)
