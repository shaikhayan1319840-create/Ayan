import express from 'express';
import path from 'path';
import { createServer } from 'http';
import { WebSocketServer, WebSocket } from 'ws';
import { createServer as createViteServer } from 'vite';

const PORT = 3000;
const app = express();
const server = createServer(app);

// Simple message structure
interface ChatMessage {
  id: string;
  username: string;
  text: string;
  color: string;
  faction: string;
  timestamp: string;
  isSystem?: boolean;
}

// Memory store for the last 50 global messages
let chatHistory: ChatMessage[] = [
  {
    id: 'msg-seed-1',
    username: 'RacerX_99',
    text: 'Anyone down for a highway drag race in 10 mins? High stakes!',
    color: 'text-orange-400',
    faction: 'Viper Outlaws',
    timestamp: new Date(Date.now() - 4 * 60000).toISOString(),
  },
  {
    id: 'msg-seed-2',
    username: 'Don_Corleone',
    text: 'Syndicate_X just claimed territory over the North Docks. Watch your backs.',
    color: 'text-red-400',
    faction: 'Syndicate X',
    timestamp: new Date(Date.now() - 3 * 60000).toISOString(),
  },
  {
    id: 'msg-seed-3',
    username: 'GhostRider',
    text: 'The new handling physics on the Phantom hypercar is insane. Best buy ever.',
    color: 'text-sky-400',
    faction: 'Apex Syndicate',
    timestamp: new Date(Date.now() - 2 * 60000).toISOString(),
  },
  {
    id: 'msg-seed-4',
    username: 'Sys_Admin_Bot',
    text: 'SERVER NOTICE: Double XP Event is now live in Multiplayer Sectors!',
    color: 'text-amber-400',
    faction: 'SYSTEM',
    timestamp: new Date(Date.now() - 1 * 60000).toISOString(),
    isSystem: true,
  }
];

// Active client counter
let activePlayersCount = 42912; // Start with a realistic background player count

// Helper to broadcast to all clients
function broadcast(data: any) {
  const payload = JSON.stringify(data);
  wss.clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(payload);
    }
  });
}

// Setup WebSocket server with noServer to handle upgrades manually
const wss = new WebSocketServer({ noServer: true });

server.on('upgrade', (request, socket, head) => {
  const url = new URL(request.url || '', `http://${request.headers.host || 'localhost'}`);
  if (url.pathname === '/ws-chat') {
    wss.handleUpgrade(request, socket, head, (ws) => {
      wss.emit('connection', ws, request);
    });
  }
});

wss.on('connection', (ws) => {
  // Increment active real count slightly
  activePlayersCount += 1;

  // Send initial chat history and player count update
  ws.send(JSON.stringify({
    type: 'init',
    history: chatHistory,
    playersOnline: activePlayersCount,
  }));

  // Broadcast player count update to everyone
  broadcast({
    type: 'player_count',
    playersOnline: activePlayersCount,
  });

  ws.on('message', (data) => {
    try {
      const parsed = JSON.parse(data.toString());
      
      if (parsed.type === 'chat') {
        const newMessage: ChatMessage = {
          id: `msg-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          username: parsed.username || 'Anonymous_Driver',
          text: parsed.text || '',
          color: parsed.color || 'text-slate-300',
          faction: parsed.faction || 'Freelancer',
          timestamp: new Date().toISOString(),
          isSystem: !!parsed.isSystem,
        };

        // Add to history and prune if necessary
        chatHistory.push(newMessage);
        if (chatHistory.length > 50) {
          chatHistory.shift();
        }

        // Broadcast to all clients
        broadcast({
          type: 'chat',
          message: newMessage,
        });
      }
    } catch (err) {
      console.error('Error handling WebSocket message:', err);
    }
  });

  ws.on('close', () => {
    activePlayersCount = Math.max(42912, activePlayersCount - 1);
    broadcast({
      type: 'player_count',
      playersOnline: activePlayersCount,
    });
  });
});

// Periodic simulated server dialogue to keep chat looking highly authentic and dynamic
const simulationUsers = [
  { username: 'Nightshade_9', faction: 'Viper Outlaws', color: 'text-orange-400' },
  { username: 'ApexPredator', faction: 'Apex Syndicate', color: 'text-sky-400' },
  { username: 'Vortex_Rider', faction: 'Shadow Syndicate', color: 'text-purple-400' },
  { username: 'DriftQueen', faction: 'Viper Outlaws', color: 'text-rose-400' },
  { username: 'Tony_Soprano', faction: 'Syndicate X', color: 'text-red-400' },
  { username: 'QuantumFlux', faction: 'Apex Syndicate', color: 'text-teal-400' },
];

const simulationPhrases = [
  'Just escaped a 5-star police pursuit near the financial hub! High-intensity stuff.',
  'Anyone selling high-grade vehicle parts at the Black Market docks?',
  'Join lobby for Apex Syndicate - we need 2 heavy hitters for the downtown bank heist.',
  'Just unlocked the Unreal 5 Engine tuning profile. Sounds majestic!',
  'That syndicate vault contract yielded $1.5M, split is 40/30/30.',
  'Warning: Police roadblocks reported near Highway Interstate 5!',
  'Who wants to challenge the current Drift King at the industrial compound?',
];

setInterval(() => {
  if (wss.clients.size > 0) {
    const userIndex = Math.floor(Math.random() * simulationUsers.length);
    const phraseIndex = Math.floor(Math.random() * simulationPhrases.length);
    const randomUser = simulationUsers[userIndex];
    const randomPhrase = simulationPhrases[phraseIndex];

    const simMessage: ChatMessage = {
      id: `msg-sim-${Date.now()}`,
      username: randomUser.username,
      faction: randomUser.faction,
      color: randomUser.color,
      text: randomPhrase,
      timestamp: new Date().toISOString(),
    };

    chatHistory.push(simMessage);
    if (chatHistory.length > 50) {
      chatHistory.shift();
    }

    broadcast({
      type: 'chat',
      message: simMessage,
    });
  }
}, 30000); // Send a fun simulation dialogue every 30 seconds if any client is connected

// API Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'healthy', websocket: 'active' });
});

// Vite/Static asset integration
async function bootstrap() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  server.listen(PORT, '0.0.0.0', () => {
    console.log(`[SERVER] Full-stack application running on http://0.0.0.0:${PORT}`);
  });
}

bootstrap().catch((err) => {
  console.error('[SERVER] Critical start failure:', err);
});
