const express = require('express');
const cors = require('cors');
const {
  mockSessions,
  mockConversations,
  generateNewSessionId,
  getResponseForQuestion
} = require('./mockData');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// API Routes

// GET /api/sessions - Returns list of all sessions
app.get('/api/sessions', (req, res) => {
  try {
    res.json({
      success: true,
      sessions: mockSessions
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch sessions'
    });
  }
});

// GET /api/new-chat - Returns a new session ID
app.get('/api/new-chat', (req, res) => {
  try {
    const newSession = generateNewSessionId();
    res.json({
      success: true,
      sessionId: newSession.id,
      title: newSession.title
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to create new chat'
    });
  }
});

// GET /api/session/:id - Returns conversation history for a session
app.get('/api/session/:id', (req, res) => {
  try {
    const { id } = req.params;
    const conversation = mockConversations[id] || [];
    
    res.json({
      success: true,
      sessionId: id,
      messages: conversation
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch session history'
    });
  }
});

// POST /api/chat/:id - Accepts a question and returns a response
app.post('/api/chat/:id', (req, res) => {
  try {
    const { id } = req.params;
    const { question } = req.body;

    if (!question || question.trim() === '') {
      return res.status(400).json({
        success: false,
        error: 'Question is required'
      });
    }

    // Get response based on question
    const response = getResponseForQuestion(question);

    // Create user message
    const userMessage = {
      id: `msg-${Date.now()}-user`,
      role: 'user',
      content: question,
      timestamp: new Date().toISOString()
    };

    // Create assistant message
    const assistantMessage = {
      id: `msg-${Date.now()}-assistant`,
      role: 'assistant',
      content: response.content,
      structuredData: response.structuredData,
      timestamp: new Date().toISOString()
    };

    // Initialize session if it doesn't exist
    if (!mockConversations[id]) {
      mockConversations[id] = [];
    }

    // Add messages to conversation history
    mockConversations[id].push(userMessage, assistantMessage);

    res.json({
      success: true,
      message: assistantMessage
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to process chat message'
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Server is running' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

