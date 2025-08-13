# 🚀 Real-time Chat Application

A modern, full-stack chat application built with vanilla JavaScript and Node.js, featuring real-time messaging, private conversations, and responsive design.

![Chat Application Demo](https://img.shields.io/badge/Status-Complete-success)
![Node.js](https://img.shields.io/badge/Node.js-v18+-green)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow)
![License](https://img.shields.io/badge/License-MIT-blue)

## ✨ Features

### 🔥 Core Functionality
- **Real-time Messaging**: Instant message delivery with 5-second polling
- **Public Chat Room**: Global chat accessible to all logged-in users
- **Private Messaging**: One-on-one conversations between users
- **User Authentication**: Secure session-based login system
- **Online User Tracking**: Live display of currently active users
- **Multi-device Support**: Same user can be logged in from multiple devices

### 🎨 User Experience
- **Responsive Design**: Mobile-first approach with seamless desktop experience
- **Real-time Updates**: Messages and user status update without page refresh
- **Visual Chat Modes**: Clear distinction between public and private conversations
- **Interactive UI**: Click-to-chat user interface with hover effects
- **Error Handling**: Comprehensive error messages and user feedback

### 🔒 Security & Validation
- **Input Sanitization**: Server-side validation for all user inputs
- **Session Management**: Secure cookie-based authentication
- **Username Validation**: Allowlist-based username filtering
- **Access Control**: Protected endpoints with proper authorization
- **XSS Prevention**: Safe HTML rendering and content escaping

## 🛠️ Tech Stack

### Frontend
- **JavaScript (ES6+)**: Modern vanilla JavaScript with modules
- **Webpack 5**: Module bundling and asset optimization
- **Babel**: ES6+ transpilation for browser compatibility
- **CSS3**: Responsive design with Grid and Flexbox
- **HTML5**: Semantic markup structure

### Backend
- **Node.js**: Runtime environment
- **Express.js**: Web application framework
- **Cookie-Parser**: Session management middleware
- **RESTful API**: Clean, resource-based API design

### Architecture
- **MVC Pattern**: Separation of concerns with Model-View-Controller
- **Single Page Application (SPA)**: Dynamic content loading
- **RESTful Design**: Following REST principles and HTTP standards
- **Polling Architecture**: Regular server updates for real-time feel

## 📦 Installation

### Prerequisites
- Node.js (v18.0.0 or higher)
- npm (v8.0.0 or higher)

### Quick Start

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/Real-time-Chat-Application.git
   cd Real-time-Chat-Application
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Build the application**
   ```bash
   npm run build
   ```

4. **Start the server**
   ```bash
   npm start
   ```

5. **Open your browser**
   ```
   http://localhost:3000
   ```

## 🚀 Usage

### Getting Started
1. **Create Account**: Enter a username (letters, numbers, and underscores only)
2. **Join Public Chat**: Start chatting in the main chat room
3. **Private Messaging**: Click on any online user to start a private conversation
4. **Switch Modes**: Use the "Back to Public Chat" button to return to the main room

### Multi-User Testing
To test with multiple users:
- Open multiple browser windows/tabs in incognito mode
- Use different browsers (Chrome, Firefox, Safari)
- Each window can login with a different username

## 📁 Project Structure

```
Real-time-Chat-Application/
├── public/
│   ├── index.html          # Single HTML page
│   └── style.css           # Responsive CSS styles
├── src/                    # Frontend source code
│   ├── chat.js            # Main application controller
│   ├── constants.js       # Error messages and configuration
│   ├── listener.js        # Event handlers and user interactions
│   ├── render.js          # DOM manipulation and templating
│   ├── services.js        # API communication layer
│   └── state.js           # Application state management
├── auth-controller.js     # Authentication logic
├── chat-controller.js     # Chat functionality
├── messages.js            # Message storage and retrieval
├── server.js              # Express server and routes
├── sessions.js            # Session management
├── users.js               # User validation and storage
├── webpack.config.js      # Webpack configuration
├── package.json           # Project dependencies and scripts
├── package-lock.json      # Lock file for dependencies
└── README.md              # Project documentation
```

## 🔌 API Documentation

### Authentication Endpoints

#### `GET /api/v1/session`
Check current session status
- **Response**: `200` with user info or `401` if not authenticated

#### `POST /api/v1/session`
Create new session (login)
- **Body**: `{ "username": "string" }`
- **Response**: `200` with session created or `400`/`403` for errors

#### `DELETE /api/v1/session`
End session (logout)
- **Response**: `200` with logout confirmation

### Chat Endpoints

#### `GET /api/v1/users`
Get list of online users
- **Auth**: Required
- **Response**: `200` with `{ "users": ["username1", "username2"] }`

#### `GET /api/v1/messages`
Get public chat messages
- **Auth**: Required
- **Response**: `200` with `{ "messages": [...] }`

#### `POST /api/v1/messages`
Send public message
- **Auth**: Required
- **Body**: `{ "text": "message content" }`
- **Response**: `200` with created message

#### `GET /api/v1/messages/private/:recipient`
Get private messages with specific user
- **Auth**: Required
- **Response**: `200` with private message history

#### `POST /api/v1/messages/private/:recipient`
Send private message to user
- **Auth**: Required
- **Body**: `{ "text": "message content" }`
- **Response**: `200` with created message

### Error Codes
- `400` - Bad Request (invalid input)
- `401` - Unauthorized (authentication required)
- `403` - Forbidden (access denied)
- `500` - Internal Server Error

## 🎨 Screenshots

### 🔐 Login Interface
<img src="./images/login-screen.png" width="800" alt="Login Screen">

*Clean, user-friendly login interface with real-time validation*

### 🏠 Public Chat Room
<img src="./images/public-chat.png" width="800" alt="Public Chat Demo">

*Main chat room with online users list, real-time messaging, and message history*

### 💬 Private Messaging System
<img src="./images/private-chat.png" width="800" alt="Private Chat Demo">

*One-on-one conversation interface with seamless mode switching*

## 🔧 Development

### Available Scripts

```bash
# Install dependencies
npm install

# Build for production
npm run build

# Start production server
npm start

# Development with watch mode
npm run dev

# Clean build directory
npm run clean
```

### Development Setup

1. **Watch Mode**: Use `npx webpack --watch` for automatic rebuilding
2. **Server Restart**: Use `node --watch server.js` for automatic server restart
3. **Debugging**: Enable browser dev tools and check console for debug logs

### Code Style
- **ES6+ JavaScript**: Modern syntax with modules and arrow functions
- **Semantic HTML**: Proper HTML5 elements and accessibility
- **BEM CSS**: Block-Element-Modifier naming convention
- **REST API**: Resource-based URLs with appropriate HTTP methods

## 📈 Performance Features

- **Efficient Polling**: 5-second intervals balance real-time feel with server load
- **Message Persistence**: All chat history maintained during server uptime
- **Session Management**: Efficient memory-based session storage
- **Responsive Assets**: Optimized images and CSS for fast loading
- **Code Splitting**: Webpack optimization for faster initial load

## 🛡️ Security Considerations

- **Input Validation**: Server-side validation for all user inputs
- **Session Security**: HTTP-only cookies with proper expiration
- **XSS Prevention**: Content sanitization and safe DOM manipulation
- **CSRF Protection**: State validation and proper session handling
- **Access Control**: Endpoint protection with authentication middleware

## 🤝 Contributing

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/amazing-feature`
3. **Commit your changes**: `git commit -m 'Add amazing feature'`
4. **Push to the branch**: `git push origin feature/amazing-feature`
5. **Open a Pull Request**

### Development Guidelines
- Follow existing code style and patterns
- Add tests for new features
- Update documentation for API changes
- Ensure responsive design compatibility

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Express.js Community** for the robust web framework
- **Webpack Team** for excellent build tooling
- **MDN Web Docs** for comprehensive JavaScript documentation
- **Modern Web Development Practices** for architecture inspiration

## 📞 Contact

**Project Maintainer**: Yuan Chang Lee
- **Email**: leoleeleo2000@gmail.com
- **LinkedIn**: https://www.linkedin.com/in/yuan-chang-lee/
- **GitHub**: [LeoLee031](https://github.com/LeoLee031)

---

⭐ **Star this repository if you find it helpful!**

*Built with ❤️ and modern web technologies*