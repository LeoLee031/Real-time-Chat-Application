const express = require('express');
const cookieParser = require('cookie-parser');

const app = express();
const PORT = 3000;

const authController = require('./auth-controller');
const chatController = require('./chat-controller');

app.use(cookieParser());
app.use(express.static('./public'));
app.use(express.json());

app.get('/api/v1/session', authController.checkSession);
app.post('/api/v1/session', authController.createSession);
app.delete('/api/v1/session', authController.endSession);

app.get('/api/v1/users', chatController.getUsers);
app.get('/api/v1/messages', chatController.getMessages);
app.post('/api/v1/messages', chatController.postMessage);

app.get('/api/v1/messages/private/:recipient', chatController.getPrivateMessages);
app.post('/api/v1/messages/private/:recipient', chatController.postPrivateMessage);

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});