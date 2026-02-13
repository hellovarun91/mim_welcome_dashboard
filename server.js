import express from 'express';
import { WebSocketServer } from 'ws';
import { createServer } from 'http';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));

const PORT = 3000;
const WS_PORT = 8080;

// Express server for dashboard
const app = express();
app.use(express.static(__dirname));

app.listen(PORT, () => {
  console.log(`\nWelcome Dashboard running at http://localhost:${PORT}`);
});

// WebSocket server
const wss = new WebSocketServer({ port: WS_PORT });

console.log(`WebSocket Server running on ws://localhost:${WS_PORT}`);
console.log('Waiting for connections...\n');

wss.on('connection', (ws, req) => {
  const clientIP = req.socket.remoteAddress;
  console.log(`Client connected from ${clientIP} (Total: ${wss.clients.size})`);

  ws.on('message', (data) => {
    try {
      const message = JSON.parse(data.toString());

      console.log('\nReceived message:');
      console.log('━'.repeat(50));
      console.log(`  Type: ${message.type}`);
      console.log(`  Name: ${message.name || '-'}`);
      console.log(`  Company: ${message.company || '-'}`);
      console.log(`  Text: "${message.text}"`);
      console.log('━'.repeat(50));

      // Broadcast to all OTHER clients (Unreal app)
      wss.clients.forEach((client) => {
        if (client !== ws && client.readyState === 1) {
          client.send(JSON.stringify(message));
        }
      });
      console.log(`Broadcasted to ${wss.clients.size - 1} other client(s)`);

      // Send ack back to dashboard
      ws.send(JSON.stringify({
        type: 'ack',
        received: true,
        timestamp: Date.now(),
      }));
      console.log('Acknowledgment sent\n');

    } catch (error) {
      console.error('Failed to parse message:', error.message);
    }
  });

  ws.on('close', () => {
    console.log(`Client disconnected from ${clientIP} (Total: ${wss.clients.size})\n`);
  });

  ws.on('error', (error) => {
    console.error(`WebSocket error: ${error.message}`);
  });
});

wss.on('error', (error) => {
  console.error(`Server error: ${error.message}`);
});

process.on('SIGINT', () => {
  console.log('\nShutting down...');
  wss.close(() => {
    console.log('Server closed');
    process.exit(0);
  });
});
