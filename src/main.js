const chatEl = document.querySelector('#chat');
const formEl = document.querySelector('#chat-form');
const inputEl = document.querySelector('#chat-input');

const messages = [
  { role: 'system', content: 'Sei un assistente utile e cordiale. Rispondi in italiano.' }
];

const renderMessages = () => {
  chatEl.innerHTML = messages
    .filter(msg => msg.role !== 'system')
    .map(msg => {
      const label = msg.role === 'user' ? 'Tu' : 'ChatGPT';
      return `<div class="chat-message ${msg.role}"><span class="role">${label}:</span><p>${msg.content}</p></div>`;
    })
    .join('');
  chatEl.scrollTop = chatEl.scrollHeight;
};

const showError = text => {
  const errorElement = document.createElement('div');
  errorElement.className = 'chat-error';
  errorElement.textContent = text;
  chatEl.appendChild(errorElement);
  chatEl.scrollTop = chatEl.scrollHeight;
};

const sendMessage = async text => {
  messages.push({ role: 'user', content: text });
  renderMessages();

  const apiToken = prompt('Inserisci il token API del server (solo per sviluppo)');
  if (!apiToken) {
    showError('Token API mancante. Riprova.');
    return;
  }

  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiToken}`
      },
      body: JSON.stringify({ messages })
    });

    if (!response.ok) {
      const errorBody = await response.json().catch(() => ({}));
      throw new Error(errorBody.error || 'Errore nella richiesta');
    }

    const { reply } = await response.json();
    messages.push({ role: 'assistant', content: reply });
    renderMessages();
  } catch (error) {
    console.error(error);
    showError(error.message || 'Errore di rete');
  }
};

formEl.addEventListener('submit', event => {
  event.preventDefault();
  const text = inputEl.value.trim();
  if (!text) return;
  inputEl.value = '';
  sendMessage(text);
});

renderMessages();
