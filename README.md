# Apex-9 // Futuristic Rule-Based Chatbot Project

Apex-9 is a modern, beginner-friendly rule-based AI chatbot web application built using Python, Flask, HTML5, Vanilla CSS3, and JavaScript. The system demonstrates key software engineering and computer science concepts—such as input normalization, control flow routing, hash map/dictionary lookups, and client-server REST APIs—within a highly polished, interactive user interface.

Designed with a **dark futuristic cyberpunk AI theme**, this project is ideal for internship submissions, portfolio showcases, or educational study.

---

## 🚀 Key Features

*   **Rule-Based Response Routing:** Implements dictionary/hash map indexing for O(1) constant-time responses, bypassing slow if-elif ladders.
*   **Input Normalization:** Sanitizes incoming queries using `.lower().strip()` techniques to maximize matching resilience.
*   **Futuristic Visual Design:** Custom glassmorphism cards, glowing cyan/purple borders, and responsive desktop/mobile dashboards.
*   **Interactive Voice-Like Typing Effect:** Renders chatbot outputs character-by-character to simulate an advanced AI console.
*   **Bouncing Typing Indicators:** Bot avatar and loading state animates dynamically during wait states.
*   **Time-Stamp Logger:** Captures dynamic local clock times for every user and bot action.
*   **Session Termination & Exit Flow:** Gracefully freezes conversation flows when terminal commands like `bye` or `exit` are transmitted.
*   **Clear Terminal Utility:** Re-initializes chat arrays and suggestion logs with a single click.
*   **Predefined Prompts Hub:** Includes quick-click suggestion chips for testing commands.

---

## 🛠️ Technology Stack

*   **Backend:** Python 3.x, Flask (REST Framework)
*   **Frontend:** HTML5, Vanilla CSS3 (Glassmorphism & animations), Vanilla JavaScript
*   **Icons & Fonts:** FontAwesome CDN, Google Fonts (Orbitron, Inter)
*   **Development Tools:** JSON payloads over HTTP POST requests

---

## 📂 Project Structure

```text
chatbot/
│
├── app.py                  # Main Flask Web Server & Chat Logic Engine
├── templates/
│   └── index.html          # Chat Dashboard Structure
├── static/
│   ├── style.css           # Glassmorphism & Cyber-Glow Visuals
│   └── script.js          # DOM interactions, Fetches & Typing Reveal
└── README.md               # Setup & User Documentation
```

---

## ⚡ Supported Commands (20+ Nodes)

Apex-9 handles a large array of input queries. Standard greeting nodes trigger randomized responses for an organic feel:

1.  `hello` / `hi` / `hey` (Greetings - returns randomized selections)
2.  `how are you` (Status check)
3.  `who are you` (Identity description)
4.  `what can you do` (Capabilities overview)
5.  `thanks` / `thank you` (Gratitude acknowledgment)
6.  `bye` / `exit` (Termination commands)
7.  `help` (Prints available query catalog)
8.  `tell me a joke` (Programmer humor)
9.  `about` (Project description)
10. `good morning` (Morning greetings)
11. `good night` (Night greetings)
12. `what is your name` (Name identification)
13. `who created you` (Development credits)
14. `favorite language` (Language preference query)
15. `ping` (Latency test response)
16. `cool` (Affirmative acknowledgment)
17. `awesome` (Enthusiastic affirmation)
18. `nice` (Compliment response)
19. `tell me a secret` (Hidden easter egg)

*Unrecognized inputs default to:* `I do not understand that yet. Try asking 'help' to see what I can do! 🤖`

---

## ⚙️ Installation & Running Locally

Follow these quick steps to get Apex-9 running on your system:

### 1. Prerequisite Checks
Ensure you have Python 3.x installed on your computer. Verify by typing:
```bash
python --version
```

### 2. Install Flask Dependency
Open your terminal inside the project directory and install Flask:
```bash
pip install flask
```

### 3. Run the Server
Launch the Flask development server:
```bash
python app.py
```

### 4. Interact
Open your browser and navigate to:
```text
http://127.0.0.1:5000/
```

---

## 🔮 Future Enhancements (v2 Roadmap)

*   **Multi-Theme Panel:** Allow users to toggle between color schemes (e.g., Matrix Green, Solarized Orange, Deep Space).
*   **Variable Typing Speeds:** Enable slider controls to change the speed of character printing.
*   **Persistent SQLite Logs:** Add optional local SQLite logging to maintain historical session archives.
