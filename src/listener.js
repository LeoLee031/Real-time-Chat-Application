import {
  fetchLogin,
  fetchLogout,
  fetchSession,
  fetchMessages,
  fetchSendMessage,
  fetchUsers,
  fetchPrivateMessages,
  fetchSendPrivateMessage,
} from './services';

import {
  waitOnLogin,
  login,
  logout,
  waitOnMessages,
  setMessages,
  setUsers,
  setError,
  addMessage,
  getPollingId,
  setPollingId,
  switchToPrivateChat,
  switchToPublicChat,
  getCurrentMessages,
} from './state';

import render, { renderMessages } from './render';
import { SERVER, CLIENT, POLL_TIMING_MSECS } from './constants';

export function addLoginListener({ state, appEl }) {
  appEl.addEventListener('submit', (e) => {
    if (!e.target.classList.contains('login__form')) return;
    e.preventDefault();

    const username = appEl.querySelector('.login__username').value;
    waitOnLogin();
    render({ state, appEl });

    fetchLogin(username)
      .then(() => {
        login(username);
        waitOnMessages();
        render({ state, appEl });
        return Promise.all([
          fetchMessages(),
          fetchUsers(),
        ]);
      })
      .then(([messages, users]) => {
        setMessages(messages);
        setUsers(users);
        render({ state, appEl });
        startPolling({ state, appEl });
      })
      .catch((err) => {
        setError(err?.error || 'ERROR');
        render({ state, appEl });
      });
  });
}

export function addLogoutListener({ state, appEl }) {
  appEl.addEventListener('click', (e) => {
    if (!e.target.classList.contains('controls__logout')) return;
    stopPolling();
    logout();
    render({ state, appEl });

    fetchLogout().catch((err) => {
      setError(err?.error || 'ERROR');
      render({ state, appEl });
    });
  });
}

export function addSendListener({ state, appEl }) {
  appEl.addEventListener('submit', (e) => {
    if (!e.target.classList.contains('message__form')) return;
    e.preventDefault();

    const text = appEl.querySelector('.message__input').value;
    
    const sendPromise = state.chatMode === 'public' ?
      fetchSendMessage(text) :
      fetchSendPrivateMessage(state.currentRecipient, text);

    sendPromise
      .then((message) => {
        setError('');
        addMessage(message);
        render({ state, appEl });
        appEl.querySelector('.message__input').value = '';
      })
      .catch((err) => {
        if (err?.error === SERVER.AUTH_MISSING) {
          stopPolling();
          logout();
          setError(CLIENT.NO_SESSION);
          render({ state, appEl });
          return;
        }

        setError(err?.error || 'ERROR');
        render({ state, appEl });
      });
  });
}

export function addChatModeListener({ state, appEl }) {
  appEl.addEventListener('click', (e) => {
    if (e.target.classList.contains('user--clickable')) {
      const username = e.target.dataset.username;
      if (username && username !== state.username) {
        switchToPrivateChat(username);
        setMessages([]);
        render({ state, appEl });
        
        fetchPrivateMessages(username)
          .then((messages) => {
            setMessages(messages);
            render({ state, appEl });
          })
          .catch((err) => {
            if (err?.error === SERVER.AUTH_MISSING) {
              stopPolling();
              logout();
              setError(CLIENT.NO_SESSION);
              render({ state, appEl });
              return;
            }
            setError(err?.error || 'ERROR');
            render({ state, appEl });
          });
      }
    }

    if (e.target.classList.contains('chat-mode__switch')) {
      switchToPublicChat();
      setMessages([]);
      render({ state, appEl });
      
      fetchMessages()
        .then((messages) => {
          setMessages(messages);
          render({ state, appEl });
        })
        .catch((err) => {
          if (err?.error === SERVER.AUTH_MISSING) {
            stopPolling();
            logout();
            setError(CLIENT.NO_SESSION);
            render({ state, appEl });
            return;
          }
          setError(err?.error || 'ERROR');
          render({ state, appEl });
        });
    }
  });
}

export function startPolling({ state, appEl }) {
  function poll() {
    let pollPromise;
    
    if (state.chatMode === 'public') {
      pollPromise = Promise.all([fetchMessages(), fetchUsers()]);
    } else {
      const recipient = state.currentRecipient;
      if (recipient) {
        pollPromise = Promise.all([fetchPrivateMessages(recipient), fetchUsers()]);
      } else {
        switchToPublicChat();
        pollPromise = Promise.all([fetchMessages(), fetchUsers()]);
      }
    }

    pollPromise
      .then(([messages, users]) => {
        setMessages(messages);
        setUsers(users);
        renderMessages({ state, appEl });
      })
      .catch((err) => {
        if (err?.error === SERVER.AUTH_MISSING) {
          stopPolling();
          logout();
          setError(CLIENT.NO_SESSION);
          render({ state, appEl });
          return;
        }
      })
      .finally(() => {
        if (state.isLoggedIn) {
          const timeoutId = setTimeout(() => poll(), POLL_TIMING_MSECS);
          setPollingId(timeoutId);
        }
      });
  }
  
  poll();
}

export function stopPolling() {
  const id = getPollingId();
  clearTimeout(id);
  setPollingId(-1);
}