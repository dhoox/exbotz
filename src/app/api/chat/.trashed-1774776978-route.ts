import { NextResponse } from 'next/server'
import { getServerSession } from '@/lib/session'
import db from '@/lib/db'

export async function POST(request: Request) {
  try {
    const session = await getServerSession()
    if (!session) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }
    
    const { message, chatId, model } = await request.json()
    
    if (!message) {
      return NextResponse.json(
        { error: 'Message required' },
        { status: 400 }
      )
    }
    
    // Get or create chat
    let currentChatId = chatId
    if (!currentChatId) {
      const chatResult = db.prepare(
        `INSERT INTO chats (userId, title) VALUES (?, ?)`
      ).run(session.userId, message.slice(0, 50))
      currentChatId = chatResult.lastInsertRowid
      
      // Create initial assistant message (placeholder)
      db.prepare(
        `INSERT INTO messages (chatId, role, content, model) VALUES (?, ?, ?, ?)`
      ).run(currentChatId, 'assistant', 'Halo! Ada yang bisa saya bantu?', model || 'default')
    }
    
    // Save user message
    db.prepare(
      `INSERT INTO messages (chatId, role, content, model) VALUES (?, ?, ?, ?)`
    ).run(currentChatId, 'user', message, model || 'default')
    
    // Generate AI response (placeholder - ganti dengan OpenAI API atau lain)
    const aiResponse = generateAIResponse(message) // implement ini
    
    // Save AI response
    db.prepare(
      `INSERT INTO messages (chatId, role, content, model) VALUES (?, ?, ?, ?)`
    ).run(currentChatId, 'assistant', aiResponse, model || 'default')
    
    // Get all messages for this chat
    const messages = db.prepare(
      `SELECT * FROM messages WHERE chatId = ? ORDER BY createdAt ASC`
    ).all(currentChatId)
    
    return NextResponse.json({
      message: aiResponse,
      chatId: currentChatId,
      messages
    })
  } catch (error) {
    console.error('Chat error:', error)
    return NextResponse.json(
      { error: 'Failed to process message' },
      { status: 500 }
    )
  }
}

function generateAIResponse(userMessage: string): string {
  // TEMPLATE RESPONSE - ganti dengan OpenAI API call
  return `Ini adalah respons otomatis untuk: "${userMessage}". Untuk integrasi AI asli, tambahkan API key OpenAI di environment variable dan implement fungsi fetch.`
}