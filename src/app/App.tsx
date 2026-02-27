import { useState, useRef, useEffect } from 'react';
import { ChatMessage } from './components/ChatMessage';
import { ChatInput } from './components/ChatInput';
import { Sidebar } from './components/Sidebar';
import { ModelSelector } from './components/ModelSelector';
import { Menu, Plus } from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  image?: string; // URL atau data URL untuk foto
}

interface Chat {
  id: string;
  title: string;
  messages: Message[];
  createdAt: Date;
}

export type AIModel = 'gpt-4' | 'gemini' | 'claude' | 'blackbox';
export type IntelligenceMode = 'smart' | 'normal';

function App() {
  const [chats, setChats] = useState<Chat[]>([
    {
      id: '1',
      title: 'Chat Baru',
      messages: [],
      createdAt: new Date()
    }
  ]);
  const [currentChatId, setCurrentChatId] = useState('1');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [selectedModel, setSelectedModel] = useState<AIModel>('gpt-4');
  const [intelligenceMode, setIntelligenceMode] = useState<IntelligenceMode>('smart');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const currentChat = chats.find(chat => chat.id === currentChatId);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [currentChat?.messages]);

  const generateAIResponse = (userMessage: string, hasImage: boolean = false): string => {
    // Model-specific responses
    const modelResponses: Record<AIModel, string[]> = {
      'gpt-4': [
        'Sebagai GPT-4, saya akan memberikan analisis mendalam tentang pertanyaan Anda...',
        'Berdasarkan pemahaman saya yang komprehensif, berikut penjelasan detailnya...',
        'Mari saya jelaskan ini dengan perspektif yang luas dan terstruktur...',
      ],
      'gemini': [
        'Google Gemini di sini! Saya dapat memproses informasi multimodal untuk membantu Anda...',
        'Dengan kemampuan Gemini, saya akan memberikan respons yang kontekstual dan akurat...',
        'Sebagai model dari Google, saya siap membantu dengan pengetahuan yang luas...',
      ],
      'claude': [
        'Claude dari Anthropic di sini. Saya akan memberikan respons yang thoughtful dan helpful...',
        'Dengan pendekatan constitutional AI, saya akan menjawab dengan bijaksana...',
        'Sebagai Claude, saya fokus pada memberikan respons yang aman dan bermanfaat...',
      ],
      'blackbox': [
        'Blackbox AI siap membantu! Saya mengkhususkan diri dalam coding dan technical assistance...',
        'Dengan fokus pada solusi praktis, saya akan membantu menyelesaikan masalah Anda...',
        'Blackbox AI memberikan respons yang efisien dan langsung pada intinya...',
      ]
    };

    // Intelligence mode affects response depth
    const smartResponses = [
      'Saya adalah asisten AI yang siap membantu Anda. Bagaimana saya bisa membantu Anda hari ini?',
      'Itu pertanyaan yang menarik! Biarkan saya memikirkannya sebentar...',
      'Saya memahami pertanyaan Anda. Berikut adalah penjelasan saya...',
      'Terima kasih sudah bertanya. Saya akan melakukan yang terbaik untuk membantu.',
      'Berdasarkan informasi yang Anda berikan, saya sarankan...',
    ];

    const normalResponses = [
      'Baik, saya mengerti.',
      'Oke, ada yang bisa saya bantu lagi?',
      'Terima kasih sudah bertanya.',
      'Saya akan coba bantu.',
    ];

    // Response for image
    if (hasImage) {
      if (intelligenceMode === 'smart') {
        return `[${selectedModel.toUpperCase()}] Saya melihat Anda telah mengirim gambar. Ini adalah gambar yang menarik! Dalam mode sangat pintar, saya dapat melakukan analisis mendalam terhadap konten visual, mengidentifikasi objek, warna, komposisi, dan konteks. Gambar ini menunjukkan detail yang dapat saya jelaskan lebih lanjut jika Anda memerlukan informasi spesifik.`;
      } else {
        return `[${selectedModel.toUpperCase()}] Gambar diterima. Ada yang bisa saya bantu?`;
      }
    }

    // Simple keyword-based responses
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('halo') || lowerMessage.includes('hai') || lowerMessage.includes('hello')) {
      return `[${selectedModel.toUpperCase()}] Halo! Selamat datang. Saya adalah asisten AI menggunakan model ${selectedModel}. Ada yang bisa saya bantu?`;
    }
    
    if (lowerMessage.includes('siapa') && lowerMessage.includes('kamu')) {
      return `[${selectedModel.toUpperCase()}] Saya adalah asisten AI menggunakan model ${selectedModel}. Saat ini dalam mode ${intelligenceMode === 'smart' ? 'Sangat Pintar' : 'Normal'}. Saya dirancang untuk membantu menjawab pertanyaan dan memberikan informasi!`;
    }
    
    if (lowerMessage.includes('terima kasih') || lowerMessage.includes('thanks')) {
      return 'Sama-sama! Senang bisa membantu. Jika ada pertanyaan lain, jangan ragu untuk bertanya.';
    }

    // Use model-specific responses if in smart mode
    if (intelligenceMode === 'smart') {
      const modelSpecific = modelResponses[selectedModel];
      const randomModelResponse = modelSpecific[Math.floor(Math.random() * modelSpecific.length)];
      return `[${selectedModel.toUpperCase()}] ${randomModelResponse}`;
    } else {
      const randomResponse = normalResponses[Math.floor(Math.random() * normalResponses.length)];
      return `[${selectedModel.toUpperCase()}] ${randomResponse}`;
    }
  };

  const handleSendMessage = (content: string, image?: string) => {
    if ((!content.trim() && !image) || !currentChat) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: content || 'Foto',
      timestamp: new Date(),
      image
    };

    // Update chat with user message
    setChats(prevChats =>
      prevChats.map(chat =>
        chat.id === currentChatId
          ? {
              ...chat,
              messages: [...chat.messages, userMessage],
              title: chat.messages.length === 0 ? (content || 'Foto').slice(0, 30) + ((content || 'Foto').length > 30 ? '...' : '') : chat.title
            }
          : chat
      )
    );

    // Simulate AI response delay
    setTimeout(() => {
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: generateAIResponse(content, !!image),
        timestamp: new Date()
      };

      setChats(prevChats =>
        prevChats.map(chat =>
          chat.id === currentChatId
            ? { ...chat, messages: [...chat.messages, aiMessage] }
            : chat
        )
      );
    }, 1000);
  };

  const handleNewChat = () => {
    const newChat: Chat = {
      id: Date.now().toString(),
      title: 'Chat Baru',
      messages: [],
      createdAt: new Date()
    };
    setChats([newChat, ...chats]);
    setCurrentChatId(newChat.id);
  };

  const handleSelectChat = (chatId: string) => {
    setCurrentChatId(chatId);
  };

  const handleDeleteChat = (chatId: string) => {
    const updatedChats = chats.filter(chat => chat.id !== chatId);
    
    if (updatedChats.length === 0) {
      handleNewChat();
    } else {
      setChats(updatedChats);
      if (currentChatId === chatId) {
        setCurrentChatId(updatedChats[0].id);
      }
    }
  };

  const handleClearAllChats = () => {
    const newChat: Chat = {
      id: Date.now().toString(),
      title: 'Chat Baru',
      messages: [],
      createdAt: new Date()
    };
    setChats([newChat]);
    setCurrentChatId(newChat.id);
  };

  return (
    <div className="flex h-screen bg-white">
      {/* Sidebar */}
      <Sidebar
        isOpen={isSidebarOpen}
        chats={chats}
        currentChatId={currentChatId}
        onNewChat={handleNewChat}
        onSelectChat={handleSelectChat}
        onDeleteChat={handleDeleteChat}
        onClearAll={handleClearAllChats}
        onClose={() => setIsSidebarOpen(false)}
      />

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="border-b border-gray-200 px-4 py-3 flex items-center gap-3 flex-wrap">
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            aria-label="Toggle sidebar"
          >
            <Menu className="w-5 h-5" />
          </button>
          <h1 className="font-semibold text-gray-900">
            {currentChat?.title || 'Chat Baru'}
          </h1>
          
          {/* Model Selector */}
          <ModelSelector
            selectedModel={selectedModel}
            intelligenceMode={intelligenceMode}
            onModelChange={setSelectedModel}
            onModeChange={setIntelligenceMode}
          />
          
          <button
            onClick={handleNewChat}
            className="ml-auto p-2 hover:bg-gray-100 rounded-lg transition-colors"
            aria-label="Chat baru"
          >
            <Plus className="w-5 h-5" />
          </button>
        </header>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto">
          {currentChat?.messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center p-8 text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                </svg>
              </div>
              <h2 className="text-2xl mb-2 text-gray-900">Mulai Percakapan</h2>
              <p className="text-gray-600 max-w-md mb-8">
                Tanyakan apa saja kepada AI assistant. Saya siap membantu menjawab pertanyaan Anda.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 w-full max-w-2xl">
                <button
                  onClick={() => handleSendMessage('Apa yang bisa kamu lakukan?')}
                  className="p-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors text-left"
                >
                  <div className="font-medium text-gray-900 mb-1">Kemampuan</div>
                  <div className="text-sm text-gray-600">Apa yang bisa kamu lakukan?</div>
                </button>
                <button
                  onClick={() => handleSendMessage('Jelaskan tentang kecerdasan buatan')}
                  className="p-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors text-left"
                >
                  <div className="font-medium text-gray-900 mb-1">Pembelajaran</div>
                  <div className="text-sm text-gray-600">Jelaskan tentang kecerdasan buatan</div>
                </button>
                <button
                  onClick={() => handleSendMessage('Berikan tips produktivitas')}
                  className="p-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors text-left"
                >
                  <div className="font-medium text-gray-900 mb-1">Produktivitas</div>
                  <div className="text-sm text-gray-600">Berikan tips produktivitas</div>
                </button>
                <button
                  onClick={() => handleSendMessage('Bantu saya brainstorming ide')}
                  className="p-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors text-left"
                >
                  <div className="font-medium text-gray-900 mb-1">Kreativitas</div>
                  <div className="text-sm text-gray-600">Bantu saya brainstorming ide</div>
                </button>
              </div>
            </div>
          ) : (
            <div className="max-w-3xl mx-auto px-4 py-8">
              {currentChat.messages.map(message => (
                <ChatMessage key={message.id} message={message} />
              ))}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        {/* Input */}
        <ChatInput onSend={handleSendMessage} />
      </div>
    </div>
  );
}

export default App;