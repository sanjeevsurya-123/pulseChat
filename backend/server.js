
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

const app = express();
app.use(cors());

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

const PORT = process.env.PORT || 5000;

// Track connected users
const users = new Map();

io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  // When a user joins
  socket.on('join', (username) => {
    users.set(socket.id, username);
    
    // Broadcast to others that a user joined
    socket.broadcast.emit('message', {
      username: 'System',
      text: `${username} joined the chat`,
      type: 'system',
      timestamp: Date.now()
    });

    console.log(`${username} joined`);
  });

  // When a message is sent
  socket.on('chatMessage', (msg) => {
    const username = users.get(socket.id) || 'Anonymous';
    
    const messageData = {
      id: Math.random().toString(36).substr(2, 9),
      username: username,
      text: msg,
      timestamp: Date.now(),
      type: 'chat'
    };

    // Broadcast to everyone (including sender)
    io.emit('message', messageData);
  });

  // When a user disconnects
  socket.on('disconnect', () => {
    const username = users.get(socket.id);
    if (username) {
      socket.broadcast.emit('message', {
        username: 'System',
        text: `${username} left the chat`,
        type: 'system',
        timestamp: Date.now()
      });
      users.delete(socket.id);
      console.log(`${username} left`);
    }
  });
});

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
