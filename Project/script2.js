const messageInput = document.getElementById("messageInput");
const sendButton = document.getElementById("sendButton");
const chatContainer = document.getElementById("chatContainer");

sendButton.addEventListener("click", sendMessage);
messageInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") sendMessage();
});

function getCurrentTime() {
    const now = new Date();
    return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function createMessage(text, type) {
    const message = document.createElement("div");
    message.classList.add("message", type);
    
    const messageText = document.createElement("div");
    messageText.textContent = text;
    
    const timestamp = document.createElement("span");
    timestamp.classList.add("timestamp");
    timestamp.textContent = getCurrentTime();
    
    message.appendChild(messageText);
    message.appendChild(timestamp);
    
    return message;
}

function sendMessage() {
    const messageText = messageInput.value.trim();
    if (messageText === "") return;

    // Create and append user's message
    const userMessage = createMessage(messageText, "sent");
    chatContainer.appendChild(userMessage);
    messageInput.value = "";
    chatContainer.scrollTop = chatContainer.scrollHeight;

    // Generate automatic reply after a short delay
    setTimeout(() => {
        const replies = [
            "I understand. Can you tell me more?",
            "That's interesting. How can I assist you with this?",
            "Thanks for your message! Let me check that for you.",
            "I'll do my best to help with that.",
            "Great question! Here's what I know about that..."
        ];
        const randomReply = replies[Math.floor(Math.random() * replies.length)];
        const replyMessage = createMessage(randomReply, "received");
        chatContainer.appendChild(replyMessage);
        chatContainer.scrollTop = chatContainer.scrollHeight;
    }, 800 + Math.random() * 1000);
}
