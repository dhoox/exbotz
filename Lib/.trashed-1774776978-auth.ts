import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import db from './db'

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-this'
const SESSION_COOKIE_NAME = 'sessionId'

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10)
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash)
}

export function generateSessionId(): string {
  return jwt.sign({ timestamp: Date.now() }, JWT_SECRET, { expiresIn: '7d' })
}

export function createSession(userId: number): string {
  const sessionId = generateSessionId()
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
  
  db.prepare(
    `INSERT INTO sessions (id, userId, expiresAt) VALUES (?, ?, ?)`
  ).run(sessionId, userId, expiresAt)
  
  return sessionId
}

export function getSession(sessionId: string) {
  return db.prepare(
    `SELECT s.*, u.email, u.name as userName 
     FROM sessions s 
     JOIN users u ON s.userId = u.id 
     WHERE s.id = ? AND s.expiresAt > datetime('now')`
  ).get(sessionId) as any | null
}

export function deleteSession(sessionId: string) {
  db.prepare(`DELETE FROM sessions WHERE id = ?`).run(sessionId)
}

export async function createUser(email: string, password: string, name: string) {
  const hashed = await hashPassword(password)
  const info = db.prepare(
    `INSERT INTO users (email, password, name) VALUES (?, ?, ?)`
  ).run(email, hashed, name)
  
  return { id: info.lastInsertRowid, email, name }
}

export function getUserByEmail(email: string) {
  return db.prepare(`SELECT * FROM users WHERE email = ?`).get(email) as any | null
}