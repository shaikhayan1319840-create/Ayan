import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Send, X, Radio, Users, Sparkles, User, Palette, Check, AlertCircle, Shield } from 'lucide-react';
import { GraphicQuality } from '../types';

interface GlobalChatProps {
  gameMode: 'online' | 'single';
  graphicQuality: GraphicQuality;
}

interface ChatMessage {
  id: string;
  username: string;
  text: string;
  color: string;
  faction: string;
  timestamp: string;
  isSystem?: boolean;
}

export default function GlobalChat({ gameMode, graphicQuality }: GlobalChatProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [unreadCount, setUnreadCount] = useState(0);
  const [connected, setConnected] = useState(false);
  const [playersOnline, setPlayersOnline] = useState(42912);
  const [reconnectAttempts, setReconnectAttempts] = useState(0);

  // User Profile Customization (stored in localStorage)
  const [driverTag, setDriverTag] = useState(() => {
    return localStorage.getItem('chat_driver_tag') || `Driver_${Math.floor(1000 + Math.random() * 9000)}`;
  });
  const [selectedFaction, setSelectedFaction] = useState(() => {
    return localStorage.getItem('chat_faction') || 'Freelancer';
  });
  const [selectedColor, setSelectedColor] = useState(() => {
    return localStorage.getItem('chat_color') || 'text-orange-400';
  });
  const [showConfig, setShowConfig] = useState(false);

  const socketRef = useRef<WebSocket | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const factionsList = [
    { name: 'Viper Outlaws', color: 'text-orange-400', badgeBg: 'bg-orange-500/10 border-orange-500/30' },
    { name: 'Apex Syndicate', color: 'text-sky-400', badgeBg: 'bg-sky-500/10 border-sky-500/30' },
    { name: 'Syndicate X', color: 'text-red-400', badgeBg: 'bg-red-500/10 border-red-500/30' },
    { name: 'Shadow Syndicate', color: 'text-purple-400', badgeBg: 'bg-purple-500/10 border-purple-500/30' },
    { name: 'Freelancer', color: 'text-slate-300', badgeBg: 'bg-slate-500/10 border-slate-500/30' },
  ];

  const colorsList = [
    { value: 'text-orange-400', bg: 'bg-orange-400', label: 'Neon Amber' },
    { value: 'text-sky-400', bg: 'bg-sky-400', label: 'Tech Cyan' },
    { value: 'text-red-400', bg: 'bg-red-400', label: 'Syndicate Red' },
    { value: 'text-purple-400', bg: 'bg-purple-400', label: 'Hyper Violet' },
    { value: 'text-rose-400', bg: 'bg-rose-400', label: 'Hot Pink' },
    { value: 'text-emerald-400', bg: 'bg-emerald-400', label: 'Cyber Green' },
  ];

  // Save configurations to localStorage
  useEffect(() => {
    localStorage.setItem('chat_driver_tag', driverTag);
    localStorage.setItem('chat_faction', selectedFaction);
    localStorage.setItem('chat_color', selectedColor);
  }, [driverTag, selectedFaction, selectedColor]);

  // Handle WebSocket Connection
  useEffect(() => {
    if (gameMode !== 'online') {
      // Disconnect if we leave online mode
      if (socketRef.current) {
        socketRef.current.close();
      }
      return;
    }

    const connectWebSocket = () => {
      try {
        const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
        // Connect to the same origin server hosting the app on the /ws-chat subpath
        const wsUrl = `${protocol}//${window.location.host}/ws-chat`;
        const ws = new WebSocket(wsUrl);
        socketRef.current = ws;

        ws.onopen = () => {
          setConnected(true);
          setReconnectAttempts(0);
          console.log('[WS] Connected to Global Multiplayer Server');
        };

        ws.onmessage = (event) => {
          try {
            const data = JSON.parse(event.data);
            
            if (data.type === 'init') {
              setMessages(data.history || []);
              if (data.playersOnline) {
                setPlayersOnline(data.playersOnline);
              }
            } else if (data.type === 'chat' && data.message) {
              setMessages((prev) => {
                const updated = [...prev, data.message];
                return updated.slice(-60); // Max 60 messages in client memory
              });

              // Increment unread if chat panel is closed
              if (!isOpen) {
                setUnreadCount((prev) => prev + 1);
              }
            } else if (data.type === 'player_count') {
              setPlayersOnline(data.playersOnline);
            }
          } catch (err) {
            console.error('[WS] Error parsing websocket frame:', err);
          }
        };

        ws.onclose = () => {
          setConnected(false);
          // Try to reconnect with exponential backoff up to 5 times
          if (reconnectAttempts < 5) {
            const delay = Math.min(1000 * Math.pow(2, reconnectAttempts), 10000);
            console.log(`[WS] Connection closed. Retrying in ${delay}ms...`);
            setTimeout(() => {
              setReconnectAttempts((prev) => prev + 1);
              connectWebSocket();
            }, delay);
          }
        };

        ws.onerror = (err) => {
          console.error('[WS] Connection error:', err);
        };
      } catch (err) {
        console.error('[WS] Error establishing websocket:', err);
      }
    };

    connectWebSocket();

    return () => {
      if (socketRef.current) {
        socketRef.current.close();
      }
    };
  }, [gameMode, reconnectAttempts]);

  // Clear unread count when chat is opened
  useEffect(() => {
    if (isOpen) {
      setUnreadCount(0);
      setTimeout(() => {
        scrollToBottom('smooth');
      }, 100);
    }
  }, [isOpen]);

  // Auto-scroll on new messages
  useEffect(() => {
    if (isOpen) {
      scrollToBottom('auto');
    }
  }, [messages]);

  const scrollToBottom = (behavior: ScrollBehavior = 'smooth') => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior });
    }
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || !socketRef.current || socketRef.current.readyState !== WebSocket.OPEN) {
      return;
    }

    const payload = {
      type: 'chat',
      username: driverTag,
      text: inputText.trim(),
      color: selectedColor,
      faction: selectedFaction,
    };

    socketRef.current.send(JSON.stringify(payload));
    setInputText('');
  };

  // Skip rendering altogether if in offline singleplayer
  if (gameMode !== 'online') {
    return null;
  }

  return (
    <>
      {/* Floating Toggle HUD Comms Button */}
      <div className="fixed bottom-6 right-6 z-40" id="global-chat-trigger-wrapper">
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          className={`relative overflow-hidden group p-4 rounded-full shadow-2xl flex items-center justify-center border transition-all duration-300 focus:outline-none cursor-pointer ${
            isOpen
              ? 'bg-slate-950 border-orange-500 text-orange-400 glow-orange'
              : 'bg-gradient-to-r from-orange-500 to-red-500 border-orange-500/40 text-white hover:scale-105 shadow-orange-500/20'
          }`}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          id="chat-toggle-floating-btn"
        >
          {/* Animated Background Pulse Ripple (High/Max Graphic only) */}
          {graphicQuality !== 'low' && !isOpen && (
            <span className="absolute inset-0 bg-white/20 rounded-full animate-ping pointer-events-none scale-150 duration-1000 opacity-20" />
          )}

          <MessageSquare className="w-6 h-6" />

          {/* Unread Message Count Ping */}
          <AnimatePresence>
            {unreadCount > 0 && !isOpen && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-600 text-[10px] font-mono font-bold text-white shadow-md border border-slate-950"
              >
                {unreadCount}
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      {/* Global Multiplayer Chat Sidebar Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: 100, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 120, scale: 0.95 }}
            className="fixed top-24 right-6 bottom-24 w-96 rounded-2xl border border-white/10 bg-slate-950/95 shadow-2xl backdrop-blur-xl z-40 flex flex-col overflow-hidden"
            id="multiplayer-comms-terminal"
          >
            {/* Top HUD Header */}
            <div className="p-4 border-b border-white/5 bg-black/40 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="relative">
                  <Radio className="w-5 h-5 text-orange-500 animate-pulse" />
                  <span className="absolute top-0 right-0 h-2 w-2 rounded-full bg-emerald-500" />
                </div>
                <div>
                  <h3 className="font-display font-black text-xs uppercase tracking-wider text-white flex items-center gap-1.5">
                    GLOBAL SERVER CHAT
                  </h3>
                  <div className="flex items-center gap-1 text-[9px] font-mono text-slate-400 uppercase">
                    <Users className="w-3 h-3 text-sky-400" />
                    <span>{playersOnline.toLocaleString()} Drivers Live</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                {/* Profile Settings Toggle */}
                <button
                  onClick={() => setShowConfig(!showConfig)}
                  className={`p-1.5 rounded-lg border transition-all cursor-pointer focus:outline-none ${
                    showConfig
                      ? 'bg-orange-500/20 border-orange-500 text-orange-400'
                      : 'bg-black/30 border-white/5 text-slate-400 hover:text-white'
                  }`}
                  title="Modify Driver License ID"
                >
                  <User className="w-3.5 h-3.5" />
                </button>
                {/* Close Button */}
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 bg-black/30 border border-white/5 hover:border-white/20 text-slate-400 hover:text-white rounded-lg transition-all cursor-pointer focus:outline-none"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Profile Configuration Modal Overlaid inside chat */}
            <AnimatePresence>
              {showConfig && (
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="absolute inset-x-0 top-14 bg-slate-950 border-b border-white/10 p-5 z-10 space-y-4"
                  id="driver-profile-setup"
                >
                  <div className="flex items-center gap-1.5 border-b border-white/5 pb-2">
                    <Sparkles className="w-4 h-4 text-orange-500 animate-spin" />
                    <span className="font-display font-black text-[11px] tracking-wider uppercase text-white">MULTIPLAYER LICENSE ID</span>
                  </div>

                  {/* Driver Tag Input */}
                  <div className="space-y-1.5">
                    <label className="block font-mono text-[9px] text-slate-500 uppercase tracking-widest">DRIVERS TAG NAME</label>
                    <div className="relative">
                      <input
                        type="text"
                        value={driverTag}
                        onChange={(e) => setDriverTag(e.target.value.substring(0, 15))}
                        placeholder="Racer_Brand"
                        className="w-full bg-black/50 border border-white/10 rounded-lg py-2 pl-3 pr-10 text-xs font-mono font-bold text-white focus:outline-none focus:border-orange-500 transition-all uppercase"
                      />
                      <User className="absolute right-3 top-2.5 w-3.5 h-3.5 text-slate-500" />
                    </div>
                  </div>

                  {/* Faction Choice */}
                  <div className="space-y-1.5">
                    <label className="block font-mono text-[9px] text-slate-500 uppercase tracking-widest">CREW AFFILIATION</label>
                    <div className="flex flex-wrap gap-1.5">
                      {factionsList.map((f) => {
                        const isSel = selectedFaction === f.name;
                        return (
                          <button
                            key={f.name}
                            type="button"
                            onClick={() => setSelectedFaction(f.name)}
                            className={`px-2.5 py-1 rounded-lg border text-[9px] font-mono tracking-wide transition-all uppercase cursor-pointer focus:outline-none ${
                              isSel
                                ? `${f.badgeBg} border-opacity-100 font-bold ${f.color}`
                                : 'bg-black/30 border-white/5 text-slate-500 hover:text-slate-300'
                            }`}
                          >
                            {f.name}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Color Picker */}
                  <div className="space-y-1.5">
                    <label className="block font-mono text-[9px] text-slate-500 uppercase tracking-widest">COMMUNICATOR HIGHLIGHT COLOR</label>
                    <div className="grid grid-cols-6 gap-2">
                      {colorsList.map((c) => {
                        const isSel = selectedColor === c.value;
                        return (
                          <button
                            key={c.value}
                            type="button"
                            onClick={() => setSelectedColor(c.value)}
                            className={`h-7 rounded-lg relative flex items-center justify-center cursor-pointer focus:outline-none transition-all ${c.bg} ${
                              isSel ? 'ring-2 ring-white ring-offset-2 ring-offset-slate-950 scale-115' : 'opacity-60 hover:opacity-100'
                            }`}
                            title={c.label}
                          >
                            {isSel && <Check className="w-3.5 h-3.5 text-slate-950 stroke-[3]" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Save profile */}
                  <button
                    onClick={() => setShowConfig(false)}
                    className="w-full py-2.5 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-sans font-bold text-[10px] tracking-wider uppercase rounded-lg shadow-md focus:outline-none cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <span>APPLY IDENTIFIER TAG</span>
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Connection State Warning Bar */}
            {!connected && (
              <div className="px-4 py-2 bg-red-950/40 border-b border-red-500/20 text-[9px] font-mono text-red-400 uppercase flex items-center gap-1.5 justify-center">
                <AlertCircle className="w-3.5 h-3.5" />
                <span>SERVER DISCONNECTED. RETRYING STACKS...</span>
              </div>
            )}

            {/* Messages Feed View */}
            <div className="flex-grow overflow-y-auto p-4 space-y-3 scrollbar-none" id="chat-messages-scroller">
              {messages.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-2">
                  <MessageSquare className="w-8 h-8 text-slate-600 animate-pulse" />
                  <span className="font-mono text-[10px] text-slate-500 uppercase tracking-wider">No communications broadcasted yet</span>
                </div>
              ) : (
                messages.map((msg) => {
                  if (msg.isSystem) {
                    return (
                      <div
                        key={msg.id}
                        className="py-1.5 px-3 bg-amber-500/5 rounded-lg border border-amber-500/10 text-center"
                      >
                        <span className="font-mono text-[9px] text-amber-400 font-bold uppercase tracking-wider block mb-0.5">
                          🛡️ SYSTEM ALERT
                        </span>
                        <p className="text-[11px] text-slate-300 font-sans tracking-wide leading-snug">
                          {msg.text}
                        </p>
                      </div>
                    );
                  }

                  const factionColor = factionsList.find((f) => f.name === msg.faction)?.color || 'text-slate-400';

                  return (
                    <div
                      key={msg.id}
                      className="space-y-0.5 border-l border-white/5 pl-2.5 text-left"
                    >
                      {/* Driver Metadata header */}
                      <div className="flex items-baseline justify-between gap-1.5">
                        <div className="flex items-center gap-1.5">
                          <span className={`font-mono text-[10px] font-black uppercase tracking-wide cursor-pointer hover:underline ${msg.color}`}>
                            {msg.username}
                          </span>
                          <span className={`font-mono text-[8px] uppercase tracking-widest bg-black/40 px-1 rounded-sm text-slate-500 font-semibold border border-white/5`}>
                            {msg.faction}
                          </span>
                        </div>
                        <span className="text-[8px] font-mono text-slate-600">
                          {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                      {/* Message Content Text */}
                      <p className="text-[11px] sm:text-xs text-slate-300 font-sans leading-relaxed tracking-wide">
                        {msg.text}
                      </p>
                    </div>
                  );
                })
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Message Input Form Footer */}
            <form
              onSubmit={handleSendMessage}
              className="p-3 bg-black/50 border-t border-white/5 flex gap-2 items-center"
              id="multiplayer-chat-form"
            >
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder={connected ? `Broadcast to servers...` : "Reconnecting..."}
                disabled={!connected}
                maxLength={120}
                className="flex-grow bg-slate-900 border border-white/10 rounded-xl py-2 px-3 text-xs font-sans text-white focus:outline-none focus:border-orange-500 disabled:opacity-50 transition-all leading-normal"
                id="chat-text-input-field"
              />
              <button
                type="submit"
                disabled={!connected || !inputText.trim()}
                className="p-2.5 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 disabled:from-slate-850 disabled:to-slate-850 text-white rounded-xl shadow-lg transition-all focus:outline-none cursor-pointer flex items-center justify-center disabled:opacity-40"
                id="chat-send-submit-btn"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
