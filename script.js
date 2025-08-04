function sendMessage() {
  const input = document.getElementById("user-input");
  const message = input.value;
  if (!message) return;

  appendMessage("You", message);
  input.value = "";

  fetch("/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message: message })
  })
  .then(res => res.json())
  .then(data => {
    appendMessage("Bot", data.reply);
  });
}

function appendMessage(sender, message) {
  const chatBox = document.getElementById("chat-box");
  const newMsg = document.createElement("div");
  newMsg.textContent = `${sender}: ${message}`;
  chatBox.appendChild(newMsg);
  chatBox.scrollTop = chatBox.scrollHeight;
}
