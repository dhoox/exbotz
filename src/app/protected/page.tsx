'use client'

import { useState, useEffect } from 'react'
import Sidebar from '@/app/components/Sidebar'
import ChatMessage from '@/app/components/ChatMessage'
import ChatInput from '@/app/components/ChatInput'
import ModelSelector from '@/app/components/ModelSelector'
import { useAuth } from '@/components/AuthProvider'

export default function ChatPage() {
  const { user, logout } = useAuth()
  const [messages, setMessages] = useState<any[]>([])
  const [input, setInput] = useState('')
  const [chatId, setChatId] = useState<number | null>(null)
  const [model, setModel] = useState('gpt-3.5-turbo')
  const [loading, setLoading] = useState(false)
  
  useEffect(() => {
    loadChats()
  }, [])
  
  const loadChats = async () => {
    const res = await fetch('/api/chats')
    if (res.ok) {
      const chats = await res.json()
      if (chats.length > 0 && !chatId) {
        loadMessages(chats[0].id)
      }
    }
  }
  
  const loadMessages = async (id: number) => {
    const res = await fetch(`/api/chat?chatId=${id}`)
    if (res.ok) {
      const data = await res.json()
      setMessages(data.messages || [])
      setChatId(id)
    }
  }
  
  const sendMessage = async () => {
    if (!input.trim() || loading) return
    
    setLoading(true)
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: input, chatId, model })
      })
      
      if (res.ok) {
        const data = await res.json()
        setMessages(data.messages)
        setChatId(data.chatId)
        setInput('')
        loadChats() // refresh sidebar
      }
    } finally {
      setLoading(false)
    }
  }
  
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }
  
  return (
    <div className="flex h-screen bg-gray-900">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <div className="p-4 border-b border-gray-700 flex items-center justify-between">
          <ModelSelector value={model} onChange={setModel} />
          <div className="flex items-center gap-4">
            <span className="text-gray-300">{user?.name}</span>
            <button
              onClick={logout}
              className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded text-sm"
            >
              Logout
            </button>
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg, i) => (
            <ChatMessage key={i} role={msg.role} content={msg.content} />
          ))}
          {loading && (
            <div className="text-gray-400 italic">AI is thinking...</div>
          )}
        </div>
        
        <div className="p-4 border-t border-gray-700">
          <ChatInput
            value={input}
            onChange={setInput}
            onSend={sendMessage}
            onKeyPress={handleKeyPress}
            disabled={loading}
          />
        </div>
      </div>
    </div>
  )
}