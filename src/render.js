function render({ state, appEl }) {
  const html = `
    <main class="main">
      ${generateStatusHtml(state)}
      ${generateLoginHtml(state)}
      ${generateChatHtml(state)}
    </main>
  `;
  appEl.innerHTML = html;
}

function generateStatusHtml(state) {
  return `
    <div class="status">${state.error}</div>
  `;
}

function generateLoginHtml(state) {
  if (state.isLoginPending) {
    return `<div class="login__waiting">Checking login status...</div>`;
  }

  if (state.isLoggedIn) {
    return ``;
  }

  return `
    <div class="login">
      <form class="login__form">
        <label>
          <span>Username:</span>
          <input class="login__username" />
        </label>
        <button type="submit">Login</button>
      </form>
    </div>
  `;
}

function generateChatHtml(state) {
  if (!state.isLoggedIn) {
    return ``;
  }

  if (state.isMessagePending) {
    return `
      <div class="chat__loading">Loading chat...</div>
    `;
  }

  return `
    <div class="chat">
      ${generateControlsHtml(state)}
      ${generateChatModeHtml(state)}
      ${generateUsersHtml(state)}
      ${generateMessagesHtml(state)}
      ${generateInputFormHtml(state)}
    </div>
  `;
}

function generateControlsHtml(state) {
  return `
    <div class="controls">
      <span class="controls__username">Hello, ${state.username}</span>
      <button class="controls__logout">Logout</button>
    </div>
  `;
}

function generateChatModeHtml(state) {
  const modeText = state.chatMode === 'public' ? 'Public Chat' : `Private Chat with ${state.currentRecipient}`;
  const switchButton = state.chatMode === 'private' ? 
    `<button class="chat-mode__switch">Back to Public Chat</button>` : '';
  
  return `
    <div class="chat-mode">
      <span class="chat-mode__current">${modeText}</span>
      ${switchButton}
    </div>
  `;
}

function generateUsersHtml(state) {
  if (!state.users.length) {
    return `
      <section class="users">
        <h2>Online Users</h2>
        <p class="users__empty">No users online</p>
      </section>
    `;
  }

  const usersHtml = state.users.map(user => {
    if (user === state.username) {
      return `<li class="user user--self">${user} (You)</li>`;
    }
    
    const isActive = state.chatMode === 'private' && state.currentRecipient === user;
    const className = isActive ? 'user user--active' : 'user user--clickable';
    
    return `<li class="${className}" data-username="${user}">${user}</li>`;
  }).join('');

  return `
    <section class="users">
      <h2>Online Users</h2>
      <ul>${usersHtml}</ul>
    </section>
  `;
}

function generateMessagesHtml(state) {
  const currentMessages = getCurrentMessages(state);
  
  if (!currentMessages.length) {
    const emptyText = state.chatMode === 'public' ? 
      'No messages yet. Start the conversation!' : 
      `No messages with ${state.currentRecipient} yet. Say hello!`;
    
    return `
      <section class="messages">
        <h2>Chat</h2>
        <p class="messages__empty">${emptyText}</p>
      </section>
    `;
  }

  const messagesHtml = currentMessages.map(msg => `
    <li class="message">
      <span class="message__sender">${msg.sender}:</span>
      <span class="message__text">${msg.text}</span>
    </li>
  `).join('');

  return `
    <section class="messages">
      <h2>Chat</h2>
      <ul>${messagesHtml}</ul>
    </section>
  `;
}

function generateInputFormHtml(state) {
  const placeholder = state.chatMode === 'public' ? 
    'Type your message...' : 
    `Message ${state.currentRecipient}...`;
  
  return `
    <form class="message__form">
      <label>
        <span>Message:</span>
        <input class="message__input" placeholder="${placeholder}" />
      </label>
      <button type="submit">Send</button>
    </form>
  `;
}

function getCurrentMessages(state) {
  if (state.chatMode === 'public') {
    return state.messages;
  } else {
    const recipient = state.currentRecipient;
    return state.privateMessages[recipient] || [];
  }
}

export function renderMessages({ state, appEl }) {
  const messagesSection = appEl.querySelector('.messages');
  if (messagesSection) {
    const currentMessages = getCurrentMessages(state);
    
    if (!currentMessages.length) {
      const emptyText = state.chatMode === 'public' ? 
        'No messages yet. Start the conversation!' : 
        `No messages with ${state.currentRecipient} yet. Say hello!`;
      
      messagesSection.innerHTML = `
        <h2>Chat</h2>
        <p class="messages__empty">${emptyText}</p>
      `;
    } else {
      messagesSection.innerHTML = `
        <h2>Chat</h2>
        <ul>${currentMessages.map(msg => `
          <li class="message">
            <span class="message__sender">${msg.sender}:</span>
            <span class="message__text">${msg.text}</span>
          </li>
        `).join('')}</ul>
      `;
    }
  }

  const usersSection = appEl.querySelector('.users');
  if (usersSection) {
    if (!state.users.length) {
      usersSection.innerHTML = `
        <h2>Online Users</h2>
        <p class="users__empty">No users online</p>
      `;
    } else {
      const usersHtml = state.users.map(user => {
        if (user === state.username) {
          return `<li class="user user--self">${user} (You)</li>`;
        }
        
        const isActive = state.chatMode === 'private' && state.currentRecipient === user;
        const className = isActive ? 'user user--active' : 'user user--clickable';
        
        return `<li class="${className}" data-username="${user}">${user}</li>`;
      }).join('');
      
      usersSection.innerHTML = `
        <h2>Online Users</h2>
        <ul>${usersHtml}</ul>
      `;
    }
  }

  const chatModeSection = appEl.querySelector('.chat-mode');
  if (chatModeSection) {
    const modeText = state.chatMode === 'public' ? 'Public Chat' : `Private Chat with ${state.currentRecipient}`;
    const switchButton = state.chatMode === 'private' ? 
      `<button class="chat-mode__switch">Back to Public Chat</button>` : '';
    
    chatModeSection.innerHTML = `
      <span class="chat-mode__current">${modeText}</span>
      ${switchButton}
    `;
  }

  const messageInput = appEl.querySelector('.message__input');
  if (messageInput) {
    const placeholder = state.chatMode === 'public' ? 
      'Type your message...' : 
      `Message ${state.currentRecipient}...`;
    messageInput.placeholder = placeholder;
  }
}

export default render;