// Mock data for the chat application

// Generate unique session IDs
let sessionCounter = 1;

// Mock sessions list
const mockSessions = [
  { id: 'session-1', title: 'Introduction to React', timestamp: new Date('2024-01-15').toISOString() },
  { id: 'session-2', title: 'JavaScript Best Practices', timestamp: new Date('2024-01-16').toISOString() },
  { id: 'session-3', title: 'Node.js Express Setup', timestamp: new Date('2024-01-17').toISOString() },
];

// Mock conversation histories for each session
const mockConversations = {
  'session-1': [
    {
      id: 'msg-1',
      role: 'user',
      content: 'What is React?',
      timestamp: new Date('2024-01-15T10:00:00').toISOString()
    },
    {
      id: 'msg-2',
      role: 'assistant',
      content: 'React is a JavaScript library for building user interfaces, particularly web applications.',
      structuredData: [
        { framework: 'React', type: 'Library', language: 'JavaScript', useCase: 'UI Development' },
        { framework: 'Vue', type: 'Framework', language: 'JavaScript', useCase: 'UI Development' },
        { framework: 'Angular', type: 'Framework', language: 'TypeScript', useCase: 'Full App Development' }
      ],
      timestamp: new Date('2024-01-15T10:00:05').toISOString()
    }
  ],
  'session-2': [
    {
      id: 'msg-3',
      role: 'user',
      content: 'What are JavaScript best practices?',
      timestamp: new Date('2024-01-16T11:00:00').toISOString()
    },
    {
      id: 'msg-4',
      role: 'assistant',
      content: 'Here are some key JavaScript best practices for writing clean and maintainable code.',
      structuredData: [
        { practice: 'Use const/let', description: 'Avoid var, use const by default', category: 'Variables' },
        { practice: 'Arrow Functions', description: 'Use for concise function syntax', category: 'Functions' },
        { practice: 'Template Literals', description: 'Use backticks for string interpolation', category: 'Strings' },
        { practice: 'Destructuring', description: 'Extract values from objects/arrays', category: 'ES6+ Features' }
      ],
      timestamp: new Date('2024-01-16T11:00:05').toISOString()
    }
  ],
  'session-3': [
    {
      id: 'msg-5',
      role: 'user',
      content: 'How do I set up Express?',
      timestamp: new Date('2024-01-17T12:00:00').toISOString()
    },
    {
      id: 'msg-6',
      role: 'assistant',
      content: 'Setting up Express is straightforward. Here are the steps and related frameworks.',
      structuredData: [
        { step: 'Initialize npm', command: 'npm init -y', description: 'Create package.json' },
        { step: 'Install Express', command: 'npm install express', description: 'Add Express dependency' },
        { step: 'Create server.js', command: 'touch server.js', description: 'Main server file' },
        { step: 'Start server', command: 'node server.js', description: 'Run the application' }
      ],
      timestamp: new Date('2024-01-17T12:00:05').toISOString()
    }
  ]
};

// Mock responses for different question types
const mockResponses = [
  {
    keywords: ['react', 'component', 'jsx'],
    response: {
      content: 'React components are the building blocks of React applications. They allow you to split the UI into independent, reusable pieces.',
      structuredData: [
        { concept: 'Functional Components', syntax: 'const Component = () => {}', useCase: 'Modern React' },
        { concept: 'Class Components', syntax: 'class Component extends React.Component', useCase: 'Legacy Code' },
        { concept: 'Hooks', syntax: 'useState, useEffect, etc.', useCase: 'State Management' }
      ]
    }
  },
  {
    keywords: ['javascript', 'array', 'methods'],
    response: {
      content: 'JavaScript arrays have many useful methods for manipulation and iteration.',
      structuredData: [
        { method: 'map()', description: 'Creates new array with transformed elements', returns: 'Array' },
        { method: 'filter()', description: 'Creates array with elements that pass test', returns: 'Array' },
        { method: 'reduce()', description: 'Reduces array to single value', returns: 'Any' },
        { method: 'forEach()', description: 'Executes function for each element', returns: 'undefined' }
      ]
    }
  },
  {
    keywords: ['node', 'express', 'api', 'server'],
    response: {
      content: 'Node.js with Express is perfect for building RESTful APIs. Here are common patterns.',
      structuredData: [
        { method: 'GET', endpoint: '/api/users', description: 'Fetch all users' },
        { method: 'POST', endpoint: '/api/users', description: 'Create new user' },
        { method: 'PUT', endpoint: '/api/users/:id', description: 'Update user' },
        { method: 'DELETE', endpoint: '/api/users/:id', description: 'Delete user' }
      ]
    }
  },
  {
    keywords: ['tailwind', 'css', 'styling'],
    response: {
      content: 'Tailwind CSS is a utility-first CSS framework that enables rapid UI development.',
      structuredData: [
        { utility: 'flex', description: 'Display flex container', example: 'flex items-center' },
        { utility: 'grid', description: 'Display grid container', example: 'grid grid-cols-3' },
        { utility: 'text-center', description: 'Center align text', example: 'text-center' },
        { utility: 'bg-blue-500', description: 'Blue background color', example: 'bg-blue-500' }
      ]
    }
  }
];

// Default response for unmatched queries
const defaultResponse = {
  content: 'I can help you with React, JavaScript, Node.js, Express, Tailwind CSS, and web development topics. Feel free to ask me anything!',
  structuredData: [
    { topic: 'React', description: 'Component-based UI library', resources: 'Official docs' },
    { topic: 'JavaScript', description: 'Programming language', resources: 'MDN Web Docs' },
    { topic: 'Node.js', description: 'JavaScript runtime', resources: 'Node.js docs' },
    { topic: 'Express', description: 'Web framework', resources: 'Express docs' }
  ]
};

// Generate a new session ID
function generateNewSessionId() {
  const newId = `session-${Date.now()}`;
  const newTitle = `Chat ${sessionCounter++}`;
  mockSessions.unshift({
    id: newId,
    title: newTitle,
    timestamp: new Date().toISOString()
  });
  mockConversations[newId] = [];
  return { id: newId, title: newTitle };
}

// Get response based on user question
function getResponseForQuestion(question) {
  const lowerQuestion = question.toLowerCase();
  
  for (const mockResponse of mockResponses) {
    if (mockResponse.keywords.some(keyword => lowerQuestion.includes(keyword))) {
      return mockResponse.response;
    }
  }
  
  return defaultResponse;
}

module.exports = {
  mockSessions,
  mockConversations,
  generateNewSessionId,
  getResponseForQuestion
};

