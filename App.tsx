
import React, { useState, useRef, useEffect } from 'react';
import { Category, CollegeData, Message } from './types';
import { INITIAL_COLLEGE_DATA, CATEGORIES } from './constants';
import { classifyQuery, generateResponse } from './services/geminiService';
import { SendIcon, BotIcon, SettingsIcon } from './components/Icons';
import { AdminPanel } from './components/AdminPanel';

const App: React.FC = () => {
  const [collegeInfo, setCollegeInfo] = useState<Record<Category, CollegeData>>(INITIAL_COLLEGE_DATA);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: "Welcome to the Gayatri Vidya Parishad (GVP) AI Helpdesk. I'm here to help GVP students with timetables, placements, campus navigation, and more. What's on your mind today?",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [currentClassification, setCurrentClassification] = useState<Category | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isProcessing]);

  const handleSend = async (forcedQuery?: string) => {
    const queryToProcess = forcedQuery || input;
    if (!queryToProcess.trim() || isProcessing) return;

    const userQuery = queryToProcess.trim();
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: userQuery,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsProcessing(true);
    setCurrentClassification(null);

    try {
      const category = await classifyQuery(userQuery);
      setCurrentClassification(category);
      const context = collegeInfo[category].content;
      const history = messages.slice(-5).map(m => ({ role: m.role, content: m.content }));
      const botResponse = await generateResponse(userQuery, category, context, history);

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: botResponse,
        category: category,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error(error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: "I apologize, but I'm having trouble connecting to GVP's database. Please try again in a moment.",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsProcessing(false);
    }
  };

  const onKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const quickActions = [
    { label: "📍 Campus Map", query: "Show me the campus guide and lab locations" },
    { label: "💼 Placements", query: "What are the latest placement statistics?" },
    { label: "🚨 Emergency", query: "Give me emergency and safety contact numbers" },
    { label: "🍱 Today's Menu", query: "What is in the canteen menu today?" },
    { label: "💻 WiFi Setup", query: "How do I connect to campus Wi-Fi?" }
  ];

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden flex-col md:flex-row font-inter">
      {/* Sidebar */}
      <aside className="hidden md:flex w-72 bg-white border-r flex-col shadow-sm">
        <div className="p-6 border-b">
          <div className="flex items-center gap-2 mb-2">
            <div className="bg-blue-600 p-2 rounded-lg text-white">
              <BotIcon />
            </div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-blue-700 to-indigo-600 bg-clip-text text-transparent">
              GVP Helpdesk
            </h1>
          </div>
          <p className="text-xs text-gray-500 font-medium">MVP Colony, Visakhapatnam</p>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          <h3 className="text-[10px] uppercase tracking-wider text-gray-400 font-bold ml-2">Browse GVP Services</h3>
          <div className="grid grid-cols-1 gap-1">
            {CATEGORIES.map(cat => (
              <button 
                key={cat} 
                onClick={() => handleSend(`Tell me about ${cat}`)}
                className="flex items-center gap-3 p-2 rounded-lg hover:bg-blue-50 text-gray-600 transition-colors text-left group"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-blue-300 group-hover:bg-blue-500"></div>
                <span className="text-sm font-medium">{cat}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="p-4 border-t">
          <button 
            onClick={() => setIsAdminOpen(true)}
            className="w-full flex items-center justify-center gap-2 p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors text-sm font-semibold"
          >
            <SettingsIcon />
            Knowledge Admin
          </button>
        </div>
      </aside>

      {/* Main Chat Area */}
      <main className="flex-1 flex flex-col relative bg-white">
        <header className="flex items-center justify-between p-4 border-b bg-white/80 backdrop-blur sticky top-0 z-10">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-1.5 rounded text-white md:hidden">
              <BotIcon />
            </div>
            <div>
              <span className="font-bold text-gray-800">GVP Student Companion</span>
              <div className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-green-500"></span>
                <span className="text-[10px] text-gray-500">Systems Active</span>
              </div>
            </div>
          </div>
          <button onClick={() => setIsAdminOpen(true)} className="p-2 text-gray-400 md:hidden">
            <SettingsIcon />
          </button>
        </header>

        {/* Message View */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-6">
          {messages.map((m) => (
            <div 
              key={m.id} 
              className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in`}
            >
              <div className={`max-w-[90%] md:max-w-[75%] rounded-2xl p-4 shadow-sm ${
                m.role === 'user' 
                  ? 'message-gradient-user text-white rounded-tr-none' 
                  : 'message-gradient-bot text-gray-800 rounded-tl-none border border-gray-100 bg-gray-50'
              }`}>
                {m.category && (
                  <div className="flex items-center gap-1.5 mb-2">
                    <span className="px-2 py-0.5 rounded-full bg-blue-100/50 text-blue-700 text-[9px] font-extrabold uppercase tracking-tight">
                      {m.category}
                    </span>
                  </div>
                )}
                <div className="text-sm leading-relaxed prose prose-sm max-w-none">
                  {m.content.split('\n').map((line, i) => (
                    <p key={i} className={line.startsWith('|') ? 'font-mono text-[12px] bg-white/50 p-1 rounded overflow-x-auto whitespace-pre' : ''}>
                      {line}
                    </p>
                  ))}
                </div>
                <div className={`mt-2 text-[9px] flex justify-end ${m.role === 'user' ? 'text-blue-100' : 'text-gray-400'}`}>
                  {m.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            </div>
          ))}

          {isProcessing && (
            <div className="flex justify-start animate-pulse">
              <div className="bg-gray-100 rounded-2xl p-4 rounded-tl-none border border-gray-100">
                <div className="flex gap-1.5 mb-2">
                  <span className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"></span>
                  <span className="w-2 h-2 bg-blue-400 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                  <span className="w-2 h-2 bg-blue-400 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                </div>
                {currentClassification && (
                  <p className="text-[10px] text-gray-500 italic">
                    Accessing GVP {currentClassification} module...
                  </p>
                )}
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input & Quick Actions */}
        <div className="p-4 md:p-6 bg-white border-t">
          {/* Quick Actions Chips */}
          <div className="flex gap-2 mb-4 overflow-x-auto pb-2 scrollbar-hide no-scrollbar">
            {quickActions.map((action, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(action.query)}
                className="whitespace-nowrap px-4 py-2 rounded-full bg-gray-100 hover:bg-blue-600 hover:text-white text-gray-600 text-xs font-semibold transition-all shadow-sm border border-gray-200"
              >
                {action.label}
              </button>
            ))}
          </div>

          <div className="max-w-4xl mx-auto relative">
            <textarea
              rows={1}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onKeyPress}
              placeholder="Ask anything about GVP campus life..."
              className="w-full pl-6 pr-14 py-4 bg-gray-50 border-2 border-gray-100 rounded-2xl focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none transition-all resize-none shadow-sm text-sm"
            />
            <button
              onClick={() => handleSend()}
              disabled={isProcessing || !input.trim()}
              className={`absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-xl text-white transition-all shadow-lg ${
                isProcessing || !input.trim() 
                  ? 'bg-gray-300' 
                  : 'bg-blue-600 hover:bg-blue-700 active:scale-95'
              }`}
            >
              <SendIcon />
            </button>
          </div>
          <div className="flex justify-center gap-4 mt-3">
             <span className="text-[9px] text-gray-400 flex items-center gap-1">
                🔒 Secure Student Access
             </span>
             <span className="text-[9px] text-gray-400 flex items-center gap-1">
                📍 MVP Colony Campus
             </span>
          </div>
        </div>
      </main>

      {/* Admin Panel */}
      {isAdminOpen && (
        <AdminPanel 
          collegeInfo={collegeInfo}
          onUpdate={(cat, content) => {
            setCollegeInfo(prev => ({
              ...prev,
              [cat]: { ...prev[cat], content, lastUpdated: new Date().toISOString() }
            }));
          }}
          onClose={() => setIsAdminOpen(false)}
        />
      )}
    </div>
  );
};

export default App;
