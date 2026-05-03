import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Minus, Bot, User, Trash2, Copy, Check } from 'lucide-react';
import api from '../lib/axios';

const ChatMessage = ({ message, onCopy }) => {
  const [copied, setCopied] = useState(false);
  const isBot = message.role === 'model';

  const handleCopy = () => {
    navigator.clipboard.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }} 
      animate={{ opacity: 1, y: 0 }} 
      className={`flex gap-3 mb-4 ${isBot ? 'flex-row' : 'flex-row-reverse'}`}
    >
      <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${isBot ? 'bg-gradient-to-br from-primary to-purple-600 text-white' : 'bg-surface border border-borderColor text-textPrimary'}`}>
        {isBot ? <Bot className="w-5 h-5" /> : <User className="w-5 h-5" />}
      </div>
      
      <div className="relative group max-w-[80%]">
        <div className={`p-3 rounded-2xl text-sm leading-relaxed ${isBot ? 'bg-[#1a2235] text-textPrimary rounded-tl-sm border border-borderColor' : 'bg-gradient-to-r from-primary to-blue-600 text-white rounded-tr-sm'}`}>
          {message.content}
        </div>
        
        {isBot && (
          <button 
            onClick={handleCopy}
            className="absolute top-1/2 -right-8 -translate-y-1/2 p-1.5 text-textSecondary hover:text-textPrimary opacity-0 group-hover:opacity-100 transition-opacity bg-surface border border-borderColor rounded-md"
            title="Copy message"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-success" /> : <Copy className="w-3.5 h-3.5" />}
          </button>
        )}
        
        <div className={`text-[10px] text-textSecondary mt-1 flex ${isBot ? 'justify-start' : 'justify-end'}`}>
          {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>
    </motion.div>
  );
};

export default function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasUnread, setHasUnread] = useState(true);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [error, setError] = useState(null);
  const [shake, setShake] = useState(false);
  const [showPills, setShowPills] = useState(true);
  
  const [messages, setMessages] = useState([
    { 
      id: 'welcome', 
      role: 'model', 
      content: "👋 Hello Doctor! I'm MediScan Assistant.\n\nI can help you with:\n🔹 Understanding prediction results\n🔹 Disease symptoms & risk factors\n🔹 Interpreting patient metrics\n🔹 Diabetes, Heart Disease & Parkinson's info\n\nHow can I assist you today?", 
      timestamp: new Date().toISOString() 
    }
  ]);

  const [context, setContext] = useState(null);
  const messagesEndRef = useRef(null);

  // Auto-scroll
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  // Listen for context updates from ResultOverlay
  useEffect(() => {
    const handleContextEvent = (e) => {
      setContext(e.detail);
    };
    window.addEventListener('chatbot-context', handleContextEvent);
    return () => window.removeEventListener('chatbot-context', handleContextEvent);
  }, []);

  const handleOpen = () => {
    setIsOpen(true);
    setHasUnread(false);
  };

  const handleClear = () => {
    setMessages([messages[0]]);
    setShowPills(true);
    setError(null);
  };

  const handleSend = async (textToSend) => {
    const messageText = textToSend || input;
    if (!messageText.trim()) {
      setShake(true);
      setTimeout(() => setShake(false), 500);
      return;
    }

    setShowPills(false);
    setError(null);
    setInput('');
    
    const newUserMsg = {
      id: Date.now().toString(),
      role: 'user',
      content: messageText.trim(),
      timestamp: new Date().toISOString()
    };

    setMessages(prev => {
      const newMessages = [...prev, newUserMsg];
      if (newMessages.length > 50) return newMessages.slice(newMessages.length - 50);
      return newMessages;
    });
    
    setIsTyping(true);

    try {
      // prepare history for backend (excluding welcome message to save tokens if needed, but we'll send it)
      const history = messages
        .filter(m => m.id !== 'welcome')
        .map(m => ({ role: m.role, content: m.content }));
      
      const response = await api.post('/chatbot/message', {
        message: newUserMsg.content,
        conversationHistory: history,
        context: context // Will inject patient data if on result page
      });

      const botMsg = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        content: response.data.reply,
        timestamp: response.data.timestamp || new Date().toISOString()
      };

      setMessages(prev => {
        const newMessages = [...prev, botMsg];
        if (newMessages.length > 50) return newMessages.slice(newMessages.length - 50);
        return newMessages;
      });
      
    } catch (err) {
      setError("⚠️ Assistant is temporarily unavailable. Please try again in a moment.");
    } finally {
      setIsTyping(false);
    }
  };

  const quickQuestions = [
    "What does high glucose indicate?",
    "Explain Parkinson's symptoms",
    "How is risk level calculated?"
  ];

  return (
    <>
      {/* Floating Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleOpen}
            className="fixed bottom-6 right-6 z-[999] w-14 h-14 rounded-full bg-gradient-to-tr from-blue-600 to-purple-600 shadow-[0_0_20px_rgba(37,99,235,0.4)] flex items-center justify-center group"
            title="Ask MediScan AI"
          >
            {/* Pulse effect */}
            <div className="absolute inset-0 rounded-full border-2 border-primary/50 animate-ping opacity-75"></div>
            
            <MessageSquare className="w-6 h-6 text-white relative z-10" />
            
            {hasUnread && (
              <span className="absolute top-0 right-0 w-3.5 h-3.5 bg-danger border-2 border-background rounded-full z-20"></span>
            )}
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Optional backdrop on mobile, invisible on desktop to allow clicking around */}
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }} 
              className="fixed inset-0 z-[998] md:pointer-events-none md:bg-transparent bg-background/40 backdrop-blur-sm"
              onClick={() => window.innerWidth < 768 && setIsOpen(false)}
            />
            
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed bottom-0 md:bottom-24 right-0 md:right-6 z-[999] w-full md:w-[380px] h-[100dvh] md:h-[520px] bg-surface/95 backdrop-blur-xl border-t md:border border-borderColor md:rounded-3xl shadow-2xl flex flex-col overflow-hidden"
            >
              {/* Header */}
              <div className="p-4 border-b border-borderColor bg-card/50 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center text-white shadow-inner">
                      <Bot className="w-5 h-5" />
                    </div>
                    <span className="absolute bottom-0 right-0 w-3 h-3 bg-success border-2 border-card rounded-full"></span>
                  </div>
                  <div>
                    <h3 className="font-bold text-textPrimary text-sm leading-tight">MediScan Assistant</h3>
                    <p className="text-xs text-textSecondary">Powered by Gemini AI</p>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <button onClick={handleClear} className="p-2 text-textSecondary hover:text-danger hover:bg-danger/10 rounded-xl transition-colors" title="Clear chat">
                    <Trash2 className="w-4 h-4" />
                  </button>
                  <button onClick={() => setIsOpen(false)} className="p-2 text-textSecondary hover:text-textPrimary hover:bg-surface rounded-xl transition-colors hidden md:block">
                    <Minus className="w-4 h-4" />
                  </button>
                  <button onClick={() => setIsOpen(false)} className="p-2 text-textSecondary hover:text-textPrimary hover:bg-surface rounded-xl transition-colors md:hidden">
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Messages Area */}
              <div className="flex-1 overflow-y-auto p-4 space-y-2 bg-background/50">
                {messages.map(msg => (
                  <ChatMessage key={msg.id} message={msg} />
                ))}
                
                {showPills && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col gap-2 mt-4 ml-11">
                    {quickQuestions.map((q, i) => (
                      <button 
                        key={i}
                        onClick={() => handleSend(q)}
                        className="text-xs bg-surface border border-borderColor text-textPrimary px-3 py-2 rounded-xl text-left hover:border-primary/50 transition-colors self-start max-w-[80%]"
                      >
                        {q}
                      </button>
                    ))}
                  </motion.div>
                )}

                {isTyping && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex gap-3 mb-4">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center text-white">
                      <Bot className="w-4 h-4" />
                    </div>
                    <div className="bg-[#1a2235] rounded-2xl rounded-tl-sm border border-borderColor p-4 flex gap-1.5 items-center">
                      <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0 }} className="w-1.5 h-1.5 bg-textSecondary rounded-full" />
                      <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} className="w-1.5 h-1.5 bg-textSecondary rounded-full" />
                      <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} className="w-1.5 h-1.5 bg-textSecondary rounded-full" />
                    </div>
                  </motion.div>
                )}

                {error && (
                  <div className="text-center p-3">
                    <span className="bg-danger/10 text-danger text-xs px-3 py-1.5 rounded-lg border border-danger/20">{error}</span>
                  </div>
                )}
                
                <div ref={messagesEndRef} />
              </div>

              {/* Input Area */}
              <div className="p-3 border-t border-borderColor bg-card/80">
                <div className="relative">
                  <motion.div animate={shake ? { x: [-5, 5, -5, 5, 0] } : {}} transition={{ duration: 0.4 }}>
                    <input
                      type="text"
                      value={input}
                      onChange={(e) => setInput(e.target.value.slice(0, 500))}
                      onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                      disabled={isTyping}
                      placeholder="Ask about diseases, metrics..."
                      className="w-full bg-[#1a2235] border border-borderColor rounded-2xl py-3 pl-4 pr-12 text-sm text-textPrimary focus:outline-none focus:border-primary/50 transition-colors disabled:opacity-50"
                    />
                  </motion.div>
                  <button 
                    onClick={() => handleSend()}
                    disabled={isTyping || !input.trim()}
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-xl bg-gradient-to-r from-primary to-blue-600 flex items-center justify-center text-white disabled:opacity-50 transition-opacity"
                  >
                    <Send className="w-4 h-4 ml-0.5" />
                  </button>
                </div>
                <div className="flex justify-between items-center mt-2 px-1">
                  <span className="text-[10px] text-textSecondary opacity-70">Powered by Gemini AI • Not a substitute for clinical judgment</span>
                  <span className={`text-[10px] ${input.length >= 500 ? 'text-danger' : 'text-textSecondary opacity-50'}`}>
                    {input.length}/500
                  </span>
                </div>
              </div>

            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
