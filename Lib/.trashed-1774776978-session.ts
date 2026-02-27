import { cookies } from 'next/headers'
import { getSession, deleteSession } from './auth'

export async function getServerSession() {
  const cookieStore = cookies()
  const sessionId = cookieStore.get('sessionId')?.value
  
  if (!sessionId) return null
  
  const session = getSession(sessionId)
  
  if (!session) {
    // Clear invalid cookie
    cookieStore.delete('sessionId')
    return null
  }
  
  return session
}

export function clearServerSession() {
  const cookieStore = cookies()
  cookieStore.delete('sessionId')
}