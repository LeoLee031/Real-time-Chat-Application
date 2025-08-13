import { MESSAGES } from './constants';

const state = {
  username: '',
  isLoggedIn: false,
  isLoginPending: true,
  isMessagePending: false,
  users: [],
  messages: [],
  error: '',
  pollingId: -1,
  chatMode: 'public',
  currentRecipient: null,
  privateMessages: {},
};

export function waitOnLogin() {
  state.username = '';
  state.isLoggedIn = false;
  state.isLoginPending = true;
  state.users = [];
  state.messages = [];
  state.error = '';
  state.chatMode = 'public';
  state.currentRecipient = null;
  state.privateMessages = {};
}

export function login(username) {
  state.username = username;
  state.isLoggedIn = true;
  state.isLoginPending = false;
  state.error = '';
}

export function logout() {
  state.username = '';
  state.isLoggedIn = false;
  state.isLoginPending = false;
  state.users = [];
  state.messages = [];
  state.error = '';
  state.chatMode = 'public';
  state.currentRecipient = null;
  state.privateMessages = {};
}

export function addMessage(message) {
  if (state.chatMode === 'public') {
    state.messages.push(message);
  } else {
    const recipient = state.currentRecipient;
    if (recipient) {
      if (!state.privateMessages[recipient]) {
        state.privateMessages[recipient] = [];
      }
      state.privateMessages[recipient].push(message);
    }
  }
}

export function waitOnMessages() {
  state.isMessagePending = true;
  if (state.chatMode === 'public') {
    state.messages = [];
  }
  state.error = '';
}

export function setMessages(messages) {
  if (state.chatMode === 'public') {
    state.messages = messages;
  } else {
    const recipient = state.currentRecipient;
    if (recipient) {
      if (!state.privateMessages[recipient]) {
        state.privateMessages[recipient] = [];
      }
      state.privateMessages[recipient] = messages;
    }
  }
  state.isMessagePending = false;
  state.error = '';
}

export function setUsers(users) {
  state.users = users;
  state.error = '';
}

export function setError(error) {
  if (!error) {
    state.error = '';
    return;
  }
  state.isLoginPending = false;
  state.error = MESSAGES[error] || MESSAGES.default;
}

export function setPollingId(id) {
  state.pollingId = id;
}

export function getPollingId() {
  return state.pollingId;
}

export function setChatMode(mode) {
  state.chatMode = mode;
}

export function setCurrentRecipient(recipient) {
  state.currentRecipient = recipient;
}

export function getCurrentMessages() {
  if (state.chatMode === 'public') {
    return state.messages;
  } else {
    const recipient = state.currentRecipient;
    return state.privateMessages[recipient] || [];
  }
}

export function switchToPrivateChat(recipient) {
  state.chatMode = 'private';
  state.currentRecipient = recipient;
  if (!state.privateMessages[recipient]) {
    state.privateMessages[recipient] = [];
  }
}

export function switchToPublicChat() {
  state.chatMode = 'public';
  state.currentRecipient = null;
}

export default state;