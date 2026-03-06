/**
 * AI Chatbot with Voice Assistance Logic
 * Handles message processing, simulated AI responses, and Web Speech API
 */

document.addEventListener('DOMContentLoaded', () => {
    // --- UI Elements ---
    const toggleBtn = document.getElementById('chatToggle');
    const chatWindow = document.getElementById('chatWindow');
    const closeBtn = document.getElementById('closeChat');
    const messageContainer = document.getElementById('chatMessages');
    const chatInput = document.getElementById('chatInput');
    const sendBtn = document.getElementById('sendChat');
    const voiceBtn = document.getElementById('voiceChat');
    const typingIndicator = document.getElementById('typingIndicator');

    // --- Knowledge Base (Simulated AI) ---
    const teaKB = [
        { keywords: ['hi', 'hello', 'hey'], response: "Hello! I'm My TeaWorld's Tea Assistant. How can I help you find the perfect blend today?" },
        { keywords: ['green', 'sencha', 'matcha'], response: "Green teas are delicate and refreshing. Our Silver Needle Green is a fan favorite. Would you like to see our brewing guide for it?" },
        { keywords: ['black', 'darjeeling', 'assam'], response: "Robust and bold! Our Himalayan Black is excellent. It pair perfectly with a dash of honey." },
        { keywords: ['oolong', 'da hong pao'], response: "Oolong is for the connoisseur. It's semi-oxidized and has complex floral notes. Our Da Hong Pao is competition grade." },
        { keywords: ['brew', 'steep', 'temperature'], response: "Brewing is an art! Generally: Green (175°F), Oolong (195°F), Black (205°F). Check our Guide page for a visual timer!" },
        { keywords: ['subscription', 'monthly', 'box'], response: "Our subscription boxes are the best way to explore! We have three tiers starting at $24. You can sign up on the Subscribe page." },
        { keywords: ['shipping', 'delivery'], response: "We offer free shipping on all membership tiers and orders over $50." },
        { keywords: ['price', 'cost'], response: "Our premium teas start at $12. The best value is our 'Connoisseur' subscription box at $48/mo." }
    ];

    // --- State ---
    let isRecording = false;

    // --- Speech Synthesis (Text to Speech) ---
    const speak = (text) => {
        if ('speechSynthesis' in window) {
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.rate = 1;
            utterance.pitch = 1;
            // Filter for a nice English voice if possible
            const voices = window.speechSynthesis.getVoices();
            utterance.voice = voices.find(v => v.name.includes('Google US English') || v.name.includes('Female')) || voices[0];
            window.speechSynthesis.speak(utterance);
        }
    };

    // --- Speech Recognition (Speech to Text) ---
    let recognition;
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.lang = 'en-US';
        recognition.interimResults = false;

        recognition.onstart = () => {
            isRecording = true;
            voiceBtn.classList.add('recording');
        };

        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            chatInput.value = transcript;
            processUserMessage(transcript);
        };

        recognition.onend = () => {
            isRecording = false;
            voiceBtn.classList.remove('recording');
        };

        recognition.onerror = (event) => {
            console.error('Speech recognition error', event.error);
            isRecording = false;
            voiceBtn.classList.remove('recording');
        };
    }

    // --- Core Functions ---
    const addMessage = (text, sender) => {
        const msgDiv = document.createElement('div');
        msgDiv.classList.add('message', sender);
        msgDiv.textContent = text;
        messageContainer.appendChild(msgDiv);
        messageContainer.scrollTop = messageContainer.scrollHeight;

        if (sender === 'bot') {
            speak(text);
        }
    };

    const processUserMessage = (msg) => {
        if (!msg.trim()) return;

        addMessage(msg, 'user');
        chatInput.value = '';

        // Show typing indicator
        typingIndicator.style.display = 'flex';
        messageContainer.scrollTop = messageContainer.scrollHeight;

        // Simulate AI thinking time
        setTimeout(() => {
            typingIndicator.style.display = 'none';

            const lowerMsg = msg.toLowerCase();
            let response = "That sounds interesting! I'm still learning about that specific topic. Why not ask me about our Green teas or the Subscription box?";

            for (const item of teaKB) {
                if (item.keywords.some(kw => lowerMsg.includes(kw))) {
                    response = item.response;
                    break;
                }
            }

            addMessage(response, 'bot');
        }, 1200);
    };

    // --- Event Listeners ---
    toggleBtn.addEventListener('click', () => {
        chatWindow.classList.toggle('active');
        if (chatWindow.classList.contains('active')) {
            setTimeout(() => {
                if (messageContainer.children.length === 1) { // Only first time
                    addMessage("Hi! I'm your My TeaWorld Assistant. How can I help you today?", 'bot');
                }
            }, 500);
        }
    });

    closeBtn.addEventListener('click', () => {
        chatWindow.classList.remove('active');
    });

    sendBtn.addEventListener('click', () => {
        processUserMessage(chatInput.value);
    });

    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            processUserMessage(chatInput.value);
        }
    });

    voiceBtn.addEventListener('click', () => {
        if (recognition) {
            if (isRecording) {
                recognition.stop();
            } else {
                recognition.start();
            }
        } else {
            alert("Speech recognition is not supported in this browser.");
        }
    });

});
