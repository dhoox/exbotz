import { NextResponse } from 'next/server'
import { getServerSession } from '@/lib/session'
import db from '@/lib/db'

export async function GET() {
  const session = await getServerSession()
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  
  const chats = db.prepare(`
    SELECT c.*, 
           (SELECT content FROM messages WHERE chatId = c.id ORDER BY createdAt LIMIT 1) as preview
    FROM chats c 
    WHERE c.userId = ? 
    ORDER BY c.createdAt DESC
  `).all(session.userId)
  
  return NextResponse.json(chats)
}