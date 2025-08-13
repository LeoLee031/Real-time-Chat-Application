const { randomUUID } = require('crypto');

const messages = [];

function addMessage(username, text, recipient = null) {
  const message = {
    id: randomUUID(),
    sender: username,
    text,
    recipient: recipient,
    timestamp: Date.now(),
  };

  messages.push(message);
  return message;
}

function getAllMessages() {
  return messages;
}

function getPublicMessages() {
  return messages.filter(msg => msg.recipient === null);
}

function getPrivateMessages(user1, user2) {
  return messages.filter(msg =>
    (msg.sender === user1 && msg.recipient === user2) ||
    (msg.sender === user2 && msg.recipient === user1)
  );
}

module.exports = {
  addMessage,
  getAllMessages,
  getPublicMessages,
  getPrivateMessages,
};