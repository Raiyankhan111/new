import { useState, useEffect } from 'react';
import { generateChatResponse } from '../services/hfApi';

const CHAT_CACHE_KEY = 'chat_history';
const MAX_MESSAGES = 30;

export const useChatbot = (issData, newsData) => {
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const cached = localStorage.getItem(CHAT_CACHE_KEY);
    if (cached) {
      setMessages(JSON.parse(cached));
    } else {
      setMessages([
        { id: Date.now(), text: "Hello! I'm your dashboard assistant. Ask me anything about the current ISS position or the latest news.", isUser: false }
      ]);
    }
  }, []);

  useEffect(() => {
    if (messages.length > 0) {
      localStorage.setItem(CHAT_CACHE_KEY, JSON.stringify(messages));
    }
  }, [messages]);

  const toggleChat = () => setIsOpen(!isOpen);

  const clearChat = () => {
    const initialMessage = [{ id: Date.now(), text: "Chat cleared. How can I help you?", isUser: false }];
    setMessages(initialMessage);
    localStorage.setItem(CHAT_CACHE_KEY, JSON.stringify(initialMessage));
  };

  const sendMessage = async (text) => {
    if (!text.trim()) return;

    const userMsg = { id: Date.now(), text, isUser: true };
    
    setMessages(prev => {
      const newMessages = [...prev, userMsg];
      return newMessages.length > MAX_MESSAGES ? newMessages.slice(newMessages.length - MAX_MESSAGES) : newMessages;
    });
    
    setIsTyping(true);

    const responseText = await generateChatResponse([...messages, userMsg], issData, newsData);
    
    const botMsg = { id: Date.now() + 1, text: responseText, isUser: false };
    
    setMessages(prev => {
      const newMessages = [...prev, botMsg];
      return newMessages.length > MAX_MESSAGES ? newMessages.slice(newMessages.length - MAX_MESSAGES) : newMessages;
    });
    
    setIsTyping(false);
  };

  return {
    messages,
    isTyping,
    isOpen,
    toggleChat,
    sendMessage,
    clearChat
  };
};
