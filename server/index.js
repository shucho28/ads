const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../client/dist')));

let sessionState = {
  currentPhase: 'waiting',
  currentStep: null,
  flowchartNodes: {
    'user-watches': false,
    'cmp': false,
    'ad-request': false,
    'ssp': false,
    'ad-exchange': false,
    'dsp': false,
    'auction': false,
    'winning-ad': false,
    'ad-delivery': false,
    'ad-plays': false,
    'verification': false
  },
  polls: {},
  participants: 0
};

let pollResponses = {};

io.on('connection', (socket) => {
  console.log('User connected:', socket.id);
  
  socket.on('join-as-presenter', () => {
    socket.join('presenter');
    socket.emit('session-state', sessionState);
  });
  
  socket.on('join-as-audience', () => {
    socket.join('audience');
    sessionState.participants++;
    io.to('presenter').emit('participants-update', sessionState.participants);
    socket.emit('session-state', sessionState);
  });
  
  socket.on('start-phase', (phase) => {
    sessionState.currentPhase = phase;
    sessionState.currentStep = null;
    io.emit('phase-changed', phase);
  });
  
  socket.on('advance-step', (step) => {
    sessionState.currentStep = step;
    if (step.nodeId) {
      sessionState.flowchartNodes[step.nodeId] = true;
    }
    io.emit('step-changed', step);
  });
  
  socket.on('start-poll', (pollData) => {
    const pollId = uuidv4();
    sessionState.polls[pollId] = {
      ...pollData,
      id: pollId,
      responses: [],
      isActive: true
    };
    pollResponses[pollId] = {};
    io.emit('poll-started', sessionState.polls[pollId]);
  });
  
  socket.on('submit-poll-response', (data) => {
    const { pollId, response, userId } = data;
    if (sessionState.polls[pollId] && sessionState.polls[pollId].isActive) {
      if (!pollResponses[pollId][userId]) {
        pollResponses[pollId][userId] = response;
        sessionState.polls[pollId].responses.push(response);
        io.emit('poll-response-update', {
          pollId,
          responses: sessionState.polls[pollId].responses
        });
      }
    }
  });
  
  socket.on('end-poll', (pollId) => {
    if (sessionState.polls[pollId]) {
      sessionState.polls[pollId].isActive = false;
      io.emit('poll-ended', pollId);
    }
  });
  
  socket.on('reset-session', () => {
    sessionState = {
      currentPhase: 'waiting',
      currentStep: null,
      flowchartNodes: {
        'user-watches': false,
        'cmp': false,
        'ad-request': false,
        'ssp': false,
        'ad-exchange': false,
        'dsp': false,
        'auction': false,
        'winning-ad': false,
        'ad-delivery': false,
        'ad-plays': false,
        'verification': false
      },
      polls: {},
      participants: 0
    };
    pollResponses = {};
    io.emit('session-reset');
  });
  
  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
    if (sessionState.participants > 0) {
      sessionState.participants--;
      io.to('presenter').emit('participants-update', sessionState.participants);
    }
  });
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../client/dist/index.html'));
});

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});