const faqs = [
  { question: "What is your return policy?", answer: "You can return items within 30 days." },
  { question: "Do you offer international shipping?", answer: "Yes, we ship worldwide." },
  { question: "How can I track my order?", answer: "Use the tracking link sent to your email." },
  { question: "What payment methods do you accept?", answer: "We accept credit cards, PayPal, and UPI." }
];
function getBestAnswer(userInput) {
  let bestMatch = null;
  let maxScore = 0;

  faqs.forEach(faq => {
    const userWords = userInput.toLowerCase().split(" ");
    const faqWords = faq.question.toLowerCase().split(" ");
    const commonWords = userWords.filter(word => faqWords.includes(word));
    const score = commonWords.length;

    if (score > maxScore) {
      maxScore = score;
      bestMatch = faq.answer;
    }
  });

  return bestMatch || "Sorry, I don't know the answer to that.";
}
function sendMessage() {
  const input = document.getElementById("user-input");
  const chatBox = document.getElementById("chat-box");
  const userText = input.value.trim();

  if (!userText) return;

  const userMsg = document.createElement("div");
  userMsg.className = "message user";
  userMsg.textContent = userText;
  chatBox.appendChild(userMsg);

  const botResponse = getBestAnswer(userText);
  const botMsg = document.createElement("div");
  botMsg.className = "message bot";
  botMsg.textContent = botResponse;
  chatBox.appendChild(botMsg);

  input.value = "";
  chatBox.scrollTop = chatBox.scrollHeight;
}
document.getElementById("send-btn").addEventListener("click", sendMessage);

document.getElementById("user-input").addEventListener("keypress", function(e) {
  if (e.key === "Enter") {
    sendMessage();
  }
});

