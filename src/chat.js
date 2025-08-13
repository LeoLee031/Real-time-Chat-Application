import render from './render';
import state from './state';

import {
  addLoginListener,
  addLogoutListener,
  addSendListener,
  addChatModeListener,
  startPolling,
} from './listener';

import { fetchSession, fetchMessages, fetchUsers } from './services';
import {
  login,
  logout,
  setError,
  setMessages,
  setUsers,
  waitOnMessages,
} from './state';

import { SERVER, CLIENT } from './constants';

const appEl = document.querySelector('#app');

render({ state, appEl });
addLoginListener({ state, appEl });
addLogoutListener({ state, appEl });
addSendListener({ state, appEl });
addChatModeListener({ state, appEl });

checkForSession();

function checkForSession() {
  fetchSession()
    .then((session) => {
      login(session.username);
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
      if (err?.error === SERVER.AUTH_MISSING) {
        setError(CLIENT.NO_SESSION);
        logout();
        render({ state, appEl });
        return;
      }
      setError(err?.error || 'ERROR');
      render({ state, appEl });
    });
}