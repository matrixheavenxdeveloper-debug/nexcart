import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Bot, User, Sparkles } from 'lucide-react';
import { useUIStore } from '../../store/uiStore';
import type { ChatMessage } from '../../types';

const QUICK_PROMPTS = [
  { icon: '🔥', label: 'Best deals today' },
  { icon: '📱', label: 'Top smartphones' },
  { icon: '👟', label: 'Trending shoes' },
  { icon: '💸', label: 'Under ₹500' },
];

const AI_RESPONSES: Record<string, string> = {
  default: "I'm your AI shopping assistant! I can help you find products, compare prices, track orders, and get personalized recommendations. What are you looking for today?",
  hello: "Hello! 👋 Welcome to NexCart! I'm your AI shopping assistant powered by advanced AI. I can help you find the perfect products, check deals, compare items, and much more. How can I assist you?",
  deal: "🔥 Here are today's hottest deals! We have up to 70% off on Electronics, 50% off on Fashion, and exclusive Flash Sale items. Would you like me to show you specific category deals?",
  phone: "📱 Our top smartphones right now: Samsung Galaxy S25 Ultra (₹1,29,999), OnePlus 12 5G (₹64,999), and budget picks from boAt. Would you like detailed specs or price comparison?",
  shoe: "👟 Trending shoes: Nike Air Jordan 1 Retro High OG (₹11,495 - 23% off!), Adidas Ultraboost, and Puma RS-X. Want me to filter by size or budget?",
  cheap: "💰 Great budget finds! boAt Rockerz 550 at just ₹1,299 (67% off!), Levi's 511 Jeans at ₹2,499, and much more. What's your budget range?",
  track: "📦 To track your order, please go to Dashboard → My Orders, or share your order number and I'll pull up the status right away!",
  return: "↩️ Our return policy: 30 days for most items, 7 days for electronics. You can initiate a return from Dashboard → My Orders → Request Return. Need help with a specific order?",
  payment: "💳 We accept: UPI (PhonePe, GPay, Paytm), Credit/Debit Cards, Net Banking, Wallets, Razorpay, and Cash on Delivery. All transactions are 256-bit SSL encrypted!",
};

function getBotResponse(msg: string): string {
  const lower = msg.toLowerCase();
  if (lower.includes('hello') || lower.includes('hi') || lower.includes('hey')) return AI_RESPONSES.hello;
  if (lower.includes('deal') || lower.includes('offer') || lower.includes('discount') || lower.includes('sale')) return AI_RESPONSES.deal;
  if (lower.includes('phone') || lower.includes('mobile') || lower.includes('smartphone')) return AI_RESPONSES.phone;
  if (lower.includes('shoe') || lower.includes('sneaker') || lower.includes('footwear')) return AI_RESPONSES.shoe;
  if (lower.includes('cheap') || lower.includes('budget') || lower.includes('affordable') || lower.includes('500')) return AI_RESPONSES.cheap;
  if (lower.includes('track') || lower.includes('order') || lower.includes('delivery')) return AI_RESPONSES.track;
  if (lower.includes('return') || lower.includes('refund') || lower.includes('cancel')) return AI_RESPONSES.return;
  if (lower.includes('payment') || lower.includes('pay') || lower.includes('upi')) return AI_RESPONSES.payment;
  return AI_RESPONSES.default;
}

