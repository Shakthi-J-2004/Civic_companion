import './style.css'

document.addEventListener('DOMContentLoaded', () => {
  
  // Progress Ring Animation setup
  const circle = document.querySelector('.progress-ring__circle');
  if (circle) {
    const radius = circle.r.baseVal.value;
    const circumference = radius * 2 * Math.PI;
    circle.style.strokeDasharray = `${circumference} ${circumference}`;
    
    // Animate to 80%
    setTimeout(() => {
      const percent = 80;
      const offset = circumference - (percent / 100) * circumference;
      circle.style.strokeDashoffset = offset;
    }, 500);
  }

  // Chat Interface Elements
  const chatFab = document.getElementById('chatFab');
  const chatInterface = document.getElementById('chatInterface');
  const closeChatBtn = document.getElementById('closeChatBtn');
  const chatInput = document.getElementById('chatInput');
  const sendBtn = document.getElementById('sendBtn');
  const chatBody = document.getElementById('chatBody');
  const suggestionChips = document.querySelectorAll('.suggestion-chip');
  const findBoothBtn = document.getElementById('findBoothBtn');

  // Toggle Chat
  function openChat() {
    chatInterface.classList.remove('closed');
    chatFab.style.transform = 'scale(0)'; // hide FAB
    setTimeout(() => chatInput.focus(), 400);
  }

  function closeChat() {
    chatInterface.classList.add('closed');
    chatFab.style.transform = 'scale(1)'; // show FAB
  }

  if (chatFab) chatFab.addEventListener('click', openChat);
  if (closeChatBtn) closeChatBtn.addEventListener('click', closeChat);
  
  // Connect Hero Action to Chat
  if (findBoothBtn) {
    findBoothBtn.addEventListener('click', () => {
      openChat();
      handleUserMessage("Where is my booth?");
    });
  }

  // Auto-resize textarea
  if (chatInput) {
    chatInput.addEventListener('input', function() {
      this.style.height = '48px';
      this.style.height = (this.scrollHeight) + 'px';
    });
  }

  // Example interaction flow
  function addMessage(text, isUser = false) {
    const msgDiv = document.createElement('div');
    msgDiv.className = `message ${isUser ? 'user-message' : 'ai-message'}`;
    msgDiv.innerHTML = `<div class="bubble">${text}</div>`;
    chatBody.appendChild(msgDiv);
    chatBody.scrollTop = chatBody.scrollHeight;
  }

  function showTyping() {
    const typingDiv = document.createElement('div');
    typingDiv.className = 'typing-indicator ai-message';
    typingDiv.id = 'typingIndicator';
    typingDiv.innerHTML = `
      <div class="typing-dot"></div>
      <div class="typing-dot"></div>
      <div class="typing-dot"></div>
    `;
    chatBody.appendChild(typingDiv);
    chatBody.scrollTop = chatBody.scrollHeight;
  }

  function hideTyping() {
    const typingDiv = document.getElementById('typingIndicator');
    if (typingDiv) {
      typingDiv.remove();
    }
  }

  // Pre-programmed AI responses for the mock
  const botResponses = {
    "where is my booth?": "I've checked the registry! Your polling station is **Lincoln High School Gymnasium** (1.2 miles away). Do you want me to calculate the route for you?",
    "what docs do i need?": "For your district, you can bring your Driver's License, US Passport, or a local Election ID Certificate. No need for the original voter card if you have these!",
    "am i eligible?": "I've run a quick check! You are actively registered and fully eligible to vote in the upcoming municipal and state elections. ✅",
    "default": "That's a great question. While I'm still learning, I recommend checking your local election board website or verifying the information on vote.org."
  };

  function handleUserMessage(text) {
    if(!text.trim()) return;
    
    // Add user message
    addMessage(text, true);
    
    // Clear input
    chatInput.value = '';
    chatInput.style.height = '48px';

    // Show typing indicator
    showTyping();

    // Mock AI delay
    setTimeout(() => {
      hideTyping();
      const lowerText = text.toLowerCase();
      let response = botResponses["default"];
      
      for(let key in botResponses) {
        if(lowerText.includes(key)) {
          response = botResponses[key];
          break;
        }
      }
      addMessage(response, false);
      
    }, 1500);
  }

  // Handle Send Button
  if (sendBtn && chatInput) {
    sendBtn.addEventListener('click', () => {
      handleUserMessage(chatInput.value);
    });

    // Handle Enter Key
    chatInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleUserMessage(chatInput.value);
      }
    });
  }

  // Handle Suggestions
  suggestionChips.forEach(chip => {
    chip.addEventListener('click', () => {
      handleUserMessage(chip.textContent);
    });
  });

});
