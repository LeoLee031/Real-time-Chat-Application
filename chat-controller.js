const sessions = require('./sessions');
const users = require('./users');
const messages = require('./messages');

const chatController = {};

chatController.getUsers = function(req, res) {
  const sid = req.cookies.sid;
  const username = sid ? sessions.getSessionUser(sid) : '';

  if (!sid || !users.isValidUsername(username)) {
    res.status(401).json({ error: 'auth-missing' });
    return;
  }

  const activeUsers = sessions.getAllUsernames();
  res.json({ users: [...activeUsers] });
};

chatController.getMessages = function(req, res) {
  const sid = req.cookies.sid;
  const username = sid ? sessions.getSessionUser(sid) : '';

  if (!sid || !users.isValidUsername(username)) {
    res.status(401).json({ error: 'auth-missing' });
    return;
  }

  res.json({ messages: messages.getPublicMessages() });
};

chatController.getPrivateMessages = function(req, res) {
  const sid = req.cookies.sid;
  const username = sid ? sessions.getSessionUser(sid) : '';

  if (!sid || !users.isValidUsername(username)) {
    res.status(401).json({ error: 'auth-missing' });
    return;
  }

  const { recipient } = req.params;

  if (!recipient || !users.isValidUsername(recipient)) {
    res.status(400).json({ error: 'invalid-recipient' });
    return;
  }

  const privateMessages = messages.getPrivateMessages(username, recipient);
  res.json({ messages: privateMessages });
};

chatController.postMessage = function(req, res) {
  const sid = req.cookies.sid;
  const username = sid ? sessions.getSessionUser(sid) : '';

  if (!sid || !users.isValidUsername(username)) {
    res.status(401).json({ error: 'auth-missing' });
    return;
  }

  const { text } = req.body;

  if (!text || typeof text !== 'string' || !text.trim()) {
    res.status(400).json({ error: 'required-message' });
    return;
  }

  const message = messages.addMessage(username, text.trim());
  res.json({ message });
};

chatController.postPrivateMessage = function(req, res) {
  const sid = req.cookies.sid;
  const username = sid ? sessions.getSessionUser(sid) : '';

  if (!sid || !users.isValidUsername(username)) {
    res.status(401).json({ error: 'auth-missing' });
    return;
  }

  const { recipient } = req.params;
  const { text } = req.body;

  if (!recipient || !users.isValidUsername(recipient)) {
    res.status(400).json({ error: 'invalid-recipient' });
    return;
  }

  if (!text || typeof text !== 'string' || !text.trim()) {
    res.status(400).json({ error: 'required-message' });
    return;
  }

  const message = messages.addMessage(username, text.trim(), recipient);
  res.json({ message });
};

module.exports = chatController;