export default function AIChatbot() {
  const { chatbotOpen, toggleChatbot } = useUIStore();
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: '1', role: 'assistant', content: AI_RESPONSES.default, timestamp: new Date().toISOString() }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const sendMessage = async (text: string) => {
    if (!text.trim()) return;
    const userMsg: ChatMessage = { id: Date.now().toString(), role: 'user', content: text, timestamp: new Date().toISOString() };
    setMessages(m => [...m, userMsg]);
    setInput('');
    setIsTyping(true);
    await new Promise(r => setTimeout(r, 800 + Math.random() * 600));
    const reply = getBotResponse(text);
    setIsTyping(false);
    setMessages(m => [...m, { id: (Date.now() + 1).toString(), role: 'assistant', content: reply, timestamp: new Date().toISOString() }]);
  };

  return (
    <>
      {/* Toggle button */}
      <motion.button
        onClick={toggleChatbot}
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-2xl bg-gradient-to-br from-gold-400 to-gold-600 text-dark-950 shadow-glow-gold flex items-center justify-center"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        animate={{ y: chatbotOpen ? 0 : [0, -6, 0] }}
        transition={chatbotOpen ? {} : { repeat: Infinity, duration: 2, delay: 3 }}
      >
        {chatbotOpen ? <X className="w-6 h-6" /> : <Bot className="w-6 h-6" />}
        {!chatbotOpen && (
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-400 rounded-full border-2 border-dark-950 animate-pulse" />
        )}
      </motion.button>

      {/* Chat window */}
      <AnimatePresence>
        {chatbotOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed bottom-24 right-6 z-40 w-80 sm:w-96 bg-dark-900 border border-dark-700 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
            style={{ maxHeight: '70vh' }}
          >
            {/* Header */}
            <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-dark-900 to-dark-800 border-b border-dark-700">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-5 h-5 text-dark-950" />
              </div>
              <div>
                <p className="font-semibold text-sm">NexCart AI Assistant</p>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 bg-emerald-400 rounded-full" />
                  <p className="text-xs text-emerald-400">Online • Powered by AI</p>
                </div>
              </div>
              <button onClick={toggleChatbot} className="ml-auto btn-ghost p-1.5 rounded-lg">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map(msg => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex gap-2 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
                >
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 ${msg.role === 'assistant' ? 'bg-gradient-to-br from-gold-400 to-gold-600' : 'bg-dark-700 border border-dark-600'}`}>
                    {msg.role === 'assistant' ? <Bot className="w-3.5 h-3.5 text-dark-950" /> : <User className="w-3.5 h-3.5 text-gray-400" />}
                  </div>
                  <div className={`max-w-[80%] px-3 py-2 rounded-2xl text-sm leading-relaxed ${msg.role === 'assistant' ? 'bg-dark-800 text-gray-200 rounded-tl-sm' : 'bg-gold-500 text-dark-950 font-medium rounded-tr-sm'}`}>
                    {msg.content}
                  </div>
                </motion.div>
              ))}

              {isTyping && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-2 items-center">
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center">
                    <Bot className="w-3.5 h-3.5 text-dark-950" />
                  </div>
                  <div className="bg-dark-800 px-4 py-3 rounded-2xl rounded-tl-sm flex gap-1">
                    {[0, 1, 2].map(i => (
                      <motion.span key={i} className="w-1.5 h-1.5 bg-gold-400 rounded-full"
                        animate={{ y: [0, -4, 0] }} transition={{ duration: 0.6, delay: i * 0.15, repeat: Infinity }} />
                    ))}
                  </div>
                </motion.div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Quick Prompts */}
            <div className="px-3 pb-2 flex gap-1.5 flex-wrap">
              {QUICK_PROMPTS.map(p => (
                <button
                  key={p.label}
                  onClick={() => sendMessage(p.label)}
                  className="text-xs px-2.5 py-1 rounded-lg bg-dark-800 border border-dark-700 hover:border-gold-500/50 text-gray-400 hover:text-white transition-all"
                >
                  {p.icon} {p.label}
                </button>
              ))}
            </div>

            {/* Input */}
            <div className="p-3 border-t border-dark-700">
              <form onSubmit={e => { e.preventDefault(); sendMessage(input); }} className="flex gap-2">
                <input
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  placeholder="Ask me anything..."
                  className="flex-1 bg-dark-800 border border-dark-700 rounded-xl px-3 py-2 text-sm text-white placeholder:text-gray-500 outline-none focus:border-gold-500/50"
                />
                <button type="submit" disabled={!input.trim() || isTyping} className="w-9 h-9 rounded-xl bg-gold-500 text-dark-950 flex items-center justify-center hover:bg-gold-400 disabled:opacity-50 transition-all flex-shrink-0">
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
