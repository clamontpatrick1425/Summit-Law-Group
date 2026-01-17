
import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Minus, Mic, Trash2, Paperclip, FileText, Image as ImageIcon } from 'lucide-react';
import { ChatMessage } from '../types';
import { generateChatResponse } from '../services/aiStub';

const ChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const WELCOME_MESSAGE = `Hello! Welcome to **Summit Law Group**. 👋

I’m **Sarah**, your virtual legal assistant. I’m here to ensure you get the help you need.

**I can assist you with:**
• 📅 **Scheduling a consultation**
• 🚨 **Routing urgent matters**
• ⚖️ **Answering general questions**

*Please note: I am an AI assistant, not an attorney. I cannot provide specific legal advice.*

**To get started, may I please have your name?**`;

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      role: 'model',
      text: WELCOME_MESSAGE,
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  
  // File Upload State
  const [attachment, setAttachment] = useState<{ name: string; type: string; data: string } | null>(null);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen, attachment]);

  const toggleVoiceInput = () => {
    if (isListening) {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
        setIsListening(false);
      }
      return;
    }

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
      alert("Your browser does not support voice input. Please try Chrome or Edge.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setInputText((prev) => {
        // Append to existing text with a space if needed
        return prev ? `${prev} ${transcript}` : transcript;
      });
    };

    recognition.onerror = (event: any) => {
      console.error("Speech recognition error", event.error);
      setIsListening(false);
    };

    recognitionRef.current = recognition;
    recognition.start();
  };

  const handleClearChat = () => {
    if (window.confirm("Are you sure you want to clear the chat history?")) {
      setMessages([
        {
          id: Date.now().toString(),
          role: 'model',
          text: WELCOME_MESSAGE,
          timestamp: new Date()
        }
      ]);
      setAttachment(null);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = (reader.result as string).split(',')[1];
        setAttachment({
          name: file.name,
          type: file.type,
          data: base64String
        });
      };
      reader.readAsDataURL(file);
    }
    // Reset input value so the same file can be selected again if needed
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const removeAttachment = () => {
    setAttachment(null);
  };

  const handleSend = async () => {
    if (!inputText.trim() && !attachment) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: inputText,
      timestamp: new Date()
    };

    // If there is an attachment, we visually indicate it in the user's message bubble
    if (attachment) {
      userMsg.text = `${attachment.name} (Attached)\n\n${inputText}`;
    }

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    
    // Store attachment locally before clearing state
    const currentAttachment = attachment;
    setAttachment(null);
    setIsTyping(true);

    try {
      // Connect to Gemini Stub
      const responseText = await generateChatResponse(
        messages, 
        userMsg.text, 
        currentAttachment ? { mimeType: currentAttachment.type, data: currentAttachment.data } : undefined
      );
      
      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: responseText,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiMsg]);
    } catch (error) {
      console.error("Chat error", error);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSend();
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-32 right-6 z-40 bg-white text-primary p-6 rounded-full shadow-lg hover:scale-110 transition-transform duration-200 border border-gray-200"
        title="Chat with Sarah"
      >
        <MessageSquare className="w-14 h-14" />
      </button>
    );
  }

  return (
    <div className="fixed bottom-32 right-6 z-40 w-80 sm:w-96 bg-white rounded-lg shadow-2xl flex flex-col overflow-hidden border border-gray-200 animate-fade-in-up">
      {/* Header */}
      <div className="bg-primary text-white p-4 flex justify-between items-center">
        <div>
          <h4 className="font-bold">Sarah</h4>
          <p className="text-xs text-gray-300">AI Legal Assistant</p>
        </div>
        <div className="flex gap-2">
            <button onClick={() => setIsOpen(false)} className="hover:text-accent">
                <Minus className="w-5 h-5" />
            </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 h-80 overflow-y-auto p-4 bg-gray-50 space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] rounded-lg p-3 text-sm whitespace-pre-wrap leading-relaxed ${
                msg.role === 'user'
                  ? 'bg-primary text-white rounded-br-none'
                  : 'bg-white border border-gray-200 text-gray-800 rounded-bl-none shadow-sm'
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-gray-200 rounded-lg p-3 flex space-x-1 items-center h-8">
              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="bg-white border-t border-gray-200">
        
        {/* Attachment Preview */}
        {attachment && (
          <div className="px-4 pt-3 flex items-center gap-2">
            <div className="bg-gray-100 text-xs text-gray-700 px-3 py-1.5 rounded-full flex items-center gap-2 max-w-full overflow-hidden border border-gray-200">
              {attachment.type.startsWith('image/') ? <ImageIcon className="w-3 h-3 text-accent" /> : <FileText className="w-3 h-3 text-accent" />}
              <span className="truncate max-w-[150px]">{attachment.name}</span>
              <button onClick={removeAttachment} className="ml-1 text-gray-400 hover:text-red-500">
                <X className="w-3 h-3" />
              </button>
            </div>
          </div>
        )}

        <div className="p-4 flex gap-2 items-center">
          <button
            onClick={handleClearChat}
            className="text-gray-400 hover:text-red-500 p-2 transition-colors"
            title="Clear Chat History"
          >
            <Trash2 className="w-5 h-5" />
          </button>
          
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileSelect} 
            className="hidden" 
            accept="image/*,application/pdf,text/plain"
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            className="text-gray-400 hover:text-primary p-2 transition-colors"
            title="Attach Document"
          >
            <Paperclip className="w-5 h-5" />
          </button>

          <div className="relative flex-1">
             <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder={isListening ? "Listening..." : "Type a message..."}
              className={`w-full border border-gray-300 rounded-md pl-3 pr-10 py-2 text-sm focus:outline-none focus:border-accent ${isListening ? 'bg-red-50 border-red-200 placeholder-red-400' : ''}`}
            />
            <button 
              onClick={toggleVoiceInput}
              className={`absolute right-2 top-1/2 transform -translate-y-1/2 p-1 rounded-full transition-colors ${isListening ? 'text-red-500 hover:bg-red-100 animate-pulse' : 'text-gray-400 hover:text-primary hover:bg-gray-100'}`}
              title="Voice Input"
            >
              <Mic className="w-4 h-4" />
            </button>
          </div>

          <button
            onClick={handleSend}
            disabled={(!inputText.trim() && !attachment) || isTyping}
            className="bg-accent text-primary p-2 rounded-md hover:bg-yellow-500 disabled:opacity-50"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
        <p className="text-[10px] text-center text-gray-400 mb-2">
            This chatbot does not provide legal advice.
        </p>
      </div>
    </div>
  );
};

export default ChatWidget;
