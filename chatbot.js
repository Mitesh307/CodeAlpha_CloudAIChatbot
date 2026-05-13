/* =========================
   KNOWLEDGE BASE
========================= */

const knowledgeBase = [

  {
    patterns: ["hello", "hi", "hey"],
    response:
      "👋 Hello! I'm your <strong>CodeAlpha Cloud AI Chatbot</strong>. How can I help you today?"
  },

  {
    patterns: ["who are you", "your name"],
    response:
      "🤖 I'm <strong>CodeAlpha CloudAIChatbot</strong>, an AI-powered retrieval-based chatbot built for the CodeAlpha Cloud Computing Internship."
  },

  {
    patterns: ["what is cloud computing", "cloud computing", "cloud"],
    response:
      "☁️ <strong>Cloud Computing</strong> is the delivery of servers, databases, storage, networking and software over the internet instead of local machines."
  },

  {
    patterns: ["what is aws", "aws"],
    response:
      "🚀 <strong>AWS (Amazon Web Services)</strong> is Amazon’s cloud platform providing services like EC2, S3, Lambda, RDS and more."
  },

  {
    patterns: ["what is ai", "artificial intelligence", "ai"],
    response:
      "🤖 <strong>Artificial Intelligence</strong> allows machines to simulate human intelligence like learning, reasoning and problem solving."
  },

  {
    patterns: ["what is machine learning", "machine learning"],
    response:
      "🧠 <strong>Machine Learning</strong> is a branch of AI where systems learn patterns from data without explicit programming."
  },

  {
    patterns: ["what is python", "python"],
    response:
      "🐍 <strong>Python</strong> is a popular programming language used in AI, automation, data science and web development."
  },

  {
    patterns: ["what is javascript", "javascript"],
    response:
      "💻 <strong>JavaScript</strong> powers modern interactive websites and web applications."
  },

  {
    patterns: ["what is sql injection", "sql injection"],
    response:
      "🔐 <strong>SQL Injection</strong> is a cyberattack where malicious SQL code is inserted into database queries."
  },

  {
    patterns: ["what is cybersecurity", "cybersecurity"],
    response:
      "🛡️ <strong>Cybersecurity</strong> protects systems, networks and data from digital attacks."
  },

  {
    patterns: ["tell me a joke", "joke"],
    response:
      "😂 Why do programmers prefer dark mode?<br><br>Because light attracts bugs 🐛"
  },

  {
    patterns: ["fun fact", "fact"],
    response:
      "🤯 Fun Fact: The first computer bug was an actual moth stuck inside a computer in 1947."
  },

  {
    patterns: ["bye", "goodbye"],
    response:
      "👋 Goodbye! Have a wonderful day and keep learning cloud computing 🚀"
  }

];

/* =========================
   FALLBACK RESPONSE
========================= */

const fallbackResponse =
  "🤔 I couldn't fully understand that.<br><br>Try asking me about:<br>☁️ Cloud Computing<br>🤖 AI<br>💻 Programming<br>🔐 Cybersecurity";

/* =========================
   ELEMENTS
========================= */

const messages = document.getElementById("messages");
const input = document.getElementById("userInput");
const welcomeSection = document.getElementById("welcomeSection");

/* =========================
   ADD MESSAGE
========================= */

function addMessage(text, sender){

  const messageDiv = document.createElement("div");

  messageDiv.classList.add(
    "message",
    sender === "bot"
      ? "bot-message"
      : "user-message"
  );

  messageDiv.innerHTML = `
    ${text}
    <div class="message-time">
      ${getCurrentTime()}
    </div>
  `;

  messages.appendChild(messageDiv);

  saveChat();

  scrollToBottom();
}


function getCurrentTime(){

  return new Date().toLocaleTimeString([],{
    hour:'2-digit',
    minute:'2-digit'
  });

}

/* =========================
   SCROLL
========================= */

function scrollToBottom(){

  messages.scrollTop = messages.scrollHeight;
}



/* =========================
   SAVE CHAT
========================= */

function saveChat(){

  localStorage.setItem(
    "cloudAIChatHistory",
    messages.innerHTML
  );
}

/* =========================
   LOAD CHAT
========================= */

function loadChat(){

  const savedChat = localStorage.getItem(
    "cloudAIChatHistory"
  );

  if(savedChat){

    messages.innerHTML = savedChat;

    welcomeSection.style.display = "none";
  }
}

/* =========================
   BOT RESPONSE
========================= */
function getBotResponse(userText){

  const text = userText.toLowerCase().trim();

  let bestMatch = null;
  let highestScore = 0;

  for(const item of knowledgeBase){

    let score = 0;

    for(const pattern of item.patterns){

      const words = pattern.split(" ");

      for(const word of words){

        if(text.includes(word)){

          score++;
        }
      }
    }

    if(score > highestScore){

      highestScore = score;

      bestMatch = item.response;
    }
  }

  if(highestScore > 0){

    return bestMatch;
  }

  return fallbackResponse;
}

/* =========================
   SEND MESSAGE
========================= */

function sendMessage(){

  const text = input.value.trim();

  if(text === "") return;

  /* hide welcome */
  welcomeSection.style.display = "none";

  /* user message */
  addMessage(text, "user");

  input.value = "";

  /* typing effect */
  const typingDiv = document.createElement("div");

  typingDiv.classList.add(
    "message",
    "bot-message"
  );

 typingDiv.innerHTML = `
  <div class="typing">
    <span></span>
    <span></span>
    <span></span>
  </div>
`;
  messages.appendChild(typingDiv);

  scrollToBottom();

  setTimeout(() => {

    typingDiv.remove();

    const response = getBotResponse(text);

    addMessage(response, "bot");

  }, 900);
}

/* =========================
   ENTER KEY
========================= */

function handleKey(event){

  if(event.key === "Enter"){

    sendMessage();
  }
}

/* =========================
   QUICK PROMPTS
========================= */

function quickPrompt(text){

  input.value = text;

  sendMessage();
}

/* =========================
   INITIAL BOT MESSAGE
========================= */

window.onload = () => {

  loadChat();

  if(messages.innerHTML.trim() === ""){

    setTimeout(() => {

      addMessage(
        "👋 Welcome! I'm your <strong>CodeAlpha Cloud AI Chatbot</strong>. Ask me anything about Cloud, AI, Programming or Cybersecurity.",
        "bot"
      );

    },700);

  }

};






/* =========================
   CLEAR CHAT
========================= */

function clearChat(){

  localStorage.removeItem(
    "cloudAIChatHistory"
  );

  messages.innerHTML = "";

  welcomeSection.style.display = "block";

  setTimeout(() => {

    addMessage(
      "👋 Chat cleared successfully. Ask me anything!",
      "bot"
    );

  },500);
}