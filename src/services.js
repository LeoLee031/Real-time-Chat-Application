export function fetchLogin(username) {
  return fetch('/api/v1/session', {
    method: 'POST',
    headers: new Headers({
      'content-type': 'application/json',
    }),
    body: JSON.stringify({ username }),
  })
  .catch(() => Promise.reject({ error: 'network-error' }))
  .then(response => {
    if (response.ok) {
      return response.json();
    }
    return response.json()
      .catch(error => Promise.reject({ error }))
      .then(err => Promise.reject(err));
  });
}

export function fetchLogout() {
  return fetch('/api/v1/session', {
    method: 'DELETE',
  })
  .catch(() => Promise.reject({ error: 'network-error' }))
  .then(response => {
    if (response.ok) {
      return response.json();
    }
    return response.json()
      .catch(error => Promise.reject({ error }))
      .then(err => Promise.reject(err));
  });
}

export function fetchSession() {
  return fetch('/api/v1/session', {
    method: 'GET',
  })
  .catch(() => Promise.reject({ error: 'network-error' }))
  .then(response => {
    if (response.ok) {
      return response.json();
    }
    return response.json()
      .catch(error => Promise.reject({ error }))
      .then(err => Promise.reject(err));
  });
}

export function fetchMessages() {
  return fetch('/api/v1/messages')
  .catch(() => Promise.reject({ error: 'network-error' }))
  .then(response => {
    if (response.ok) {
      return response.json().then(result => result.messages);
    }
    if (response.status === 401) {
      return Promise.reject({ error: 'auth-missing' });
    }
    return response.json()
      .catch(error => Promise.reject({ error }))
      .then(err => Promise.reject(err));
  });
}

export function fetchPrivateMessages(recipient) {
  return fetch(`/api/v1/messages/private/${recipient}`)
  .catch(() => Promise.reject({ error: 'network-error' }))
  .then(response => {
    if (response.ok) {
      return response.json().then(result => result.messages);
    }
    if (response.status === 401) {
      return Promise.reject({ error: 'auth-missing' });
    }
    return response.json()
      .catch(error => Promise.reject({ error }))
      .then(err => Promise.reject(err));
  });
}

export function fetchSendMessage(text) {
  return fetch('/api/v1/messages', {
    method: 'POST',
    headers: new Headers({
      'content-type': 'application/json',
    }),
    body: JSON.stringify({ text }),
  })
  .catch(() => Promise.reject({ error: 'network-error' }))
  .then(response => {
    if (response.ok) {
      return response.json().then(result => result.message);
    }
    if (response.status === 401) {
      return Promise.reject({ error: 'auth-missing' });
    }
    return response.json()
      .catch(error => Promise.reject({ error }))
      .then(err => Promise.reject(err));
  });
}

export function fetchSendPrivateMessage(recipient, text) {
  return fetch(`/api/v1/messages/private/${recipient}`, {
    method: 'POST',
    headers: new Headers({
      'content-type': 'application/json',
    }),
    body: JSON.stringify({ text }),
  })
  .catch(() => Promise.reject({ error: 'network-error' }))
  .then(response => {
    if (response.ok) {
      return response.json().then(result => result.message);
    }
    if (response.status === 401) {
      return Promise.reject({ error: 'auth-missing' });
    }
    return response.json()
      .catch(error => Promise.reject({ error }))
      .then(err => Promise.reject(err));
  });
}

export function fetchUsers() {
  return fetch('/api/v1/users')
  .catch(() => Promise.reject({ error: 'network-error' }))
  .then(response => {
    if (response.ok) {
      return response.json().then(result => result.users);
    }
    if (response.status === 401) {
      return Promise.reject({ error: 'auth-missing' });
    }
    return response.json()
      .catch(error => Promise.reject({ error }))
      .then(err => Promise.reject(err));
  });
}