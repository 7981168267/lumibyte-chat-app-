# Chat App - Full Stack Application

A ChatGPT-style chat application built with React, Tailwind CSS, Node.js, and Express. This application features session management, dark/light theme toggle, and structured tabular data responses.

## Features

- **Responsive Design**: Works seamlessly on mobile, tablet, and desktop devices
- **Dark/Light Theme**: Toggle between light and dark modes
- **Session Management**: Each conversation is linked to a unique session ID in the URL
- **Session History**: View and navigate through past conversations in the sidebar
- **Structured Data Display**: Beautiful table rendering for structured responses
- **Answer Feedback**: Like/Dislike buttons for each response
- **Collapsible Sidebar**: Sidebar can be toggled on mobile devices

## Tech Stack

### Frontend
- React 18.2.0
- React Router DOM 6.20.0
- Tailwind CSS 3.3.6
- JavaScript (ES6+)

### Backend
- Node.js
- Express.js 4.18.2
- CORS 2.8.5

## Project Structure

```
/chat-app-project
│
├── /backend
│   ├── node_modules/
│   ├── server.js               <-- Express setup and routing
│   ├── mockData.js             <-- All static JSON data
│   ├── package.json
│
└── /frontend
    ├── node_modules/
    ├── package.json
    ├── tailwind.config.js
    ├── postcss.config.js
    └── /src
        ├── /components
        │   ├── Sidebar.js      <-- Collapsible session panel
        │   ├── ThemeToggle.js  <-- Handles Light/Dark switching
        │   ├── ChatInput.js    <-- Component for user text input
        │   ├── ChatWindow.js   <-- Main chat interface
        │   ├── TableResponse.js <-- Renders structured data beautifully
        │   └── AnswerFeedback.js <-- Like/Dislike buttons
        ├── App.js              <-- Main component and routing logic
        ├── index.js            <-- Root file
        └── index.css           <-- Base Tailwind CSS imports
```

## Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (LTS version recommended)
- npm or yarn package manager

## Installation & Setup

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Start the backend server:
```bash
npm start
```

The backend server will run on `http://localhost:5000`

### Frontend Setup

1. Open a new terminal and navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The frontend application will run on `http://localhost:3000` and automatically open in your browser.

## API Endpoints

The backend provides the following REST API endpoints:

### GET /api/sessions
Returns a list of all mock session IDs and titles for the sidebar.

**Response:**
```json
{
  "success": true,
  "sessions": [
    {
      "id": "session-1",
      "title": "Introduction to React",
      "timestamp": "2024-01-15T10:00:00.000Z"
    }
  ]
}
```

### GET /api/new-chat
Returns a new, unique mock session ID.

**Response:**
```json
{
  "success": true,
  "sessionId": "session-1234567890",
  "title": "Chat 1"
}
```

### GET /api/session/:id
Returns the full mock conversation history for a given session ID.

**Response:**
```json
{
  "success": true,
  "sessionId": "session-1",
  "messages": [
    {
      "id": "msg-1",
      "role": "user",
      "content": "What is React?",
      "timestamp": "2024-01-15T10:00:00.000Z"
    },
    {
      "id": "msg-2",
      "role": "assistant",
      "content": "React is a JavaScript library...",
      "structuredData": [...],
      "timestamp": "2024-01-15T10:00:05.000Z"
    }
  ]
}
```

### POST /api/chat/:id
Accepts a user question and returns a mock structured (tabular) response.

**Request Body:**
```json
{
  "question": "What is React?"
}
```

**Response:**
```json
{
  "success": true,
  "message": {
    "id": "msg-1234567890-assistant",
    "role": "assistant",
    "content": "React is a JavaScript library...",
    "structuredData": [
      {
        "framework": "React",
        "type": "Library",
        "language": "JavaScript",
        "useCase": "UI Development"
      }
    ],
    "timestamp": "2024-01-15T10:00:05.000Z"
  }
}
```

## Usage

1. **Start a New Chat**: Click the "New Chat" button on the landing page or in the sidebar
2. **Ask Questions**: Type your question in the input field and press Enter or click the send button
3. **View Session History**: Click on any session in the sidebar to view its complete conversation history
4. **Toggle Theme**: Click the theme toggle button in the top-right corner to switch between light and dark modes
5. **Provide Feedback**: Use the Like/Dislike buttons on assistant responses to provide feedback

## Development

### Backend Development
- The backend uses mock data stored in `mockData.js`
- No database is required - all data is served from static JSON objects
- To modify mock responses, edit the `mockResponses` array in `mockData.js`

### Frontend Development
- The frontend uses React Router for navigation
- Tailwind CSS is configured with dark mode support
- Theme preference is stored in localStorage

## Building for Production

### Backend
The backend can be run directly with Node.js:
```bash
cd backend
npm start
```

### Frontend
Build the frontend for production:
```bash
cd frontend
npm run build
```

The production build will be created in the `frontend/build` directory.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is created for educational purposes as part of the Lumibyte Fullstack Assignment.

## Author

Created as part of the Lumibyte Fullstack Assignment.

