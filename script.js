const chatWindow = document.getElementById("chat-window");
const messageInput = document.getElementById("message-input");
const sendBtn = document.getElementById("send-btn");
const typingIndicator = document.getElementById("typing-indicator");

// Load previous chat from localStorage
let messages = JSON.parse(localStorage.getItem("chat_ui_sim") || "[]");
messages.forEach((m) => addMessage(m.text, m.sender, false));

function addMessage(text, sender, save = true) {
  const msgDiv = document.createElement("div");
  msgDiv.classList.add("message", sender);
  msgDiv.textContent = text;
  chatWindow.appendChild(msgDiv);
  chatWindow.scrollTop = chatWindow.scrollHeight;

  if (save) {
    messages.push({ text, sender });
    localStorage.setItem("chat_ui_sim", JSON.stringify(messages));
  }
}

function simulateBotReply(userText) {
  typingIndicator.style.display = "block";

  setTimeout(() => {
    typingIndicator.style.display = "none";

    const reply = generateBotResponse(userText);
    addMessage(reply, "bot");
  }, 1000 + Math.random() * 1000);
}

function generateBotResponse(text) {
  const msg = text.toLowerCase();
  if (msg.includes("hello") || msg.includes("hi")) return "Hey there! 👋";
  if (msg.includes("how are you")) return "I'm just code, but doing great!";
  if (msg.includes("time")) return `It's ${new Date().toLocaleTimeString()}.`;
  if (msg.includes("bye")) return "Goodbye! 👋";
  return "Interesting... tell me more!";
}

sendBtn.addEventListener("click", sendMessage);
messageInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") sendMessage();
});

function sendMessage() {
  const text = messageInput.value.trim();
  if (!text) return;

  addMessage(text, "user");
  messageInput.value = "";
  simulateBotReply(text);
}
